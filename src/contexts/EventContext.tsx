import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { eventApi, Event } from '../services/eventApi';

interface EventContextType {
  events: Event[];
  loadEvents: () => Promise<void>;
  addEvent: (event: Omit<Event, 'id'>) => Promise<void>;
  updateEvent: (event: Event) => Promise<void>;
  deleteEvent: (eventId: string) => Promise<void>;
  loading: boolean;
  error: string | null;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

export const EventProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const loadEvents = async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const fetchedEvents = await eventApi.getEvents(user.id);
      setEvents(fetchedEvents);
    } catch (err) {
      setError('Failed to load events');
      console.error('Error loading events:', err);
    } finally {
      setLoading(false);
    }
  };

  const addEvent = async (event: Omit<Event, 'id'>) => {
    setLoading(true);
    setError(null);
    try {
      await eventApi.createEvent(event);
      await loadEvents();
    } catch (err) {
      setError('Failed to create event');
      console.error('Error creating event:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateEvent = async (event: Event) => {
    setLoading(true);
    setError(null);
    try {
      await eventApi.updateEvent(event);
      await loadEvents();
    } catch (err) {
      setError('Failed to update event');
      console.error('Error updating event:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteEvent = async (eventId: string) => {
    setLoading(true);
    setError(null);
    try {
      await eventApi.deleteEvent(eventId);
      await loadEvents();
    } catch (err) {
      setError('Failed to delete event');
      console.error('Error deleting event:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadEvents();
    }
  }, [user]);

  return (
    <EventContext.Provider
      value={{
        events,
        loadEvents,
        addEvent,
        updateEvent,
        deleteEvent,
        loading,
        error,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => {
  const context = useContext(EventContext);
  if (context === undefined) {
    throw new Error('useEvents must be used within an EventProvider');
  }
  return context;
};

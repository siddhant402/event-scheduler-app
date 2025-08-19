import axios from 'axios';

const API_URL = 'http://localhost:3001';

export interface Event {
  id: string;
  title: string;
  description: string;
  start: Date;
  end: Date;
  type: 'meeting' | 'reminder' | 'task';
  userId: string;
}

export const eventApi = {
  getEvents: async (userId: string): Promise<Event[]> => {
    const response = await axios.get(`${API_URL}/events?userId=${userId}`);
    return response.data.map((event: any) => ({
      ...event,
      start: new Date(event.start),
      end: new Date(event.end),
    }));
  },

  createEvent: async (event: Omit<Event, 'id'>): Promise<Event> => {
    const response = await axios.post(`${API_URL}/events`, {
      ...event,
      id: Math.random().toString(36).substr(2, 9),
      start: event.start.toISOString(),
      end: event.end.toISOString(),
    });
    return {
      ...response.data,
      start: new Date(response.data.start),
      end: new Date(response.data.end),
    };
  },

  updateEvent: async (event: Event): Promise<Event> => {
    const response = await axios.put(`${API_URL}/events/${event.id}`, {
      ...event,
      start: event.start.toISOString(),
      end: event.end.toISOString(),
    });
    return {
      ...response.data,
      start: new Date(response.data.start),
      end: new Date(response.data.end),
    };
  },

  deleteEvent: async (eventId: string): Promise<void> => {
    await axios.delete(`${API_URL}/events/${eventId}`);
  },
};

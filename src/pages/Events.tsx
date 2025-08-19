import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  List,
  ListItem,
  ListItemText,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  Snackbar,
  Alert,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { useAuth } from '../contexts/AuthContext';
import { eventApi, Event } from '../services/eventApi';

const Events = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });
  const [newEvent, setNewEvent] = useState<Partial<Event>>({
    title: '',
    description: '',
    start: new Date(),
    end: new Date(),
    type: 'meeting',
    userId: user?.id,
  });

  useEffect(() => {
    if (user) {
      loadEvents();
    }
  }, [user]);

  const loadEvents = async () => {
    try {
      const fetchedEvents = await eventApi.getEvents(user!.id);
      setEvents(fetchedEvents);
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Failed to load events',
        severity: 'error',
      });
    }
  };

  const handleCreateEvent = async () => {
    if (newEvent.title && newEvent.start && newEvent.end && newEvent.type && user) {
      try {
        await eventApi.createEvent({
          ...newEvent as Omit<Event, 'id'>,
          userId: user.id,
        });
        await loadEvents();
        setOpenDialog(false);
        setNewEvent({
          title: '',
          description: '',
          start: new Date(),
          end: new Date(),
          type: 'meeting',
          userId: user.id,
        });
        setSnackbar({
          open: true,
          message: 'Event created successfully',
          severity: 'success',
        });
      } catch (error) {
        setSnackbar({
          open: true,
          message: 'Failed to create event',
          severity: 'error',
        });
      }
    }
  };

  const handleUpdateEvent = async (event: Event) => {
    try {
      await eventApi.updateEvent(event);
      await loadEvents();
      setSelectedEvent(null);
      setSnackbar({
        open: true,
        message: 'Event updated successfully',
        severity: 'success',
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Failed to update event',
        severity: 'error',
      });
    }
  };

  const handleDeleteEvent = async (eventId: string) => {
    try {
      await eventApi.deleteEvent(eventId);
      await loadEvents();
      setSnackbar({
        open: true,
        message: 'Event deleted successfully',
        severity: 'success',
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Failed to delete event',
        severity: 'error',
      });
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4">Events</Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={() => {
            setSelectedEvent(null);
            setOpenDialog(true);
          }}
        >
          Create Event
        </Button>
      </Box>

      <Paper>
        <List>
          {events.map((event) => (
            <ListItem
              key={event.id}
              divider
              secondaryAction={
                <Box>
                  <IconButton
                    edge="end"
                    aria-label="edit"
                    onClick={() => {
                      setSelectedEvent(event);
                      setOpenDialog(true);
                    }}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    edge="end"
                    aria-label="delete"
                    onClick={() => handleDeleteEvent(event.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              }
            >
              <ListItemText
                primary={event.title}
                secondary={
                  <>
                    <Typography component="span" variant="body2" color="textSecondary">
                      {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                    </Typography>
                    <br />
                    <Typography component="span" variant="body2">
                      {event.start.toLocaleString()} to {event.end.toLocaleString()}
                    </Typography>
                    {event.description && (
                      <>
                        <br />
                        <Typography component="span" variant="body2">
                          {event.description}
                        </Typography>
                      </>
                    )}
                  </>
                }
              />
            </ListItem>
          ))}
          {events.length === 0 && (
            <ListItem>
              <ListItemText primary="No events found" />
            </ListItem>
          )}
        </List>
      </Paper>

      <Dialog 
        open={openDialog} 
        onClose={() => {
          setOpenDialog(false);
          setSelectedEvent(null);
        }} 
        maxWidth="sm" 
        fullWidth
      >
        <DialogTitle>{selectedEvent ? 'Edit Event' : 'Create New Event'}</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              fullWidth
              label="Title"
              value={selectedEvent?.title || newEvent.title}
              onChange={(e) => 
                selectedEvent 
                  ? setSelectedEvent({ ...selectedEvent, title: e.target.value })
                  : setNewEvent({ ...newEvent, title: e.target.value })
              }
            />
            <TextField
              fullWidth
              label="Description"
              multiline
              rows={3}
              value={selectedEvent?.description || newEvent.description}
              onChange={(e) =>
                selectedEvent
                  ? setSelectedEvent({ ...selectedEvent, description: e.target.value })
                  : setNewEvent({ ...newEvent, description: e.target.value })
              }
            />
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateTimePicker
                label="Start Time"
                value={selectedEvent?.start || newEvent.start}
                onChange={(date) =>
                  selectedEvent
                    ? setSelectedEvent({ ...selectedEvent, start: date || new Date() })
                    : setNewEvent({ ...newEvent, start: date || new Date() })
                }
              />
              <DateTimePicker
                label="End Time"
                value={selectedEvent?.end || newEvent.end}
                onChange={(date) =>
                  selectedEvent
                    ? setSelectedEvent({ ...selectedEvent, end: date || new Date() })
                    : setNewEvent({ ...newEvent, end: date || new Date() })
                }
              />
            </LocalizationProvider>
            <FormControl fullWidth>
              <InputLabel>Event Type</InputLabel>
              <Select
                value={selectedEvent?.type || newEvent.type}
                label="Event Type"
                onChange={(e) => {
                  const value = e.target.value as Event['type'];
                  selectedEvent
                    ? setSelectedEvent({ ...selectedEvent, type: value })
                    : setNewEvent({ ...newEvent, type: value });
                }}
              >
                <MenuItem value="meeting">Meeting</MenuItem>
                <MenuItem value="reminder">Reminder</MenuItem>
                <MenuItem value="task">Task</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => {
            setOpenDialog(false);
            setSelectedEvent(null);
          }}>
            Cancel
          </Button>
          <Button 
            onClick={() => {
              if (selectedEvent) {
                handleUpdateEvent(selectedEvent);
              } else {
                handleCreateEvent();
              }
              setOpenDialog(false);
            }} 
            variant="contained" 
            color="primary"
          >
            {selectedEvent ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert 
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Events;

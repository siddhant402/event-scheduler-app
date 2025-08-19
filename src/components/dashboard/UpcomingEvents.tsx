import React from 'react';
import {
  List,
  ListItem,
  ListItemText,
  Typography,
  CircularProgress,
  Box,
} from '@mui/material';
import { useEvents } from '../../contexts/EventContext';
import { format } from 'date-fns';

export const UpcomingEvents = () => {
  const { events, loading } = useEvents();

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" p={3}>
        <CircularProgress />
      </Box>
    );
  }

  const upcomingEvents = events
    .filter(event => new Date(event.start) > new Date())
    .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime())
    .slice(0, 5);

  return (
    <List>
      {upcomingEvents.map((event) => (
        <ListItem key={event.id}>
          <ListItemText
            primary={event.title}
            secondary={
              <>
                <Typography component="span" variant="body2" color="textSecondary">
                  {format(new Date(event.start), 'MMM d, yyyy h:mm a')}
                </Typography>
                <br />
                <Typography component="span" variant="body2" color="textSecondary">
                  {event.type}
                </Typography>
              </>
            }
          />
        </ListItem>
      ))}
      {upcomingEvents.length === 0 && (
        <ListItem>
          <ListItemText primary="No upcoming events" />
        </ListItem>
      )}
    </List>
  );
};

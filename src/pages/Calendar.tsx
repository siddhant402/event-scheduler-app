import React, { useState } from 'react';
import { Calendar as BigCalendar, dateFnsLocalizer } from 'react-big-calendar';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import { Box, Paper, ToggleButton, ToggleButtonGroup, CircularProgress } from '@mui/material';
import { useEvents } from '../contexts/EventContext';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import '../components/calendar/Calendar.css';

const locales = {
  'en-US': require('date-fns/locale/en-US'),
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const Calendar = () => {
  const [view, setView] = useState('month');
  const { events, loading } = useEvents();

  const handleViewChange = (event: React.MouseEvent<HTMLElement>, newView: string) => {
    if (newView !== null) {
      setView(newView);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Paper sx={{ p: 2, mb: 2 }}>
        <ToggleButtonGroup
          value={view}
          exclusive
          onChange={handleViewChange}
          aria-label="calendar view"
        >
          <ToggleButton value="month" aria-label="month view">
            Month
          </ToggleButton>
          <ToggleButton value="week" aria-label="week view">
            Week
          </ToggleButton>
          <ToggleButton value="day" aria-label="day view">
            Day
          </ToggleButton>
          <ToggleButton value="agenda" aria-label="agenda view">
            Agenda
          </ToggleButton>
        </ToggleButtonGroup>
      </Paper>

      <Paper 
        sx={{ 
          height: 'calc(100vh - 200px)',
          '& .rbc-calendar': {
            backgroundColor: 'background.paper',
          },
          '& .rbc-toolbar button': {
            color: 'text.primary',
          },
          '& .rbc-toolbar button.rbc-active': {
            backgroundColor: 'primary.main',
            color: 'primary.contrastText',
          },
          '& .rbc-header': {
            color: 'text.primary',
            borderColor: 'divider',
          },
          '& .rbc-month-view, & .rbc-time-view, & .rbc-agenda-view': {
            borderColor: 'divider',
          },
          '& .rbc-month-row, & .rbc-day-bg, & .rbc-time-content, & .rbc-time-header': {
            borderColor: 'divider',
          },
          '& .rbc-off-range-bg': {
            backgroundColor: 'action.hover',
          },
          '& .rbc-day-bg.rbc-today': {
            backgroundColor: 'action.selected',
          },
          '& .rbc-event': {
            backgroundColor: 'primary.main',
            color: 'primary.contrastText',
          }
        }}
      >
        <BigCalendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          view={view as any}
          onView={(newView) => setView(newView)}
          style={{ height: '100%' }}
        />
      </Paper>
    </Box>
  );
};

export default Calendar;

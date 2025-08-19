import React from 'react';
import { Calendar as BigCalendar, dateFnsLocalizer } from 'react-big-calendar';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import { Box } from '@mui/material';
import { useEvents } from '../../contexts/EventContext';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import '../calendar/Calendar.css';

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

const MiniCalendar = () => {
  const { events } = useEvents();

  return (
    <Box
      sx={{
        height: '300px',
        '.rbc-calendar': {
          minHeight: 'unset',
          padding: '8px',
        },
        '.rbc-toolbar': {
          display: 'none', // Hide the toolbar for the mini version
        },
        '.rbc-header': {
          padding: '4px',
          fontSize: '0.8rem',
        },
        '.rbc-event': {
          padding: '2px',
          fontSize: '0.75rem',
          backgroundColor: 'primary.main',
          color: 'primary.contrastText',
          '&:hover': {
            backgroundColor: 'primary.dark',
          },
        },
        '.rbc-today': {
          backgroundColor: 'action.selected',
        },
        '.rbc-off-range-bg': {
          backgroundColor: 'action.hover',
        },
        '.rbc-month-view, .rbc-time-view, .rbc-agenda-view': {
          borderColor: 'divider',
        },
        '.rbc-month-row, .rbc-day-bg, .rbc-time-content, .rbc-time-header': {
          borderColor: 'divider',
        },
      }}
    >
      <BigCalendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        views={['month']}
        defaultView="month"
        toolbar={false}
        style={{ height: '100%' }}
        onSelectEvent={(event) => {
          // You could add event details popup here if desired
          console.log('Selected event:', event);
        }}
      />
    </Box>
  );
};

export default MiniCalendar;

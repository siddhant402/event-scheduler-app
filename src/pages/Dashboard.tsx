import React from 'react';
import { Box, Grid, Paper, Typography } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import { UpcomingEvents } from '../components/dashboard/UpcomingEvents';
import MiniCalendar from '../components/dashboard/MiniCalendar';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Welcome back, {user?.firstName}!
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6} lg={4}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Upcoming Events
            </Typography>
            <UpcomingEvents />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6} lg={4}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Calendar Overview
            </Typography>
            <MiniCalendar />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6} lg={4}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Recent Activity
            </Typography>
            {/* TODO: Add activity feed component */}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;

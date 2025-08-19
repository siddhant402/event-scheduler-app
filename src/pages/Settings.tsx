import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Switch,
  FormControlLabel,
  TextField,
  Button,
  Divider,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import axios from 'axios';

interface UserSettings {
  theme: 'light' | 'dark';
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
  calendarView: 'month' | 'week' | 'day';
  timeZone: string;
  workingHours: {
    start: string;
    end: string;
  };
}

const Settings = () => {
  const { user } = useAuth();
  const { mode: themeMode, toggleTheme } = useTheme();
  const [settings, setSettings] = useState<UserSettings>({
    theme: themeMode,
    notifications: {
      email: true,
      push: true,
      sms: false,
    },
    calendarView: 'month',
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    workingHours: {
      start: '09:00',
      end: '17:00',
    },
  });

  const handleSave = async () => {
    if (!user) return;
    
    try {
      await axios.patch(`http://localhost:3001/users/${user.id}`, {
        settings: {
          ...settings,
          theme: themeMode // Use the current theme mode from context
        }
      });
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Appearance
        </Typography>
        <FormControlLabel
          control={
            <Switch
              checked={themeMode === 'dark'}
              onChange={(e) => {
                const newTheme = e.target.checked ? 'dark' : 'light';
                setSettings({
                  ...settings,
                  theme: newTheme,
                });
                toggleTheme();
              }}
            />
          }
          label="Dark Mode"
        />

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>
          Notifications
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <FormControlLabel
            control={
              <Switch
                checked={settings.notifications.email}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    notifications: {
                      ...settings.notifications,
                      email: e.target.checked,
                    },
                  })
                }
              />
            }
            label="Email Notifications"
          />
          <FormControlLabel
            control={
              <Switch
                checked={settings.notifications.push}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    notifications: {
                      ...settings.notifications,
                      push: e.target.checked,
                    },
                  })
                }
              />
            }
            label="Push Notifications"
          />
          <FormControlLabel
            control={
              <Switch
                checked={settings.notifications.sms}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    notifications: {
                      ...settings.notifications,
                      sms: e.target.checked,
                    },
                  })
                }
              />
            }
            label="SMS Notifications"
          />
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>
          Calendar Settings
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <FormControl fullWidth>
            <InputLabel>Default Calendar View</InputLabel>
            <Select
              value={settings.calendarView}
              label="Default Calendar View"
              onChange={(e) =>
                setSettings({
                  ...settings,
                  calendarView: e.target.value as UserSettings['calendarView'],
                })
              }
            >
              <MenuItem value="month">Month</MenuItem>
              <MenuItem value="week">Week</MenuItem>
              <MenuItem value="day">Day</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>Time Zone</InputLabel>
            <Select
              value={settings.timeZone}
              label="Time Zone"
              onChange={(e) =>
                setSettings({
                  ...settings,
                  timeZone: e.target.value as string,
                })
              }
            >
              {[
                'UTC',
                'America/New_York',
                'America/Chicago',
                'America/Denver',
                'America/Los_Angeles',
                'Europe/London',
                'Europe/Paris',
                'Asia/Tokyo',
                'Asia/Shanghai',
                'Australia/Sydney'
              ].map((zone: string) => (
                <MenuItem key={zone} value={zone}>
                  {zone}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              label="Working Hours Start"
              type="time"
              value={settings.workingHours.start}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  workingHours: {
                    ...settings.workingHours,
                    start: e.target.value,
                  },
                })
              }
              InputLabelProps={{ shrink: true }}
              inputProps={{ step: 300 }}
            />
            <TextField
              label="Working Hours End"
              type="time"
              value={settings.workingHours.end}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  workingHours: {
                    ...settings.workingHours,
                    end: e.target.value,
                  },
                })
              }
              InputLabelProps={{ shrink: true }}
              inputProps={{ step: 300 }}
            />
          </Box>
        </Box>

        <Box sx={{ mt: 3 }}>
          <Button variant="contained" color="primary" onClick={handleSave}>
            Save Settings
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default Settings;

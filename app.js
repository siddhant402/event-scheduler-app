// Application Data and State Management
class EventSyncApp {
    constructor() {
        this.currentUser = null;
        this.currentView = 'dashboard';
        this.currentCalendarView = 'month';
        this.currentDate = new Date();
        this.selectedEvent = null;
        
        // Initialize data from provided JSON
        this.initializeData();
        
        // Initialize app
        this.init();
    }
    
    initializeData() {
        try {
            // Use provided demo data directly
            this.users = [
                {
                    "id": "user-1",
                    "username": "john.doe",
                    "email": "john.doe@example.com",
                    "firstName": "John",
                    "lastName": "Doe",
                    "role": "USER",
                    "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
                    "isActive": true,
                    "preferences": {
                        "theme": "light",
                        "timeZone": "America/New_York",
                        "weekStartsOn": 0,
                        "defaultView": "month",
                        "workingHours": {"start": "09:00", "end": "17:00"},
                        "notifications": {
                            "email": true,
                            "push": true,
                            "sms": false
                        }
                    }
                },
                {
                    "id": "user-2",
                    "username": "admin",
                    "email": "admin@example.com",
                    "firstName": "Admin",
                    "lastName": "User",
                    "role": "ADMIN",
                    "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
                    "isActive": true,
                    "preferences": {
                        "theme": "dark",
                        "timeZone": "UTC",
                        "weekStartsOn": 1,
                        "defaultView": "week",
                        "workingHours": {"start": "08:00", "end": "18:00"},
                        "notifications": {
                            "email": true,
                            "push": true,
                            "sms": true
                        }
                    }
                }
            ];
            
            this.calendars = [
                {
                    "id": "cal-1",
                    "name": "Personal",
                    "userId": "user-1",
                    "color": "#1976d2",
                    "isDefault": true,
                    "isVisible": true,
                    "permissions": "owner"
                },
                {
                    "id": "cal-2",
                    "name": "Work",
                    "userId": "user-1",
                    "color": "#388e3c",
                    "isDefault": false,
                    "isVisible": true,
                    "permissions": "owner"
                },
                {
                    "id": "cal-3",
                    "name": "Admin Calendar",
                    "userId": "user-2",
                    "color": "#d32f2f",
                    "isDefault": true,
                    "isVisible": true,
                    "permissions": "owner"
                }
            ];
            
            this.events = [
                {
                    "id": "event-1",
                    "calendarId": "cal-1",
                    "title": "Morning Workout",
                    "description": "Daily exercise routine at the gym",
                    "location": "Fitness Center",
                    "startTime": "2025-08-13T06:30:00Z",
                    "endTime": "2025-08-13T07:30:00Z",
                    "isAllDay": false,
                    "status": "confirmed",
                    "visibility": "private",
                    "createdBy": "user-1"
                },
                {
                    "id": "event-2",
                    "calendarId": "cal-2",
                    "title": "Team Standup",
                    "description": "Daily team synchronization meeting",
                    "location": "Conference Room A / Zoom",
                    "startTime": "2025-08-13T14:00:00Z",
                    "endTime": "2025-08-13T14:30:00Z",
                    "isAllDay": false,
                    "status": "confirmed",
                    "visibility": "public",
                    "createdBy": "user-1"
                },
                {
                    "id": "event-3",
                    "calendarId": "cal-1",
                    "title": "Doctor Appointment",
                    "description": "Annual health checkup",
                    "location": "City Medical Center",
                    "startTime": "2025-08-14T15:00:00Z",
                    "endTime": "2025-08-14T16:00:00Z",
                    "isAllDay": false,
                    "status": "confirmed",
                    "visibility": "private",
                    "createdBy": "user-1"
                },
                {
                    "id": "event-4",
                    "calendarId": "cal-1",
                    "title": "Weekend Getaway",
                    "description": "Family trip to the mountains",
                    "location": "Mountain Resort",
                    "startTime": "2025-08-16T00:00:00Z",
                    "endTime": "2025-08-18T23:59:59Z",
                    "isAllDay": true,
                    "status": "confirmed",
                    "visibility": "private",
                    "createdBy": "user-1"
                }
            ];
            
            this.notifications = [];
            this.activityLog = [];
            this.systemSettings = {
                "appName": "EventSync Pro",
                "version": "2.1.0"
            };
            
            console.log('Data initialized successfully');
        } catch (e) {
            console.error('Error initializing data:', e);
        }
    }
    
    init() {
        console.log('Initializing app...');
        
        try {
            // Check if user is already logged in
            const savedUser = localStorage.getItem('currentUser');
            if (savedUser) {
                this.currentUser = JSON.parse(savedUser);
                console.log('Found saved user, showing app');
                this.showApp();
            } else {
                console.log('No saved user, showing auth modal');
                this.showAuthModal();
            }
        } catch (e) {
            console.error('Error during init:', e);
            this.showAuthModal();
        }
    }
    
    showAuthModal() {
        console.log('Showing auth modal');
        try {
            const authModal = document.getElementById('authModal');
            const app = document.getElementById('app');
            
            if (authModal) {
                authModal.classList.remove('hidden');
                console.log('Auth modal shown');
            } else {
                console.error('Auth modal element not found');
            }
            
            if (app) {
                app.classList.add('hidden');
            }
        } catch (e) {
            console.error('Error showing auth modal:', e);
        }
    }
    
    hideAuthModal() {
        console.log('Hiding auth modal');
        try {
            const authModal = document.getElementById('authModal');
            if (authModal) {
                authModal.classList.add('hidden');
            }
        } catch (e) {
            console.error('Error hiding auth modal:', e);
        }
    }
    
    showApp() {
        console.log('Showing app');
        try {
            const app = document.getElementById('app');
            if (app) {
                app.classList.remove('hidden');
                console.log('App shown');
            } else {
                console.error('App element not found');
                return;
            }
            
            this.hideAuthModal();
            this.setupUser();
            this.showView('dashboard');
        } catch (e) {
            console.error('Error showing app:', e);
        }
    }
    
    setupUser() {
        console.log('Setting up user:', this.currentUser);
        if (!this.currentUser) return;
        
        try {
            // Update user avatar and name safely
            const userAvatar = document.getElementById('userAvatar');
            const userName = document.getElementById('userName');
            
            if (userAvatar && this.currentUser.avatar) {
                userAvatar.src = this.currentUser.avatar;
            }
            if (userName) {
                userName.textContent = `${this.currentUser.firstName} ${this.currentUser.lastName}`;
            }
            
            // Show admin nav if user is admin
            if (this.currentUser.role === 'ADMIN') {
                const adminNavBtn = document.getElementById('adminNavBtn');
                if (adminNavBtn) {
                    adminNavBtn.classList.remove('hidden');
                }
            }
            
            console.log('User setup complete');
        } catch (e) {
            console.error('Error setting up user:', e);
        }
    }
    
    login(username, password) {
        console.log('Login attempt:', username);
        
        return new Promise((resolve, reject) => {
            // Simulate API delay
            setTimeout(() => {
                try {
                    const user = this.users.find(u => u.username === username);
                    console.log('Found user:', user);
                    
                    // Demo credentials
                    const validCredentials = [
                        {username: 'john.doe', password: 'demo123'},
                        {username: 'admin', password: 'admin123'}
                    ];
                    
                    const validCred = validCredentials.find(c => c.username === username && c.password === password);
                    console.log('Valid credential:', validCred);
                    
                    if (user && validCred) {
                        this.currentUser = user;
                        localStorage.setItem('currentUser', JSON.stringify(user));
                        console.log('Login successful');
                        resolve(user);
                    } else {
                        console.log('Invalid credentials');
                        reject(new Error('Invalid credentials'));
                    }
                } catch (e) {
                    console.error('Login error:', e);
                    reject(new Error('Login failed'));
                }
            }, 300);
        });
    }
    
    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.showAuthModal();
        this.showToast('Logged out successfully', 'success');
    }
    
    showView(viewName) {
        console.log('Showing view:', viewName);
        try {
            // Hide all views
            document.querySelectorAll('.view-container').forEach(view => {
                view.classList.add('hidden');
            });
            
            // Update nav buttons
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Show selected view
            const viewElement = document.getElementById(`${viewName}View`);
            if (viewElement) {
                viewElement.classList.remove('hidden');
                console.log(`${viewName} view shown`);
            } else {
                console.error(`View element not found: ${viewName}View`);
                return;
            }
            
            // Update active nav button
            const activeBtn = document.querySelector(`[data-view="${viewName}"]`);
            if (activeBtn) {
                activeBtn.classList.add('active');
            }
            
            this.currentView = viewName;
            
            // Load view-specific content
            switch (viewName) {
                case 'dashboard':
                    this.loadDashboard();
                    break;
                case 'calendar':
                    this.loadCalendar();
                    break;
                case 'events':
                    this.loadEvents();
                    break;
                case 'settings':
                    this.loadSettings();
                    break;
                case 'admin':
                    this.loadAdmin();
                    break;
                default:
                    console.log('No specific loader for view:', viewName);
            }
        } catch (e) {
            console.error('Error showing view:', e);
        }
    }
    
    loadDashboard() {
        console.log('Loading dashboard');
        try {
            this.loadTodayEvents();
            this.loadUpcomingEvents();
            this.loadStats();
            this.loadRecentActivity();
        } catch (e) {
            console.error('Error loading dashboard:', e);
        }
    }
    
    loadTodayEvents() {
        try {
            const today = new Date();
            const todayStr = today.toDateString();
            
            const todayEvents = this.getUserEvents().filter(event => {
                const eventDate = new Date(event.startTime);
                return eventDate.toDateString() === todayStr;
            });
            
            const container = document.getElementById('todayEvents');
            if (container) {
                if (todayEvents.length > 0) {
                    container.innerHTML = todayEvents.map(event => this.renderEventItem(event)).join('');
                } else {
                    container.innerHTML = '<p style="color: var(--color-text-secondary); font-size: var(--font-size-sm);">No events today</p>';
                }
            }
        } catch (e) {
            console.error('Error loading today events:', e);
        }
    }
    
    loadUpcomingEvents() {
        try {
            const now = new Date();
            const oneWeekLater = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
            
            const upcomingEvents = this.getUserEvents()
                .filter(event => {
                    const eventDate = new Date(event.startTime);
                    return eventDate > now && eventDate <= oneWeekLater;
                })
                .sort((a, b) => new Date(a.startTime) - new Date(b.startTime))
                .slice(0, 5);
            
            const container = document.getElementById('upcomingEvents');
            if (container) {
                if (upcomingEvents.length > 0) {
                    container.innerHTML = upcomingEvents.map(event => this.renderEventItem(event)).join('');
                } else {
                    container.innerHTML = '<p style="color: var(--color-text-secondary); font-size: var(--font-size-sm);">No upcoming events</p>';
                }
            }
        } catch (e) {
            console.error('Error loading upcoming events:', e);
        }
    }
    
    loadStats() {
        try {
            const userEvents = this.getUserEvents();
            
            const totalEventsEl = document.getElementById('totalEvents');
            const thisWeekEventsEl = document.getElementById('thisWeekEvents');
            const pendingInvitesEl = document.getElementById('pendingInvites');
            
            if (totalEventsEl) totalEventsEl.textContent = userEvents.length;
            if (thisWeekEventsEl) thisWeekEventsEl.textContent = '0';
            if (pendingInvitesEl) pendingInvitesEl.textContent = '0';
        } catch (e) {
            console.error('Error loading stats:', e);
        }
    }
    
    loadRecentActivity() {
        try {
            const container = document.getElementById('recentActivity');
            if (container) {
                container.innerHTML = '<p style="color: var(--color-text-secondary); font-size: var(--font-size-sm);">No recent activity</p>';
            }
        } catch (e) {
            console.error('Error loading recent activity:', e);
        }
    }
    
    loadCalendar() {
        console.log('Loading calendar');
        try {
            this.renderCalendarHeader();
            this.renderCalendarSidebar();
            this.renderCalendarGrid();
        } catch (e) {
            console.error('Error loading calendar:', e);
        }
    }
    
    renderCalendarHeader() {
        try {
            const title = document.getElementById('calendarTitle');
            if (title) {
                const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                    'July', 'August', 'September', 'October', 'November', 'December'];
                title.textContent = `${monthNames[this.currentDate.getMonth()]} ${this.currentDate.getFullYear()}`;
            }
            
            // Update active view button
            document.querySelectorAll('.view-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            const activeViewBtn = document.querySelector(`[data-view="${this.currentCalendarView}"]`);
            if (activeViewBtn) activeViewBtn.classList.add('active');
        } catch (e) {
            console.error('Error rendering calendar header:', e);
        }
    }
    
    renderCalendarSidebar() {
        try {
            const container = document.getElementById('calendarList');
            if (!container) return;
            
            const userCalendars = this.getUserCalendars();
            container.innerHTML = userCalendars.map(calendar => `
                <div class="calendar-item" data-calendar-id="${calendar.id}">
                    <input type="checkbox" ${calendar.isVisible ? 'checked' : ''} 
                           onchange="app.toggleCalendar('${calendar.id}')">
                    <div class="calendar-color" style="background-color: ${calendar.color}"></div>
                    <span>${calendar.name}</span>
                </div>
            `).join('');
        } catch (e) {
            console.error('Error rendering calendar sidebar:', e);
        }
    }
    
    renderCalendarGrid() {
        try {
            const container = document.getElementById('calendarGrid');
            if (!container) return;
            
            this.renderMonthView(container);
        } catch (e) {
            console.error('Error rendering calendar grid:', e);
        }
    }
    
    renderMonthView(container) {
        try {
            const year = this.currentDate.getFullYear();
            const month = this.currentDate.getMonth();
            const firstDay = new Date(year, month, 1);
            const startDate = new Date(firstDay);
            startDate.setDate(startDate.getDate() - firstDay.getDay());
            
            const days = [];
            const current = new Date(startDate);
            
            // Generate 42 days (6 weeks)
            for (let i = 0; i < 42; i++) {
                days.push(new Date(current));
                current.setDate(current.getDate() + 1);
            }
            
            container.innerHTML = `
                <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 1px; background: var(--color-border); margin: var(--space-16);">
                    <div style="background: var(--color-surface); padding: var(--space-12); font-weight: var(--font-weight-medium); text-align: center; font-size: var(--font-size-sm);">Sun</div>
                    <div style="background: var(--color-surface); padding: var(--space-12); font-weight: var(--font-weight-medium); text-align: center; font-size: var(--font-size-sm);">Mon</div>
                    <div style="background: var(--color-surface); padding: var(--space-12); font-weight: var(--font-weight-medium); text-align: center; font-size: var(--font-size-sm);">Tue</div>
                    <div style="background: var(--color-surface); padding: var(--space-12); font-weight: var(--font-weight-medium); text-align: center; font-size: var(--font-size-sm);">Wed</div>
                    <div style="background: var(--color-surface); padding: var(--space-12); font-weight: var(--font-weight-medium); text-align: center; font-size: var(--font-size-sm);">Thu</div>
                    <div style="background: var(--color-surface); padding: var(--space-12); font-weight: var(--font-weight-medium); text-align: center; font-size: var(--font-size-sm);">Fri</div>
                    <div style="background: var(--color-surface); padding: var(--space-12); font-weight: var(--font-weight-medium); text-align: center; font-size: var(--font-size-sm);">Sat</div>
                    ${days.map(day => this.renderCalendarDay(day, month)).join('')}
                </div>
            `;
        } catch (e) {
            console.error('Error rendering month view:', e);
        }
    }
    
    renderCalendarDay(day, currentMonth) {
        try {
            const isToday = day.toDateString() === new Date().toDateString();
            const isCurrentMonth = day.getMonth() === currentMonth;
            const dayEvents = this.getEventsForDate(day);
            
            const bgColor = isToday ? 'var(--color-bg-1)' : 
                           !isCurrentMonth ? 'var(--color-bg-8)' : 'var(--color-surface)';
            
            return `
                <div style="background: ${bgColor}; min-height: 120px; padding: var(--space-8); cursor: pointer; transition: background-color var(--duration-fast) var(--ease-standard); ${!isCurrentMonth ? 'color: var(--color-text-secondary);' : ''}" 
                     onclick="app.selectDate('${day.toISOString()}')"
                     onmouseover="this.style.background='var(--color-secondary)'"
                     onmouseout="this.style.background='${bgColor}'">
                    <div style="font-weight: var(--font-weight-medium); margin-bottom: var(--space-8); font-size: var(--font-size-sm);">${day.getDate()}</div>
                    ${dayEvents.map(event => `
                        <div style="background-color: ${this.getCalendarColor(event.calendarId)}; color: white; padding: var(--space-4) var(--space-6); border-radius: var(--radius-sm); font-size: var(--font-size-xs); margin-bottom: var(--space-4); cursor: pointer; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"
                             onclick="app.selectEvent('${event.id}', event)">
                            ${event.title}
                        </div>
                    `).join('')}
                </div>
            `;
        } catch (e) {
            console.error('Error rendering calendar day:', e);
            return '<div style="background: var(--color-surface); min-height: 120px; padding: var(--space-8);"></div>';
        }
    }
    
    loadEvents() {
        this.renderEventsList();
    }
    
    renderEventsList() {
        try {
            const container = document.getElementById('eventsList');
            if (!container) return;
            
            const events = this.getUserEvents().sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
            
            if (events.length > 0) {
                container.innerHTML = events.map(event => this.renderEventCard(event)).join('');
            } else {
                container.innerHTML = '<p style="text-align: center; color: var(--color-text-secondary); padding: var(--space-32);">No events found</p>';
            }
        } catch (e) {
            console.error('Error rendering events list:', e);
        }
    }
    
    renderEventCard(event) {
        return `
            <div class="event-card" onclick="app.editEvent('${event.id}')">
                <div class="event-card-header">
                    <div>
                        <div class="event-card-title">${event.title}</div>
                        <div class="event-card-time">${this.formatEventTime(event)}</div>
                    </div>
                    <div class="event-card-actions">
                        <button class="btn btn--sm btn--secondary" onclick="app.editEvent('${event.id}', event)">Edit</button>
                        <button class="btn btn--sm btn--outline" onclick="app.deleteEvent('${event.id}', event)">Delete</button>
                    </div>
                </div>
                ${event.description ? `<div class="event-card-description">${event.description}</div>` : ''}
                <div class="event-card-meta">
                    ${event.location ? `<span>📍 ${event.location}</span>` : ''}
                    <span>📅 ${this.getCalendarName(event.calendarId)}</span>
                </div>
            </div>
        `;
    }
    
    loadSettings() {
        console.log('Loading settings');
    }
    
    loadAdmin() {
        console.log('Loading admin');
    }
    
    // Event Modal Methods
    openEventModal(dateString = null) {
        console.log('Opening event modal');
        try {
            const modal = document.getElementById('eventModal');
            if (modal) {
                modal.classList.remove('hidden');
                console.log('Event modal opened');
            }
        } catch (e) {
            console.error('Error opening event modal:', e);
        }
    }
    
    closeEventModal() {
        const modal = document.getElementById('eventModal');
        if (modal) modal.classList.add('hidden');
        this.selectedEvent = null;
    }
    
    editEvent(eventId) {
        console.log('Editing event:', eventId);
    }
    
    deleteEvent(eventId, event) {
        if (event) {
            event.stopPropagation();
        }
        console.log('Deleting event:', eventId);
    }
    
    saveEvent(event) {
        event.preventDefault();
        console.log('Saving event');
        this.closeEventModal();
    }
    
    selectDate(dateString) {
        this.openEventModal(dateString);
    }
    
    selectEvent(eventId, event) {
        if (event) {
            event.stopPropagation();
        }
        this.editEvent(eventId);
    }
    
    // Calendar Navigation
    previousPeriod() {
        this.currentDate.setMonth(this.currentDate.getMonth() - 1);
        this.renderCalendarHeader();
        this.renderCalendarGrid();
    }
    
    nextPeriod() {
        this.currentDate.setMonth(this.currentDate.getMonth() + 1);
        this.renderCalendarHeader();
        this.renderCalendarGrid();
    }
    
    goToToday() {
        this.currentDate = new Date();
        this.renderCalendarHeader();
        this.renderCalendarGrid();
    }
    
    setCalendarView(view) {
        this.currentCalendarView = view;
        this.renderCalendarHeader();
        this.renderCalendarGrid();
    }
    
    toggleCalendar(calendarId) {
        const calendar = this.calendars.find(c => c.id === calendarId);
        if (calendar) {
            calendar.isVisible = !calendar.isVisible;
            this.renderCalendarGrid();
        }
    }
    
    // Utility Methods
    getUserEvents() {
        if (!this.currentUser) return [];
        
        return this.events.filter(event => {
            const calendar = this.calendars.find(c => c.id === event.calendarId);
            return calendar && calendar.userId === this.currentUser.id;
        });
    }
    
    getUserCalendars() {
        if (!this.currentUser) return [];
        
        return this.calendars.filter(calendar => 
            calendar.userId === this.currentUser.id
        );
    }
    
    getEventsForDate(date) {
        try {
            const dateStr = date.toDateString();
            return this.getUserEvents().filter(event => {
                if (event.isAllDay) {
                    const eventStart = new Date(event.startTime);
                    const eventEnd = new Date(event.endTime);
                    return date >= eventStart && date <= eventEnd;
                } else {
                    const eventDate = new Date(event.startTime);
                    return eventDate.toDateString() === dateStr;
                }
            }).filter(event => {
                const calendar = this.calendars.find(c => c.id === event.calendarId);
                return calendar && calendar.isVisible;
            });
        } catch (e) {
            console.error('Error getting events for date:', e);
            return [];
        }
    }
    
    getCalendarColor(calendarId) {
        const calendar = this.calendars.find(c => c.id === calendarId);
        return calendar ? calendar.color : '#1976d2';
    }
    
    getCalendarName(calendarId) {
        const calendar = this.calendars.find(c => c.id === calendarId);
        return calendar ? calendar.name : 'Unknown';
    }
    
    formatEventTime(event) {
        try {
            const start = new Date(event.startTime);
            const end = new Date(event.endTime);
            
            if (event.isAllDay) {
                return `${this.formatDate(start)} (All day)`;
            } else {
                return `${this.formatDateTime(start)} - ${this.formatTime(end)}`;
            }
        } catch (e) {
            console.error('Error formatting event time:', e);
            return 'Invalid date';
        }
    }
    
    formatDate(date) {
        try {
            return date.toLocaleDateString();
        } catch (e) {
            return 'Invalid date';
        }
    }
    
    formatTime(date) {
        try {
            return date.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
        } catch (e) {
            return 'Invalid time';
        }
    }
    
    formatDateTime(date) {
        try {
            return `${this.formatDate(date)} ${this.formatTime(date)}`;
        } catch (e) {
            return 'Invalid date/time';
        }
    }
    
    renderEventItem(event) {
        return `
            <div class="event-item" onclick="app.editEvent('${event.id}')" style="cursor: pointer;">
                <div class="event-title">${event.title}</div>
                <div class="event-time">${this.formatEventTime(event)}</div>
            </div>
        `;
    }
    
    showToast(message, type = 'info') {
        console.log('Toast:', message, type);
        try {
            const container = document.getElementById('toastContainer');
            if (!container) return;
            
            const toast = document.createElement('div');
            toast.className = `toast ${type}`;
            toast.textContent = message;
            
            container.appendChild(toast);
            
            setTimeout(() => {
                toast.remove();
            }, 4000);
        } catch (e) {
            console.error('Error showing toast:', e);
        }
    }
    
    showLoading() {
        console.log('Showing loading');
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) overlay.classList.remove('hidden');
    }
    
    hideLoading() {
        console.log('Hiding loading');
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) overlay.classList.add('hidden');
    }
}

// Global app instance
let app;

// Authentication Functions
function handleLogin(event) {
    event.preventDefault();
    console.log('Handle login called');
    
    try {
        const username = document.getElementById('loginUsername')?.value || '';
        const password = document.getElementById('loginPassword')?.value || '';
        
        console.log('Login form data:', username, password);
        
        if (!app) {
            console.error('App not initialized');
            return;
        }
        
        app.showLoading();
        
        app.login(username, password)
            .then(user => {
                console.log('Login success callback');
                app.hideLoading();
                app.showApp();
                app.showToast(`Welcome back, ${user.firstName}!`, 'success');
            })
            .catch(error => {
                console.log('Login error callback:', error);
                app.hideLoading();
                app.showToast(error.message, 'error');
            });
    } catch (e) {
        console.error('Login handler error:', e);
        if (app) {
            app.hideLoading();
            app.showToast('Login failed', 'error');
        }
    }
}

function handleRegister(event) {
    event.preventDefault();
    console.log('Handle register called');
}

function showLogin() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const authTitle = document.getElementById('authTitle');
    
    if (loginForm) loginForm.classList.remove('hidden');
    if (registerForm) registerForm.classList.add('hidden');
    if (authTitle) authTitle.textContent = 'Welcome Back';
}

function showRegister() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const authTitle = document.getElementById('authTitle');
    
    if (loginForm) loginForm.classList.add('hidden');
    if (registerForm) registerForm.classList.remove('hidden');
    if (authTitle) authTitle.textContent = 'Create Account';
}

function showForgotPassword() {
    if (app) app.showToast('Password reset functionality coming soon!', 'info');
}

// Global Functions
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add('hidden');
}

function showView(viewName) {
    console.log('Global showView called:', viewName);
    if (app) app.showView(viewName);
}

function logout() {
    if (app) app.logout();
}

function openEventModal(dateString) {
    if (app) app.openEventModal(dateString);
}

function closeEventModal() {
    if (app) app.closeEventModal();
}

function saveEvent(event) {
    if (app) app.saveEvent(event);
}

function previousPeriod() {
    if (app) app.previousPeriod();
}

function nextPeriod() {
    if (app) app.nextPeriod();
}

function goToToday() {
    if (app) app.goToToday();
}

function setCalendarView(view) {
    if (app) app.setCalendarView(view);
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing app');
    try {
        app = new EventSyncApp();
        console.log('App initialized successfully');
    } catch (e) {
        console.error('Failed to initialize app:', e);
    }
});

// Handle clicks outside modals to close them
document.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal')) {
        event.target.classList.add('hidden');
    }
});

// Handle escape key to close modals
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        document.querySelectorAll('.modal').forEach(modal => {
            if (!modal.classList.contains('hidden')) {
                modal.classList.add('hidden');
            }
        });
    }
});
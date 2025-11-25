# NeuroTwinOS Web Application - TODO

## Core Features (MVP)

### Dashboard & Layout
- [x] Setup main layout with sidebar navigation
- [x] Implement DashboardLayout component with user profile and logout
- [x] Create navigation routes (Dashboard, Sessions, Reports, Settings)

### Real-time Dashboard (Tri-Panel)
- [x] Create Physiological Panel (HR, HRV visualization)
- [x] Create Cognitive Panel (Cognitive Load, Engagement gauges)
- [x] Create Emotional Panel (Emotion Radar chart, Intent Probabilities)
- [x] Implement video feed display with latency indicator
- [x] Create live data simulation/mock API for dashboard data
- [x] Implement real-time chart updates (using Recharts or similar)
- [x] Add Narrative Drift summary text display

### Session Management
- [x] Create Session Start/Setup page (basic UI)
- [ ] Implement Camera/Mic permission checking UI
- [x] Create Session End/Save functionality (basic)
- [x] Implement Session list view

### Final Report View
- [x] Create Report Generation page with loading state
- [x] Implement Executive Summary with Narrative-state display
- [x] Create Cognitive Narrative section with text rendering
- [x] Implement Tri-Layer Analysis (Timeline charts for HR, Cognitive Load, Engagement)
- [x] Create Fusion Engine XAI visualization (Heatmap)
- [x] Implement Actionable Insights section
- [x] Add Export to PDF functionality
- [x] Add Export to JSON functionality

### Backend API (tRPC Procedures)
- [x] Create session router with start/end procedures
- [x] Create dashboard data procedures (mock data for now)
- [x] Write Vitest tests for routers
- [ ] Create report generation procedure
- [ ] Create session list procedure
- [ ] Setup mock data generation for testing

### Database Schema
- [ ] Define Session table (session_id, user_id, start_time, end_time, data)
- [ ] Define CognitiveState table (session_id, timestamp, metrics)
- [ ] Define EmotionState table (session_id, timestamp, metrics)
- [ ] Push database migrations

### Authentication & User Management
- [ ] Verify OAuth integration is working
- [ ] Test user profile display
- [ ] Test logout functionality

### Styling & Design
- [ ] Setup dark mode theme with color palette
- [ ] Implement responsive design for mobile/tablet
- [ ] Add custom fonts (Vazirmatn for Persian, Inter for English)
- [ ] Create consistent spacing and typography system

### Testing
- [ ] Write Vitest tests for session API procedures
- [ ] Write Vitest tests for report generation logic
- [ ] Test dashboard data fetching

### Deployment & Delivery
- [ ] Create checkpoint for MVP
- [ ] Test live demo on exposed port
- [ ] Prepare documentation for investor presentation

## Phase 2 (V1) - Future Enhancements
- [ ] Digital Twin learning and adaptation
- [ ] Personal Baseline Calibration
- [ ] Multi-user session support
- [ ] Advanced analytics and insights

## Phase 3 (V2) - Future Enhancements
- [ ] Cognitive Intervention Engine
- [ ] Advanced Narrative-state modeling
- [ ] Co-pilot conversational interface

# Team Task Dashboard

## Overview
The Team Task Dashboard is a full-stack task management web application designed to facilitate team collaboration and project management. It features a Kanban-style task board, real-time updates, performance analytics, and user authentication.

## Tech Stack
- **Frontend**: React + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: PostgreSQL
- **Authentication**: JWT + bcrypt
- **Email Notifications**: Nodemailer / SendGrid
- **Real-time Communication**: Socket.io
- **Task Scheduling**: node-cron or BullMQ

## Features
### Authentication
- User registration with full name, unique username, email, and password.
- JWT access tokens and refresh tokens for secure authentication.
- Role-based access control for Admin and Member roles.
- Password reset functionality via email.

### Task Board
- Kanban columns: To Do, In Progress, In Review, Done.
- Task cards with title, description, assignees, priority, due date, labels, checklist, and attachments.
- Drag-and-drop functionality for task management.
- Filtering and sorting options for tasks.

### Email Notifications
- Immediate notifications for task assignments and comments.
- Reminders for upcoming deadlines.
- Daily and weekly digest emails for task updates.

### Performance Analytics
- Metrics for task completion rates and open tasks.
- Visual charts for tracking performance over time.
- Admin leaderboard for team performance.

### Team Visibility
- Real-time updates on team member statuses and task progress.
- Activity feed for tracking team actions.
- Focus mode to hide tasks from team view.

### Daily Report
- Standup form for daily updates on work progress and blockers.
- Admin digest for tracking report submissions.

## Getting Started
### Prerequisites
- Node.js
- PostgreSQL
- Docker (optional)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd team-task-dashboard
   ```
3. Install backend dependencies:
   ```
   cd backend
   npm install
   ```
4. Install frontend dependencies:
   ```
   cd ../frontend
   npm install
   ```

### Running the Application
- Start the backend server:
  ```
  cd backend
  npm start
  ```
- Start the frontend application:
  ```
  cd frontend
  npm start
  ```

### Docker Setup
To run the application using Docker, use the provided `docker-compose.yml` file:
```
docker-compose up
```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.
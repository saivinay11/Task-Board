# Team Task Dashboard - Backend

## Overview
The Team Task Dashboard backend is built using Node.js and Express. It serves as the API for the task management application, providing endpoints for user authentication, task management, reporting, and notifications.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- PostgreSQL (version 12 or higher)
- Prisma (for database management)

### Installation
1. Clone the repository:
   ```
   git clone https://github.com/yourusername/team-task-dashboard.git
   ```
2. Navigate to the backend directory:
   ```
   cd team-task-dashboard/backend
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Set up your environment variables by copying the example:
   ```
   cp .env.example .env
   ```
   Update the `.env` file with your database connection details and other configurations.

5. Run the Prisma migrations to set up the database:
   ```
   npx prisma migrate dev --name init
   ```

### Running the Application
To start the backend server, run:
```
npm run start
```
The server will be running on `http://localhost:5000` by default.

### API Documentation
The backend provides the following main functionalities:

- **Authentication**
  - Register a new user
  - Login
  - Password reset

- **Task Management**
  - Create, update, and delete tasks
  - Assign tasks to users
  - Manage task statuses

- **Reporting**
  - Submit daily reports
  - Retrieve reports

- **Notifications**
  - Email notifications for task assignments and deadlines

### Folder Structure
- **src/**: Contains the main application code.
  - **controllers/**: Logic for handling requests and responses.
  - **middleware/**: Custom middleware for authentication and error handling.
  - **models/**: Database models defined using Prisma.
  - **routes/**: API route definitions.
  - **services/**: Business logic and external service integrations.
  - **utils/**: Utility functions for JWT, logging, and validation.

### Testing
To run tests, use:
```
npm run test
```

### License
This project is licensed under the MIT License. See the LICENSE file for details.

### Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.
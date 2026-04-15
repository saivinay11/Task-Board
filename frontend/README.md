# Team Task Dashboard - Frontend

Welcome to the Team Task Dashboard frontend! This project is a full-stack team task management web application designed to help teams manage their tasks efficiently, similar to Trello.

## Tech Stack

- **Frontend**: React + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: PostgreSQL
- **Authentication**: JWT + bcrypt
- **Real-time Communication**: Socket.io
- **Email Notifications**: Nodemailer / SendGrid

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/team-task-dashboard.git
   ```

2. Navigate to the frontend directory:
   ```
   cd team-task-dashboard/frontend
   ```

3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application

To start the development server, run:
```
npm run dev
```

The application will be available at `http://localhost:3000`.

### Building for Production

To create a production build, run:
```
npm run build
```

The production files will be generated in the `dist` directory.

## Features

- **User Authentication**: Secure registration and login with JWT.
- **Task Management**: Create, update, and manage tasks in a Kanban-style board.
- **Real-time Updates**: Live updates on task status and comments using Socket.io.
- **Email Notifications**: Receive notifications for task assignments and deadlines.
- **Analytics Dashboard**: View performance metrics and team activity.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.

## Acknowledgments

- Inspired by Trello and other task management tools.
- Built with love by the development team.
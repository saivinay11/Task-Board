import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

// Interceptors for request and response
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API functions
export const fetchTasks = async () => {
  return await api.get('/tasks');
};

export const createTask = async (taskData) => {
  return await api.post('/tasks', taskData);
};

export const updateTask = async (taskId, taskData) => {
  return await api.put(`/tasks/${taskId}`, taskData);
};

export const deleteTask = async (taskId) => {
  return await api.delete(`/tasks/${taskId}`);
};

export const fetchBoards = async () => {
  return await api.get('/boards');
};

export const createBoard = async (boardData) => {
  return await api.post('/boards', boardData);
};

export const updateBoard = async (boardId, boardData) => {
  return await api.put(`/boards/${boardId}`, boardData);
};

export const deleteBoard = async (boardId) => {
  return await api.delete(`/boards/${boardId}`);
};
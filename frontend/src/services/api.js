import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
});

export const getEvents = () => api.get('/events');
export const getEventById = (id) => api.get(`/events/${id}`);

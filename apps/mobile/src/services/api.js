import axios from 'axios';

// For development, use localhost. In production, configure via settings.
const BASE_URL = __DEV__ ? 'http://10.0.2.2:8000' : 'https://your-api.com';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const generateVideo = (data) => api.post('/api/generate', data);
export const getJobStatus = (jobId) => api.get('/api/jobs/' + jobId);
export const createProject = (data) => api.post('/api/projects', data);
export const listProjects = () => api.get('/api/projects');
export const addCharacter = (data) => api.post('/api/characters', data);
export const generateCharacterViews = (data) => api.post('/api/character-views/generate', data);
export const addScene = (data) => api.post('/api/scenes', data);
export const uploadFile = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/api/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export default api;

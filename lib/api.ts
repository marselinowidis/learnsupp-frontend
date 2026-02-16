import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export const authAPI = {
  register: (email: string, password: string, fullName: string) =>
    api.post('/auth/register', { email, password, fullName }),
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me'),
};

export const coursesAPI = {
  getAllCourses: (search?: string, category?: string, deliveryMode?: string) =>
    api.get('/courses', {
      params: { search, category, deliveryMode },
    }),
  getCourseById: (id: string) => api.get(`/courses/${id}`),
  getLessons: (courseId: string) => api.get(`/courses/${courseId}/lessons`),
  enrollCourse: (courseId: string) => api.post(`/courses/${courseId}/enroll`),
  getEnrolledCourses: () => api.get('/courses/user/enrolled'),
};

export default api;

import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('ct_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const register = (name, email, password) =>
  API.post('/auth/register', { name, email, password }).then(r => r.data);

export const login = (email, password) =>
  API.post('/auth/login', { email, password }).then(r => r.data);

export const getMe = () => API.get('/auth/me').then(r => r.data);

export const logActivity = (data) => API.post('/activities', data).then(r => r.data);

export const getActivities = (days = 7) => API.get(`/activities?days=${days}`).then(r => r.data);

export const getStats = () => API.get('/activities/stats').then(r => r.data);

export const deleteActivity = (id) => API.delete(`/activities/${id}`).then(r => r.data);

export const getLeaderboard = () => API.get('/leaderboard').then(r => r.data);

export const EMISSION_FACTORS = {
  car_petrol: 0.21, car_diesel: 0.17, car_electric: 0.05, motorcycle: 0.11,
  bus: 0.089, train: 0.041, flight_short: 0.255, flight_long: 0.195,
  bicycle: 0, walking: 0,
  beef: 3.0, pork: 1.2, chicken: 0.7, fish: 0.6, vegetarian: 0.3, vegan: 0.15,
  electricity: 0.233, natural_gas: 0.203,
  clothing: 5.0, electronics: 70.0, online_shopping: 0.5,
};

export const ACTIVITY_OPTIONS = {
  transport: [
    { value: 'car_petrol', label: 'Car (Petrol)', unit: 'km' },
    { value: 'car_diesel', label: 'Car (Diesel)', unit: 'km' },
    { value: 'car_electric', label: 'Car (Electric)', unit: 'km' },
    { value: 'motorcycle', label: 'Motorcycle', unit: 'km' },
    { value: 'bus', label: 'Bus', unit: 'km' },
    { value: 'train', label: 'Train', unit: 'km' },
    { value: 'flight_short', label: 'Flight (Short-haul)', unit: 'km' },
    { value: 'flight_long', label: 'Flight (Long-haul)', unit: 'km' },
    { value: 'bicycle', label: 'Bicycle', unit: 'km' },
    { value: 'walking', label: 'Walking', unit: 'km' },
  ],
  food: [
    { value: 'beef', label: 'Beef meal', unit: 'meals' },
    { value: 'pork', label: 'Pork meal', unit: 'meals' },
    { value: 'chicken', label: 'Chicken meal', unit: 'meals' },
    { value: 'fish', label: 'Fish meal', unit: 'meals' },
    { value: 'vegetarian', label: 'Vegetarian meal', unit: 'meals' },
    { value: 'vegan', label: 'Vegan meal', unit: 'meals' },
  ],
  energy: [
    { value: 'electricity', label: 'Electricity', unit: 'kWh' },
    { value: 'natural_gas', label: 'Natural Gas', unit: 'kWh' },
  ],
  shopping: [
    { value: 'clothing', label: 'Clothing item', unit: 'items' },
    { value: 'electronics', label: 'Electronics item', unit: 'items' },
    { value: 'online_shopping', label: 'Online order', unit: 'orders' },
  ],
};

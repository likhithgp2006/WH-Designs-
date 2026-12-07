import axios from 'axios';

// Base API URL with environment variable support
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// In-memory auth token only (never persisted to localStorage so refresh always requires password)
let inMemoryAuthToken = null;

export const setAuthToken = (token) => {
  inMemoryAuthToken = token || null;
  if (inMemoryAuthToken) {
    api.defaults.headers.common.Authorization = `Bearer ${inMemoryAuthToken}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
};

// Interceptor to attach in-memory JWT token only
api.interceptors.request.use(
  (config) => {
    if (inMemoryAuthToken) {
      config.headers.Authorization = `Bearer ${inMemoryAuthToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Clean empty designs list (all demo values removed) - Populates directly from your database
export const fallbackDesigns = [];

// Local persistent storage helper for custom designs added by admin
export const getLocalDesigns = () => {
  try {
    const raw = localStorage.getItem('wh_custom_designs');
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

export const saveLocalDesign = (design) => {
  try {
    const current = getLocalDesigns();
    const existingIndex = current.findIndex((d) => d._id === design._id);
    if (existingIndex >= 0) {
      current[existingIndex] = { ...current[existingIndex], ...design, updatedAt: new Date().toISOString() };
    } else {
      current.unshift({
        ...design,
        _id: design._id || `design-custom-${Date.now()}`,
        createdAt: new Date().toISOString(),
      });
    }
    localStorage.setItem('wh_custom_designs', JSON.stringify(current));
    return current;
  } catch (e) {
    console.warn('[LocalDesigns] Save warning:', e.message);
    return [];
  }
};

export const deleteLocalDesign = (id) => {
  try {
    const current = getLocalDesigns();
    const filtered = current.filter((d) => d._id !== id);
    localStorage.setItem('wh_custom_designs', JSON.stringify(filtered));
    return filtered;
  } catch (e) {
    return [];
  }
};

// Official WH Designs Team members
export const fallbackTeam = [
  {
    _id: 'team-1',
    name: 'Bisaj Gowda L',
    role: 'Manager',
    position: 'manager',
    photoUrl: '/assets/team/manager.jpg',
    bio: 'Handles client requirements, project planning, team coordination, and business operations. Ensures smooth execution and timely delivery of bus body graphic design projects.',
    phone: '',
    email: 'witcherdesigne@gmail.com',
    languages: ['English'],
    socialLinks: {
      instagram: 'https://www.instagram.com/bisaj_gowda18___',
    },
    order: 1,
  },
  {
    _id: 'team-2',
    name: 'Anoop',
    role: 'Head Designer',
    position: 'head-designer',
    photoUrl: '/assets/team/designer2.jpg',
    bio: 'Specializes in creative bus body graphic designing. Creates attractive vehicle wraps, custom graphics, branding layouts, and eye-catching designs that give buses a unique appearance.',
    phone: '7975841156',
    email: 'witcherdesigne@gmail.com',
    languages: ['Kannada', 'Hindi'],
    socialLinks: {
      instagram: 'https://www.instagram.com/itz_anoop_ca',
    },
    order: 2,
  },
  {
    _id: 'team-3',
    name: 'Ayush Chinchu',
    role: 'Co-Ordinator',
    position: 'assistant-designer',
    photoUrl: '/assets/team/designer1.jpg',
    bio: 'Coordinates client requirements, project schedules, and design execution across bus exterior graphics, vehicle wraps, and branding layouts.',
    phone: '7975570965',
    email: 'witcherdesigne@gmail.com',
    languages: ['Tamil', 'Malayalam'],
    socialLinks: {
      instagram: 'https://www.instagram.com/__ayushhhh___289',
    },
    order: 3,
  },
];

export default api;

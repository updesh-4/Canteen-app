import axios from 'axios';
import { Snack, Student, Order, CreateStudentData, CreateSnackData, CreateOrderData } from '../types';

const api = axios.create({
  baseURL: '/api',
});

// LocalStorage helpers
const RECENT_ORDERS_KEY = 'canteen_recent_orders';

const saveToLocalStorage = (key: string, data: any): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

const getFromLocalStorage = <T,>(key: string): T | null => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return null;
  }
};

// Snacks API
export const snacksApi = {
  getAll: async (): Promise<Snack[]> => {
    const response = await api.get<Snack[]>('/snacks');
    return response.data;
  },

  create: async (data: CreateSnackData): Promise<Snack> => {
    const newSnack = {
      ...data,
      ordersCount: 0,
    };
    const response = await api.post<Snack>('/snacks', newSnack);
    return response.data;
  },

  updateOrdersCount: async (snackId: string, increment: number): Promise<void> => {
    const snacks = await snacksApi.getAll();
    const snack = snacks.find(s => s.id === snackId);
    if (snack) {
      await api.patch(`/snacks/${snackId}`, {
        ordersCount: snack.ordersCount + increment
      });
    }
  }
};

// Students API
export const studentsApi = {
  getAll: async (): Promise<Student[]> => {
    const response = await api.get<Student[]>('/students');
    return response.data;
  },

  getById: async (id: string): Promise<Student> => {
    const response = await api.get<Student>(`/students/${id}`);
    return response.data;
  },

  create: async (data: CreateStudentData): Promise<Student> => {
    const initials = data.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
    const timestamp = Date.now().toString().slice(-6);
    const referralCode = `${initials}${timestamp}`;

    const newStudent: Omit<Student, 'id'> = {
      name: data.name,
      referralCode,
      totalSpent: 0,
    };

    const response = await api.post<Student>('/students', newStudent);
    return response.data;
  },

  updateTotalSpent: async (studentId: string, amount: number): Promise<void> => {
    const student = await studentsApi.getById(studentId);
    await api.patch(`/students/${studentId}`, {
      totalSpent: student.totalSpent + amount
    });
  }
};

// Orders API
export const ordersApi = {
  getAll: async (): Promise<Order[]> => {
    const response = await api.get<Order[]>('/orders');
    return response.data;
  },

  getByStudentId: async (studentId: string): Promise<Order[]> => {
    const response = await api.get<Order[]>(`/orders?studentId=${studentId}`);
    return response.data;
  },

  create: async (data: CreateOrderData): Promise<Order> => {
    const newOrder = {
      ...data,
      timestamp: new Date().toISOString(),
    };

    const response = await api.post<Order>('/orders', newOrder);

    // Update student's total spent
    await studentsApi.updateTotalSpent(data.studentId, data.payableAmount);

    // Update snack's orders count
    await snacksApi.updateOrdersCount(data.snackId, data.quantity);

    // Save to localStorage for persistence
    const recentOrders = getFromLocalStorage<Order[]>(RECENT_ORDERS_KEY) || [];
    const updatedOrders = [response.data, ...recentOrders].slice(0, 10);
    saveToLocalStorage(RECENT_ORDERS_KEY, updatedOrders);

    return response.data;
  }
};

// LocalStorage API for recent orders
export const localStorageApi = {
  getRecentOrders: (): Order[] => {
    return getFromLocalStorage<Order[]>(RECENT_ORDERS_KEY) || [];
  },

  clearRecentOrders: (): void => {
    saveToLocalStorage(RECENT_ORDERS_KEY, []);
  }
};

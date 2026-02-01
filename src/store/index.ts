import { create } from 'zustand';
import { Student, Snack } from '../types';

interface AppState {
  selectedStudent: Student | null;
  selectedSnack: Snack | null;
  isOrderModalOpen: boolean;
  setSelectedStudent: (student: Student | null) => void;
  setSelectedSnack: (snack: Snack | null) => void;
  openOrderModal: (snack?: Snack) => void;
  closeOrderModal: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  selectedStudent: null,
  selectedSnack: null,
  isOrderModalOpen: false,
  setSelectedStudent: (student) => set({ selectedStudent: student }),
  setSelectedSnack: (snack) => set({ selectedSnack: snack }),
  openOrderModal: (snack) => set({ selectedSnack: snack || null, isOrderModalOpen: true }),
  closeOrderModal: () => set({ isOrderModalOpen: false, selectedSnack: null }),
}));

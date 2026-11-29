import { create } from 'zustand';

export type ToastTone = 'success' | 'error' | 'info';

export interface ToastItem {
  id: number;
  message: string;
  tone: ToastTone;
}

interface ToastStore {
  toasts: ToastItem[];
  push: (message: string, tone?: ToastTone) => number;
  dismiss: (id: number) => void;
  clear: () => void;
}

let nextId = 1;

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  push: (message, tone = 'info') => {
    const id = nextId;
    nextId += 1;
    set((state) => {
      const withoutDuplicate = state.toasts.filter((t) => t.message !== message);
      return {
        toasts: [...withoutDuplicate, { id, message, tone }].slice(-3),
      };
    });
    return id;
  },
  dismiss: (id) => {
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
  },
  clear: () => set({ toasts: [] }),
}));

export const toast = {
  success(message: string): number {
    return useToastStore.getState().push(message, 'success');
  },
  error(message: string): number {
    return useToastStore.getState().push(message, 'error');
  },
  info(message: string): number {
    return useToastStore.getState().push(message, 'info');
  },
};

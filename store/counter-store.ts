import { create } from "zustand"
import { persist } from "zustand/middleware"

// Определяем тип для нашего хранилища
interface CounterState {
  count: number
  increment: () => void
  decrement: () => void
  reset: () => void
}

// Создаем хранилище с использованием middleware persist для сохранения в localStorage
export const useCounterStore = create<CounterState>()(
  persist(
    (set) => ({
      count: 0,
      increment: () => set((state) => ({ count: state.count + 1 })),
      decrement: () => set((state) => ({ count: state.count - 1 })),
      reset: () => set({ count: 0 }),
    }),
    {
      name: "counter-storage", // уникальное имя для localStorage
    },
  ),
)

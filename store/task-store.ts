import { create } from "zustand"

// Определяем типы
interface Task {
  id: number
  text: string
  completed: boolean
}

interface TaskState {
  tasks: Task[]
  addTask: (text: string) => void
  removeTask: (id: number) => void
  toggleTask: (id: number) => void
}

// Создаем хранилище для задач
export const useTaskStore = create<TaskState>((set) => ({
  tasks: [
    { id: 1, text: "Изучить Zustand", completed: false },
    { id: 2, text: "Создать пример приложения", completed: false },
  ],

  addTask: (text: string) =>
    set((state) => ({
      tasks: [
        ...state.tasks,
        {
          id: Math.max(0, ...state.tasks.map((t) => t.id)) + 1,
          text,
          completed: false,
        },
      ],
    })),

  removeTask: (id: number) =>
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    })),

  toggleTask: (id: number) =>
    set((state) => ({
      tasks: state.tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
    })),
}))

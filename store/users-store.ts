import { create } from "zustand"

// Определяем типы
interface User {
  id: number
  name: string
  email: string
}

interface UsersState {
  users: User[]
  loading: boolean
  error: string | null

  // Методы для работы с API
  fetchUsers: () => Promise<void>
  addUser: (user: Omit<User, "id">) => Promise<void>
  updateUser: (id: number, userData: Partial<User>) => Promise<void>
  deleteUser: (id: number) => Promise<void>
}

// Создаем хранилище с асинхронными методами
export const useUsersStore = create<UsersState>((set, get) => ({
  // Начальное состояние
  users: [],
  loading: false,
  error: null,

  // Метод для загрузки пользователей
  fetchUsers: async () => {
    try {
      set({ loading: true, error: null })

      // Выполняем запрос к API
      const response = await fetch("https://jsonplaceholder.typicode.com/users")

      if (!response.ok) {
        throw new Error("Не удалось загрузить пользователей")
      }

      const users = await response.json()

      // Обновляем состояние с полученными данными
      set({ users, loading: false })
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Неизвестная ошибка", loading: false })
    }
  },

  // Метод для добавления пользователя
  addUser: async (userData) => {
    try {
      set({ loading: true, error: null })

      const response = await fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      })

      if (!response.ok) {
        throw new Error("Не удалось добавить пользователя")
      }

      const newUser = await response.json()

      // Обновляем состояние, добавляя нового пользователя
      set((state) => ({
        users: [...state.users, newUser],
        loading: false,
      }))
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Неизвестная ошибка", loading: false })
    }
  },

  // Метод для обновления пользователя
  updateUser: async (id, userData) => {
    try {
      set({ loading: true, error: null })

      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      })

      if (!response.ok) {
        throw new Error("Не удалось обновить пользователя")
      }

      const updatedUser = await response.json()

      // Обновляем состояние, заменяя данные пользователя
      set((state) => ({
        users: state.users.map((user) => (user.id === id ? { ...user, ...updatedUser } : user)),
        loading: false,
      }))
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Неизвестная ошибка", loading: false })
    }
  },

  // Метод для удаления пользователя
  deleteUser: async (id) => {
    try {
      set({ loading: true, error: null })

      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        throw new Error("Не удалось удалить пользователя")
      }

      // Обновляем состояние, удаляя пользователя
      set((state) => ({
        users: state.users.filter((user) => user.id !== id),
        loading: false,
      }))
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Неизвестная ошибка", loading: false })
    }
  },
}))

// Инициализируем загрузку данных сразу после создания хранилища
// Это выполнится только на клиенте
if (typeof window !== "undefined") {
  useUsersStore.getState().fetchUsers()
}

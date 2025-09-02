"use client";

import Link from "next/link";
import Counter from "@/components/counter";
import TaskList from "@/components/task-list";
import UsersList from "@/components/users-list";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold dark:text-white">
              Демонстрация Zustand
            </h1>
          </div>
          <p className="text-gray-600 mt-2 dark:text-gray-300">
            Простые примеры использования библиотеки управления состоянием
            Zustand
          </p>
        </header>

        <Tabs defaultValue="examples">
          <TabsList className="mb-4">
            <TabsTrigger value="examples">Примеры</TabsTrigger>
            <TabsTrigger value="async">Асинхронные операции</TabsTrigger>
            <TabsTrigger value="explanation">Объяснение</TabsTrigger>
          </TabsList>

          <TabsContent value="examples">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="dark:bg-slate-800 dark:text-white">
                <CardHeader>
                  <CardTitle>Пример 1: Счетчик</CardTitle>
                  <CardDescription className="dark:text-gray-300">
                    Базовый пример использования Zustand
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Counter />
                </CardContent>
              </Card>

              <Card className="dark:bg-slate-800 dark:text-white">
                <CardHeader>
                  <CardTitle>Пример 2: Список задач</CardTitle>
                  <CardDescription className="dark:text-gray-300">
                    Более сложный пример с массивом объектов
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <TaskList />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="async">
            <div className="grid grid-cols-1 gap-6">
              <UsersList />
            </div>
          </TabsContent>

          <TabsContent value="explanation">
            <Card className="dark:bg-slate-800 dark:text-white">
              <CardHeader>
                <CardTitle>Как работает Zustand</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Zustand - это минималистичная библиотека управления состоянием
                  для React, которая использует подход на основе хуков.
                </p>

                <h3 className="text-lg font-semibold mt-4 dark:text-white">
                  Основные преимущества Zustand:
                </h3>
                <ul className="list-disc pl-5 space-y-1 dark:text-gray-300">
                  <li>Простой и понятный API</li>
                  <li>Минимальный бойлерплейт</li>
                  <li>Не требует провайдеров (в отличие от Redux)</li>
                  <li>Поддерживает TypeScript</li>
                  <li>Имеет небольшой размер (~1KB)</li>
                </ul>

                <h3 className="text-lg font-semibold mt-4 dark:text-white">
                  Как создать хранилище:
                </h3>
                <pre className="bg-gray-100 p-3 rounded dark:bg-slate-700 dark:text-gray-300 overflow-x-auto">
                  {`import { create } from 'zustand'

// Создание хранилища
const useStore = create((set) => ({
  // Начальное состояние
  count: 0,
  
  // Методы для изменения состояния
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
}))`}
                </pre>

                <h3 className="text-lg font-semibold mt-4 dark:text-white">
                  Как использовать хранилище в компонентах:
                </h3>
                <pre className="bg-gray-100 p-3 rounded dark:bg-slate-700 dark:text-gray-300 overflow-x-auto">
                  {`function Counter() {
  // Используем хук для доступа к состоянию и методам
  const { count, increment, decrement } = useStore()
  
  return (
    <div>
      <p>Счетчик: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  )
}`}
                </pre>

                <h3 className="text-lg font-semibold mt-4 dark:text-white">
                  Асинхронные операции в Zustand:
                </h3>
                <pre className="bg-gray-100 p-3 rounded dark:bg-slate-700 dark:text-gray-300 overflow-x-auto">
                  {`// Создание хранилища с асинхронными методами
const useStore = create((set) => ({
  users: [],
  loading: false,
  error: null,
  
  // Асинхронный метод
  fetchUsers: async () => {
    try {
      set({ loading: true })
      const response = await fetch('https://api.example.com/users')
      const users = await response.json()
      set({ users, loading: false })
    } catch (error) {
      set({ error: error.message, loading: false })
    }
  }
}))`}
                </pre>

                <p className="mt-4">
                  В этом проекте мы создали четыре хранилища:
                </p>
                <ul className="list-disc pl-5 space-y-1 dark:text-gray-300">
                  <li>
                    <code>counter-store.ts</code> - простой счетчик
                  </li>
                  <li>
                    <code>task-store.ts</code> - список задач с возможностью
                    добавления и удаления
                  </li>
                  <li>
                    <code>users-store.ts</code> - асинхронная загрузка данных с
                    API
                  </li>
                </ul>

                <Link
                  href="https://github.com/pmndrs/zustand"
                  target="_blank"
                  className="text-blue-500 hover:underline block mt-4 dark:text-blue-400"
                >
                  Официальная документация Zustand
                </Link>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

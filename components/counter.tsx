"use client"

import { useCounterStore } from "@/store/counter-store"
import { Button } from "@/components/ui/button"

export default function Counter() {
  // Получаем состояние и методы из хранилища
  const { count, increment, decrement, reset } = useCounterStore()

  return (
    <div className="space-y-4">
      <div className="text-center p-4 bg-gray-100 rounded-lg dark:bg-slate-700">
        <span className="text-4xl font-bold">{count}</span>
      </div>

      <div className="flex justify-center gap-2">
        <Button onClick={decrement} variant="outline">
          -
        </Button>
        <Button onClick={increment}>+</Button>
      </div>

      <div className="text-center">
        <Button onClick={reset} variant="ghost" size="sm">
          Сбросить
        </Button>
      </div>

      <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
        <p>Это значение сохраняется в localStorage</p>
        <p>Попробуйте обновить страницу!</p>
      </div>
    </div>
  )
}

"use client"

import type React from "react"

import { useState } from "react"
import { useTaskStore } from "@/store/task-store"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { X } from "lucide-react"

export default function TaskList() {
  const { tasks, addTask, removeTask, toggleTask } = useTaskStore()
  const [newTaskText, setNewTaskText] = useState("")

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault()
    if (newTaskText.trim()) {
      addTask(newTaskText.trim())
      setNewTaskText("")
    }
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleAddTask} className="flex gap-2">
        <Input
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          placeholder="Новая задача..."
          className="flex-1"
        />
        <Button type="submit">Добавить</Button>
      </form>

      <div className="space-y-2">
        {tasks.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400">Нет задач</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-md dark:bg-slate-700"
            >
              <div className="flex items-center gap-2">
                <Checkbox checked={task.completed} onCheckedChange={() => toggleTask(task.id)} id={`task-${task.id}`} />
                <label
                  htmlFor={`task-${task.id}`}
                  className={`${task.completed ? "line-through text-gray-500 dark:text-gray-400" : ""}`}
                >
                  {task.text}
                </label>
              </div>
              <Button variant="ghost" size="sm" onClick={() => removeTask(task.id)} className="h-8 w-8 p-0">
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

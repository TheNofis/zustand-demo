"use client"

import { useEffect } from "react"
import { useUsersStore } from "@/store/users-store"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, RefreshCw, Trash } from "lucide-react"

export default function UsersList() {
  const { users, loading, error, fetchUsers, deleteUser } = useUsersStore()

  // Можно использовать useEffect для загрузки данных при монтировании компонента
  // вместо автоматической загрузки в store
  useEffect(() => {
    // Если пользователей еще нет, загружаем их
    if (users.length === 0 && !loading) {
      fetchUsers()
    }
  }, [users.length, loading, fetchUsers])

  return (
    <Card className="dark:bg-slate-800 dark:text-white">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Список пользователей</CardTitle>
        <Button
          variant="outline"
          size="sm"
          onClick={() => fetchUsers()}
          disabled={loading}
          className="dark:text-white dark:border-gray-700"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <RefreshCw className="h-4 w-4 mr-2" />}
          Обновить
        </Button>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="bg-red-100 text-red-800 p-3 rounded-md mb-4 dark:bg-red-900/30 dark:text-red-300">
            {error}
          </div>
        )}

        {loading && users.length === 0 ? (
          <div className="flex justify-center items-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
          </div>
        ) : (
          <div className="space-y-2">
            {users.length === 0 ? (
              <p className="text-center text-gray-500 dark:text-gray-400 py-4">Нет пользователей</p>
            ) : (
              users.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-md dark:bg-slate-700"
                >
                  <div>
                    <div className="font-medium">{user.name}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{user.email}</div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteUser(user.id)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-100 dark:hover:bg-red-900/30"
                  >
                    <Trash className="h-4 w-4" />
                  </Button>
                </div>
              ))
            )}
          </div>
        )}

        <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
          <p>Данные загружаются с JSONPlaceholder API</p>
          <p>Обратите внимание: изменения не сохраняются на сервере</p>
        </div>
      </CardContent>
    </Card>
  )
}


import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const usePlanner = create(
  persist(
    (set) => ({
      tasks: [],

      addTasks: (payload) => set((state) => ({
        tasks: [...state.tasks, payload]
      })),

      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== id)
      })),

      updateTask: (id, status) => set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === id
            ? { ...task, status: status }
            : task
        )
      }))

    }),
    {
      name: 'planner'
    }
  )
)

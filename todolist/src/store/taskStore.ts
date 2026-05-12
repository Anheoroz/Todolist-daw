import { create } from "zustand";
import { devtools } from "zustand/middleware";

export type task = {
        id: number;
        name: string;
        description: string;
        dueDate: string;

}

type TaskStore = {
        tasks: task[];
    setTasks: (tasks: task[]) => void;
        removeTask: (task: task) => void;
        addTask: (task: task) => void;
};

export const useTaskStore = create<TaskStore>()(devtools(
    (set) => ({
        tasks: [],
        setTasks: (tasks) => set({ tasks }),
        removeTask: (task) => set((state) => ({tasks: state.tasks.filter((t) => t.id !== task.id)})),
        addTask: (task) => set((state) => ({tasks: [...state.tasks, task]})),
    }),
    { name: 'task-store' }
));


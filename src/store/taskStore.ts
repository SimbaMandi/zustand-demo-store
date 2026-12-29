import { create } from "zustand";

type TaskItem = { id: number; name: string };

type TaskState = {
  tasks: TaskItem[];
  addTask: (task: TaskItem) => void;
  deleteTask: (taskId: number) => void;
};

const initialTasks: TaskItem[] = [
  { id: 1, name: "Write project brief" },
  { id: 2, name: "Review pull request" },
  { id: 3, name: "Send invoice" },
];

export const useTaskStore = create<TaskState>()((set) => ({
  tasks: initialTasks,
  addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
  deleteTask: (taskId) =>
    set((state) => ({ tasks: state.tasks.filter((task) => task.id !== taskId) })),
}));
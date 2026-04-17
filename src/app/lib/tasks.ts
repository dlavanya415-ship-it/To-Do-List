
'use server';

export type Task = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
};

// Simple in-memory storage for demonstration. 
// In a real app, this would use a database.
let tasks: Task[] = [];

export async function getTasks(): Promise<Task[]> {
  // Sort by creation date descending
  return [...tasks].sort((a, b) => b.createdAt - a.createdAt);
}

export async function addTask(text: string): Promise<Task> {
  const newTask: Task = {
    id: Math.random().toString(36).substring(7),
    text,
    completed: false,
    createdAt: Date.now(),
  };
  tasks.push(newTask);
  return newTask;
}

export async function toggleTask(id: string): Promise<Task | null> {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.completed = !task.completed;
    return task;
  }
  return null;
}

export async function deleteTask(id: string): Promise<boolean> {
  const initialLength = tasks.length;
  tasks = tasks.filter((t) => t.id !== id);
  return tasks.length < initialLength;
}

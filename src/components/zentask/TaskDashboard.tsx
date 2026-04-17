
"use client"

import React, { useState, useEffect } from 'react';
import { Plus, CheckCircle2, ListTodo, CircleAlert } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { TaskItem } from './TaskItem';
import { BreakdownDialog } from './BreakdownDialog';
import { getTasks, addTask, toggleTask, deleteTask, type Task } from '@/app/lib/tasks';

export function TaskDashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskText, setNewTaskText] = useState('');
  const [taskToBreak, setTaskToBreak] = useState<string | null>(null);
  const [isMounting, setIsMounting] = useState(true);

  useEffect(() => {
    async function init() {
      const initialTasks = await getTasks();
      setTasks(initialTasks);
      setIsMounting(false);
    }
    init();
  }, []);

  const handleAddTask = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newTaskText.trim()) return;

    const task = await addTask(newTaskText);
    setTasks(prev => [task, ...prev]);
    setNewTaskText('');
  };

  const handleToggle = async (id: string) => {
    const updated = await toggleTask(id);
    if (updated) {
      setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: updated.completed } : t));
    }
  };

  const handleDelete = async (id: string) => {
    const success = await deleteTask(id);
    if (success) {
      setTasks(prev => prev.filter(t => t.id !== id));
    }
  };

  const handleAddSubtasks = async (subtasks: string[]) => {
    for (const sub of subtasks) {
      const task = await addTask(sub);
      setTasks(prev => [task, ...prev]);
    }
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progress = tasks.length === 0 ? 0 : (completedCount / tasks.length) * 100;

  if (isMounting) return null;

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-12 flex flex-col gap-8">
      {/* Header & Stats */}
      <header className="flex flex-col gap-6 text-center">
        <div className="space-y-2">
          <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-br from-white to-white/60 bg-clip-text text-transparent">
            To Do List
          </h1>
          <p className="text-muted-foreground font-medium">Clarity and focus in every action.</p>
        </div>

        <div className="glass-card p-6 rounded-2xl flex flex-col gap-4">
          <div className="flex justify-between items-end">
            <div className="text-left">
              <span className="text-3xl font-bold text-primary">{completedCount}</span>
              <span className="text-muted-foreground font-medium"> / {tasks.length} tasks</span>
            </div>
            <div className="text-right text-sm font-medium text-accent">
              {Math.round(progress)}% Completed
            </div>
          </div>
          <Progress value={progress} className="h-3 bg-secondary" />
        </div>
      </header>

      {/* Input Section */}
      <form onSubmit={handleAddTask} className="flex gap-3">
        <Input
          placeholder="What needs to be done?"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          className="h-14 px-6 text-lg rounded-2xl glass-card border-none focus-visible:ring-primary shadow-lg"
        />
        <Button 
          type="submit" 
          size="icon" 
          disabled={!newTaskText.trim()}
          className="h-14 w-14 rounded-2xl bg-primary hover:bg-primary/90 shadow-lg shrink-0"
        >
          <Plus className="h-7 w-7" />
        </Button>
      </form>

      {/* List Section */}
      <main className="space-y-3">
        {tasks.length > 0 ? (
          tasks.map(task => (
            <TaskItem 
              key={task.id} 
              task={task} 
              onToggle={handleToggle} 
              onDelete={handleDelete}
              onBreakdown={(t) => setTaskToBreak(t)}
            />
          ))
        ) : (
          <div className="py-20 flex flex-col items-center justify-center gap-4 text-muted-foreground animate-pulse">
            <ListTodo className="h-16 w-16 opacity-20" />
            <p className="font-medium">No tasks yet. Start with your first thought.</p>
          </div>
        )}
      </main>

      <BreakdownDialog 
        taskToBreak={taskToBreak} 
        onClose={() => setTaskToBreak(null)}
        onAddSubtasks={handleAddSubtasks}
      />

      <footer className="mt-8 text-center text-xs text-muted-foreground/40 font-medium">
        Built for deep focus. All tasks saved locally.
      </footer>
    </div>
  );
}


"use client"

import React from 'react';
import { Check, Trash2, Wand2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import type { Task } from '@/app/lib/tasks';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onBreakdown: (task: string) => void;
}

export function TaskItem({ task, onToggle, onDelete, onBreakdown }: TaskItemProps) {
  return (
    <div className={cn(
      "group flex items-center gap-3 p-4 rounded-xl glass-card transition-all duration-300 hover:scale-[1.01] task-enter",
      task.completed && "opacity-75"
    )}>
      <Checkbox
        checked={task.completed}
        onCheckedChange={() => onToggle(task.id)}
        className="h-6 w-6 border-2 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
      />
      
      <span className={cn(
        "flex-1 text-base font-medium transition-all duration-300",
        task.completed ? "task-complete" : "text-foreground"
      )}>
        {task.text}
      </span>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {!task.completed && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onBreakdown(task.text)}
            className="h-9 w-9 text-accent hover:text-accent hover:bg-accent/10"
            title="Break down with AI"
          >
            <Wand2 className="h-5 w-5" />
          </Button>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(task.id)}
          className="h-9 w-9 text-destructive hover:text-destructive hover:bg-destructive/10"
        >
          <Trash2 className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}


"use client"

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, Plus, Wand2 } from "lucide-react";
import { smartTaskBreakdown } from '@/ai/flows/smart-task-breakdown';

interface BreakdownDialogProps {
  taskToBreak: string | null;
  onClose: () => void;
  onAddSubtasks: (subtasks: string[]) => void;
}

export function BreakdownDialog({ taskToBreak, onClose, onAddSubtasks }: BreakdownDialogProps) {
  const [loading, setLoading] = useState(false);
  const [subtasks, setSubtasks] = useState<string[]>([]);

  const handleBreakdown = async () => {
    if (!taskToBreak) return;
    setLoading(true);
    try {
      const result = await smartTaskBreakdown({ task: taskToBreak });
      setSubtasks(result.subTasks);
    } catch (error) {
      console.error("AI breakdown failed", error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    if (taskToBreak) {
      handleBreakdown();
    } else {
      setSubtasks([]);
    }
  }, [taskToBreak]);

  return (
    <Dialog open={!!taskToBreak} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px] glass-card border-border/50">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-primary font-headline">
            <Wand2 className="h-5 w-5" />
            AI Breakdown
          </DialogTitle>
          <DialogDescription className="text-muted-foreground pt-2 italic">
            &quot;{taskToBreak}&quot;
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-3 max-h-[40vh] overflow-y-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-10 gap-3 text-muted-foreground">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <p>Analyzing and breaking down...</p>
            </div>
          ) : (
            subtasks.map((sub, i) => (
              <div key={i} className="p-3 bg-secondary/50 rounded-lg text-sm border border-border/50">
                {sub}
              </div>
            ))
          )}
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="ghost" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          {subtasks.length > 0 && (
            <Button 
              className="bg-primary hover:bg-primary/90" 
              onClick={() => {
                onAddSubtasks(subtasks);
                onClose();
              }}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add all as tasks
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

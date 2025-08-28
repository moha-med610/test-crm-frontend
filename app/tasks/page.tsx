"use client";

import { useState } from "react";
import { tasks as initial } from "@/lib/mock";
import { Checkbox } from "@/components/ui/checkbox";

export default function TasksPage() {
  const [items, setItems] = useState(initial);
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Tasks</h2>
      <ul className="space-y-2">
        {items.map((t) => (
          <li key={t.id} className="flex items-center gap-3 rounded-md border bg-card p-3">
            <Checkbox
              checked={t.completed}
              onCheckedChange={(v) => setItems((prev) => prev.map((x) => (x.id === t.id ? { ...x, completed: Boolean(v) } : x)))}
            />
            <div className="flex-1">
              <div className="font-medium text-sm line-clamp-1 {t.completed ? 'line-through text-muted-foreground' : ''}">{t.title}</div>
              {t.dueDate && <div className="text-xs text-muted-foreground">Due {new Date(t.dueDate).toLocaleDateString()}</div>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}



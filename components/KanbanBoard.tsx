"use client";

import { useState } from "react";
import { DndContext, DragEndEvent, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { leads as defaultLeads } from "@/lib/mock";
import { LeadStatus } from "@/types";

type KanbanItem = typeof defaultLeads[number];

const columns: LeadStatus[] = ["New", "In Progress", "Won", "Lost"];

export function KanbanBoard() {
  const [items, setItems] = useState<Record<LeadStatus, KanbanItem[]>>({
    "New": defaultLeads.filter((l) => l.status === "New"),
    "In Progress": defaultLeads.filter((l) => l.status === "In Progress"),
    "Won": defaultLeads.filter((l) => l.status === "Won"),
    "Lost": defaultLeads.filter((l) => l.status === "Lost"),
  });

  const sensors = useSensors(useSensor(PointerSensor));

  function onDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || !active.data.current) return;
    const from = active.data.current.column as LeadStatus;
    const to = over.data.current?.column as LeadStatus | undefined;
    if (!to || to === from) return;
    const moved = items[from].find((i) => i.id === active.id);
    if (!moved) return;
    setItems((prev) => ({
      ...prev,
      [from]: prev[from].filter((i) => i.id !== active.id),
      [to]: [{ ...moved, status: to }, ...prev[to]],
    }));
  }

  return (
    <DndContext sensors={sensors} onDragEnd={onDragEnd}>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {columns.map((col) => (
          <Card key={col} className="bg-muted/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">{col}</CardTitle>
            </CardHeader>
            <CardContent>
              <SortableContext items={items[col].map((i) => i.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-3">
                  {items[col].map((item) => (
                    <DraggableCard key={item.id} id={item.id} column={col} title={item.title} subtitle={item.company} value={item.value} />
                  ))}
                </div>
              </SortableContext>
            </CardContent>
          </Card>
        ))}
      </div>
    </DndContext>
  );
}

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

function DraggableCard({ id, column, title, subtitle, value }: { id: string; column: LeadStatus; title: string; subtitle: string; value: number }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id, data: { column } });
  const style = { transform: CSS.Transform.toString(transform), transition } as React.CSSProperties;
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="rounded-md border bg-card p-3 shadow-sm cursor-grab active:cursor-grabbing">
      <div className="font-medium text-sm">{title}</div>
      <div className="text-xs text-muted-foreground">{subtitle}</div>
      <div className="text-xs mt-1">${value.toLocaleString()}</div>
    </div>
  );
}



"use client";

import { useMemo, useState } from "react";
import { deals as initial } from "@/lib/mock";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Deal } from "@/types";

export default function DealsPage() {
  const [stage, setStage] = useState<string>("All");
  const [sort, setSort] = useState<string>("createdAt-desc");

  const filtered = useMemo(() => {
    let arr: Deal[] = initial.slice();
    if (stage !== "All") arr = arr.filter((d) => d.stage === stage);
    const [key, dir] = sort.split("-") as ["createdAt" | "amount", "asc" | "desc"];
    arr.sort((a, b) => {
      let aVal: number;
      let bVal: number;
      if (key === "amount") {
        aVal = a.amount;
        bVal = b.amount;
      } else {
        aVal = new Date(a.createdAt).getTime();
        bVal = new Date(b.createdAt).getTime();
      }
      const order = aVal === bVal ? 0 : aVal > bVal ? 1 : -1;
      return dir === "desc" ? -order : order;
    });
    return arr;
  }, [stage, sort]);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Select value={stage} onValueChange={setStage}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Stage" />
          </SelectTrigger>
          <SelectContent>
            {(["All", "Prospecting", "Negotiation", "Closed Won", "Closed Lost"] as const).map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={sort} onValueChange={setSort}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="createdAt-desc">Newest</SelectItem>
            <SelectItem value="createdAt-asc">Oldest</SelectItem>
            <SelectItem value="amount-desc">Amount (high)</SelectItem>
            <SelectItem value="amount-asc">Amount (low)</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Stage</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((d) => (
              <TableRow key={d.id}>
                <TableCell>{d.name}</TableCell>
                <TableCell>{d.stage}</TableCell>
                <TableCell className="text-muted-foreground">{d.owner}</TableCell>
                <TableCell>{new Date(d.createdAt).toLocaleDateString()}</TableCell>
                <TableCell className="text-right">${d.amount.toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}



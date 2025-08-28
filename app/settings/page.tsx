"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  return (
    <div className="space-y-4 max-w-xl">
      <h2 className="text-lg font-semibold">Profile</h2>
      <div className="grid gap-3">
        <div className="grid gap-1">
          <label className="text-sm">Name</label>
          <Input placeholder="John Doe" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm">Email</label>
          <Input placeholder="john@example.com" type="email" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm">Password</label>
          <Input placeholder="••••••••" type="password" />
        </div>
        <div className="pt-2">
          <Button>Save changes</Button>
        </div>
      </div>
    </div>
  );
}



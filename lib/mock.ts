import { Contact, Deal, Lead, Task } from "@/types";

export const contacts: Contact[] = [
  { id: "1", name: "Alice Johnson", email: "alice@acme.com", phone: "+1 (555) 123-4567", company: "Acme Inc" },
  { id: "2", name: "Bob Smith", email: "bob@globex.com", phone: "+1 (555) 987-6543", company: "Globex" },
  { id: "3", name: "Carol Lee", email: "carol@initech.com", phone: "+1 (555) 345-6789", company: "Initech" },
  { id: "4", name: "David Kim", email: "david@soylent.com", phone: "+1 (555) 555-1212", company: "Soylent" },
];

export const leads: Lead[] = [
  { id: "l1", title: "Website redesign", company: "Umbrella", owner: "John", status: "New", value: 12000 },
  { id: "l2", title: "Mobile app", company: "Hooli", owner: "Sara", status: "In Progress", value: 45000 },
  { id: "l3", title: "Cloud migration", company: "Vehement", owner: "Alex", status: "Won", value: 82000 },
  { id: "l4", title: "Security audit", company: "Stark", owner: "Maya", status: "Lost", value: 7000 },
];

export const deals: Deal[] = [
  { id: "d1", name: "ACME Renewal", stage: "Prospecting", amount: 25000, owner: "John", createdAt: "2024-12-22" },
  { id: "d2", name: "Globex Expansion", stage: "Negotiation", amount: 54000, owner: "Sara", createdAt: "2025-01-10" },
  { id: "d3", name: "Initech Pilot", stage: "Closed Won", amount: 12000, owner: "Alex", createdAt: "2025-01-18" },
];

export const tasks: Task[] = [
  { id: "t1", title: "Follow up with Alice", dueDate: "2025-02-02", completed: false },
  { id: "t2", title: "Prepare proposal for Hooli", dueDate: "2025-02-05", completed: true },
  { id: "t3", title: "Schedule demo with Umbrella", dueDate: "2025-02-07", completed: false },
];



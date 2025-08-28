export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
}

export type LeadStatus = "New" | "In Progress" | "Won" | "Lost";

export interface Lead {
  id: string;
  title: string;
  company: string;
  owner: string;
  status: LeadStatus;
  value: number;
}

export interface Deal {
  id: string;
  name: string;
  stage: "Prospecting" | "Negotiation" | "Closed Won" | "Closed Lost";
  amount: number;
  owner: string;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  dueDate?: string;
  completed: boolean;
}



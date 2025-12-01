// Types for the CRM application

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  notes: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Deal {
  id: string;
  title: string;
  value: number;
  status: 'lead' | 'in-progress' | 'won' | 'lost';
  expectedCloseDate: Date;
  contactId?: string;
  company?: string;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Activity {
  id: string;
  type: 'call' | 'email' | 'meeting';
  title: string;
  description: string;
  date: Date;
  contactId?: string;
  dealId?: string;
  createdAt: Date;
}

export type DealStatus = 'lead' | 'in-progress' | 'won' | 'lost';

export type ActivityType = 'call' | 'email' | 'meeting';

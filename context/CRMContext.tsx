'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Contact, Deal, Activity } from '@/types';

interface CRMContextType {
  contacts: Contact[];
  deals: Deal[];
  activities: Activity[];
  addContact: (contact: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateContact: (id: string, contact: Partial<Contact>) => void;
  deleteContact: (id: string) => void;
  addDeal: (deal: Omit<Deal, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateDeal: (id: string, deal: Partial<Deal>) => void;
  deleteDeal: (id: string) => void;
  addActivity: (activity: Omit<Activity, 'id' | 'createdAt'>) => void;
  deleteActivity: (id: string) => void;
}

const CRMContext = createContext<CRMContextType | undefined>(undefined);

export function CRMProvider({ children }: { children: ReactNode }) {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [deals, setDeals] = useState<Deal[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedContacts = localStorage.getItem('crm-contacts');
    const savedDeals = localStorage.getItem('crm-deals');
    const savedActivities = localStorage.getItem('crm-activities');

    if (savedContacts) {
      setContacts(JSON.parse(savedContacts));
    }
    if (savedDeals) {
      setDeals(JSON.parse(savedDeals));
    }
    if (savedActivities) {
      setActivities(JSON.parse(savedActivities));
    }
  }, []);

  // Save contacts to localStorage
  useEffect(() => {
    if (contacts.length > 0 || localStorage.getItem('crm-contacts')) {
      localStorage.setItem('crm-contacts', JSON.stringify(contacts));
    }
  }, [contacts]);

  // Save deals to localStorage
  useEffect(() => {
    if (deals.length > 0 || localStorage.getItem('crm-deals')) {
      localStorage.setItem('crm-deals', JSON.stringify(deals));
    }
  }, [deals]);

  // Save activities to localStorage
  useEffect(() => {
    if (activities.length > 0 || localStorage.getItem('crm-activities')) {
      localStorage.setItem('crm-activities', JSON.stringify(activities));
    }
  }, [activities]);

  const addContact = (contact: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newContact: Contact = {
      ...contact,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setContacts([...contacts, newContact]);
  };

  const updateContact = (id: string, updatedData: Partial<Contact>) => {
    setContacts(contacts.map(contact =>
      contact.id === id
        ? { ...contact, ...updatedData, updatedAt: new Date() }
        : contact
    ));
  };

  const deleteContact = (id: string) => {
    setContacts(contacts.filter(contact => contact.id !== id));
  };

  const addDeal = (deal: Omit<Deal, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newDeal: Deal = {
      ...deal,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setDeals([...deals, newDeal]);
  };

  const updateDeal = (id: string, updatedData: Partial<Deal>) => {
    setDeals(deals.map(deal =>
      deal.id === id
        ? { ...deal, ...updatedData, updatedAt: new Date() }
        : deal
    ));
  };

  const deleteDeal = (id: string) => {
    setDeals(deals.filter(deal => deal.id !== id));
  };

  const addActivity = (activity: Omit<Activity, 'id' | 'createdAt'>) => {
    const newActivity: Activity = {
      ...activity,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    setActivities([...activities, newActivity]);
  };

  const deleteActivity = (id: string) => {
    setActivities(activities.filter(activity => activity.id !== id));
  };

  return (
    <CRMContext.Provider
      value={{
        contacts,
        deals,
        activities,
        addContact,
        updateContact,
        deleteContact,
        addDeal,
        updateDeal,
        deleteDeal,
        addActivity,
        deleteActivity,
      }}
    >
      {children}
    </CRMContext.Provider>
  );
}

export function useCRM() {
  const context = useContext(CRMContext);
  if (context === undefined) {
    throw new Error('useCRM must be used within a CRMProvider');
  }
  return context;
}

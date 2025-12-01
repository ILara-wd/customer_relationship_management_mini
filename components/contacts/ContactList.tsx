'use client';

import React, { useState } from 'react';
import { useCRM } from '@/context/CRMContext';
import ContactCard from './ContactCard';
import ContactForm from './ContactForm';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { Contact } from '@/types';

export default function ContactList() {
  const { contacts, addContact, updateContact, deleteContact } = useCRM();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | undefined>();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState<'all' | 'company' | 'tag'>('all');
  const [filterValue, setFilterValue] = useState('');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  // Get unique companies and tags
  const companies = Array.from(new Set(contacts.map(c => c.company).filter(Boolean)));
  const allTags = Array.from(new Set(contacts.flatMap(c => c.tags)));

  // Filter contacts
  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = 
      contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.company.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;

    if (filterBy === 'company' && filterValue) {
      return contact.company === filterValue;
    }
    if (filterBy === 'tag' && filterValue) {
      return contact.tags.includes(filterValue);
    }
    return true;
  });

  const handleAddContact = (contact: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>) => {
    addContact(contact);
  };

  const handleEditContact = (contact: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingContact) {
      updateContact(editingContact.id, contact);
      setEditingContact(undefined);
    }
  };

  const openEditForm = (contact: Contact) => {
    setEditingContact(contact);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingContact(undefined);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Contactos</h1>
        <Button onClick={() => setIsFormOpen(true)}>
          + Nuevo Contacto
        </Button>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4 items-end">
        <Input
          label="Buscar"
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Buscar por nombre, email o empresa..."
          className="flex-1"
        />
        <Select
          label="Filtrar por"
          value={filterBy}
          onChange={(value) => {
            setFilterBy(value as 'all' | 'company' | 'tag');
            setFilterValue('');
          }}
          options={[
            { value: 'all', label: 'Todos' },
            { value: 'company', label: 'Empresa' },
            { value: 'tag', label: 'Etiqueta' },
          ]}
        />
        {filterBy === 'company' && (
          <Select
            value={filterValue}
            onChange={setFilterValue}
            placeholder="Seleccionar empresa"
            options={companies.map(c => ({ value: c, label: c }))}
          />
        )}
        {filterBy === 'tag' && (
          <Select
            value={filterValue}
            onChange={setFilterValue}
            placeholder="Seleccionar etiqueta"
            options={allTags.map(t => ({ value: t, label: t }))}
          />
        )}
      </div>

      {/* Contact Grid */}
      {filteredContacts.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-500">No se encontraron contactos</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredContacts.map(contact => (
            <ContactCard
              key={contact.id}
              contact={contact}
              onEdit={() => openEditForm(contact)}
              onDelete={() => deleteContact(contact.id)}
              onClick={() => setSelectedContact(contact)}
            />
          ))}
        </div>
      )}

      {/* Contact Form Modal */}
      <ContactForm
        isOpen={isFormOpen}
        onClose={closeForm}
        onSubmit={editingContact ? handleEditContact : handleAddContact}
        initialData={editingContact}
      />
    </div>
  );
}

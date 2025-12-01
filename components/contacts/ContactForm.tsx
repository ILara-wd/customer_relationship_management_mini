'use client';

import React, { useState } from 'react';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import TextArea from '@/components/ui/TextArea';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { Contact } from '@/types';

interface ContactFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (contact: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>) => void;
  initialData?: Contact;
}

export default function ContactForm({ isOpen, onClose, onSubmit, initialData }: ContactFormProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [email, setEmail] = useState(initialData?.email || '');
  const [phone, setPhone] = useState(initialData?.phone || '');
  const [company, setCompany] = useState(initialData?.company || '');
  const [notes, setNotes] = useState(initialData?.notes || '');
  const [tags, setTags] = useState<string[]>(initialData?.tags || []);
  const [currentTag, setCurrentTag] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ name, email, phone, company, notes, tags });
    handleClose();
  };

  const handleClose = () => {
    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setNotes('');
    setTags([]);
    setCurrentTag('');
    onClose();
  };

  const addTag = () => {
    if (currentTag.trim() && !tags.includes(currentTag.trim())) {
      setTags([...tags, currentTag.trim()]);
      setCurrentTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  React.useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setEmail(initialData.email);
      setPhone(initialData.phone);
      setCompany(initialData.company);
      setNotes(initialData.notes);
      setTags(initialData.tags);
    }
  }, [initialData]);

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={initialData ? 'Editar Contacto' : 'Nuevo Contacto'}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Nombre"
          value={name}
          onChange={setName}
          placeholder="Nombre completo"
          required
        />
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="email@ejemplo.com"
          required
        />
        <Input
          label="Teléfono"
          type="tel"
          value={phone}
          onChange={setPhone}
          placeholder="+34 600 000 000"
        />
        <Input
          label="Empresa"
          value={company}
          onChange={setCompany}
          placeholder="Nombre de la empresa"
        />
        <TextArea
          label="Notas"
          value={notes}
          onChange={setNotes}
          placeholder="Notas adicionales sobre el contacto..."
          rows={4}
        />
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">Etiquetas</label>
          <div className="flex gap-2 mb-2">
            <Input
              value={currentTag}
              onChange={setCurrentTag}
              placeholder="Añadir etiqueta"
              className="flex-1"
            />
            <Button type="button" onClick={addTag} variant="secondary">
              Añadir
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {tags.map(tag => (
              <Badge key={tag} variant="info" onRemove={() => removeTag(tag)}>
                {tag}
              </Badge>
            ))}
          </div>
        </div>
        <div className="flex gap-2 justify-end mt-4">
          <Button type="button" onClick={handleClose} variant="secondary">
            Cancelar
          </Button>
          <Button type="submit">
            {initialData ? 'Guardar Cambios' : 'Crear Contacto'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

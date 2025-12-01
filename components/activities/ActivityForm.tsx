'use client';

import React, { useState } from 'react';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import TextArea from '@/components/ui/TextArea';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { Activity, ActivityType } from '@/types';
import { useCRM } from '@/context/CRMContext';

interface ActivityFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (activity: Omit<Activity, 'id' | 'createdAt'>) => void;
  preselectedContactId?: string;
  preselectedDealId?: string;
}

export default function ActivityForm({ 
  isOpen, 
  onClose, 
  onSubmit,
  preselectedContactId,
  preselectedDealId,
}: ActivityFormProps) {
  const { contacts, deals } = useCRM();
  const [type, setType] = useState<ActivityType>('call');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [contactId, setContactId] = useState(preselectedContactId || '');
  const [dealId, setDealId] = useState(preselectedDealId || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      type,
      title,
      description,
      date: new Date(date),
      contactId: contactId || undefined,
      dealId: dealId || undefined,
    });
    handleClose();
  };

  const handleClose = () => {
    setType('call');
    setTitle('');
    setDescription('');
    setDate(new Date().toISOString().split('T')[0]);
    setContactId('');
    setDealId('');
    onClose();
  };

  React.useEffect(() => {
    if (preselectedContactId) setContactId(preselectedContactId);
    if (preselectedDealId) setDealId(preselectedDealId);
  }, [preselectedContactId, preselectedDealId]);

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Registrar Actividad">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Select
          label="Tipo de Actividad"
          value={type}
          onChange={(val) => setType(val as ActivityType)}
          options={[
            { value: 'call', label: '📞 Llamada' },
            { value: 'email', label: '✉️ Email' },
            { value: 'meeting', label: '🤝 Reunión' },
          ]}
          required
        />
        <Input
          label="Título"
          value={title}
          onChange={setTitle}
          placeholder="Breve descripción de la actividad"
          required
        />
        <Input
          label="Fecha"
          type="date"
          value={date}
          onChange={setDate}
          required
        />
        <Select
          label="Contacto"
          value={contactId}
          onChange={setContactId}
          placeholder="Seleccionar contacto (opcional)"
          options={contacts.map(c => ({ value: c.id, label: c.name }))}
        />
        <Select
          label="Trato"
          value={dealId}
          onChange={setDealId}
          placeholder="Seleccionar trato (opcional)"
          options={deals.map(d => ({ value: d.id, label: d.title }))}
        />
        <TextArea
          label="Descripción"
          value={description}
          onChange={setDescription}
          placeholder="Detalles de la actividad..."
          rows={4}
          required
        />
        <div className="flex gap-2 justify-end mt-4">
          <Button type="button" onClick={handleClose} variant="secondary">
            Cancelar
          </Button>
          <Button type="submit">
            Registrar Actividad
          </Button>
        </div>
      </form>
    </Modal>
  );
}

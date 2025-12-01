'use client';

import React, { useState } from 'react';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import TextArea from '@/components/ui/TextArea';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { Deal, DealStatus } from '@/types';
import { useCRM } from '@/context/CRMContext';

interface DealFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (deal: Omit<Deal, 'id' | 'createdAt' | 'updatedAt'>) => void;
  initialData?: Deal;
}

export default function DealForm({ isOpen, onClose, onSubmit, initialData }: DealFormProps) {
  const { contacts } = useCRM();
  const [title, setTitle] = useState(initialData?.title || '');
  const [value, setValue] = useState(initialData?.value?.toString() || '');
  const [status, setStatus] = useState<DealStatus>(initialData?.status || 'lead');
  const [expectedCloseDate, setExpectedCloseDate] = useState(
    initialData?.expectedCloseDate 
      ? new Date(initialData.expectedCloseDate).toISOString().split('T')[0]
      : ''
  );
  const [contactId, setContactId] = useState(initialData?.contactId || '');
  const [company, setCompany] = useState(initialData?.company || '');
  const [notes, setNotes] = useState(initialData?.notes || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      title,
      value: parseFloat(value) || 0,
      status,
      expectedCloseDate: expectedCloseDate ? new Date(expectedCloseDate) : new Date(),
      contactId: contactId || undefined,
      company,
      notes,
    });
    handleClose();
  };

  const handleClose = () => {
    setTitle('');
    setValue('');
    setStatus('lead');
    setExpectedCloseDate('');
    setContactId('');
    setCompany('');
    setNotes('');
    onClose();
  };

  React.useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setValue(initialData.value.toString());
      setStatus(initialData.status);
      setExpectedCloseDate(new Date(initialData.expectedCloseDate).toISOString().split('T')[0]);
      setContactId(initialData.contactId || '');
      setCompany(initialData.company || '');
      setNotes(initialData.notes);
    }
  }, [initialData]);

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={initialData ? 'Editar Trato' : 'Nuevo Trato'}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Título"
          value={title}
          onChange={setTitle}
          placeholder="Nombre del trato"
          required
        />
        <Input
          label="Valor (€)"
          type="number"
          value={value}
          onChange={setValue}
          placeholder="0.00"
          required
        />
        <Select
          label="Estado"
          value={status}
          onChange={(val) => setStatus(val as DealStatus)}
          options={[
            { value: 'lead', label: 'Lead' },
            { value: 'in-progress', label: 'En Progreso' },
            { value: 'won', label: 'Ganado' },
            { value: 'lost', label: 'Perdido' },
          ]}
          required
        />
        <Input
          label="Fecha de Cierre Esperada"
          type="date"
          value={expectedCloseDate}
          onChange={setExpectedCloseDate}
          required
        />
        <Select
          label="Contacto"
          value={contactId}
          onChange={setContactId}
          placeholder="Seleccionar contacto (opcional)"
          options={contacts.map(c => ({ value: c.id, label: c.name }))}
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
          placeholder="Detalles adicionales del trato..."
          rows={4}
        />
        <div className="flex gap-2 justify-end mt-4">
          <Button type="button" onClick={handleClose} variant="secondary">
            Cancelar
          </Button>
          <Button type="submit">
            {initialData ? 'Guardar Cambios' : 'Crear Trato'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

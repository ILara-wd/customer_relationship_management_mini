'use client';

import React, { useState } from 'react';
import { useCRM } from '@/context/CRMContext';
import DealCard from './DealCard';
import DealForm from './DealForm';
import Button from '@/components/ui/Button';
import { Deal, DealStatus } from '@/types';

export default function DealPipeline() {
  const { deals, addDeal, updateDeal, deleteDeal } = useCRM();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingDeal, setEditingDeal] = useState<Deal | undefined>();

  const stages: { status: DealStatus; label: string; color: string }[] = [
    { status: 'lead', label: 'Leads', color: 'bg-blue-100' },
    { status: 'in-progress', label: 'En Progreso', color: 'bg-yellow-100' },
    { status: 'won', label: 'Ganados', color: 'bg-green-100' },
    { status: 'lost', label: 'Perdidos', color: 'bg-red-100' },
  ];

  const getDealsByStatus = (status: DealStatus) => {
    return deals.filter(deal => deal.status === status);
  };

  const getTotalValue = (status: DealStatus) => {
    return getDealsByStatus(status).reduce((sum, deal) => sum + deal.value, 0);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(value);
  };

  const handleAddDeal = (deal: Omit<Deal, 'id' | 'createdAt' | 'updatedAt'>) => {
    addDeal(deal);
  };

  const handleEditDeal = (deal: Omit<Deal, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingDeal) {
      updateDeal(editingDeal.id, deal);
      setEditingDeal(undefined);
    }
  };

  const openEditForm = (deal: Deal) => {
    setEditingDeal(deal);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingDeal(undefined);
  };

  const handleStatusChange = (dealId: string, newStatus: DealStatus) => {
    updateDeal(dealId, { status: newStatus });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Pipeline de Tratos</h1>
        <Button onClick={() => setIsFormOpen(true)}>
          + Nuevo Trato
        </Button>
      </div>

      {/* Pipeline View */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {stages.map(stage => {
          const stageDeals = getDealsByStatus(stage.status);
          const totalValue = getTotalValue(stage.status);

          return (
            <div key={stage.status} className="flex flex-col">
              <div className={`${stage.color} p-4 rounded-t-lg border-b-2 border-gray-300`}>
                <h2 className="text-lg font-semibold text-gray-900">{stage.label}</h2>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-sm text-gray-600">{stageDeals.length} tratos</span>
                  <span className="text-sm font-medium text-gray-900">
                    {formatCurrency(totalValue)}
                  </span>
                </div>
              </div>

              <div className="bg-gray-50 p-3 rounded-b-lg space-y-3 min-h-[400px]">
                {stageDeals.length === 0 ? (
                  <p className="text-sm text-gray-500 text-center py-8">
                    No hay tratos en esta etapa
                  </p>
                ) : (
                  stageDeals.map(deal => (
                    <DealCard
                      key={deal.id}
                      deal={deal}
                      onEdit={() => openEditForm(deal)}
                      onDelete={() => deleteDeal(deal.id)}
                      onStatusChange={(status) => handleStatusChange(deal.id, status)}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-sm font-medium text-gray-600">Total de Tratos</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{deals.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-sm font-medium text-gray-600">Valor Total</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {formatCurrency(deals.reduce((sum, deal) => sum + deal.value, 0))}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-sm font-medium text-gray-600">Tasa de Éxito</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {deals.length > 0
              ? Math.round((getDealsByStatus('won').length / deals.length) * 100)
              : 0}%
          </p>
        </div>
      </div>

      {/* Deal Form Modal */}
      <DealForm
        isOpen={isFormOpen}
        onClose={closeForm}
        onSubmit={editingDeal ? handleEditDeal : handleAddDeal}
        initialData={editingDeal}
      />
    </div>
  );
}

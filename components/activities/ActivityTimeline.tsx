'use client';

import React, { useState } from 'react';
import { useCRM } from '@/context/CRMContext';
import ActivityItem from './ActivityItem';
import ActivityForm from './ActivityForm';
import Button from '@/components/ui/Button';
import Select from '@/components/ui/Select';
import { Activity, ActivityType } from '@/types';

export default function ActivityTimeline() {
  const { activities, addActivity, deleteActivity, contacts, deals } = useCRM();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [filterType, setFilterType] = useState<ActivityType | 'all'>('all');
  const [filterContact, setFilterContact] = useState<string>('all');
  const [filterDeal, setFilterDeal] = useState<string>('all');

  const handleAddActivity = (activity: Omit<Activity, 'id' | 'createdAt'>) => {
    addActivity(activity);
  };

  // Filter activities
  const filteredActivities = activities.filter(activity => {
    if (filterType !== 'all' && activity.type !== filterType) return false;
    if (filterContact !== 'all' && activity.contactId !== filterContact) return false;
    if (filterDeal !== 'all' && activity.dealId !== filterDeal) return false;
    return true;
  });

  // Sort activities by date (most recent first)
  const sortedActivities = [...filteredActivities].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Group activities by date
  const groupedActivities = sortedActivities.reduce((groups, activity) => {
    const date = new Date(activity.date).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(activity);
    return groups;
  }, {} as Record<string, Activity[]>);

  // Calculate stats
  const getStats = () => {
    const totalCalls = activities.filter(a => a.type === 'call').length;
    const totalEmails = activities.filter(a => a.type === 'email').length;
    const totalMeetings = activities.filter(a => a.type === 'meeting').length;
    return { totalCalls, totalEmails, totalMeetings };
  };

  const stats = getStats();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Registro de Actividades</h1>
        <Button onClick={() => setIsFormOpen(true)}>
          + Registrar Actividad
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-sm font-medium text-gray-600">Total</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">{activities.length}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-sm font-medium text-gray-600">📞 Llamadas</h3>
          <p className="text-2xl font-bold text-blue-600 mt-1">{stats.totalCalls}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-sm font-medium text-gray-600">✉️ Emails</h3>
          <p className="text-2xl font-bold text-green-600 mt-1">{stats.totalEmails}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-sm font-medium text-gray-600">🤝 Reuniones</h3>
          <p className="text-2xl font-bold text-purple-600 mt-1">{stats.totalMeetings}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-4 items-end">
        <Select
          label="Tipo"
          value={filterType}
          onChange={(val) => setFilterType(val as ActivityType | 'all')}
          options={[
            { value: 'all', label: 'Todos' },
            { value: 'call', label: '📞 Llamadas' },
            { value: 'email', label: '✉️ Emails' },
            { value: 'meeting', label: '🤝 Reuniones' },
          ]}
        />
        <Select
          label="Contacto"
          value={filterContact}
          onChange={setFilterContact}
          options={[
            { value: 'all', label: 'Todos' },
            ...contacts.map(c => ({ value: c.id, label: c.name })),
          ]}
        />
        <Select
          label="Trato"
          value={filterDeal}
          onChange={setFilterDeal}
          options={[
            { value: 'all', label: 'Todos' },
            ...deals.map(d => ({ value: d.id, label: d.title })),
          ]}
        />
        {(filterType !== 'all' || filterContact !== 'all' || filterDeal !== 'all') && (
          <Button
            variant="ghost"
            onClick={() => {
              setFilterType('all');
              setFilterContact('all');
              setFilterDeal('all');
            }}
          >
            Limpiar Filtros
          </Button>
        )}
      </div>

      {/* Timeline */}
      <div className="space-y-6">
        {Object.keys(groupedActivities).length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-500">No se encontraron actividades</p>
          </div>
        ) : (
          Object.entries(groupedActivities).map(([date, dateActivities]) => (
            <div key={date}>
              <h2 className="text-lg font-semibold text-gray-900 mb-3 sticky top-0 bg-gray-50 py-2">
                {date}
              </h2>
              <div className="space-y-3">
                {dateActivities.map(activity => (
                  <ActivityItem
                    key={activity.id}
                    activity={activity}
                    onDelete={() => deleteActivity(activity.id)}
                  />
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Activity Form Modal */}
      <ActivityForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleAddActivity}
      />
    </div>
  );
}

'use client';

import React from 'react';
import { useCRM } from '@/context/CRMContext';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Link from 'next/link';

export default function Dashboard() {
  const { contacts, deals, activities } = useCRM();

  // Calculate stats
  const totalContacts = contacts.length;
  const totalDeals = deals.length;
  const totalActivities = activities.length;
  
  const dealsByStatus = {
    lead: deals.filter(d => d.status === 'lead').length,
    inProgress: deals.filter(d => d.status === 'in-progress').length,
    won: deals.filter(d => d.status === 'won').length,
    lost: deals.filter(d => d.status === 'lost').length,
  };

  const totalValue = deals.reduce((sum, deal) => sum + deal.value, 0);
  const wonValue = deals
    .filter(d => d.status === 'won')
    .reduce((sum, deal) => sum + deal.value, 0);

  const recentContacts = [...contacts]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const recentActivities = [...activities]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const upcomingDeals = deals
    .filter(d => d.status === 'in-progress')
    .sort((a, b) => new Date(a.expectedCloseDate).getTime() - new Date(b.expectedCloseDate).getTime())
    .slice(0, 5);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(value);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'call': return '📞';
      case 'email': return '✉️';
      case 'meeting': return '🤝';
      default: return '📝';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Bienvenido a tu Mini CRM</p>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-blue-100 text-sm">Total Contactos</p>
              <p className="text-4xl font-bold mt-2">{totalContacts}</p>
            </div>
            <svg className="w-12 h-12 text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-green-100 text-sm">Total Tratos</p>
              <p className="text-4xl font-bold mt-2">{totalDeals}</p>
            </div>
            <svg className="w-12 h-12 text-green-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-purple-100 text-sm">Actividades</p>
              <p className="text-4xl font-bold mt-2">{totalActivities}</p>
            </div>
            <svg className="w-12 h-12 text-purple-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-orange-100 text-sm">Valor Total</p>
              <p className="text-2xl font-bold mt-2">{formatCurrency(totalValue)}</p>
            </div>
            <svg className="w-12 h-12 text-orange-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </Card>
      </div>

      {/* Deal Status */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Estado de Tratos</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">{dealsByStatus.lead}</div>
            <div className="text-sm text-gray-600 mt-1">Leads</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600">{dealsByStatus.inProgress}</div>
            <div className="text-sm text-gray-600 mt-1">En Progreso</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">{dealsByStatus.won}</div>
            <div className="text-sm text-gray-600 mt-1">Ganados</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600">{dealsByStatus.lost}</div>
            <div className="text-sm text-gray-600 mt-1">Perdidos</div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Contacts */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Contactos Recientes</h2>
            <Link href="/contacts" className="text-blue-600 hover:text-blue-800 text-sm">
              Ver todos →
            </Link>
          </div>
          {recentContacts.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No hay contactos aún</p>
          ) : (
            <div className="space-y-3">
              {recentContacts.map(contact => (
                <div key={contact.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{contact.name}</p>
                    <p className="text-sm text-gray-600">{contact.email}</p>
                  </div>
                  {contact.company && (
                    <Badge variant="default">{contact.company}</Badge>
                  )}
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Upcoming Deals */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Próximos Cierres</h2>
            <Link href="/deals" className="text-blue-600 hover:text-blue-800 text-sm">
              Ver todos →
            </Link>
          </div>
          {upcomingDeals.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No hay tratos en progreso</p>
          ) : (
            <div className="space-y-3">
              {upcomingDeals.map(deal => (
                <div key={deal.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{deal.title}</p>
                    <p className="text-sm text-gray-600">{formatDate(deal.expectedCloseDate)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-blue-600">{formatCurrency(deal.value)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Recent Activities */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Actividades Recientes</h2>
          <Link href="/activities" className="text-blue-600 hover:text-blue-800 text-sm">
            Ver todas →
          </Link>
        </div>
        {recentActivities.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No hay actividades registradas</p>
        ) : (
          <div className="space-y-3">
            {recentActivities.map(activity => (
              <div key={activity.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <span className="text-2xl">{getActivityIcon(activity.type)}</span>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{activity.title}</p>
                  <p className="text-sm text-gray-600">{activity.description}</p>
                </div>
                <span className="text-xs text-gray-500">{formatDate(activity.date)}</span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

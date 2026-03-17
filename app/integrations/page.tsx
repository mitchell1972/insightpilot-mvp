'use client';

import { useState } from 'react';
import { integrations } from '../data/mockData';

const statusStyles = {
  connected: { dot: 'bg-green-500', badge: 'bg-green-100 text-green-700', label: 'Connected' },
  disconnected: { dot: 'bg-gray-400', badge: 'bg-gray-100 text-gray-600', label: 'Disconnected' },
  error: { dot: 'bg-red-500', badge: 'bg-red-100 text-red-700', label: 'Error' },
};

const typeLabels: Record<string, string> = {
  analytics: 'Analytics',
  payment: 'Payment',
  ecommerce: 'E-Commerce',
  crm: 'CRM',
  email: 'Email',
};

function formatLastSync(iso: string) {
  const date = new Date(iso);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
    ' at ' +
    date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export default function IntegrationsPage() {
  const [showAddModal, setShowAddModal] = useState(false);

  const connected = integrations.filter((i) => i.status === 'connected');
  const other = integrations.filter((i) => i.status !== 'connected');

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Integrations</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your connected data sources.</p>
        </div>
        <button
          onClick={() => setShowAddModal(!showAddModal)}
          className="px-4 py-2 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700 transition-colors"
        >
          + Add Integration
        </button>
      </div>

      {/* Add Integration Modal */}
      {showAddModal && (
        <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Available Integrations</h3>
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <span className="text-2xl">🔄</span>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">HubSpot</p>
              <p className="text-xs text-gray-500">CRM &middot; Sync contacts, deals, and pipeline data</p>
            </div>
            <button className="px-4 py-2 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700 transition-colors">
              Connect
            </button>
          </div>
        </div>
      )}

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Connected</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{connected.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Total Data Points</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {integrations.reduce((sum, i) => sum + i.dataPoints, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Needs Attention</p>
          <p className="text-2xl font-bold text-red-600 mt-1">{other.length}</p>
        </div>
      </div>

      {/* Integration Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {integrations.map((integration) => {
          const status = statusStyles[integration.status];
          return (
            <div key={integration.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{integration.icon}</span>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{integration.name}</h3>
                    <p className="text-xs text-gray-400">{typeLabels[integration.type]}</p>
                  </div>
                </div>
                <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium ${status.badge}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                  {status.label}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Last synced</span>
                  <span className="text-gray-700">{formatLastSync(integration.lastSync)}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Data points</span>
                  <span className="text-gray-700">{integration.dataPoints.toLocaleString()}</span>
                </div>
              </div>

              <div>
                {integration.status === 'connected' && (
                  <button className="w-full px-3 py-2 bg-gray-50 border border-gray-200 text-sm text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors">
                    Sync Now
                  </button>
                )}
                {integration.status === 'disconnected' && (
                  <button className="w-full px-3 py-2 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700 transition-colors">
                    Connect
                  </button>
                )}
                {integration.status === 'error' && (
                  <button className="w-full px-3 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors">
                    Reconnect
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

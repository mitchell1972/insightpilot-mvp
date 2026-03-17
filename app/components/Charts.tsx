'use client';

import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { revenueData, trafficData, conversionFunnel } from '../data/mockData';

export function RevenueChart() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="text-sm font-semibold text-gray-900 mb-4">Revenue & Profit Trend</h3>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={revenueData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9ca3af" />
          <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" tickFormatter={(v) => `$${v / 1000}k`} />
          <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, '']} />
          <Legend />
          <Area type="monotone" dataKey="revenue" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.1} strokeWidth={2} name="Revenue" />
          <Area type="monotone" dataKey="profit" stroke="#10b981" fill="#10b981" fillOpacity={0.1} strokeWidth={2} name="Profit" />
          <Area type="monotone" dataKey="expenses" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.05} strokeWidth={1.5} name="Expenses" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function TrafficChart() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="text-sm font-semibold text-gray-900 mb-4">Website Traffic (This Week)</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={trafficData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#9ca3af" />
          <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
          <Tooltip />
          <Legend />
          <Bar dataKey="visitors" fill="#7c3aed" radius={[4, 4, 0, 0]} name="Visitors" />
          <Bar dataKey="pageViews" fill="#a78bfa" radius={[4, 4, 0, 0]} name="Page Views" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function FunnelChart() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="text-sm font-semibold text-gray-900 mb-4">Conversion Funnel</h3>
      <div className="space-y-3">
        {conversionFunnel.map((stage, i) => (
          <div key={stage.stage}>
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-gray-700 font-medium">{stage.stage}</span>
              <span className="text-gray-500">{stage.count.toLocaleString()} ({stage.rate}%)</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div
                className="h-3 rounded-full transition-all"
                style={{
                  width: `${stage.rate}%`,
                  backgroundColor: i === 0 ? '#7c3aed' : i === 1 ? '#8b5cf6' : i === 2 ? '#a78bfa' : i === 3 ? '#c4b5fd' : '#10b981',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

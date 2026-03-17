'use client';

import { useState } from 'react';
import { insights } from '../data/mockData';

const insightTypeStyles = {
  warning: { bg: 'bg-amber-50 border-amber-200', icon: '⚠️', badge: 'bg-amber-100 text-amber-700' },
  opportunity: { bg: 'bg-blue-50 border-blue-200', icon: '💡', badge: 'bg-blue-100 text-blue-700' },
  trend: { bg: 'bg-violet-50 border-violet-200', icon: '📈', badge: 'bg-violet-100 text-violet-700' },
  anomaly: { bg: 'bg-red-50 border-red-200', icon: '🔍', badge: 'bg-red-100 text-red-700' },
};

const impactColors = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-yellow-100 text-yellow-700',
  low: 'bg-green-100 text-green-700',
};

export default function InsightsPage() {
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [impactFilter, setImpactFilter] = useState<string>('all');

  const filtered = insights.filter((i) => {
    if (typeFilter !== 'all' && i.type !== typeFilter) return false;
    if (impactFilter !== 'all' && i.impact !== impactFilter) return false;
    return true;
  });

  const totalInsights = insights.length;
  const highImpact = insights.filter((i) => i.impact === 'high').length;
  const actionable = insights.filter((i) => i.actionable).length;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI Insights</h1>
          <p className="text-sm text-gray-500 mt-1">AI-generated insights across all your data sources.</p>
        </div>
        <span className="text-xs bg-violet-100 text-violet-700 px-3 py-1.5 rounded-full font-medium">
          🧠 AI Powered
        </span>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Total Insights</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{totalInsights}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">High Impact</p>
          <p className="text-2xl font-bold text-red-600 mt-1">{highImpact}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Actionable</p>
          <p className="text-2xl font-bold text-violet-600 mt-1">{actionable}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-500"
        >
          <option value="all">All Types</option>
          <option value="warning">Warning</option>
          <option value="opportunity">Opportunity</option>
          <option value="trend">Trend</option>
          <option value="anomaly">Anomaly</option>
        </select>
        <select
          value={impactFilter}
          onChange={(e) => setImpactFilter(e.target.value)}
          className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-500"
        >
          <option value="all">All Impact</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      {/* Insights List */}
      <div className="space-y-4">
        {filtered.length === 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-500">
            No insights match the selected filters.
          </div>
        )}
        {filtered.map((insight) => {
          const style = insightTypeStyles[insight.type];
          const date = new Date(insight.createdAt);
          return (
            <div key={insight.id} className={`rounded-xl border p-5 ${style.bg}`}>
              <div className="flex items-start gap-3">
                <span className="text-2xl mt-0.5">{style.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3 className="text-base font-semibold text-gray-900">{insight.title}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${style.badge}`}>
                      {insight.type}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${impactColors[insight.impact]}`}>
                      {insight.impact} impact
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{insight.description}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <span className="text-xs text-gray-400">Source: {insight.source}</span>
                    <span className="text-xs text-gray-400">
                      {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                </div>
                {insight.actionable && (
                  <button className="shrink-0 px-4 py-2 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700 transition-colors">
                    Take Action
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

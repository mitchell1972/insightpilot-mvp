'use client';

import { kpis, insights, notifications } from './data/mockData';
import { RevenueChart, TrafficChart, FunnelChart } from './components/Charts';

const trendColors = {
  up: 'text-green-600 bg-green-50',
  down: 'text-red-600 bg-red-50',
  flat: 'text-gray-600 bg-gray-50',
};

const insightTypeStyles = {
  warning: { bg: 'bg-amber-50 border-amber-200', icon: '⚠️', badge: 'bg-amber-100 text-amber-700' },
  opportunity: { bg: 'bg-blue-50 border-blue-200', icon: '💡', badge: 'bg-blue-100 text-blue-700' },
  trend: { bg: 'bg-violet-50 border-violet-200', icon: '📈', badge: 'bg-violet-100 text-violet-700' },
  anomaly: { bg: 'bg-red-50 border-red-200', icon: '🔍', badge: 'bg-red-100 text-red-700' },
};

export default function Dashboard() {
  const unreadNotifs = notifications.filter(n => !n.read).length;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back, Sarah. Here&apos;s your business overview.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <span className="text-lg">🔔</span>
            </button>
            {unreadNotifs > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                {unreadNotifs}
              </span>
            )}
          </div>
          <select className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-500">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
            <option>This year</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {kpis.map((kpi) => {
          const change = ((kpi.value - kpi.previousValue) / kpi.previousValue * 100).toFixed(1);
          const isPositive = kpi.name === 'Churn Rate' ? Number(change) < 0 : Number(change) > 0;

          return (
            <div key={kpi.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-500">{kpi.name}</p>
                <span className="text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded">{kpi.source}</span>
              </div>
              <div className="flex items-end gap-3">
                <p className="text-2xl font-bold text-gray-900">
                  {kpi.unit === '$' && '$'}{kpi.value.toLocaleString()}{kpi.unit === '%' && '%'}
                </p>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${isPositive ? trendColors.up : trendColors.down}`}>
                  {isPositive ? '↑' : '↓'} {Math.abs(Number(change))}%
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                vs prev period: {kpi.unit === '$' && '$'}{kpi.previousValue.toLocaleString()}{kpi.unit === '%' && '%'}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <RevenueChart />
        <TrafficChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FunnelChart />
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-900">Latest AI Insights</h3>
            <span className="text-xs bg-violet-100 text-violet-700 px-2 py-1 rounded-full font-medium">
              🧠 AI Powered
            </span>
          </div>
          <div className="space-y-3 max-h-[320px] overflow-y-auto">
            {insights.slice(0, 4).map((insight) => {
              const style = insightTypeStyles[insight.type];
              return (
                <div key={insight.id} className={`p-3 rounded-lg border ${style.bg}`}>
                  <div className="flex items-start gap-2">
                    <span className="text-lg mt-0.5">{style.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-medium text-gray-900 truncate">{insight.title}</p>
                        <span className={`text-xs px-1.5 py-0.5 rounded font-medium shrink-0 ${style.badge}`}>
                          {insight.impact}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 line-clamp-2">{insight.description}</p>
                      <p className="text-xs text-gray-400 mt-1">{insight.source}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

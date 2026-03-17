'use client';

import { plans, organization } from '../data/mockData';

const invoices = [
  { id: 'INV-001', date: '2025-03-01', amount: 79.00, status: 'paid' },
  { id: 'INV-002', date: '2025-02-01', amount: 79.00, status: 'paid' },
  { id: 'INV-003', date: '2025-01-01', amount: 79.00, status: 'paid' },
  { id: 'INV-004', date: '2024-12-01', amount: 79.00, status: 'paid' },
];

const usageData = [
  { label: 'Data Points', used: 67220, limit: 100000, unit: '' },
  { label: 'Integrations', used: 4, limit: null, unit: '' },
  { label: 'Team Members', used: 5, limit: 10, unit: '' },
];

export default function BillingPage() {
  const currentPlan = plans.find((p) => p.current);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Billing</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your subscription, usage, and payment methods.</p>
      </div>

      {/* Current Plan */}
      <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl p-6 text-white mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-violet-200 font-medium">Current Plan</p>
            <h2 className="text-2xl font-bold mt-1">{currentPlan?.name} Plan</h2>
            <p className="text-sm text-violet-200 mt-1">{organization.name} &middot; Billed monthly</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold">${currentPlan?.price}<span className="text-sm font-normal text-violet-200">/mo</span></p>
          </div>
        </div>
      </div>

      {/* Usage */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Usage This Period</h3>
        <div className="space-y-4">
          {usageData.map((item) => {
            const percentage = item.limit ? Math.round((item.used / item.limit) * 100) : null;
            return (
              <div key={item.label}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-600">{item.label}</span>
                  <span className="text-gray-900 font-medium">
                    {item.used.toLocaleString()} / {item.limit ? item.limit.toLocaleString() : 'Unlimited'}
                  </span>
                </div>
                {percentage !== null && (
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${percentage > 80 ? 'bg-amber-500' : 'bg-violet-500'}`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Pricing Table */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Plans</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {plans.map((plan) => {
            const isCurrent = plan.current;
            const currentIndex = plans.findIndex((p) => p.current);
            const planIndex = plans.indexOf(plan);
            return (
              <div
                key={plan.name}
                className={`rounded-xl border p-5 ${
                  isCurrent
                    ? 'border-violet-300 bg-violet-50 ring-2 ring-violet-500'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <div className="mb-4">
                  <div className="flex items-center gap-2">
                    <h4 className="text-base font-semibold text-gray-900">{plan.name}</h4>
                    {isCurrent && (
                      <span className="text-xs bg-violet-600 text-white px-2 py-0.5 rounded-full font-medium">
                        Current Plan
                      </span>
                    )}
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mt-2">
                    {plan.price === 0 ? 'Free' : `$${plan.price}`}
                    {plan.price > 0 && <span className="text-sm font-normal text-gray-500">/mo</span>}
                  </p>
                </div>
                <ul className="space-y-2 mb-5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-green-500 mt-0.5">&#10003;</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                {isCurrent ? (
                  <button
                    disabled
                    className="w-full px-3 py-2 bg-violet-100 text-violet-700 text-sm font-medium rounded-lg cursor-default"
                  >
                    Current Plan
                  </button>
                ) : (
                  <button className="w-full px-3 py-2 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700 transition-colors">
                    {planIndex > currentIndex ? 'Upgrade' : 'Downgrade'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Payment Method */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Payment Method</h3>
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-7 bg-indigo-600 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">VISA</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Visa ending in 4242</p>
              <p className="text-xs text-gray-500">Expires 12/2026</p>
            </div>
          </div>
          <button className="px-3 py-1.5 text-sm text-violet-600 font-medium hover:bg-violet-50 rounded-lg transition-colors">
            Update
          </button>
        </div>
      </div>

      {/* Billing History */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Billing History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left text-xs font-medium text-gray-500 pb-3">Invoice</th>
                <th className="text-left text-xs font-medium text-gray-500 pb-3">Date</th>
                <th className="text-left text-xs font-medium text-gray-500 pb-3">Amount</th>
                <th className="text-left text-xs font-medium text-gray-500 pb-3">Status</th>
                <th className="text-right text-xs font-medium text-gray-500 pb-3"></th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-b border-gray-50">
                  <td className="py-3 text-gray-900 font-medium">{inv.id}</td>
                  <td className="py-3 text-gray-600">
                    {new Date(inv.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="py-3 text-gray-900">${inv.amount.toFixed(2)}</td>
                  <td className="py-3">
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium capitalize">
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button className="text-xs text-violet-600 font-medium hover:underline">
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

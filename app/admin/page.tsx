'use client';

import { useState } from 'react';
import { users, organization, notifications } from '../data/mockData';

const roleColors: Record<string, string> = {
  owner: 'bg-violet-100 text-violet-700',
  admin: 'bg-indigo-100 text-indigo-700',
  member: 'bg-gray-100 text-gray-700',
  viewer: 'bg-gray-100 text-gray-500',
};

const notifTypeStyles: Record<string, { icon: string; color: string }> = {
  alert: { icon: '⚠️', color: 'border-amber-200 bg-amber-50' },
  info: { icon: 'ℹ️', color: 'border-blue-200 bg-blue-50' },
  insight: { icon: '🧠', color: 'border-violet-200 bg-violet-50' },
  error: { icon: '❌', color: 'border-red-200 bg-red-50' },
};

function formatLastActive(iso: string) {
  const date = new Date(iso);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
    ', ' +
    date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'team' | 'org' | 'notifications'>('team');
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('member');

  const tabs = [
    { key: 'team' as const, label: 'Team Members' },
    { key: 'org' as const, label: 'Organization' },
    { key: 'notifications' as const, label: 'Notifications' },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Admin</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your team, organization, and notification preferences.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 mb-6 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === tab.key
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Team Members Tab */}
      {activeTab === 'team' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-900">{users.length} Members</h3>
            <button
              onClick={() => setShowInviteForm(!showInviteForm)}
              className="px-4 py-2 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700 transition-colors"
            >
              + Invite Member
            </button>
          </div>

          {showInviteForm && (
            <div className="bg-white rounded-xl border border-gray-200 p-5 mb-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Invite a Team Member</h4>
              <div className="flex gap-3">
                <input
                  type="email"
                  placeholder="Email address"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-500"
                >
                  <option value="admin">Admin</option>
                  <option value="member">Member</option>
                  <option value="viewer">Viewer</option>
                </select>
                <button className="px-4 py-2 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700 transition-colors">
                  Send Invite
                </button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="text-left text-xs font-medium text-gray-500 px-5 py-3">Member</th>
                    <th className="text-left text-xs font-medium text-gray-500 px-5 py-3">Role</th>
                    <th className="text-left text-xs font-medium text-gray-500 px-5 py-3">Last Active</th>
                    <th className="text-right text-xs font-medium text-gray-500 px-5 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-violet-100 text-violet-700 rounded-full flex items-center justify-center text-xs font-bold">
                            {user.avatar}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{user.name}</p>
                            <p className="text-xs text-gray-500">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${roleColors[user.role]}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-gray-600 text-xs">
                        {formatLastActive(user.lastActive)}
                      </td>
                      <td className="px-5 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="text-xs text-violet-600 font-medium hover:underline">
                            Edit
                          </button>
                          {user.role !== 'owner' && (
                            <button className="text-xs text-red-600 font-medium hover:underline">
                              Remove
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Organization Tab */}
      {activeTab === 'org' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Organization Details</h3>
            <div className="space-y-4 max-w-md">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Organization Name</label>
                <input
                  type="text"
                  defaultValue={organization.name}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Current Plan</label>
                <input
                  type="text"
                  value={organization.plan.charAt(0).toUpperCase() + organization.plan.slice(1)}
                  disabled
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Organization ID</label>
                <input
                  type="text"
                  value={organization.id}
                  disabled
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50 text-gray-500 font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Created</label>
                <input
                  type="text"
                  value={new Date(organization.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  disabled
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50 text-gray-500"
                />
              </div>
              <button className="px-4 py-2 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700 transition-colors">
                Save Changes
              </button>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-white rounded-xl border border-red-200 p-5">
            <h3 className="text-sm font-semibold text-red-600 mb-2">Danger Zone</h3>
            <p className="text-sm text-gray-500 mb-4">
              Deleting your organization will permanently remove all data, integrations, and team members. This action cannot be undone.
            </p>
            <button className="px-4 py-2 bg-white border border-red-300 text-red-600 text-sm font-medium rounded-lg hover:bg-red-50 transition-colors">
              Delete Organization
            </button>
          </div>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === 'notifications' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-900">
              {notifications.length} Notifications
              {notifications.filter((n) => !n.read).length > 0 && (
                <span className="ml-2 text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium">
                  {notifications.filter((n) => !n.read).length} unread
                </span>
              )}
            </h3>
            <button className="text-xs text-violet-600 font-medium hover:underline">
              Mark all as read
            </button>
          </div>
          <div className="space-y-3">
            {notifications.map((notif) => {
              const style = notifTypeStyles[notif.type] || notifTypeStyles.info;
              const date = new Date(notif.createdAt);
              return (
                <div
                  key={notif.id}
                  className={`rounded-xl border p-4 transition-colors ${
                    notif.read
                      ? 'bg-white border-gray-200 opacity-70'
                      : `${style.color}`
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-lg mt-0.5">{style.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className={`text-sm font-medium ${notif.read ? 'text-gray-600' : 'text-gray-900'}`}>
                          {notif.title}
                        </h4>
                        {!notif.read && (
                          <span className="w-2 h-2 bg-violet-500 rounded-full shrink-0" />
                        )}
                      </div>
                      <p className="text-sm text-gray-500 mt-0.5">{notif.message}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at{' '}
                        {date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useAuth } from "@/components/auth/AuthProvider";

export default function SettingsPage() {
  const { user, currentAccount } = useAuth();

  return (
    <div className="max-w-xl space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-slate-900">Settings</h1>

      <section className="glass-card rounded-2xl p-6 space-y-3">
        <h2 className="font-semibold">Account</h2>
        <p className="text-sm text-slate-600">
          <span className="text-slate-400">Email:</span> {user?.email}
        </p>
        <p className="text-sm text-slate-600">
          <span className="text-slate-400">Workspace:</span> {currentAccount?.name}
        </p>
        <p className="text-sm text-slate-600">
          <span className="text-slate-400">Plan:</span>{" "}
          <span className="badge badge-primary capitalize">{currentAccount?.plan ?? "free"}</span>
        </p>
      </section>

      <section className="glass-card rounded-2xl p-6">
        <h2 className="font-semibold">Coming soon</h2>
        <ul className="mt-3 space-y-1 text-sm text-slate-500">
          <li>Notification preferences</li>
          <li>Reminder intervals</li>
          <li>Billing &amp; upgrade</li>
          <li>Data export &amp; deletion</li>
          <li>Team members</li>
        </ul>
      </section>
    </div>
  );
}

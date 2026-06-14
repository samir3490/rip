"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/components/auth/AuthProvider";
import type { Contact } from "@/lib/types";

export default function DashboardPage() {
  const { currentAccount, getIdToken } = useAuth();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentAccount) return;
    (async () => {
      const token = await getIdToken();
      const res = await fetch(`/api/accounts/${currentAccount.id}/contacts`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setContacts(data.contacts || []);
      }
      setLoading(false);
    })();
  }, [currentAccount, getIdToken]);

  const upcomingBirthdays = contacts.filter((c) => c.birthday).slice(0, 5);
  const byType = contacts.reduce<Record<string, number>>((acc, c) => {
    for (const t of c.relationshipTypes || []) {
      acc[t] = (acc[t] || 0) + 1;
    }
    return acc;
  }, {});

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500">{currentAccount?.name}</p>
        </div>
        <Link href="/contacts?new=1" className="btn-primary">
          Add contact
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total contacts" value={loading ? "—" : String(contacts.length)} />
        <StatCard label="With birthday" value={loading ? "—" : String(upcomingBirthdays.length)} />
        <StatCard label="Donors" value={loading ? "—" : String(byType.donor || 0)} />
        <StatCard label="Clients" value={loading ? "—" : String(byType.client || 0)} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="glass-card rounded-2xl p-6">
          <h2 className="font-semibold text-slate-900">Recent contacts</h2>
          {loading ? (
            <p className="mt-4 text-sm text-slate-500">Loading...</p>
          ) : contacts.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">
              No contacts yet.{" "}
              <Link href="/contacts?new=1" className="text-indigo-600 hover:underline">
                Add your first
              </Link>
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-100">
              {contacts.slice(0, 8).map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/contacts/${c.id}`}
                    className="flex items-center justify-between py-3 hover:text-indigo-600"
                  >
                    <span className="font-medium">
                      {c.firstName} {c.lastName}
                    </span>
                    <span className="text-xs text-slate-400">
                      {c.relationshipTypes?.slice(0, 2).join(", ") || "—"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="glass-card rounded-2xl p-6">
          <h2 className="font-semibold text-slate-900">Mode filters</h2>
          <p className="mt-1 text-sm text-slate-500">All modes enabled in this workspace</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Personal", "Business", "NGO"].map((mode) => (
              <span key={mode} className="badge badge-primary">
                {mode}
              </span>
            ))}
          </div>
          <div className="mt-6 space-y-2">
            <QuickLink href="/contacts?relationshipType=family" label="Family" />
            <QuickLink href="/contacts?relationshipType=donor" label="Donors" />
            <QuickLink href="/contacts?relationshipType=client" label="Clients" />
            <QuickLink href="/contacts?relationshipType=volunteer" label="Volunteers" />
          </div>
        </section>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass-card rounded-2xl p-5 hover-lift">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-3xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function QuickLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="block text-sm text-indigo-600 hover:underline">
      View {label.toLowerCase()} →
    </Link>
  );
}

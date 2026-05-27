import { useState } from "react";

import { BookingManager } from "../components/admin/BookingManager";
import { GalleryManager } from "../components/admin/GalleryManager";
import { ServiceManager } from "../components/admin/ServiceManager";
import { SlotManager } from "../components/admin/SlotManager";
import { useAuth } from "../context/AuthContext";

const tabs = [
  { id: "services", label: "Services" },
  { id: "bookings", label: "Bookings" },
  { id: "slots", label: "Time Slots" },
  { id: "gallery", label: "Gallery" },
] as const;

export const AdminDashboardPage = () => {
  const { profile } = useAuth();
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["id"]>("services");

  return (
    <section className="section-shell space-y-6 py-8">
      <header className="panel">
        <p className="badge">Admin Dashboard</p>
        <h1 className="mt-2 font-display text-3xl text-brand-900">Hello, {profile?.name}</h1>
        <p className="mt-1 text-sm text-slate-600">Manage services, bookings, slot timings, and work gallery from one place.</p>
      </header>

      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
              activeTab === tab.id ? "bg-brand-500 text-white" : "bg-white text-slate-700"
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "services" && <ServiceManager canEdit />}
      {activeTab === "bookings" && <BookingManager canEdit />}
      {activeTab === "slots" && <SlotManager canEdit />}
      {activeTab === "gallery" && <GalleryManager canEdit />}
    </section>
  );
};

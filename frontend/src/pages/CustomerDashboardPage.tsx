import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { ServiceCard } from "../components/services/ServiceCard";
import { useAuth } from "../context/AuthContext";
import { canCancelBooking, formatBookingDateTime } from "../lib/booking";
import { cancelBooking, fetchCustomerBookings, fetchActiveServices, seedDefaultServicesIfEmpty } from "../lib/queries";
import { seededServices } from "../lib/seed";
import type { Booking, Service } from "../types/domain";

const statusClass: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-emerald-100 text-emerald-800",
  completed: "bg-slate-200 text-slate-700",
  cancelled: "bg-rose-100 text-rose-700",
};

export const CustomerDashboardPage = () => {
  const { user, profile } = useAuth();
  const [services, setServices] = useState<Service[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!user) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await seedDefaultServicesIfEmpty(seededServices);
      const [serviceRows, bookingRows] = await Promise.all([fetchActiveServices(), fetchCustomerBookings(user.id)]);
      setServices(serviceRows);
      setBookings(bookingRows);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load dashboard");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void load();
  }, [load]);

  const onCancel = async (bookingId: string) => {
    try {
      await cancelBooking(bookingId);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to cancel booking");
    }
  };

  return (
    <section className="section-shell space-y-8 py-8">
      <header className="panel">
        <p className="badge">Customer Dashboard</p>
        <h1 className="mt-2 font-display text-3xl text-brand-900">Welcome, {profile?.name ?? "Guest"}</h1>
        <p className="mt-1 text-sm text-slate-600">Book your next appointment, track history, and manage upcoming slots.</p>
      </header>

      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-brand-900">Services</h2>
        {loading ? (
          <p className="text-sm text-slate-600">Loading services...</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                action={
                  <Link className="btn-primary w-full" to={`/book/${service.id}`}>
                    Book this service
                  </Link>
                }
              />
            ))}
          </div>
        )}
      </section>

      <section className="panel">
        <h2 className="font-display text-2xl text-brand-900">My Bookings</h2>
        {bookings.length === 0 ? (
          <p className="mt-3 text-sm text-slate-600">No bookings yet. Your appointments will appear here.</p>
        ) : (
          <div className="mt-4 space-y-3">
            {bookings.map((booking) => (
              <article key={booking.id} className="rounded-xl border border-brand-100 bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium text-slate-800">{booking.service?.name ?? "Service"}</p>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass[booking.status] ?? "bg-slate-100"}`}>
                    {booking.status}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{formatBookingDateTime(booking.starts_at, booking.ends_at)}</p>
                <p className="mt-1 text-xs text-slate-500">
                  Payment: {booking.payment_type} ({booking.payment_status})
                </p>
                {booking.status !== "cancelled" && canCancelBooking(booking.starts_at) && (
                  <button className="btn-secondary mt-3" type="button" onClick={() => void onCancel(booking.id)}>
                    Cancel Booking
                  </button>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </section>
  );
};

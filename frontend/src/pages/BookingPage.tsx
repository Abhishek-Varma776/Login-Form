import { format } from "date-fns";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { BookingForm } from "../components/booking/BookingForm";
import { useAuth } from "../context/AuthContext";
import { env } from "../lib/env";
import {
  createBooking,
  createOnlineOrder,
  fetchAvailableSlots,
  fetchServiceById,
  verifyPaymentAndConfirm,
} from "../lib/queries";
import { openRazorpayCheckout, loadRazorpayScript } from "../lib/payment";
import type { PaymentType, Service, SlotOption } from "../types/domain";

export const BookingPage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { user, session, profile } = useAuth();

  const [service, setService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [slots, setSlots] = useState<SlotOption[]>([]);
  const [selectedSlotIso, setSelectedSlotIso] = useState("");
  const [paymentType, setPaymentType] = useState<PaymentType>("online");
  const [loadingService, setLoadingService] = useState(true);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!serviceId) {
      return;
    }

    const loadService = async () => {
      setLoadingService(true);
      setErrorMessage(null);
      try {
        const found = await fetchServiceById(serviceId);
        setService(found);
      } catch (err) {
        setErrorMessage(err instanceof Error ? err.message : "Unable to load service");
      } finally {
        setLoadingService(false);
      }
    };

    void loadService();
  }, [serviceId]);

  useEffect(() => {
    if (!service) {
      return;
    }

    const loadSlots = async () => {
      setLoadingSlots(true);
      setErrorMessage(null);
      try {
        const available = await fetchAvailableSlots({
          targetDate: selectedDate,
          service,
        });
        setSlots(available);
        setSelectedSlotIso(available[0]?.startsAtIso ?? "");
      } catch (err) {
        setErrorMessage(err instanceof Error ? err.message : "Unable to load slots");
      } finally {
        setLoadingSlots(false);
      }
    };

    void loadSlots();
  }, [service, selectedDate]);

  const selectedSlot = useMemo(() => slots.find((slot) => slot.startsAtIso === selectedSlotIso), [selectedSlotIso, slots]);

  const submit = async () => {
    if (!service || !selectedSlot || !user) {
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);

    try {
      const booking = await createBooking({
        userId: user.id,
        service,
        slot: selectedSlot,
        paymentType,
      });

      if (paymentType === "cash") {
        navigate(`/booking/success/${booking.id}`, { replace: true });
        return;
      }

      if (!session) {
        throw new Error("Session expired. Please log in again.");
      }

      const sdkLoaded = await loadRazorpayScript();
      if (!sdkLoaded) {
        throw new Error("Unable to load Razorpay SDK.");
      }

      const order = await createOnlineOrder({
        bookingId: booking.id,
        amount: service.price * 100,
        accessToken: session.access_token,
      });

      const paymentResult = await openRazorpayCheckout({
        key: order.keyId || env.razorpayKeyId,
        amount: order.amount,
        currency: order.currency,
        orderId: order.orderId,
        name: "Glow Herbal Beauty Parlour",
        description: `${service.name} appointment booking`,
        customerName: profile?.name,
        customerContact: profile?.phone,
      });

      await verifyPaymentAndConfirm({
        bookingId: booking.id,
        razorpayOrderId: paymentResult.razorpay_order_id,
        razorpayPaymentId: paymentResult.razorpay_payment_id,
        razorpaySignature: paymentResult.razorpay_signature,
        accessToken: session.access_token,
      });

      navigate(`/booking/success/${booking.id}`, { replace: true });
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Unable to complete booking");
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingService) {
    return <section className="section-shell py-10 text-sm text-slate-600">Loading service details...</section>;
  }

  if (!service) {
    return <section className="section-shell py-10 text-sm text-red-700">Service not found.</section>;
  }

  return (
    <section className="section-shell py-10">
      <div className="mx-auto max-w-3xl">
        <BookingForm
          service={service}
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
          slots={slots}
          selectedSlotIso={selectedSlotIso}
          onSelectSlot={setSelectedSlotIso}
          paymentType={paymentType}
          onPaymentTypeChange={setPaymentType}
          onSubmit={submit}
          submitting={submitting}
          loadingSlots={loadingSlots}
          errorMessage={errorMessage}
        />
      </div>
    </section>
  );
};

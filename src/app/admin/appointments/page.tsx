"use client";
import { useCallback, useEffect, useState } from "react";

type CustomerInfo = {
  name?: string;
  mobile?: string;
};

type Appointment = {
  id: number;
  customer: unknown;
  barber?: string;
  services?: string;
  totalPrice?: number;
  totalTime?: number;
  status: "Pending" | "Accepted" | "Rejected";
  date?: string;
  time?: string;
  package?: string;
  packagePrice?: number;
  menCount?: number;
  womenCount?: number;
  kidsCount?: number;
};

export default function AppointmentsPage() {
  const [normalAppointments, setNormalAppointments] = useState<Appointment[]>([]);
  const [eventAppointments, setEventAppointments] = useState<Appointment[]>([]);
  const [activeTab, setActiveTab] = useState<"normal" | "event">("normal");

  const dedupeById = (items: Appointment[]) => {
    const map = new Map<number, Appointment>();
    for (const item of items) map.set(item.id, item);
    return Array.from(map.values());
  };

  /* ---------- FETCH NORMAL ---------- */
  const fetchNormal = useCallback(async () => {
    const res = await fetch("/api/booking?status=Accepted");
    const data: unknown = await res.json();
    setNormalAppointments(Array.isArray(data) ? dedupeById(data as Appointment[]) : []);
  }, []);

  /* ---------- FETCH EVENT ---------- */
  const fetchEvent = useCallback(async () => {
    const res = await fetch("/api/event-booking?status=Accepted");
    const data: unknown = await res.json();
    setEventAppointments(Array.isArray(data) ? dedupeById(data as Appointment[]) : []);
  }, []);

  useEffect(() => {
    void (async () => {
      await fetchNormal();
      await fetchEvent();
    })();
  }, [fetchEvent, fetchNormal]);

  /* ---------- COMPLETE ---------- */
  const completeAppointment = async (
    id: number,
    type: "normal" | "event"
  ) => {
    if (!window.confirm("Mark completed?")) return;

    const url =
      type === "normal"
        ? `/api/booking?id=${id}`
        : `/api/event-booking?id=${id}`;

    const res = await fetch(url, { method: "DELETE" });

    if (res.ok) {
      if (type === "normal") {
        setNormalAppointments((prev) => prev.filter((a) => a.id !== id));
      } else {
        setEventAppointments((prev) => prev.filter((a) => a.id !== id));
      }
    }
  };

  /* ---------- CUSTOMER ---------- */
  const parseCustomer = (customer: unknown): CustomerInfo => {
    if (!customer) return { name: "Unknown", mobile: "N/A" };

    if (typeof customer === "object") {
      const value = customer as CustomerInfo;
      return { name: value.name ?? "Unknown", mobile: value.mobile ?? "N/A" };
    }

    try {
      const parsed: unknown = JSON.parse(String(customer));
      if (typeof parsed === "object" && parsed !== null) {
        const value = parsed as CustomerInfo;
        return { name: value.name ?? String(customer), mobile: value.mobile ?? "N/A" };
      }
      return {
        name: String(customer),
        mobile: "N/A",
      };
    } catch {
      return { name: String(customer), mobile: "N/A" };
    }
  };

  const data =
    activeTab === "normal"
      ? normalAppointments
      : eventAppointments;

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl font-bold mb-8 text-yellow-400">
        Confirmed Appointments
      </h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setActiveTab("normal")}
          className="px-4 py-2 border border-yellow-400 rounded"
        >
          Normal
        </button>

        <button
          onClick={() => setActiveTab("event")}
          className="px-4 py-2 border border-yellow-400 rounded"
        >
          Event
        </button>
      </div>

      {data.length === 0 && (
        <p className="text-gray-400">No appointments</p>
      )}

      <div className="space-y-5">
        {data.map((a) => {
          const customer = parseCustomer(a.customer);

          return (
            <div
              key={a.id}
              className="border border-yellow-400/30 rounded-xl p-5"
            >
              <p>Client: {customer.name}</p>
              <p>Mobile: {customer.mobile}</p>

              {activeTab === "normal" && (
                <>
                  <p>Barber: {a.barber}</p>
                  <p>
                    Services:{" "}
                    {(() => {
                      try {
                        const parsed: unknown = JSON.parse(a.services || "[]");
                        if (!Array.isArray(parsed)) return a.services || "N/A";

                        return parsed
                          .map((s) =>
                            typeof s === "object" && s !== null && "name" in s
                              ? String((s as { name?: unknown }).name ?? "")
                              : String(s),
                          )
                          .join(", ");
                      } catch {
                        return a.services || "N/A";
                      }
                    })()}
                  </p>
                  <p>Date: {a.date ? new Date(a.date).toLocaleDateString() : "N/A"}</p>
                  <p>Time: {a.time}</p>
                  <p>Amount: Rs. {a.totalPrice}</p>
                </>
              )}

              {activeTab === "event" && (
                <>
                  <p>Date: {a.date ? new Date(a.date).toLocaleDateString() : "N/A"}</p>
                  <p>Package: {a.package}</p>
                  {typeof a.packagePrice === "number" && (
                    <p>Package Price: Rs. {a.packagePrice}</p>
                  )}
                  <p>
                    Persons: Men {a.menCount ?? 0} | Women {a.womenCount ?? 0} |
                    Kids {a.kidsCount ?? 0}
                  </p>
                </>
              )}

              <button
                onClick={() =>
                  completeAppointment(a.id, activeTab)
                }
                className="mt-4 bg-green-500 text-black px-4 py-2 rounded"
              >
                Complete
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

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
  paymentMethod?: string;
  status: "Pending" | "Accepted" | "Rejected";
  date?: string;
  time?: string;
  createdAt?: string;
  package?: string;
  packagePrice?: number;
  menCount?: number;
  womenCount?: number;
  kidsCount?: number;
};

export default function OwnerNotifications() {
  const [notifications, setNotifications] = useState<Appointment[]>([]);
  const [type, setType] = useState<"normal" | "event">("normal");

  const dedupeById = (items: Appointment[]) => {
    const map = new Map<number, Appointment>();
    for (const item of items) map.set(item.id, item);
    return Array.from(map.values());
  };

  /* FETCH BOOKINGS */
  const fetchNotifications = useCallback(async () => {
    try {
      const api =
        type === "normal" ? "/api/booking" : "/api/event-booking";

      const res = await fetch(api);
      const data: unknown = await res.json();

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const notPast = (d?: string) =>
        d ? new Date(d).getTime() >= today.getTime() : true;

      const pendingOnly = (Array.isArray(data) ? dedupeById(data as Appointment[]) : []).filter(
        (n) => n.status === "Pending" && notPast(n.date)
      );

      const sorted = pendingOnly.sort(
        (a, b) =>
          new Date(b.createdAt ?? 0).getTime() -
          new Date(a.createdAt ?? 0).getTime()
      );

      setNotifications(sorted);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  }, [type]);

  useEffect(() => {
    void fetchNotifications();
  }, [fetchNotifications]);

  /* UPDATE STATUS */
  const handleStatus = async (
    id: number,
    status: "Accepted" | "Rejected"
  ) => {
    try {
      const api =
        type === "normal" ? "/api/booking" : "/api/event-booking";

      const res = await fetch(api, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });

      if (!res.ok) throw new Error("Status update failed");

      await fetchNotifications();
    } catch (error) {
      console.error("Update error:", error);
    }
  };

  /* CUSTOMER PARSER */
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
      return { name: String(customer), mobile: "N/A" };
    } catch {
      return { name: String(customer), mobile: "N/A" };
    }
  };

  /* SERVICES PARSER */
  const parseServices = (services: string) => {
    try {
      const parsed: unknown = JSON.parse(services);
      return Array.isArray(parsed)
        ? parsed
            .map((s) =>
              typeof s === "object" && s !== null && "name" in s
                ? String((s as { name?: unknown }).name ?? "")
                : String(s),
            )
            .join(", ")
        : services;
    } catch {
      return services;
    }
  };

  /* TIME FORMAT */
  const formatNotificationTime = (createdAt: string) => {
    if (!createdAt) return "";
    const created = new Date(createdAt);
    const now = new Date();

    const time = created.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const diffMinutes = Math.floor(
      (now.getTime() - created.getTime()) / 60000
    );

    if (diffMinutes < 1) return "Just now";
    if (diffMinutes < 60) return `${diffMinutes} min ago`;
    if (created.toDateString() === now.toDateString())
      return `Today, ${time}`;

    const yesterday = new Date();
    yesterday.setDate(now.getDate() - 1);

    if (created.toDateString() === yesterday.toDateString())
      return `Yesterday, ${time}`;

    return `${created.toLocaleDateString("en-IN")}, ${time}`;
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl font-bold mb-6 text-yellow-400">
        Notifications
      </h1>

      {/* BOOKING TYPE SWITCH */}
      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setType("normal")}
          className={`px-5 py-2 rounded border ${
            type === "normal"
              ? "bg-yellow-400 text-black"
              : "border-gray-600"
          }`}
        >
          Normal Booking
        </button>

        <button
          onClick={() => setType("event")}
          className={`px-5 py-2 rounded border ${
            type === "event"
              ? "bg-yellow-400 text-black"
              : "border-gray-600"
          }`}
        >
          Event Booking
        </button>
      </div>

      {notifications.length === 0 && (
        <p className="text-gray-400">No notifications</p>
      )}

      <div className="space-y-5">
        {notifications.map((n) => {
          const customer = parseCustomer(n.customer);
          const services = n.services ? parseServices(n.services) : "";

          return (
            <div
              key={n.id}
              className="border border-yellow-400/30 rounded-xl p-5"
            >
              <p className="text-center text-xs text-gray-400 mb-2">
                {formatNotificationTime(n.createdAt || "")}
              </p>

              <div className="flex justify-between items-center">
                <div className="space-y-1 text-sm">
                  <p>Client Name: {customer.name}</p>
                  <p>Client Mobile: {customer.mobile}</p>

                  {type === "normal" && (
                    <>
                      <p>
                        <span className="text-gray-400">
                          Barber:
                        </span>{" "}
                        {n.barber}
                      </p>

                      <p>
                        <span className="text-gray-400">
                          Service:
                        </span>{" "}
                        {services}
                      </p>

                      <p>
                        <span className="text-gray-400">
                          Booking Date:
                        </span>{" "}
                        {n.date ? new Date(n.date).toLocaleDateString() : "N/A"}
                      </p>

                      <p>
                        <span className="text-gray-400">
                          Booking Time:
                        </span>{" "}
                        {n.time}
                      </p>

                      <p>
                        <span className="text-gray-400">
                          Total Time:
                        </span>{" "}
                        {n.totalTime} min
                      </p>

                      <p>
                        <span className="text-gray-400">
                          Amount:
                        </span>{" "}
                        Rs. {n.totalPrice}
                      </p>
                    </>
                  )}

                  {type === "event" && (
                    <>
                      <p>
                        <span className="text-gray-400">
                          Event Date:
                        </span>{" "}
                        {n.date ? new Date(n.date).toLocaleDateString() : "N/A"}
                      </p>

                      <p>
                        <span className="text-gray-400">
                          Package:
                        </span>{" "}
                        {n.package}
                      </p>

                      {typeof n.packagePrice === "number" && (
                        <p>
                          <span className="text-gray-400">
                            Package Price:
                          </span>{" "}
                          Rs. {n.packagePrice}
                        </p>
                      )}

                      <p>
                        <span className="text-gray-400">
                          Persons:
                        </span>{" "}
                        Men {n.menCount ?? 0} | Women {n.womenCount ?? 0} | Kids{" "}
                        {n.kidsCount ?? 0}
                      </p>
                    </>
                  )}

                  <p>
                    <span className="text-gray-400">
                      Status:
                    </span>{" "}
                    <span
                      className={
                        n.status === "Pending"
                          ? "text-yellow-400"
                          : n.status === "Accepted"
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    >
                      {n.status}
                    </span>
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    disabled={n.status !== "Pending"}
                    onClick={() => handleStatus(n.id, "Accepted")}
                    className="px-4 py-2 bg-white text-black rounded-lg font-semibold disabled:opacity-40"
                  >
                    Accept
                  </button>

                  <button
                    disabled={n.status !== "Pending"}
                    onClick={() => handleStatus(n.id, "Rejected")}
                    className="px-4 py-2 border border-white rounded-lg font-semibold disabled:opacity-40"
                  >
                    Reject
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

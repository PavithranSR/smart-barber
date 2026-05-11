"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

/* ---------------- DATA ---------------- */

const barbers = {
  men: ["Ramesh", "Arjun", "Kumar"],
  women: ["Anjali", "Priya"],
};

const servicesList = [
  { id: 1, name: "Hair Cut", price: 150, time: 20 },
  { id: 2, name: "Beard Trim", price: 100, time: 15 },
  { id: 3, name: "Clean Shave", price: 120, time: 15 },
  { id: 4, name: "Hair Spa", price: 300, time: 30 },
  { id: 5, name: "Facial", price: 350, time: 30 },
  { id: 6, name: "Hair Coloring", price: 500, time: 45 },
  { id: 7, name: "Head Massage", price: 150, time: 15 },
  { id: 8, name: "Beard Coloring", price: 200, time: 20 },
  { id: 9, name: "Kids Hair Cut", price: 120, time: 15 },
  { id: 10, name: "Premium Grooming", price: 600, time: 60 },
  { id: 11, name: "Face Cleanup", price: 250, time: 25 },
];

type Category = "men" | "women" | "kids";
type PaymentMethod = "online" | "offline";

/* ⏰ POPULAR TIME SLOTS */
const timeSlots = [
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
];

/* ---------------- PAGE ---------------- */

export default function BookingPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [barber, setBarber] = useState("");
  const [selectedServices, setSelectedServices] = useState<number[]>([]);
  const [payment, setPayment] = useState<PaymentMethod | "">("");

  /* ✅ DATE & TIME STATE */
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const toggleService = (id: number) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const chosenServices = servicesList.filter((s) =>
    selectedServices.includes(s.id)
  );

  const totalPrice = chosenServices.reduce((s, i) => s + i.price, 0);
  const totalTime = chosenServices.reduce((s, i) => s + i.time, 0);

  /* ---------------- BOOK FUNCTION ---------------- */

  const handleBookNow = async () => {
    if (
      !name ||
      !mobile ||
      !category ||
      !barber ||
      !date ||
      !time ||
      selectedServices.length === 0 ||
      !payment
    ) {
      alert("Please fill all details");
      return;
    }
    if (mobile.length !== 10) {
      alert("Enter a valid 10-digit mobile number");
      return;
    }

    const payload = {
      customer: { name, mobile },
      category,
      barber,
      services: chosenServices,
      totalPrice,
      totalTime,
      date,
      time,
      paymentMethod: payment,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });



      if (!res.ok) throw new Error();

      alert("Booking confirmed");
      router.push("/");
    } catch {
      alert("Booking failed");
    }

  };

  /* ---------------- UI ---------------- */

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white px-4 py-8">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* CUSTOMER */}
        <div className="border border-yellow-500/30 rounded-xl p-5">
          <h2 className="text-yellow-400 font-bold mb-4">Customer Details</h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <input
              placeholder="Name"
              className="bg-black border border-gray-700 p-3 rounded"
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="tel"
              inputMode="numeric"
              pattern="[0-9]{10}"
              maxLength={10}
              placeholder="Mobile Number"
              className="bg-black border border-gray-700 p-3 rounded"
              value={mobile}
              onChange={(e) =>
                setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
              }
            />
          </div>

          <div className="flex gap-3 mt-5">
            {["men", "women", "kids"].map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c as Category)}
                className={`px-6 py-2 rounded-full border
                  ${
                    category === c
                      ? "bg-yellow-400 text-black"
                      : "border-gray-600"
                  }`}
              >
                {c.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* BARBER */}
        {category && (
          <div className="border border-yellow-500/30 rounded-xl p-5">
            <h2 className="text-yellow-400 font-bold mb-4">Select Barber</h2>

            <div className="flex gap-3 flex-wrap">
              {(category === "kids"
                ? [...barbers.men, ...barbers.women]
                : barbers[category]
              ).map((b) => (
                <button
                  key={b}
                  onClick={() => setBarber(b)}
                  className={`px-5 py-2 rounded border
                    ${
                      barber === b
                        ? "bg-yellow-400 text-black"
                        : "border-gray-700"
                    }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 📅 DATE & ⏰ TIME */}
         {barber && (
          <div className="border border-yellow-500/30 rounded-xl p-5 flex flex-col gap-3">
            <h2 className="text-yellow-400 font-bold mb-4">
              Select Date & Time
            </h2>

            {/* DATE */}
           <input
  type="date"
  placeholder="YYYY-MM-DD"
  className="bg-black border border-gray-700 p-3 rounded w-full text-white"
  onChange={(e) => setDate(e.target.value)}
/>

            {/* TIME DROPDOWN */}
            <select
              className="bg-black border border-gray-700 p-3 rounded w-full"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            >
              <option value="">Select Time</option>
              {timeSlots.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* SERVICES */}
        {barber && (
          <div className="border border-yellow-500/30 rounded-xl p-5">
            <h2 className="text-yellow-400 font-bold mb-4">Select Services</h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {servicesList.map((s) => (
                <div
                  key={s.id}
                  onClick={() => toggleService(s.id)}
                  className={`p-4 cursor-pointer rounded border
                    ${
                      selectedServices.includes(s.id)
                        ? "border-yellow-400 bg-yellow-400/10"
                        : "border-gray-700"
                    }`}
                >
                  <h3 className="font-semibold">{s.name}</h3>
                  <p className="text-sm text-gray-400">
                    {s.time} min • ₹ {s.price}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-between mt-4">
              <p>{totalTime} min</p>
              <p className="text-yellow-400 font-bold">₹ {totalPrice}</p>
            </div>
          </div>
        )}

        {/* PAYMENT */}
        {selectedServices.length > 0 && (
          <div className="border border-yellow-500/30 rounded-xl p-5">
            <h2 className="text-yellow-400 font-bold mb-4">Payment</h2>

            <div className="flex gap-4">
              {["online", "offline"].map((p) => (
                <button
                  key={p}
                  onClick={() => setPayment(p as PaymentMethod)}
                  className={`px-6 py-2 rounded border
                    ${
                      payment === p
                        ? "bg-yellow-400 text-black"
                        : "border-gray-700"
                    }`}
                >
                  {p.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              onClick={handleBookNow}
              className="mt-6 w-full bg-yellow-400 text-black py-3 rounded font-bold"
            >
              Confirm Appointment
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

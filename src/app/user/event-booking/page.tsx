"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const packages = [
  { id: 1, name: "Low Level Package", price: 5000 },
  { id: 2, name: "Medium Package", price: 10000 },
  { id: 3, name: "High Level Package", price: 20000 },
];

type PackageOption = {
  id: number;
  name: string;
  price: number;
};

export default function EventBookingPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");

  const [men, setMen] = useState(0);
  const [women, setWomen] = useState(0);
  const [kids, setKids] = useState(0);

  const [eventDate, setEventDate] = useState("");
  const [selectedPackage, setSelectedPackage] = useState<PackageOption | null>(null);

  /* SUBMIT BOOKING */ 
  const handleSubmit = async () => {
    if (!name || !mobile || !eventDate || !selectedPackage) {
      alert("Fill all details");
      return;
    }
    if (mobile.length !== 10) {
      alert("Enter a valid 10-digit mobile number");
      return;
    }

    const payload = {
      customer: { name, mobile },
      persons: { men, women, kids },
      eventDate,
      package: selectedPackage,
      createdAt: new Date().toISOString(),
      type: "event-makeup",
    };

    const res = await fetch("/api/event-booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      alert("Booking failed");
      return;
    }

    alert("Event booking submitted!");
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white px-4 py-8">
      <div className="max-w-5xl mx-auto space-y-8">

        {/* CUSTOMER DETAILS */}
        <div className="border border-yellow-500/30 rounded-xl p-6">
          <h2 className="text-yellow-400 font-bold mb-4">
            Customer Details
          </h2>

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
        </div>

        {/* PERSON COUNT */}
        <div className="border border-yellow-500/30 rounded-xl p-6">
          <h2 className="text-yellow-400 font-bold mb-4">
            Number of Persons
          </h2>

          <div className="grid sm:grid-cols-3 gap-4">
            <input
              type="number"
              min="0"
              placeholder="Men Count"
              className="bg-black border border-gray-700 p-3 rounded"
              onChange={(e) => setMen(Number(e.target.value))}
            />

            <input
              type="number"
              min="0"
              placeholder="Women Count"
              className="bg-black border border-gray-700 p-3 rounded"
              onChange={(e) => setWomen(Number(e.target.value))}
            />

            <input
              type="number"
              min="0"
              placeholder="Kids Count"
              className="bg-black border border-gray-700 p-3 rounded"
              onChange={(e) => setKids(Number(e.target.value))}
            />
          </div>
        </div>

        {/* EVENT DATE */}
        <div className="border border-yellow-500/30 rounded-xl p-6">
          <h2 className="text-yellow-400 font-bold mb-4">
            Event Date
          </h2>

          <input
            type="date"
            className="bg-black border border-gray-700 p-3 rounded w-full"
            onChange={(e) => setEventDate(e.target.value)}
          />
        </div>

        {/* PACKAGE SELECTION */}
        <div className="border border-yellow-500/30 rounded-xl p-6">
          <h2 className="text-yellow-400 font-bold mb-4">
            Select Package
          </h2>

          <div className="grid sm:grid-cols-3 gap-4">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                onClick={() => setSelectedPackage(pkg)}
                className={`p-4 rounded border cursor-pointer
                ${
                  selectedPackage?.id === pkg.id
                    ? "bg-yellow-400/10 border-yellow-400"
                    : "border-gray-700"
                }`}
              >
                <h3 className="font-semibold">{pkg.name}</h3>
                <p className="text-gray-400 mt-1">₹ {pkg.price}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SUBMIT */}
        <button
          onClick={handleSubmit}
          className="w-full bg-yellow-400 text-black py-3 rounded font-bold text-lg"
        >
          Submit Event Booking
        </button>

      </div>
    </div>
  );
}

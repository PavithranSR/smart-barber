"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

type Service = {
  id: number;
  title: string;
  desc: string;
  imageUrl: string;
};

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await fetch("/api/services");
        const data = await res.json();
        if (active) {
          setServices(Array.isArray(data.services) ? data.services : []);
        }
      } catch {
        if (active) {
          setError("Failed to load services.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    load();
    return () => {
      active = false;
    };
  }, []);

  const handleDelete = async (id: number) => {
    const ok = confirm("Delete this service?");
    if (!ok) return;

    try {
      const res = await fetch(`/api/services?id=${id}`, { method: "DELETE" });
      if (!res.ok) {
        throw new Error("Failed to delete");
      }
      setServices((prev) => prev.filter((item) => item.id !== id));
    } catch {
      alert("Failed to delete service.");
    }
  };
  return (
    <section className="min-h-screen bg-[radial-gradient(circle_at_top,_#1a1a1a,_#050505)] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between mb-12">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-yellow-400/80">
              Admin Panel
            </p>
            <h1 className="text-4xl font-extrabold text-white mt-2">
              Services Showcase
            </h1>
            <p className="text-gray-400 mt-3 max-w-xl">
              Manage premium services that appear on the user site.
            </p>
          </div>
          <Link
            href="/admin/component-1/services/register"
            className="inline-flex items-center justify-center rounded-full border border-yellow-400 px-6 py-3 font-semibold text-yellow-300 hover:bg-yellow-400 hover:text-black transition"
          >
            Add New Service
          </Link>
        </div>

        {loading ? (
          <div className="text-center text-gray-400">Loading services...</div>
        ) : error ? (
          <div className="text-center text-red-400">{error}</div>
        ) : services.length === 0 ? (
          <div className="text-center text-gray-400">
            No services available yet.
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="group rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition hover:-translate-y-2"
              >
                <div className="relative h-56 overflow-hidden">
                  {service.imageUrl.startsWith("http") ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={service.imageUrl}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <Image
                      src={service.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-110"
                    />
                  )}
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-bold text-white">
                      {service.title}
                    </h3>
                    <span className="rounded-full bg-yellow-400/10 px-3 py-1 text-xs font-semibold text-yellow-300">
                      Premium
                    </span>
                  </div>

                  <p className="text-gray-300 text-sm">{service.desc}</p>

                  <div className="flex items-center gap-3 pt-2">
                    <Link
                      href={`/admin/component-1/services/register?id=${service.id}`}
                      className="inline-flex items-center gap-2 rounded-full border border-yellow-400/70 px-4 py-2 text-sm font-semibold text-yellow-300 hover:bg-yellow-400 hover:text-black transition"
                    >
                      <Pencil className="h-4 w-4" />
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(service.id)}
                      className="inline-flex items-center gap-2 rounded-full border border-red-500/60 px-4 py-2 text-sm font-semibold text-red-300 hover:bg-red-500 hover:text-white transition"
                    >
                      <Trash2 className="h-4 w-4" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

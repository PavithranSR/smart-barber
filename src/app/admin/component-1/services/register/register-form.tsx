"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";

type Props = {
  initialServiceId: number;
};

export default function RegisterServiceForm({ initialServiceId }: Props) {
  const router = useRouter();
  const serviceId = initialServiceId;
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "saving" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const [loadingService, setLoadingService] = useState(false);

  useEffect(() => {
    if (!serviceId) {
      return;
    }

    let active = true;
    const loadService = async () => {
      setLoadingService(true);
      try {
        const res = await fetch("/api/services");
        const data = await res.json();
        const service = data.services?.find(
          (item: { id: number }) => item.id === serviceId,
        );
        if (active && service) {
          setTitle(service.title || "");
          setDesc(service.desc || "");
          setImageUrl(service.imageUrl || "");
        }
      } catch {
        if (active) {
          setMessage("Failed to load service details.");
          setStatus("error");
        }
      } finally {
        if (active) {
          setLoadingService(false);
        }
      }
    };

    loadService();
    return () => {
      active = false;
    };
  }, [serviceId]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("saving");
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("desc", desc);
      if (imageFile) {
        formData.append("image", imageFile);
      }
      if (imageUrl) {
        formData.append("imageUrl", imageUrl);
      }

      const res = await fetch(
        serviceId ? `/api/services?id=${serviceId}` : "/api/services",
        {
          method: serviceId ? "PUT" : "POST",
          body: formData,
        },
      );

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to save service.");
      }

      setStatus("success");
      setMessage(
        serviceId
          ? "Service updated. Redirecting to services page..."
          : "Service saved. Redirecting to services page...",
      );
      setTitle("");
      setDesc("");
      setImageUrl("");
      setImageFile(null);
      router.push("/admin/component-1/services");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Failed to save service.");
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-black to-[#0f0f0f] py-24">
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-xl p-8 relative">
          <button
            type="button"
            aria-label="Close"
            onClick={() => router.push("/admin/component-1/services")}
            className="absolute right-4 top-4 rounded-full p-2 text-gray-500 hover:text-black hover:bg-gray-100 transition"
          >
            <X className="h-5 w-5" />
          </button>
          <h1 className="text-3xl font-extrabold text-black">
            {serviceId ? "Edit Service" : "Register Service"}
          </h1>
          <p className="text-gray-600 mt-2">
            {serviceId
              ? "Update the service details for customers."
              : "Add a new service for customers to see."}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700">
                Service Name
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                disabled={loadingService}
                className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-black focus:border-yellow-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700">
                Description
              </label>
              <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                required
                disabled={loadingService}
                rows={4}
                className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-black focus:border-yellow-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700">
                Upload Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                disabled={loadingService}
                className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-black"
              />
              <p className="text-xs text-gray-500 mt-2">
                You can also provide an image URL below instead of uploading.
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700">
                Image URL (optional)
              </label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://example.com/image.jpg"
                disabled={loadingService}
                className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-black focus:border-yellow-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "saving" || loadingService}
              className="w-full rounded-full bg-black py-3 font-semibold text-yellow-400 hover:bg-yellow-400 hover:text-black transition disabled:opacity-60"
            >
              {status === "saving"
                ? "Saving..."
                : serviceId
                  ? "Update Service"
                  : "Save Service"}
            </button>
          </form>

          {message && (
            <div
              className={`mt-6 rounded-lg px-4 py-3 text-sm ${
                status === "success"
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {message}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

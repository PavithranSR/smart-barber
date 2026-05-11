import Image from "next/image";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Services() {
  let services: Array<{
    id: number;
    title: string;
    desc: string;
    imageUrl: string;
  }> = [];
  let loadError = "";

  try {
    services = await prisma.service.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Failed to load services:", error);
    loadError = "We could not load services right now.";
  }

  return (
    <section className="relative overflow-hidden bg-[#0b0a09] py-24">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(255,187,61,0.18),_transparent_65%)] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 right-[-10%] h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(255,255,255,0.08),_transparent_60%)] blur-2xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.6em] text-yellow-300/70">
            Signature Services
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold text-white">
            Crafted Grooming,
            <span className="block text-yellow-300">Tailored for You</span>
          </h1>
          <p className="text-gray-300 text-center mt-4 ">
            Discover premium care with modern precision. Every service is
            designed to elevate your look and confidence.
          </p>
        </div>

        {loadError ? (
          <div className="text-center text-red-300">{loadError}</div>
        ) : services.length === 0 ? (
          <div className="text-center text-gray-400">
            No services available yet.
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition hover:-translate-y-2"
              >
                <div className="relative h-60 overflow-hidden">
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

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-white">
                      {service.title}
                    </h3>
                    <span className="rounded-full bg-yellow-400/15 px-3 py-1 text-xs font-semibold text-yellow-300">
                      Premium
                    </span>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

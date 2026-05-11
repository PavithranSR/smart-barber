import Image from "next/image";

const services = [
  {
    title: "Haircut & Styling",
    desc: "Professional haircut based on face shape and hair type.",
    img: "/image copy.png",
  },
  {
    title: "Beard Trim & Shaping",
    desc: "Sharp beard trimming for a clean, defined look.",
    img: "/image copy 2.png",
  },
  {
    title: "Clean Shave",
    desc: "Traditional razor shave with soothing aftercare.",
    img: "/image copy 3.png",
  },
  {
    title: "Hair Spa & Treatment",
    desc: "Deep conditioning and scalp nourishment.",
    img: "/image.png",
  },
  {
    title: "Hair Coloring",
    desc: "Professional coloring and grey coverage.",
    img: "/image copy 4.png",
  },
  {
    title: "Facial & Skin Care",
    desc: "Refreshing facial for glowing skin.",
    img: "/image.png",
  },
];

export default function Services() {
  return (
    <section className="bg-gradient-to-b from-black to-[#0f0f0f] py-24">
      <div className="max-w-7xl mx-auto px-6">

        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-yellow-400">
            Our Services
          </h1>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Premium grooming services crafted with precision, style, and tradition.
          </p>
        </div>

       
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="
                bg-white rounded-2xl overflow-hidden shadow-xl
                transform transition duration-300
                hover:-translate-y-2 hover:shadow-2xl
              "
            >
        
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={service.img}
                  alt={service.title}
                  fill
                  className="object-cover transition duration-500 hover:scale-110"
                />
              </div>

              <div className="p-6 text-center space-y-4">
                <h3 className="text-xl font-bold text-black">
                  {service.title}
                </h3>

                <p className="text-gray-600 text-sm">
                  {service.desc}
                </p>

                <button
                  className="
                    mt-4 w-full py-2 rounded-full
                    bg-black text-yellow-400 font-semibold
                    hover:bg-yellow-400 hover:text-black
                    transition
                  "
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

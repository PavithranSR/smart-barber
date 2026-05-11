import Image from "next/image";

export default function AboutPage() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-black to-[#111] text-white pt-28 pb-20 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-yellow-400 mb-4">
            About Our Barber Shop
          </h1>
          <p className="text-gray-400 max-w-3xl mx-auto">
            A place where tradition meets modern style — delivering premium grooming experiences.
          </p>
        </div>

        {/* Content Section */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="https://thumbs.dreamstime.com/b/classic-barber-shop-interior-leather-chairs-vintage-barber-shop-interior-exposed-brick-walls-wood-floors-classic-325566387.jpg"
              alt="Barber Shop"
              width={700}
              height={500}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30"></div>
          </div>

          {/* Text */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-yellow-400">
              More Than Just a Haircut
            </h2>

            <p className="text-gray-300 leading-relaxed">
              Our barber shop is built on passion, precision, and professionalism.
              We believe grooming is not just about looks — it’s about confidence.
            </p>

            <p className="text-gray-300 leading-relaxed">
              With skilled barbers, premium products, and a clean modern environment,
              we ensure every client walks out looking sharp and feeling refreshed.
            </p>

            <div className="grid sm:grid-cols-3 gap-6 pt-6">
              <div className="border border-gray-700 rounded-xl p-5 text-center">
                <h3 className="text-3xl font-bold text-yellow-400">10+</h3>
                <p className="text-gray-400 text-sm mt-1">Years Experience</p>
              </div>

              <div className="border border-gray-700 rounded-xl p-5 text-center">
                <h3 className="text-3xl font-bold text-yellow-400">15+</h3>
                <p className="text-gray-400 text-sm mt-1">Expert Barbers</p>
              </div>

              <div className="border border-gray-700 rounded-xl p-5 text-center">
                <h3 className="text-3xl font-bold text-yellow-400">5K+</h3>
                <p className="text-gray-400 text-sm mt-1">Happy Clients</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mission Section */}
        <div className="mt-24 bg-[#0f0f0f] border border-gray-800 rounded-2xl p-10 text-center">
          <h2 className="text-3xl font-bold text-yellow-400 mb-4">
            Our Mission
          </h2>
          <p className="text-gray-400 max-w-4xl mx-auto leading-relaxed">
            To provide high-quality grooming services with honesty, hygiene, and style —
            creating an experience that makes every customer feel valued and confident.
          </p>
        </div>

      </div>
    </section>
  );
}

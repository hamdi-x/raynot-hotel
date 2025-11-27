// import { Link } from "react-router-dom";

// export default function Home() {
//   return (
//     <div>
//       <section
//         className="h-[70vh] bg-cover bg-center flex items-center justify-center text-white"
//         style={{
//           backgroundImage:
//             "url('https://images.unsplash.com/photo-1501117716987-c8e1ecb210c7')"
//         }}
//       >
//         <div className="bg-black bg-opacity-50 px-8 py-6 rounded-2xl text-center max-w-xl">
//           <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
//             Experience World-Class Luxury
//           </h1>
//           <p className="mb-6 text-sm md:text-base text-gray-200">
//             Raynott Hotels welcomes you to premium stays, curated dining and
//             unforgettable experiences across the globe.
//           </p>
//           <Link
//             to="/booking"
//             className="inline-block px-6 py-3 bg-blue-600 rounded-full font-semibold hover:bg-blue-700 transition"
//           >
//             Book Your Stay
//           </Link>
//         </div>
//       </section>

//       <section className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6">
//         <div className="bg-white rounded-2xl shadow p-6">
//           <h3 className="font-bold text-lg mb-2">Global Locations</h3>
//           <p className="text-gray-600 text-sm">
//             Choose from our flagship properties in Dubai, Paris, Singapore,
//             London and Mumbai.
//           </p>
//         </div>
//         <div className="bg-white rounded-2xl shadow p-6">
//           <h3 className="font-bold text-lg mb-2">Luxury Rooms</h3>
//           <p className="text-gray-600 text-sm">
//             From executive rooms to private villas, every stay is crafted with
//             comfort and elegance.
//           </p>
//         </div>
//         <div className="bg-white rounded-2xl shadow p-6">
//           <h3 className="font-bold text-lg mb-2">24/7 Concierge</h3>
//           <p className="text-gray-600 text-sm">
//             Our dedicated concierge team ensures every moment of your stay is
//             seamless and memorable.
//           </p>
//         </div>
//       </section>
//     </div>
//   );
// }

import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <section
        className="h-[80vh] bg-cover bg-center flex items-center justify-center relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501117716987-c8e1ecb210c7')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>

        {/* Center Content */}
        <div className="relative z-10 text-center text-white px-6 max-w-2xl animate-fadeIn">
          <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg tracking-wide">
            Experience World-Class Luxury
          </h1>

          <p className="mt-4 text-gray-200 text-sm md:text-lg leading-relaxed">
            Raynott Hotels welcomes you to premium stays, curated dining and
            unforgettable experiences across the globe.
          </p>

          <Link
            to="/booking"
            className="inline-block mt-6 px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 shadow-lg font-semibold tracking-wide transition-all duration-300 transform hover:scale-105"
          >
            Book Your Stay
          </Link>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
        {[
          {
            title: "Global Locations",
            desc: "Choose from our flagship properties in Dubai, Paris, Singapore, London and Mumbai.",
            icon: "🌍",
          },
          {
            title: "Luxury Rooms",
            desc: "From executive rooms to private villas, every stay is crafted with comfort and elegance.",
            icon: "🏨",
          },
          {
            title: "24/7 Concierge",
            desc: "Our dedicated concierge team ensures every moment of your stay is seamless and memorable.",
            icon: "🤵",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="text-4xl mb-3">{item.icon}</div>
            <h3 className="font-bold text-xl mb-2">{item.title}</h3>
            <p className="text-gray-600 text-sm">{item.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

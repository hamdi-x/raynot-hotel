export default function Contact() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">

      {/* TITLE */}
      <h2 className="text-4xl font-extrabold text-center text-blue-700 tracking-tight">
        Contact Us
      </h2>

      <p className="text-center text-gray-600 mt-3 mb-10">
        We’re here for you 24/7 — reach out to our global hospitality team.
      </p>

      <div className="grid md:grid-cols-2 gap-10">

        {/* CONTACT INFO */}
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300">
          <h3 className="text-xl font-bold mb-6 text-gray-800">
            📞 Get in Touch
          </h3>

          <div className="space-y-5 text-gray-700 text-sm">

            <div className="flex items-start gap-4">
              <div className="text-2xl">📧</div>
              <div>
                <p className="font-semibold">Email</p>
                <p>support@raynotthotels.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-2xl">📱</div>
              <div>
                <p className="font-semibold">Phone</p>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-2xl">📍</div>
              <div>
                <p className="font-semibold">Head Office</p>
                <p>Raynott Hotels Global HQ, Dubai Marina, Dubai, UAE</p>
              </div>
            </div>

          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300">
          <h3 className="text-xl font-bold mb-6 text-gray-800">
            ✉️ Send us a Message
          </h3>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 shadow-lg transition"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}

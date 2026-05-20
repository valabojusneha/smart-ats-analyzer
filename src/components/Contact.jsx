const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 px-5"
    >

      <h2 className="text-5xl font-bold text-center mb-12">
        Contact Us
      </h2>

      <div className="max-w-3xl mx-auto backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-10 shadow-2xl">

        <div className="grid md:grid-cols-2 gap-6">

          <input
            type="text"
            placeholder="Your Name"
            className="bg-black/40 border border-gray-700 p-4 rounded-xl outline-none focus:border-blue-500"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="bg-black/40 border border-gray-700 p-4 rounded-xl outline-none focus:border-blue-500"
          />

        </div>

        <textarea
          placeholder="Your Message"
          rows="6"
          className="w-full mt-6 bg-black/40 border border-gray-700 p-4 rounded-xl outline-none focus:border-blue-500"
        ></textarea>

        <button className="mt-8 bg-blue-500 hover:bg-blue-600 hover:scale-105 px-8 py-4 rounded-xl text-lg font-semibold transition">
          Send Message
        </button>

      </div>

    </section>
  );
};

export default Contact;
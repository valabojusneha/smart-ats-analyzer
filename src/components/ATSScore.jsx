const ATSScore = () => {
  return (
    <section className="flex justify-center py-24 px-5">

      <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-700 p-12 rounded-3xl w-full max-w-md text-center shadow-xl">

        <h2 className="text-4xl font-bold">
          ATS Score
        </h2>

        <p className="text-8xl font-bold text-green-400 mt-8">
          85%
        </p>

        <div className="w-full bg-gray-800 rounded-full h-4 mt-8 overflow-hidden">

          <div className="bg-green-400 h-4 rounded-full w-[85%]"></div>

        </div>

        <p className="mt-6 text-gray-400 text-lg">
          Your resume is highly optimized for ATS systems.
        </p>

        <button className="mt-8 bg-green-500 hover:bg-green-600 hover:scale-105 px-6 py-3 rounded-xl transition">
          Download Report
        </button>

      </div>

    </section>
  );
};

export default ATSScore;
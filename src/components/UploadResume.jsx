import Loader from "./Loader";

const UploadResume = () => {
  return (
    <section
      id="upload"
      className="text-center py-24 px-5"
    >

      <h2 className="text-5xl font-bold mb-6">
        Upload Your Resume
      </h2>

      <p className="text-gray-400 mb-12 text-lg">
        Upload your resume and let AI analyze your ATS score instantly.
      </p>

      <div className="bg-gray-900 border border-gray-700 p-12 rounded-3xl max-w-2xl mx-auto shadow-lg">

        <input
          type="file"
          className="mb-8 text-gray-300"
        />

        <br />

        <button className="bg-blue-500 hover:bg-blue-600 hover:scale-105 px-8 py-4 rounded-xl text-lg font-semibold transition duration-300">
          Analyze Resume
        </button>

        <Loader />

        <div className="mt-10 text-left bg-black border border-gray-700 rounded-2xl p-6">

          <h3 className="text-2xl font-bold mb-4 text-green-400">
            Resume Analysis Result
          </h3>

          <ul className="space-y-3 text-gray-300">

            <li>✅ ATS Friendly Format</li>

            <li>⚠ Add more technical keywords</li>

            <li>✅ Strong project section</li>

            <li>⚠ Improve work experience descriptions</li>

          </ul>

        </div>

      </div>

    </section>
  );
};

export default UploadResume;
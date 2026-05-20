import { motion } from "framer-motion";

const Hero = () => {
  return (
    <motion.section
      id="home"
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="text-center py-32 px-5 bg-gradient-to-b from-black via-gray-900 to-black"
    >

      <p className="text-blue-500 font-semibold tracking-widest uppercase">
        AI Powered Resume Platform
      </p>

      <h1 className="text-4xl md:text-7xl font-bold leading-tight mt-6">
        Build a <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent animate-pulse">
          Job-Winning
        </span> Resume with AI
      </h1>

      <p className="mt-8 text-xl text-gray-400 max-w-3xl mx-auto">
        Analyze your resume, improve ATS compatibility,
        detect missing keywords, and optimize your profile
        using AI-powered suggestions.
      </p>

      <div className="flex flex-col md:flex-row justify-center gap-5 mt-12">

        <a href="#upload">
          <button className="bg-blue-500 hover:bg-blue-600 hover:scale-105 px-8 py-4 rounded-xl text-lg font-semibold transition duration-300 shadow-lg shadow-blue-500/20">
            Upload Resume
          </button>
        </a>

        <a href="#features">
          <button className="border border-gray-700 hover:border-blue-500 hover:scale-105 px-8 py-4 rounded-xl text-lg transition duration-300">
            View Features
          </button>
        </a>

      </div>

    </motion.section>
  );
};

export default Hero;
import { motion } from "framer-motion";

const Stats = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="py-24 px-5"
    >

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gray-900 border border-gray-700 rounded-3xl p-10 text-center"
        >
          <h2 className="text-6xl font-bold text-blue-500">
            10K+
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            Resumes Analyzed
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gray-900 border border-gray-700 rounded-3xl p-10 text-center"
        >
          <h2 className="text-6xl font-bold text-green-400">
            95%
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            ATS Accuracy
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gray-900 border border-gray-700 rounded-3xl p-10 text-center"
        >
          <h2 className="text-6xl font-bold text-purple-400">
            5K+
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            Active Users
          </p>
        </motion.div>

      </div>

    </motion.section>
  );
};

export default Stats;
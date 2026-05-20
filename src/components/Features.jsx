import { FaRobot, FaSearch, FaChartLine } from "react-icons/fa";
import { motion } from "framer-motion";

const Features = () => {
  return (
    <section
      id="features"
      className="py-24 px-5 md:px-10"
    >
      <h2 className="text-5xl font-bold text-center mb-16">
        Features
      </h2>

      <div className="grid md:grid-cols-3 gap-10">

        {/* Card 1 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="bg-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-blue-500"
        >
          <FaChartLine className="text-5xl text-blue-500 mb-6" />

          <h3 className="text-2xl font-bold mb-4">
            ATS Optimization
          </h3>

          <p className="text-gray-400 leading-relaxed">
            Improve resume compatibility with hiring systems
            and increase your chances of getting shortlisted.
          </p>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="bg-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-blue-500"
        >
          <FaSearch className="text-5xl text-blue-500 mb-6" />

          <h3 className="text-2xl font-bold mb-4">
            Keyword Detection
          </h3>

          <p className="text-gray-400 leading-relaxed">
            Detect missing keywords instantly and optimize
            your resume according to job descriptions.
          </p>
        </motion.div>

        {/* Card 3 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="bg-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-blue-500"
        >
          <FaRobot className="text-5xl text-blue-500 mb-6" />

          <h3 className="text-2xl font-bold mb-4">
            AI Suggestions
          </h3>

          <p className="text-gray-400 leading-relaxed">
            Get smart AI-powered recommendations to improve
            resume quality and professional presentation.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Features;
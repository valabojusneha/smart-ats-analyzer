const Footer = () => {
  return (
    <footer className="border-t border-gray-800 py-10 px-5 text-center text-gray-500">

      <h2 className="text-2xl font-bold text-white mb-4">
        Smart ATS Analyzer
      </h2>

      <p className="max-w-xl mx-auto">
        AI-powered resume optimization platform designed
        to improve ATS compatibility and help students
        build job-winning resumes.
      </p>

      <div className="flex justify-center gap-8 mt-6 flex-wrap">

        <a href="#" className="hover:text-blue-400 transition">
          GitHub
        </a>

        <a href="#" className="hover:text-blue-400 transition">
          LinkedIn
        </a>

        <a href="#contact" className="hover:text-blue-400 transition">
          Contact
        </a>

      </div>

      <p className="mt-8 text-sm">
        © 2026 Smart ATS Analyzer. All rights reserved.
      </p>

    </footer>
  );
};

export default Footer;
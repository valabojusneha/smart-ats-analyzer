import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import UploadResume from "./components/UploadResume";
import ATSScore from "./components/ATSScore";
import Features from "./components/Features";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-black text-white min-h-screen relative overflow-hidden">

      {/* Background Glow Effects */}
<div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 blur-3xl rounded-full animate-pulse"></div>

<div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full animate-pulse"></div>

      {/* Main Content */}
      <div className="relative z-10">

        <Navbar />

        <Hero />

        <Stats />

        <UploadResume />

        <ATSScore />

        <Features />

        <Contact />

        <Footer />

      </div>

    </div>
  );
}

export default App;
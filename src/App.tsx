import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';

// Simple placeholder components for other pages
const About = () => <div className="pt-32 px-4 min-h-screen container mx-auto">About Us - Under Construction</div>;
const Academics = () => <div className="pt-32 px-4 min-h-screen container mx-auto">Academics - Under Construction</div>;
const Admissions = () => <div className="pt-32 px-4 min-h-screen container mx-auto">Admissions - Under Construction</div>;
const Holistic = () => <div className="pt-32 px-4 min-h-screen container mx-auto">Holistic Development - Under Construction</div>;
const Results = () => <div className="pt-32 px-4 min-h-screen container mx-auto">Results - Under Construction</div>;
const Career = () => <div className="pt-32 px-4 min-h-screen container mx-auto">Career Guidance - Under Construction</div>;
const Contact = () => <div className="pt-32 px-4 min-h-screen container mx-auto">Contact Us - Under Construction</div>;

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans selection:bg-brand-orange/30">
        <Navbar />
        <main className="flex-grow pt-[104px] md:pt-[120px]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/holistic" element={<Holistic />} />
            <Route path="/results" element={<Results />} />
            <Route path="/career" element={<Career />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

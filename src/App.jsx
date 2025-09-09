import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Trainers from './pages/Trainers';
import Certificate from './pages/Certificate';
import Contact from './pages/Contact';
import DataAnalyst from './pages/DataAnalyst';
import DigitalMarketing from './pages/DigitalMarketing';
import FrontendDevelopment from './pages/FrontendDevelopment';
import GraphicDesigning from './pages/GraphicDesigning';
import MernStack from './pages/MernStack';
import PythonProgramming from './pages/PythonProgramming';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/trainers" element={<Trainers />} />
          <Route path="/certificate" element={<Certificate />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/data-analyst" element={<DataAnalyst />} />
          <Route path="/digital-marketing" element={<DigitalMarketing />} />
          <Route path="/frontend-development" element={<FrontendDevelopment />} />
          <Route path="/graphic-designing" element={<GraphicDesigning />} />
          <Route path="/mern-stack" element={<MernStack />} />
          <Route path="/python-programming" element={<PythonProgramming />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

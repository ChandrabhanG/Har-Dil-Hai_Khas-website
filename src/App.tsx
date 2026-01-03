import React from 'react';
import Navbar from './components/Navbar';
import Home from './index';
import Footer from './components/Footer';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ArrhythmiasDetailsPage from "./components/ArrhythmiasDetailsPage";
import AboutCAD from "./components/AboutCAD";
import HeartFailure from "./components/HeartFailure";
import TalkToCardiologist from "./components/TalkToCardiologist";
import ScrollToTop from "./components/ScrollToTop";



const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/arrhythmia-details" element={<ArrhythmiasDetailsPage />} />
        <Route path="/AboutCAD" element={<AboutCAD />} />
        <Route path="/HeartFailure" element={<HeartFailure />} />
         <Route path="/TalkToCardiologist" element={<TalkToCardiologist />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
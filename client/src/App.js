import React, { createContext, useContext, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet";
import Home from "./pages/Home";
import PracticeAreas from "./pages/PracticeAreas";
import FeeEstimator from "./pages/FeeEstimator";
import Info from "./pages/Info";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ErrorPage from "./pages/ErrorPage";
import CaseTrackRecord from "./pages/CaseTrackRecord";

export const BriefContext = createContext(null);

export const useBrief = () => useContext(BriefContext);

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  const [briefSelection, setBriefSelection] = useState({
    track: "",
    matter: "",
    estimate: "",
  });

  return (
    <BriefContext.Provider value={{ briefSelection, setBriefSelection }}>
      <div className="App">
        <BrowserRouter>
          <ScrollToTop />
          <Helmet>
            <title>Smart Green & Associates | Barristers & Solicitors</title>
            <meta
              name="description"
              content="Smart Green & Associates provides CAC registration, corporate compliance, civil and commercial litigation, land, criminal defense, probate, and labor law services across Nigeria."
            />
            <meta name="theme-color" content="#080d1a" />
            <html lang="en-NG" />
          </Helmet>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/informatii-utile" element={<Info />} />
            <Route path="/litigation-protocol" element={<Info />} />
            <Route path="/case-track-record" element={<CaseTrackRecord />} />
            <Route path="/practice-areas" element={<PracticeAreas />} />
            <Route path="/fee-estimator" element={<FeeEstimator />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<ErrorPage />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </div>
    </BriefContext.Provider>
  );
}

export default App;

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import BentoServices from './components/BentoServices';
import HowItWorks from './components/HowItWorks';
import PriceEstimator from './components/PriceEstimator';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import TrustProof from './components/TrustProof';
import Footer from './components/Footer';

function App() {
    return (
        <div className="font-sans antialiased bg-slate-50 min-h-screen selection:bg-lime-400 selection:text-indigo-950">
            <Navbar />
            <main>
                <Hero />
                <TrustBar />
                <BentoServices />
                <HowItWorks />
                <PriceEstimator />
                <Testimonials />
                <FAQ />
                <TrustProof />
            </main>
            <Footer />
        </div>
    );
}

export default App;

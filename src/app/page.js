import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import ProcessSection from '../components/ProcessSection';
import Portfolio from '../components/Portfolio';
import ReviewsSection from '../components/ReviewsSection';
import FaqSection from '../components/FaqSection';
import CelebritySpotlight from '../components/CelebritySpotlight';
import ClientRibbon from '../components/ClientRibbon';
import Footer from '../components/Footer';
import DynamicSeoHead from '../components/DynamicSeoHead';
import { getSeoMetadata } from '@/lib/getSeoMetadata';

export async function generateMetadata() {
  return await getSeoMetadata('/');
}

export default function Home() {
  return (
    <main className="home-sections min-h-screen bg-[#0A1128] flex flex-col">
      <DynamicSeoHead path="/" />
      <Navbar />
      <Hero />
      <About />
      <CelebritySpotlight />
      <ClientRibbon />
      <Services />
      <ProcessSection />
      <Portfolio />
      <ReviewsSection />
      <FaqSection />
      <Footer />
    </main>
  );
}

import Header from './components/Header';
import Hero from './components/Hero';
import Partners from './components/Partners';
import Support from './components/Support';
import Features from './components/Features';
import Benefits from './components/Benefits';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className='relative'>
      <Header />
      <Hero />
      <Partners />
      <Support />
      <Features />
      <Benefits />
      <Pricing />
      <Testimonials />
      <Footer />
    </main>
  );
}

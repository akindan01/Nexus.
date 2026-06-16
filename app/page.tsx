import Home from '@/components/Home';
import About from '@/components/About';
import Services from '@/components/Services';
import Contact from '@/components/Contact';
import Policy from '@/components/Policy';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <Services />
        <About />
        <Contact />
        <Policy />
      </main>
      <Footer />
    </>
  );
}

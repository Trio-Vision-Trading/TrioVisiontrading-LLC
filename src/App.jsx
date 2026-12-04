import Header from './sections/Header.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Pillars from './sections/Pillars.jsx';
import Categories from './sections/Categories.jsx';
import Reach from './sections/Reach.jsx';
import Reasons from './sections/Reasons.jsx';
import Steps from './sections/Steps.jsx';
import Values from './sections/Values.jsx';
import Vision from './sections/Vision.jsx';
import Contact from './sections/Contact.jsx';
import Footer from './sections/Footer.jsx';
import { WhatsAppFloat } from './sections/Icons.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Pillars />
        <Categories />
        <Reach />
        <Reasons />
        <Steps />
        <Values />
        <Vision />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

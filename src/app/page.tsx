import Navigation from '@/components/ui/Navigation';
import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import Portfolio from '@/components/sections/Portfolio';
import Values from '@/components/sections/Values';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import JsonLd from '@/components/seo/JsonLd';
import NeuralKnowledgeGraph from '@/components/seo/NeuralKnowledgeGraph';

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Sainpse Emergence",
  "url": "https://sainpse.ai",
  "logo": "https://sainpse.ai/logo.png",
  "sameAs": [
    "https://twitter.com/sainpse",
    "https://linkedin.com/company/sainpse"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-555-555-5555",
    "contactType": "customer service"
  },
  "description": "A collective intelligence consultancy merging human creativity with artificial intelligence."
};

export default function Home() {
  return (
    <>
      <Navigation />
      <JsonLd data={organizationSchema} />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Values />
        <About />
        <Contact />
        <NeuralKnowledgeGraph />
      </main>
      <Footer />
    </>
  );
}


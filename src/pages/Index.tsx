
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import ProfileImages from '@/components/ProfileImages';
import YouTubeSection from '@/components/YouTubeSection';
import SocialMedia from '@/components/SocialMedia';
import Newsletter from '@/components/Newsletter';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppWidget from '@/components/WhatsAppWidget';
import StickyBookingCTA from '@/components/StickyBookingCTA';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <About />
      <ProfileImages />
      <YouTubeSection />
      <SocialMedia />
      <Newsletter />
      <Contact />
      <Footer />
      <WhatsAppWidget />
      <StickyBookingCTA />
    </div>
  );
};

export default Index;

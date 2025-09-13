
import { Button } from '@/components/ui/button';
import { Calendar } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const StickyBookingCTA = () => {
  const location = useLocation();
  
  // Hide the sticky CTA on the booking page to avoid interference
  if (location.pathname === '/booking') {
    return null;
  }

  return (
    <div className="fixed bottom-6 left-6 z-50 animate-fade-in">
      <Link to="/booking">
        <Button 
          size="lg" 
          className="gradient-financial text-white hover:opacity-90 shadow-2xl rounded-full px-6 py-3 flex items-center space-x-2"
        >
          <Calendar size={20} />
          <span className="hidden sm:inline">Book Free Intro Call</span>
          <span className="sm:hidden">Book Call</span>
        </Button>
      </Link>
    </div>
  );
};

export default StickyBookingCTA;

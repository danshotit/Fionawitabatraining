import { Button } from '@/components/ui/button';
import { ArrowRight, Award, TrendingUp, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-12 pb-16 sm:pb-24 overflow-hidden bg-gradient-to-br from-white via-gray-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[70vh] sm:min-h-[80vh]">
          {/* Left Content */}
          <div className="animate-fade-in space-y-6 sm:space-y-8 order-2 lg:order-1">
            <div className="flex items-center space-x-3 mb-4 sm:mb-6">
              <div className="p-2 bg-financial-gold/10 rounded-full">
                <Award className="text-financial-gold" size={20} />
              </div>
              <span className="text-financial-blue font-semibold text-base sm:text-lg">Kenya's Trusted CPA & Tax Strategist</span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight font-playfair">
              Hi, I'm{' '}
              <span className="gradient-financial bg-clip-text text-transparent">
                CPA Fiona Witaba
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-lg">
              Growing up, I watched many business owners struggle with managing their books and navigating 
              tax requirements, often feeling overwhelmed and alone in the process. With my background in 
              accounting and a heart for educating and empowering others, I chose to help business owners 
              simplify their accounting and tax processes so they can focus on what truly matters: growing 
              their businesses with confidence.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/booking">
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto gradient-financial text-white hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Book Free 7-min Intro Call
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="lg"
                className="w-full sm:w-auto border-2 border-financial-blue text-financial-blue hover:bg-financial-blue hover:text-white transition-all duration-300"
                onClick={() => scrollToSection('#services')}
              >
                View Services
              </Button>
            </div>
            
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t border-gray-200">
              <div className="text-center group">
                <div className="p-2 sm:p-3 bg-financial-green/10 rounded-full w-fit mx-auto mb-2 sm:mb-3 group-hover:bg-financial-green/20 transition-colors">
                  <TrendingUp className="text-financial-green" size={20} />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-gray-900">7+</div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">Years Experience</div>
              </div>
              <div className="text-center group">
                <div className="p-2 sm:p-3 bg-financial-blue/10 rounded-full w-fit mx-auto mb-2 sm:mb-3 group-hover:bg-financial-blue/20 transition-colors">
                  <Shield className="text-financial-blue" size={20} />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-gray-900">100%</div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">Compliance Rate</div>
              </div>
              <div className="text-center group">
                <div className="p-2 sm:p-3 bg-financial-gold/10 rounded-full w-fit mx-auto mb-2 sm:mb-3 group-hover:bg-financial-gold/20 transition-colors">
                  <Award className="text-financial-gold" size={20} />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-gray-900">CPA K</div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">Certified</div>
              </div>
            </div>
          </div>
          
          <div className="relative animate-slide-in-right order-1 lg:order-2">
            <div className="relative mb-6 sm:mb-8">
              <div className="relative">
                <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg mx-auto rounded-3xl shadow-2xl hover:shadow-3xl transition-shadow duration-500 overflow-hidden">
                  <img
                    src="/lovable-uploads/7398d12a-b53e-4bf1-b59d-781f55c4f0c4.png"
                    alt="Fiona Witaba - Professional CPA"
                    className="w-full h-[400px] sm:h-[500px] object-cover object-center"
                  />
                </div>
                <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-16 h-16 sm:w-24 sm:h-24 bg-financial-gold/20 rounded-full animate-float backdrop-blur-sm" style={{ animationDelay: '1s' }}></div>
                <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 w-12 h-12 sm:w-20 sm:h-20 bg-financial-green/20 rounded-full animate-float backdrop-blur-sm" style={{ animationDelay: '2s' }}></div>
                <div className="absolute top-1/2 -left-8 sm:-left-12 w-12 h-12 sm:w-16 sm:h-16 bg-financial-blue/20 rounded-full animate-float backdrop-blur-sm" style={{ animationDelay: '0.5s' }}></div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-financial-blue via-financial-blue to-financial-green rounded-3xl p-6 sm:p-8 text-white shadow-2xl animate-float backdrop-blur-sm">
              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 font-playfair">Expert Financial Services</h3>
                <div className="grid grid-cols-1 gap-3 sm:gap-4">
                  <div className="flex items-center group">
                    <div className="w-3 h-3 bg-financial-gold rounded-full mr-4 group-hover:scale-125 transition-transform"></div>
                    <span className="text-sm sm:text-base group-hover:translate-x-1 transition-transform">Corporate Tax, PAYE & VAT Filing</span>
                  </div>
                  <div className="flex items-center group">
                    <div className="w-3 h-3 bg-financial-gold rounded-full mr-4 group-hover:scale-125 transition-transform"></div>
                    <span className="text-sm sm:text-base group-hover:translate-x-1 transition-transform">Small Business Compliance</span>
                  </div>
                  <div className="flex items-center group">
                    <div className="w-3 h-3 bg-financial-gold rounded-full mr-4 group-hover:scale-125 transition-transform"></div>
                    <span className="text-sm sm:text-base group-hover:translate-x-1 transition-transform">Trusted Professional Guidance</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/20 rounded-2xl p-4 sm:p-6 backdrop-blur-sm hover:bg-white/30 transition-colors">
                <div className="text-sm mb-3 font-medium">Client Satisfaction</div>
                <div className="flex items-center">
                  <div className="flex-1 bg-white/30 rounded-full h-3 mr-4 overflow-hidden">
                    <div className="bg-financial-gold h-3 rounded-full w-full animate-pulse"></div>
                  </div>
                  <span className="text-lg font-bold">100%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '#about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    { name: 'Tax Compliance & Planning', href: '/services/tax-compliance' },
    { name: 'Business Advisory Services', href: '/services/business-advisory' },
    { name: 'Accounting & Bookkeeping', href: '/services/accounting-bookkeeping' },
    { name: 'Audit Support', href: '/services/audit-support' },
    { name: 'Training & Workshops', href: '/services/training-workshops' },
    { name: 'Virtual Tax Training', href: '/training/virtual-tax-training' },
  ];

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center">
            <div className="text-xl sm:text-2xl font-bold gradient-financial bg-clip-text text-transparent">
              Fiona Witaba
            </div>
            <div className="hidden sm:block ml-2 text-xs sm:text-sm text-gray-600">
              CPA | Data Analyst
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 lg:space-x-8 items-center">
            {navigation.map((item) => (
              item.href.startsWith('/') ? (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-gray-700 hover:text-financial-blue transition-colors duration-200 text-sm lg:text-base"
                >
                  {item.name}
                </Link>
              ) : (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="text-gray-700 hover:text-financial-blue transition-colors duration-200 text-sm lg:text-base"
                >
                  {item.name}
                </button>
              )
            ))}
            
            {/* Services Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-gray-700 hover:text-financial-blue transition-colors duration-200 text-sm lg:text-base">
                Services
                <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64 bg-white border shadow-lg">
                {services.map((service) => (
                  <DropdownMenuItem key={service.name} asChild>
                    <Link
                      to={service.href}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-financial-blue"
                    >
                      {service.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
            <Link to="/booking">
              <Button 
                variant="outline" 
                size="sm"
                className="border-financial-blue text-financial-blue hover:bg-financial-blue hover:text-white text-xs lg:text-sm"
              >
                Book Consultation
              </Button>
            </Link>
            <a
              href="https://wa.me/254117333818"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-3 lg:px-4 py-2 rounded-md hover:bg-green-600 transition-colors duration-200 text-xs lg:text-sm"
            >
              WhatsApp
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-financial-blue p-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden animate-fade-in">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200 shadow-lg rounded-b-lg">
              {navigation.map((item) => (
                item.href.startsWith('/') ? (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="block px-3 py-3 text-gray-700 hover:text-financial-blue hover:bg-gray-50 transition-colors duration-200 rounded-md"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ) : (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className="block w-full text-left px-3 py-3 text-gray-700 hover:text-financial-blue hover:bg-gray-50 transition-colors duration-200 rounded-md"
                  >
                    {item.name}
                  </button>
                )
              ))}
              
              {/* Mobile Services Menu */}
              <div className="px-3 py-2">
                <div className="text-gray-700 font-medium mb-2">Services</div>
                {services.map((service) => (
                  <Link
                    key={service.name}
                    to={service.href}
                    className="block px-3 py-2 text-sm text-gray-600 hover:text-financial-blue hover:bg-gray-50 transition-colors duration-200 rounded-md"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
              
              <div className="flex flex-col space-y-2 px-3 pt-4 border-t border-gray-100">
                <Link to="/booking">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-financial-blue text-financial-blue hover:bg-financial-blue hover:text-white w-full"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Book Consultation
                  </Button>
                </Link>
                <a
                  href="https://wa.me/254117333818"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors duration-200 text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

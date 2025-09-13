
import { Linkedin, Mail, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/search/results/all/?keywords=cpa%20fiona%20witaba&origin=TYPEAHEAD_HISTORY&searchId=b96a89ff-d855-4cf2-953d-5c68f7f134f1&sid=0mU&spellCorrectionEnabled=true', color: 'hover:text-blue-500' },
    { 
      icon: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M19.321 5.562a5.124 5.124 0 0 1-.443-.258 6.228 6.228 0 0 1-1.137-.966c-.849-.849-1.287-1.982-1.287-3.338h-2.982v11.35c0 .849-.287 1.622-.849 2.186a3.01 3.01 0 0 1-2.186.849c-.849 0-1.622-.287-2.186-.849a3.01 3.01 0 0 1-.849-2.186c0-.849.287-1.622.849-2.186a3.01 3.01 0 0 1 2.186-.849V6.343a6.073 6.073 0 0 0-4.372 1.799 6.073 6.073 0 0 0-1.799 4.372c0 1.659.646 3.22 1.799 4.372a6.073 6.073 0 0 0 4.372 1.799c1.659 0 3.22-.646 4.372-1.799a6.073 6.073 0 0 0 1.799-4.372V8.544a8.997 8.997 0 0 0 2.982 1.798V7.36a5.49 5.49 0 0 1-2.982-1.798z"/>
        </svg>
      ), 
      href: 'https://www.tiktok.com/@cpa_fiona_witaba', 
      color: 'hover:text-gray-700' 
    },
  ];

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/#about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/#contact' },
  ];

  const services = [
    'Tax Compliance & Planning',
    'Accounting & Bookkeeping',
    'Training & Workshops',
    'Business Advisory',
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-2xl font-bold gradient-gold bg-clip-text text-transparent mb-2">
                Fiona Witaba
              </h3>
              <p className="text-gray-300 text-sm mb-4">
                Certified Public Accountant | Data Analyst
              </p>
              <p className="text-gray-400 leading-relaxed">
                Empowering businesses to achieve financial clarity, compliance, and sustainable 
                growth through expert tax consultation, data-driven insights, and comprehensive 
                financial solutions.
              </p>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-financial-gold flex-shrink-0" />
                <a 
                  href="mailto:fiona@fionawitabacpa.com" 
                  className="text-gray-300 hover:text-financial-gold transition-colors break-all"
                >
                  fiona@fionawitabacpa.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-financial-gold flex-shrink-0" />
                <a 
                  href="tel:+254117333818" 
                  className="text-gray-300 hover:text-financial-gold transition-colors"
                >
                  +254 117 333 818
                </a>
              </div>
            </div>

            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-gray-400 ${social.color} transition-colors duration-200 p-2 hover:bg-gray-800 rounded-full`}
                  aria-label={`Follow on social media`}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-financial-gold transition-colors duration-200 block py-1"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <span className="text-gray-400 block py-1">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} Fiona Witaba - Ornyx Wallet Consultants. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-financial-gold text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-financial-gold text-sm transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

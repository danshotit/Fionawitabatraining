import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, BookOpenCheck, BarChart3, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Services = () => {
  const services = [
    {
      icon: Calculator,
      title: "Tax Compliance & Planning",
      description: "Comprehensive tax solutions including filing, planning, and KRA compliance to keep your business on track.",
      features: ["Corporate Tax Filing", "VAT Management", "Individual Returns", "Tax Planning"],
      link: "/services/tax-compliance"
    },
    {
      icon: BookOpenCheck,
      title: "Accounting & Bookkeeping",
      description: "Keep accurate financial records with our expert bookkeeping services. Focus on growth, not paperwork.",
      features: ["Monthly Reporting", "Financial Statements", "Budgeting", "Cash Flow Management"],
      link: "/services/accounting-bookkeeping"
    },
    {
      icon: BarChart3,
      title: "Training & Workshops",
      description: "Empower your team with practical accounting and tax training. Build in-house expertise and compliance.",
      features: ["Tax Updates", "Accounting Software", "Financial Literacy", "Compliance Training"],
      link: "/services/training-workshops"
    },
    {
      icon: Users,
      title: "Business Advisory",
      description: "Strategic advice to optimize your business operations, improve profitability, and achieve sustainable growth.",
      features: ["Financial Analysis", "Strategic Planning", "Performance Improvement", "Risk Management"],
      link: "/services/business-advisory"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our <span className="gradient-financial bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We offer a comprehensive suite of accounting, tax, and business advisory services tailored to meet the unique needs of your business.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="p-6">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-financial-blue text-white mb-4 mx-auto">
                  <service.icon size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 text-center mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm text-center mb-4">{service.description}</p>
                <ul className="text-gray-600 text-sm">
                  {service.features.map((feature, i) => (
                    <li key={i} className="mb-1 flex items-center">
                      <span className="text-financial-blue mr-2">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="px-6 py-4 bg-gray-100 border-t border-gray-200 text-center">
                <Link to={service.link}>
                  <Button className="w-full">Learn More</Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

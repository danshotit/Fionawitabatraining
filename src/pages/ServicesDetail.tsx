
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calculator, FileText, TrendingUp, Shield, Users, BookOpen, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServicesDetailPage = () => {
  const services = [
    {
      icon: Calculator,
      title: 'Tax Compliance & Advisory',
      description: 'Comprehensive tax solutions to keep your business compliant and optimize your tax position.',
      features: [
        'VAT Registration & Filing',
        'Corporate Income Tax',
        'Personal Income Tax',
        'Tax Planning & Strategy',
        'KRA Compliance',
        'Tax Dispute Resolution'
      ],
      benefits: [
        'Reduce tax liabilities legally',
        'Avoid penalties and interest',
        'Stay updated with tax law changes',
        'Peace of mind with expert handling'
      ]
    },
    {
      icon: FileText,
      title: 'Financial Reporting',
      description: 'Professional financial statements and reports that provide clarity and support decision-making.',
      features: [
        'Monthly Financial Statements',
        'Annual Report Preparation',
        'Management Reporting',
        'GAAP/IFRS Compliance',
        'Audit Support',
        'Financial Analysis'
      ],
      benefits: [
        'Clear financial picture',
        'Investor-ready reports',
        'Regulatory compliance',
        'Better business decisions'
      ]
    },
    {
      icon: TrendingUp,
      title: 'Data Analytics',
      description: 'Transform your financial data into actionable insights for strategic business growth.',
      features: [
        'Financial Trend Analysis',
        'Performance Dashboards',
        'Predictive Modeling',
        'Cost Analysis',
        'Revenue Optimization',
        'Custom Reports'
      ],
      benefits: [
        'Data-driven decisions',
        'Identify growth opportunities',
        'Optimize resource allocation',
        'Improve profitability'
      ]
    },
    {
      icon: Shield,
      title: 'Internal Controls',
      description: 'Develop robust systems to safeguard assets and ensure operational efficiency.',
      features: [
        'Risk Assessment',
        'Process Design',
        'Control Testing',
        'Fraud Prevention',
        'Compliance Monitoring',
        'Policy Development'
      ],
      benefits: [
        'Asset protection',
        'Operational efficiency',
        'Risk mitigation',
        'Regulatory compliance'
      ]
    },
    {
      icon: Users,
      title: 'Business Consultancy',
      description: 'Strategic financial guidance to optimize operations and drive growth.',
      features: [
        'Financial Planning',
        'Business Strategy',
        'Performance Review',
        'Growth Planning',
        'Cash Flow Management',
        'Investment Analysis'
      ],
      benefits: [
        'Strategic direction',
        'Improved performance',
        'Sustainable growth',
        'Enhanced profitability'
      ]
    },
    {
      icon: BookOpen,
      title: 'Bookkeeping Services',
      description: 'Comprehensive bookkeeping solutions for accurate financial record-keeping.',
      features: [
        'Daily Transactions',
        'Reconciliations',
        'Payroll Processing',
        'Monthly Reports',
        'Invoice Management',
        'Expense Tracking'
      ],
      benefits: [
        'Accurate records',
        'Time savings',
        'Tax readiness',
        'Financial clarity'
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-financial-blue to-financial-green text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Professional Financial Services
              </h1>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
                Comprehensive financial solutions designed to drive your business success through expert guidance and data-driven insights.
              </p>
              <Link to="/booking">
                <Button size="lg" className="bg-white text-financial-blue hover:bg-gray-100">
                  Schedule Free Consultation
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Services Detail */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-20">
              {services.map((service, index) => (
                <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                  <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="bg-financial-blue/10 p-4 rounded-lg">
                        <service.icon className="text-financial-blue" size={40} />
                      </div>
                      <h2 className="text-3xl font-bold text-gray-900">{service.title}</h2>
                    </div>
                    <p className="text-xl text-gray-600 mb-8">{service.description}</p>
                    <Link to="/booking">
                      <Button size="lg" className="gradient-financial text-white hover:opacity-90">
                        Get Started Today
                      </Button>
                    </Link>
                  </div>
                  
                  <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card className="border-0 shadow-lg">
                        <CardHeader>
                          <CardTitle className="text-lg">What's Included</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {service.features.map((feature, featureIndex) => (
                              <li key={featureIndex} className="flex items-center text-sm">
                                <CheckCircle className="text-financial-green mr-2" size={16} />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                      
                      <Card className="border-0 shadow-lg">
                        <CardHeader>
                          <CardTitle className="text-lg">Key Benefits</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {service.benefits.map((benefit, benefitIndex) => (
                              <li key={benefitIndex} className="flex items-center text-sm">
                                <TrendingUp className="text-financial-gold mr-2" size={16} />
                                {benefit}
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Financial Processes?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Let's discuss how my expertise can help your business achieve its financial goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking">
                <Button size="lg" className="gradient-financial text-white hover:opacity-90">
                  Book Free Consultation
                </Button>
              </Link>
              <Link to="/#contact">
                <Button size="lg" variant="outline" className="border-financial-blue text-financial-blue hover:bg-financial-blue hover:text-white">
                  Contact Me
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default ServicesDetailPage;

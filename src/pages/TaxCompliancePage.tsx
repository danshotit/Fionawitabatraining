
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calculator, CheckCircle, Clock, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const TaxCompliancePage = () => {
  const features = [
    'Corporate Tax Filing & Planning',
    'Individual Tax Returns (PAYE)',
    'VAT Registration & Compliance',
    'Withholding Tax Management',
    'Excise Tax Advisory',
    'Late-filing Penalty Avoidance',
    'Tax Optimization Strategies',
    'KRA Correspondence Handling'
  ];

  const benefits = [
    'Reduce tax liabilities legally',
    'Avoid costly penalties and interest',
    'Stay compliant with changing regulations',
    'Peace of mind with expert handling',
    'Timely filing and payments',
    'Strategic tax planning'
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-financial-blue to-financial-green text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <Calculator size={64} className="text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 font-playfair">
                Tax Compliance & Planning
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Comprehensive tax solutions to keep your business compliant and optimize your tax position. 
                Avoid penalties and maximize savings with expert guidance.
              </p>
              <Link to="/booking">
                <Button size="lg" className="bg-white text-financial-blue hover:bg-gray-100">
                  Schedule Consultation
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
              {/* What's Included */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center">
                    <CheckCircle className="text-financial-green mr-3" size={24} />
                    What's Included
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <div className="w-2 h-2 bg-financial-blue rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Key Benefits */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center">
                    <Shield className="text-financial-gold mr-3" size={24} />
                    Key Benefits
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {benefits.map((benefit, index) => (
                      <li key={index} className="flex items-center">
                        <div className="w-2 h-2 bg-financial-green rounded-full mr-3"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Process */}
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-8 font-playfair">How We Work</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { step: '1', title: 'Assessment', desc: 'Review your current tax position' },
                  { step: '2', title: 'Planning', desc: 'Develop optimization strategies' },
                  { step: '3', title: 'Filing', desc: 'Accurate and timely submissions' },
                  { step: '4', title: 'Monitoring', desc: 'Ongoing compliance support' }
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="bg-financial-blue text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                      {item.step}
                    </div>
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-financial-blue text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4 font-playfair">
              Ready to Optimize Your Tax Strategy?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Get expert guidance on tax compliance and planning. Book a consultation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking">
                <Button size="lg" className="bg-white text-financial-blue hover:bg-gray-100">
                  Book Consultation
                </Button>
              </Link>
              <Link to="/#contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-financial-blue">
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

export default TaxCompliancePage;

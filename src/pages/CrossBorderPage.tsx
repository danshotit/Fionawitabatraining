
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building, Globe, Users, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const CrossBorderPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-16">
        <section className="py-20 bg-gradient-to-br from-financial-blue to-financial-green text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <Globe size={64} className="text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 font-playfair">
                Cross-Border Structuring
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Expert guidance for expatriates and foreign investors on Kenyan tax requirements and compliance.
              </p>
              <Link to="/booking">
                <Button size="lg" className="bg-white text-financial-blue hover:bg-gray-100">
                  Get Expert Guidance
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Users, title: 'Foreign Investor Advisory', desc: 'Complete guidance for international investors' },
                { icon: Shield, title: 'Expat Tax Planning', desc: 'Specialized tax planning for expatriates' },
                { icon: Building, title: 'Structure Optimization', desc: 'Optimal corporate structure design' },
                { icon: Globe, title: 'Transfer Pricing', desc: 'International transfer pricing compliance' }
              ].map((service, index) => (
                <Card key={index} className="text-center border-0 shadow-lg">
                  <CardHeader>
                    <div className="bg-financial-blue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <service.icon className="text-financial-blue" size={32} />
                    </div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{service.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-financial-blue text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4 font-playfair">Need Cross-Border Expertise?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Navigate Kenyan tax requirements with confidence as a foreign investor or expatriate.
            </p>
            <Link to="/booking">
              <Button size="lg" className="bg-white text-financial-blue hover:bg-gray-100">
                Schedule Consultation
              </Button>
            </Link>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default CrossBorderPage;


import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, TrendingUp, Building, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

const BusinessAdvisoryPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-16">
        <section className="py-20 bg-gradient-to-br from-financial-green to-financial-gold text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <Users size={64} className="text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 font-playfair">
                Business Advisory
              </h1>
              <p className="text-xl text-green-100 mb-8">
                Strategic guidance including entity structuring, MEFAs, and cash-flow modeling for business growth.
              </p>
              <Link to="/booking">
                <Button size="lg" className="bg-white text-financial-green hover:bg-gray-100">
                  Get Strategic Advice
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Building, title: 'Entity Structuring', desc: 'Optimal business structure planning' },
                { icon: TrendingUp, title: 'Mergers & Acquisitions', desc: 'Strategic M&A advisory services' },
                { icon: DollarSign, title: 'Cash Flow Modeling', desc: 'Financial forecasting and planning' },
                { icon: Users, title: 'Strategic Planning', desc: 'Long-term business strategy development' }
              ].map((service, index) => (
                <Card key={index} className="text-center border-0 shadow-lg">
                  <CardHeader>
                    <div className="bg-financial-green/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <service.icon className="text-financial-green" size={32} />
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

        <section className="py-20 bg-financial-green text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4 font-playfair">Ready to Grow Your Business?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Get expert business advisory services to take your company to the next level.
            </p>
            <Link to="/booking">
              <Button size="lg" className="bg-white text-financial-green hover:bg-gray-100">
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

export default BusinessAdvisoryPage;


import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, CheckCircle, FileText, BarChart } from 'lucide-react';
import { Link } from 'react-router-dom';

const AuditSupportPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-16">
        <section className="py-20 bg-gradient-to-br from-financial-gold to-financial-blue text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <Shield size={64} className="text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 font-playfair">
                Audit Support & Review
              </h1>
              <p className="text-xl text-yellow-100 mb-8">
                Professional audit preparation and financial review services to ensure compliance and accuracy.
              </p>
              <Link to="/booking">
                <Button size="lg" className="bg-white text-financial-blue hover:bg-gray-100">
                  Get Audit Support
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: FileText, title: 'Audit Preparation', desc: 'Complete documentation and file organization' },
                { icon: BarChart, title: 'Financial Reviews', desc: 'Comprehensive financial statement analysis' },
                { icon: Shield, title: 'Internal Controls', desc: 'Assessment and improvement recommendations' },
                { icon: CheckCircle, title: 'Compliance Testing', desc: 'Ensure adherence to regulations and standards' }
              ].map((service, index) => (
                <Card key={index} className="text-center border-0 shadow-lg">
                  <CardHeader>
                    <div className="bg-financial-gold/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <service.icon className="text-financial-gold" size={32} />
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

        <section className="py-20 bg-financial-gold text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4 font-playfair">Ready for Your Audit?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Get professional support to ensure your audit goes smoothly.
            </p>
            <Link to="/booking">
              <Button size="lg" className="bg-white text-financial-gold hover:bg-gray-100">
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

export default AuditSupportPage;

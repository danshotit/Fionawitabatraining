
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, CheckCircle, Users, Video, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const TrainingWorkshopsPage = () => {
  const programs = [
    {
      title: 'KRA iTax Training',
      description: 'Master the KRA iTax system for efficient tax filing',
      features: ['System navigation', 'Return filing', 'Payment processing', 'Common troubleshooting']
    },
    {
      title: 'E-tims Implementation',
      description: 'Complete setup and training on the E-tims system',
      features: ['System setup', 'Invoice generation', 'Integration basics', 'Compliance requirements']
    },
    {
      title: 'M-Pesa Integration',
      description: 'Learn to integrate M-Pesa payments into your business',
      features: ['API setup', 'Payment processing', 'Reconciliation', 'Security best practices']
    },
    {
      title: 'Excel for Finance',
      description: 'Advanced Excel skills for financial professionals',
      features: ['Financial modeling', 'Advanced formulas', 'Data analysis', 'Dashboard creation']
    }
  ];

  const formats = [
    {
      icon: Video,
      title: 'Virtual Sessions',
      description: 'Live online training via Zoom or Google Meet',
      features: ['Interactive sessions', 'Screen sharing', 'Recording available', 'Q&A support']
    },
    {
      icon: MapPin,
      title: 'Physical Workshops',
      description: 'In-person training at our Nairobi office',
      features: ['Hands-on practice', 'Direct interaction', 'Group exercises', 'Certificate provided']
    },
    {
      icon: Users,
      title: 'Group Training',
      description: 'Customized training for teams and organizations',
      features: ['Custom curriculum', 'Team building', 'Bulk pricing', 'Follow-up support']
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-financial-blue to-financial-gold text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <GraduationCap size={64} className="text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 font-playfair">
                Training & Workshops
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Individual and group training on KRA iTax, E-tims, M-Pesa integrations, and Excel for finance. 
                Available both virtually and in-person.
              </p>
              <Link to="/booking">
                <Button size="lg" className="bg-white text-financial-blue hover:bg-gray-100">
                  Book Training Session
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Training Programs */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4 font-playfair">Training Programs</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Comprehensive training programs designed to enhance your technical and financial skills
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {programs.map((program, index) => (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-xl text-financial-blue">{program.title}</CardTitle>
                    <p className="text-gray-600">{program.description}</p>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-semibold mb-3">What You'll Learn:</h4>
                    <ul className="space-y-2">
                      {program.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <CheckCircle className="text-financial-green mr-2" size={16} />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Training Formats */}
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4 font-playfair">Training Formats</h2>
              <p className="text-xl text-gray-600 mb-12">Choose the format that works best for you</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {formats.map((format, index) => (
                  <Card key={index} className="border-0 shadow-lg">
                    <CardHeader className="text-center">
                      <div className="bg-financial-blue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <format.icon className="text-financial-blue" size={32} />
                      </div>
                      <CardTitle className="text-xl">{format.title}</CardTitle>
                      <p className="text-gray-600">{format.description}</p>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {format.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center">
                            <div className="w-2 h-2 bg-financial-blue rounded-full mr-3"></div>
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Pricing Info */}
            <div className="bg-gray-50 rounded-xl p-8 text-center">
              <h2 className="text-2xl font-bold mb-4 font-playfair">Flexible Pricing Options</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Individual Sessions</h3>
                  <p className="text-gray-600">One-on-one personalized training tailored to your needs</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Group Workshops</h3>
                  <p className="text-gray-600">Cost-effective training for teams with bulk discounts</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Corporate Packages</h3>
                  <p className="text-gray-600">Customized training programs for larger organizations</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-financial-gold text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4 font-playfair">
              Ready to Enhance Your Skills?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join our training programs and master the tools and systems that will advance your career.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking">
                <Button size="lg" className="bg-white text-financial-gold hover:bg-gray-100">
                  Book Training Session
                </Button>
              </Link>
              <Link to="/#contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-financial-gold">
                  Get Custom Quote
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

export default TrainingWorkshopsPage;

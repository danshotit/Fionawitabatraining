
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, CheckCircle, Cloud, Calculator } from 'lucide-react';
import { Link } from 'react-router-dom';

const AccountingBookkeepingPage = () => {
  const features = [
    'Complete Account Setup',
    'Bank & Credit Card Reconciliations',
    'QuickBooks Implementation & Training',
    'Cloud-based System Migration',
    'Monthly Financial Reports',
    'Accounts Payable/Receivable Management',
    'Expense Tracking & Categorization',
    'Financial Statement Preparation'
  ];

  const benefits = [
    'Accurate financial records',
    'Real-time financial visibility',
    'Streamlined processes',
    'Tax-ready documentation',
    'Better cash flow management',
    'Reduced administrative burden'
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-financial-green to-financial-blue text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <FileText size={64} className="text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 font-playfair">
                Accounting & Bookkeeping
              </h1>
              <p className="text-xl text-green-100 mb-8">
                Complete setup, reconciliations, and cloud-based systems using QuickBooks. 
                Keep your financial records accurate and up-to-date.
              </p>
              <Link to="/booking">
                <Button size="lg" className="bg-white text-financial-green hover:bg-gray-100">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
              {/* Services Included */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center">
                    <CheckCircle className="text-financial-green mr-3" size={24} />
                    Services Included
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <div className="w-2 h-2 bg-financial-green rounded-full mr-3"></div>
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
                    <Calculator className="text-financial-blue mr-3" size={24} />
                    Key Benefits
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {benefits.map((benefit, index) => (
                      <li key={index} className="flex items-center">
                        <div className="w-2 h-2 bg-financial-blue rounded-full mr-3"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* QuickBooks Focus */}
            <div className="bg-gray-50 rounded-xl p-8 mb-16">
              <div className="text-center mb-8">
                <Cloud size={48} className="text-financial-blue mx-auto mb-4" />
                <h2 className="text-3xl font-bold font-playfair">QuickBooks Specialist</h2>
                <p className="text-xl text-gray-600 mt-4">
                  Certified QuickBooks ProAdvisor with extensive experience in cloud-based accounting systems
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Setup & Migration</h3>
                  <p className="text-gray-600">Complete system setup and data migration from existing systems</p>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Training & Support</h3>
                  <p className="text-gray-600">Comprehensive training for you and your team</p>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ongoing Management</h3>
                  <p className="text-gray-600">Monthly maintenance and optimization</p>
                </div>
              </div>
            </div>

            {/* Service Packages */}
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-8 font-playfair">Service Packages</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-2 border-gray-200 hover:border-financial-green transition-colors">
                  <CardHeader>
                    <CardTitle className="text-xl">Basic Setup</CardTitle>
                  </CardHeader>
                  <CardContent className="text-left">
                    <ul className="space-y-2 mb-4">
                      <li>• Chart of accounts setup</li>
                      <li>• Initial data entry</li>
                      <li>• Basic reconciliation</li>
                      <li>• Monthly statements</li>
                    </ul>
                    <p className="text-sm text-gray-600">Perfect for small businesses starting out</p>
                  </CardContent>
                </Card>
                
                <Card className="border-2 border-financial-green">
                  <CardHeader>
                    <CardTitle className="text-xl">Complete Package</CardTitle>
                    <div className="bg-financial-green text-white px-2 py-1 rounded text-sm w-fit">Most Popular</div>
                  </CardHeader>
                  <CardContent className="text-left">
                    <ul className="space-y-2 mb-4">
                      <li>• Everything in Basic</li>
                      <li>• QuickBooks setup & training</li>
                      <li>• Monthly reconciliations</li>
                      <li>• Financial reporting</li>
                      <li>• Ongoing support</li>
                    </ul>
                    <p className="text-sm text-gray-600">Comprehensive solution for growing businesses</p>
                  </CardContent>
                </Card>
                
                <Card className="border-2 border-gray-200 hover:border-financial-blue transition-colors">
                  <CardHeader>
                    <CardTitle className="text-xl">Enterprise</CardTitle>
                  </CardHeader>
                  <CardContent className="text-left">
                    <ul className="space-y-2 mb-4">
                      <li>• Everything in Complete</li>
                      <li>• Multi-entity setup</li>
                      <li>• Advanced reporting</li>
                      <li>• Integration setup</li>
                      <li>• Priority support</li>
                    </ul>
                    <p className="text-sm text-gray-600">For established businesses with complex needs</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-financial-green text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4 font-playfair">
              Ready to Streamline Your Bookkeeping?
            </h2>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              Get professional bookkeeping services with modern cloud-based solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking">
                <Button size="lg" className="bg-white text-financial-green hover:bg-gray-100">
                  Schedule Consultation
                </Button>
              </Link>
              <Link to="/#contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-financial-green">
                  Learn More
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

export default AccountingBookkeepingPage;

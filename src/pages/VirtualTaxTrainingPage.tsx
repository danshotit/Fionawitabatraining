import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  Clock, 
  Users, 
  CheckCircle, 
  Phone, 
  MessageCircle,
  CreditCard,
  Star
} from 'lucide-react';
import TrainingBookingForm from '@/components/TrainingBookingForm';

const VirtualTaxTrainingPage = () => {
  const [showBookingForm, setShowBookingForm] = useState(false);

  const trainingDetails = {
    title: "4-DAY VIRTUAL TAX TRAINING",
    subtitle: "for Small Businesses", 
    dates: "15th - 18th September",
    time: "10:30am - 12:00 Noon",
    fee: "KES 7,000",
    tillNumber: "3607940",
    phone: "+254117333818",
    whatsappGroup: "https://chat.whatsapp.com/your-group-link"
  };

  const targetAudience = [
    "Entrepreneurs",
    "Freelancers", 
    "Business Owners",
    "Creatives",
    "Remote Workers",
    "People with side hustles",
    "Those with more than one source of income"
  ];

  const topicsCovered = [
    { icon: CheckCircle, topic: "E-tims", description: "Electronic Tax Invoice Management System setup and usage" },
    { icon: CheckCircle, topic: "Filing Returns", description: "Step-by-step guide to filing various tax returns" },
    { icon: CheckCircle, topic: "Taxation for small businesses", description: "Understanding tax obligations for SMEs" },
    { icon: CheckCircle, topic: "Record Keeping Planning", description: "Organizing and maintaining proper business records" },
    { icon: CheckCircle, topic: "How to reduce your taxes legally", description: "Legal tax reduction strategies and deductions" },
    { icon: CheckCircle, topic: "Tax Strategies for minimizing taxes", description: "Advanced planning techniques to minimize tax liability" },
    { icon: CheckCircle, topic: "Financial statements", description: "Creating and understanding essential financial reports" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              
              {/* Left Content */}
              <div className="text-center lg:text-left">
                <Badge className="mb-4 bg-red-100 text-red-800 border-red-200">
                  <Star className="w-4 h-4 mr-1" />
                  TAXES PAID
                </Badge>
                
                <h1 className="text-4xl lg:text-6xl font-bold text-amber-900 mb-4">
                  {trainingDetails.title}
                </h1>
                <p className="text-2xl lg:text-3xl text-amber-800 font-light italic mb-8">
                  {trainingDetails.subtitle}
                </p>

                {/* Training Info Cards */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <Card className="bg-amber-100 border-amber-200">
                    <CardContent className="p-4 text-center">
                      <Calendar className="w-6 h-6 text-amber-800 mx-auto mb-2" />
                      <p className="text-sm font-medium text-amber-800">Date</p>
                      <p className="text-lg font-bold text-amber-900">{trainingDetails.dates}</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-amber-100 border-amber-200">
                    <CardContent className="p-4 text-center">
                      <Clock className="w-6 h-6 text-amber-800 mx-auto mb-2" />
                      <p className="text-sm font-medium text-amber-800">Time</p>
                      <p className="text-lg font-bold text-amber-900">{trainingDetails.time}</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Fee Section */}
                <Card className="bg-gradient-to-r from-amber-600 to-orange-600 text-white mb-8">
                  <CardContent className="p-6 text-center">
                    <p className="text-3xl font-bold mb-2">Fee: {trainingDetails.fee}</p>
                    <p className="text-sm opacity-90">Buy Goods Till Number</p>
                    <p className="text-2xl font-bold">{trainingDetails.tillNumber}</p>
                  </CardContent>
                </Card>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button 
                    onClick={() => setShowBookingForm(true)}
                    size="lg"
                    className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-8 py-4 text-lg"
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    Register Now
                  </Button>
                  
          <a 
            href={`https://wa.me/${trainingDetails.phone}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button 
              variant="outline" 
              size="lg"
              className="border-amber-600 text-amber-700 hover:bg-amber-50 px-8 py-4 text-lg w-full sm:w-auto"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp
            </Button>
          </a>
                </div>
              </div>

              {/* Right Image */}
              <div className="order-first lg:order-last">
                <div className="relative">
                  <img 
                    src="/lovable-uploads/cfcceffc-2551-4b50-ae8a-e89829f8f63c.png"
                    alt="Fiona Witaba - Tax Training Instructor"
                    className="w-full max-w-md mx-auto rounded-lg shadow-2xl"
                  />
                  <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-lg shadow-lg">
                    <div className="flex items-center space-x-2">
                      <Phone className="w-5 h-5 text-amber-600" />
                      <div>
                        <p className="text-sm font-medium">Call or WhatsApp</p>
                        <p className="text-lg font-bold text-amber-700">{trainingDetails.phone}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Designed for <span className="text-amber-600">Entrepreneurs</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              This training is perfect for:
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {targetAudience.map((audience, index) => (
                <Card key={index} className="p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-center">
                    <Users className="w-6 h-6 text-amber-600 mr-2" />
                    <span className="text-sm font-medium text-gray-700">{audience}</span>
                  </div>
                </Card>
              ))}
            </div>
            
            <p className="text-lg text-gray-600 mt-8 italic">
              People with side hustles and those with more than one source of income
            </p>
          </div>
        </div>
      </section>

      {/* Topics Covered Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              Topics <span className="text-amber-600">Covered</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topicsCovered.map((item, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center space-x-3">
                      <item.icon className="w-6 h-6 text-green-600" />
                      <CardTitle className="text-lg text-gray-900">{item.topic}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gradient-to-r from-amber-600 to-orange-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-8">For More Information</h2>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 mb-8">
            <a 
              href={`tel:${trainingDetails.phone}`}
              className="flex items-center space-x-2 text-xl hover:text-amber-200 transition-colors"
            >
              <Phone className="w-6 h-6" />
              <span>{trainingDetails.phone}</span>
            </a>
            
            <a 
              href={`https://wa.me/${trainingDetails.phone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-xl hover:text-amber-200 transition-colors"
            >
              <MessageCircle className="w-6 h-6" />
              <span>WhatsApp</span>
            </a>
            
            <a 
              href={trainingDetails.whatsappGroup}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-xl hover:text-amber-200 transition-colors"
            >
              <Users className="w-6 h-6" />
              <span>Join WhatsApp Group</span>
            </a>
          </div>
          
          <Button 
            onClick={() => setShowBookingForm(true)}
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-amber-600 px-8 py-4 text-lg"
          >
            Register for Training
          </Button>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-8 bg-amber-900 text-center">
        <p className="text-amber-100 text-lg mb-2">Karibuni Sana!</p>
        <p className="text-white text-sm">Join us for this comprehensive tax training experience</p>
      </section>

      <Footer />
      
      {/* Booking Modal */}
      {showBookingForm && (
        <TrainingBookingForm 
          onClose={() => setShowBookingForm(false)}
          trainingDetails={trainingDetails}
        />
      )}
    </div>
  );
};

export default VirtualTaxTrainingPage;
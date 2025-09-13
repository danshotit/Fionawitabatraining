import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Heart, Users, Shield } from 'lucide-react';

const About = () => {
  const whyWorkWithMe = [
    {
      icon: CheckCircle,
      title: 'Clarity',
      description: 'I simplify the complex world of accounting and tax for you.'
    },
    {
      icon: Shield,
      title: 'Compliance',
      description: 'I help you remain compliant with KRA requirements, avoiding unnecessary penalties.'
    },
    {
      icon: Users,
      title: 'Empowerment',
      description: 'I am committed to educating you so you understand your numbers and tax position confidently.'
    },
    {
      icon: Heart,
      title: 'Approachable Expertise',
      description: 'I believe in building genuine relationships with my clients, ensuring you always feel supported, not judged.'
    }
  ];

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              About <span className="gradient-financial bg-clip-text text-transparent">Me</span>
            </h2>
            
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              As a Certified Public Accountant (CPA-K) and a member of ICPAK (np), I am committed to 
              upholding the highest standards of integrity while helping businesses stay compliant and 
              organized. I believe that knowledge is power, and I am passionate about providing practical 
              education to business owners, equipping you with tools to make informed financial decisions 
              without fear.
            </p>

            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">What I Offer</h3>
              <p className="text-lg text-gray-700 mb-6">
                I specialize in helping small and medium-sized businesses as well as corporations build 
                strong financial foundations through:
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="text-financial-green mt-1 mr-3 flex-shrink-0" size={20} />
                  <div>
                    <h4 className="font-semibold text-gray-900">Bookkeeping & Accounting Services</h4>
                    <p className="text-gray-600">Organized, clean books to give you a clear picture of your business health.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle className="text-financial-green mt-1 mr-3 flex-shrink-0" size={20} />
                  <div>
                    <h4 className="font-semibold text-gray-900">Tax Filing & Planning Support</h4>
                    <p className="text-gray-600">Guidance to help you prepare and file your taxes accurately and on time, while understanding your obligations under Kenyan tax laws.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle className="text-financial-green mt-1 mr-3 flex-shrink-0" size={20} />
                  <div>
                    <h4 className="font-semibold text-gray-900">Financial Education</h4>
                    <p className="text-gray-600">Content, resources, and training that empower you to understand your finances and compliance obligations without confusion.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <Card className="bg-gradient-to-br from-financial-blue to-financial-green text-white border-0 shadow-2xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Why Work With Me?</h3>
                
                <div className="space-y-6">
                  {whyWorkWithMe.map((item, index) => (
                    <div key={index} className="flex items-start">
                      <div className="p-2 bg-white/20 rounded-full mr-4 flex-shrink-0">
                        <item.icon size={20} className="text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2 text-white">{item.title}</h4>
                        <p className="text-white/90 text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

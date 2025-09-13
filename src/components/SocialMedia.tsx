
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Linkedin } from 'lucide-react';

const SocialMedia = () => {
  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: Linkedin,
      description: 'Professional insights and industry updates',
      url: 'https://www.linkedin.com/search/results/all/?keywords=cpa%20fiona%20witaba&origin=TYPEAHEAD_HISTORY&searchId=b96a89ff-d855-4cf2-953d-5c68f7f134f1&sid=0mU&spellCorrectionEnabled=true',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 hover:bg-blue-100'
    },
    {
      name: 'TikTok',
      icon: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
          <path d="M19.321 5.562a5.124 5.124 0 0 1-.443-.258 6.228 6.228 0 0 1-1.137-.966c-.849-.849-1.287-1.982-1.287-3.338h-2.982v11.35c0 .849-.287 1.622-.849 2.186a3.01 3.01 0 0 1-2.186.849c-.849 0-1.622-.287-2.186-.849a3.01 3.01 0 0 1-.849-2.186c0-.849.287-1.622.849-2.186a3.01 3.01 0 0 1 2.186-.849V6.343a6.073 6.073 0 0 0-4.372 1.799 6.073 6.073 0 0 0-1.799 4.372c0 1.659.646 3.22 1.799 4.372a6.073 6.073 0 0 0 4.372 1.799c1.659 0 3.22-.646 4.372-1.799a6.073 6.073 0 0 0 1.799-4.372V8.544a8.997 8.997 0 0 0 2.982 1.798V7.36a5.49 5.49 0 0 1-2.982-1.798z"/>
        </svg>
      ),
      description: 'Quick financial tips and trending content',
      url: 'https://www.tiktok.com/@cpa_fiona_witaba',
      color: 'text-black',
      bgColor: 'bg-gray-50 hover:bg-gray-100'
    }
  ];

  return (
    <section id="insights" className="py-16 sm:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Stay Connected & Informed
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Follow me across social platforms for the latest tax insights, financial tips, 
            and business strategies that drive success.
          </p>
        </div>

        {/* Social Media Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-3xl mx-auto">
          {socialLinks.map((social, index) => (
            <Card key={index} className="hover-lift border-0 shadow-lg">
              <CardHeader className="text-center">
                <div className={`mx-auto w-16 h-16 ${social.bgColor} rounded-full flex items-center justify-center transition-colors duration-200`}>
                  <social.icon className={social.color} size={32} />
                </div>
                <CardTitle className="text-xl font-bold">{social.name}</CardTitle>
                <CardDescription className="text-sm sm:text-base">{social.description}</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button 
                  asChild
                  className="w-full gradient-financial text-white hover:opacity-90"
                >
                  <a 
                    href={social.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Follow on {social.name}
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialMedia;

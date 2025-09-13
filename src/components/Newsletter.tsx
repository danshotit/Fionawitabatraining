import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Newsletter = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    
    try {
      // Store subscription locally and show instructions for Mailchimp integration
      const subscribers = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]');
      subscribers.push({
        email,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));

      toast({
        title: "Successfully Subscribed!",
        description: "Thank you for subscribing to our newsletter. You'll receive updates on tax insights and business tips.",
      });
      
      setEmail('');
    } catch (error) {
      toast({
        title: "Subscription Failed",
        description: "There was an error subscribing to our newsletter. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-financial-blue to-financial-green">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="max-w-4xl mx-auto bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
          <CardContent className="p-8 sm:p-12">
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-financial-gold/10 rounded-full">
                  <Mail className="text-financial-gold" size={48} />
                </div>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 font-playfair">
                Subscribe to My Newsletter
              </h2>
              
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Get monthly insights on tax updates, accounting best practices, and business growth strategies 
                delivered straight to your inbox. Stay ahead of compliance requirements and financial opportunities.
              </p>
              
              <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1"
                  />
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="gradient-financial text-white hover:opacity-90 px-8"
                  >
                    {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                  </Button>
                </div>
              </form>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-200">
                <div className="flex items-center justify-center space-x-3">
                  <CheckCircle className="text-financial-green" size={20} />
                  <span className="text-gray-600">Monthly Tax Updates</span>
                </div>
                <div className="flex items-center justify-center space-x-3">
                  <CheckCircle className="text-financial-green" size={20} />
                  <span className="text-gray-600">Business Tips</span>
                </div>
                <div className="flex items-center justify-center space-x-3">
                  <CheckCircle className="text-financial-green" size={20} />
                  <span className="text-gray-600">No Spam</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Newsletter;
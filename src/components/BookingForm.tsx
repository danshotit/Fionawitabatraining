import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Clock, MapPin, Video } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const BookingForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    consultationType: '',
    date: '',
    time: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Simulate form submission for now
      await new Promise(resolve => setTimeout(resolve, 1000));

      toast({
        title: "Consultation Booked Successfully!",
        description: "Your booking has been confirmed. You'll receive a confirmation email shortly with meeting details.",
      });
      
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        consultationType: '',
        date: '',
        time: '',
        message: ''
      });
    } catch (error) {
      toast({
        title: "Booking Failed",
        description: "There was an error submitting your booking. Please try again or contact us directly.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const timeSlots = [
    'Morning Hours', 'Afternoon Hours'
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 font-playfair">
            Book Your Consultation
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose between our Quick Clinic (30-min) or Deep Dive (60-min) sessions. 
            Virtual consultations via Zoom/Google Meet or in-person at our Nairobi office.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 font-playfair">
                  <Video className="text-financial-blue" size={24} />
                  <span>Virtual Consultations</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900">Quick Clinic - KSh 1,200</h4>
                  <p className="text-gray-600 text-sm">30-minute focused session</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900">Deep Dive - KSh 2,500</h4>
                  <p className="text-gray-600 text-sm">60-minute comprehensive session</p>
                </div>
                <p className="text-sm text-gray-600">Via Zoom or Google Meet</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 font-playfair">
                  <MapPin className="text-financial-green" size={24} />
                  <span>In-Person Meetings</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="p-4 bg-gold-50 rounded-lg mb-4">
                  <h4 className="font-semibold text-gray-900">Office Session</h4>
                  <p className="text-gray-600 text-sm">60-minute session only</p>
                  <p className="text-gray-600 text-sm">Nairobi Office</p>
                </div>
                <div className="space-y-2">
                  <p className="text-gray-600"><strong>Available:</strong> Monday - Friday</p>
                  <p className="text-gray-600"><strong>Hours:</strong> 8:00 AM - 5:00 PM</p>
                  <p className="text-gray-600"><strong>Reminders:</strong> Automatic calendar invites</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="font-playfair">Book Your Consultation</CardTitle>
                <CardDescription>
                  Fill out the form below to schedule your consultation.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="consultationType">Consultation Type *</Label>
                      <Select value={formData.consultationType} onValueChange={(value) => handleChange('consultationType', value)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select consultation type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="quick-clinic-virtual">Quick Clinic - Virtual (30 min - KSh 1,200)</SelectItem>
                          <SelectItem value="deep-dive-virtual">Deep Dive - Virtual (60 min - KSh 2,500)</SelectItem>
                          <SelectItem value="in-person">In-Person - Nairobi Office (60 min)</SelectItem>
                          <SelectItem value="free-intro">Free 7-min Intro Call</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="service">Primary Service Interest *</Label>
                    <Select value={formData.service} onValueChange={(value) => handleChange('service', value)}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tax-compliance">Tax Compliance & Planning</SelectItem>
                        <SelectItem value="accounting-bookkeeping">Accounting & Bookkeeping</SelectItem>
                        <SelectItem value="small-business">Small Business Compliance</SelectItem>
                        <SelectItem value="business-advisory">Business Advisory</SelectItem>
                        <SelectItem value="audit-support">Audit Support & Review</SelectItem>
                        <SelectItem value="training">Training & Workshops</SelectItem>
                        <SelectItem value="other">Other/Multiple Services</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="date">Preferred Date *</Label>
                      <Input
                        id="date"
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => handleChange('date', e.target.value)}
                        className="mt-1"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div>
                      <Label htmlFor="time">Preferred Time *</Label>
                      <Select value={formData.time} onValueChange={(value) => handleChange('time', value)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select time slot" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((time) => (
                            <SelectItem key={time} value={time}>{time}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Tell me about your needs *</Label>
                    <Textarea
                      id="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Describe your financial goals, current challenges, or specific questions..."
                      className="mt-1"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    disabled={isSubmitting}
                    className="w-full gradient-financial text-white hover:opacity-90"
                  >
                    <Clock className="mr-2" size={20} />
                    {isSubmitting ? 'Booking...' : 'Book Consultation'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;

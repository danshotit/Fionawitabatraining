import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  X, 
  CreditCard, 
  Phone, 
  MessageCircle, 
  CheckCircle,
  AlertCircle,
  Copy
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface TrainingBookingFormProps {
  onClose: () => void;
  trainingDetails: {
    title: string;
    subtitle: string;
    dates: string;
    time: string;
    fee: string;
    tillNumber: string;
    phone: string;
  };
}

const TrainingBookingForm = ({ onClose, trainingDetails }: TrainingBookingFormProps) => {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    businessName: '',
    businessType: '',
    experience: '',
    expectations: '',
    paymentMethod: '',
    mpesaPhone: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const copyTillNumber = () => {
    navigator.clipboard.writeText(trainingDetails.tillNumber);
    toast({
      title: "Copied!",
      description: "Till number copied to clipboard",
    });
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate API call for registration
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Registration Successful!",
        description: "You will receive a confirmation email shortly with training details.",
      });
      
      setCurrentStep(4); // Success step
    } catch (error) {
      toast({
        title: "Registration Failed",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Personal Information</h3>
        <p className="text-gray-600">Let's start with your basic details</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="firstName">First Name *</Label>
          <Input
            id="firstName"
            value={formData.firstName}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
            placeholder="Your first name"
            required
          />
        </div>
        <div>
          <Label htmlFor="lastName">Last Name *</Label>
          <Input
            id="lastName"
            value={formData.lastName}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
            placeholder="Your last name"
            required
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="email">Email Address *</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            placeholder="your.email@example.com"
            required
          />
        </div>
        <div>
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            placeholder="+254 7XX XXX XXX"
            required
          />
        </div>
      </div>
      
      <Button 
        onClick={() => setCurrentStep(2)}
        className="w-full"
        disabled={!formData.firstName || !formData.lastName || !formData.email || !formData.phone}
      >
        Continue to Business Details
      </Button>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Business Information</h3>
        <p className="text-gray-600">Tell us about your business or profession</p>
      </div>
      
      <div>
        <Label htmlFor="businessName">Business/Company Name</Label>
        <Input
          id="businessName"
          value={formData.businessName}
          onChange={(e) => handleInputChange('businessName', e.target.value)}
          placeholder="Your business name (optional)"
        />
      </div>
      
      <div>
        <Label htmlFor="businessType">Business Type/Industry *</Label>
        <Input
          id="businessType"
          value={formData.businessType}
          onChange={(e) => handleInputChange('businessType', e.target.value)}
          placeholder="e.g., Freelancer, Consultant, E-commerce, etc."
          required
        />
      </div>
      
      <div>
        <Label htmlFor="experience">Tax/Accounting Experience Level *</Label>
        <select 
          className="w-full p-2 border border-gray-300 rounded-md"
          value={formData.experience}
          onChange={(e) => handleInputChange('experience', e.target.value)}
          required
        >
          <option value="">Select your experience level</option>
          <option value="beginner">Beginner - Little to no experience</option>
          <option value="basic">Basic - Some knowledge but need guidance</option>
          <option value="intermediate">Intermediate - Comfortable with basics</option>
          <option value="advanced">Advanced - Looking to update knowledge</option>
        </select>
      </div>
      
      <div>
        <Label htmlFor="expectations">What do you hope to achieve from this training?</Label>
        <Textarea
          id="expectations"
          value={formData.expectations}
          onChange={(e) => handleInputChange('expectations', e.target.value)}
          placeholder="Your goals and expectations..."
          rows={3}
        />
      </div>
      
      <div className="flex space-x-3">
        <Button 
          variant="outline" 
          onClick={() => setCurrentStep(1)}
          className="flex-1"
        >
          Back
        </Button>
        <Button 
          onClick={() => setCurrentStep(3)}
          className="flex-1"
          disabled={!formData.businessType || !formData.experience}
        >
          Continue to Payment
        </Button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Payment Information</h3>
        <p className="text-gray-600">Complete your registration with payment</p>
      </div>

      {/* Training Summary */}
      <Card className="bg-amber-50 border-amber-200">
        <CardHeader>
          <CardTitle className="text-amber-800">Training Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p><strong>Training:</strong> {trainingDetails.title}</p>
            <p><strong>Dates:</strong> {trainingDetails.dates}</p>
            <p><strong>Time:</strong> {trainingDetails.time}</p>
            <p><strong>Fee:</strong> <span className="text-2xl font-bold text-amber-800">{trainingDetails.fee}</span></p>
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <div>
        <Label className="text-base font-semibold mb-4 block">Choose Payment Method</Label>
        
        {/* M-Pesa Option */}
        <Card className="mb-4 cursor-pointer hover:shadow-md transition-shadow border-2 border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <input
                type="radio"
                id="mpesa"
                name="paymentMethod"
                value="mpesa"
                checked={formData.paymentMethod === 'mpesa'}
                onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                className="text-green-600"
              />
              <div className="flex-1">
                <Label htmlFor="mpesa" className="text-lg font-semibold text-green-800 cursor-pointer">
                  M-Pesa (Recommended)
                </Label>
                <div className="mt-2 p-3 bg-white rounded border">
                  <p className="text-sm font-medium text-gray-700 mb-2">Buy Goods Till Number:</p>
                  <div className="flex items-center space-x-2">
                    <code className="text-2xl font-bold text-green-700 bg-gray-100 px-3 py-1 rounded">
                      {trainingDetails.tillNumber}
                    </code>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={copyTillNumber}
                      className="p-2"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    Send KES 7,000 to this till number using your M-Pesa phone number.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bank Transfer Option */}
        <Card className="mb-4 cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <input
                type="radio"
                id="bank"
                name="paymentMethod"
                value="bank"
                checked={formData.paymentMethod === 'bank'}
                onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
              />
              <Label htmlFor="bank" className="text-lg font-semibold cursor-pointer">
                Bank Transfer
              </Label>
            </div>
            {formData.paymentMethod === 'bank' && (
              <div className="mt-3 p-3 bg-gray-50 rounded text-sm">
                <p className="font-medium mb-2">Bank Details:</p>
                <p>Contact us at {trainingDetails.phone} for bank transfer details</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* M-Pesa Details Form */}
      {formData.paymentMethod === 'mpesa' && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="mpesaPhone">M-Pesa Phone Number *</Label>
            <Input
              id="mpesaPhone"
              value={formData.mpesaPhone}
              onChange={(e) => handleInputChange('mpesaPhone', e.target.value)}
              placeholder="254XXXXXXXXX"
              required
            />
            <p className="text-sm text-gray-600 mt-1">
              Phone number used to make the M-Pesa payment
            </p>
          </div>
        </div>
      )}

      <div className="flex space-x-3">
        <Button 
          variant="outline" 
          onClick={() => setCurrentStep(2)}
          className="flex-1"
        >
          Back
        </Button>
        <Button 
          onClick={handlePaymentSubmit}
          className="flex-1"
          disabled={!formData.paymentMethod || isSubmitting || 
            (formData.paymentMethod === 'mpesa' && !formData.mpesaPhone)}
        >
          {isSubmitting ? 'Processing...' : 'Complete Registration'}
        </Button>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="text-center space-y-6">
      <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
        <CheckCircle className="w-10 h-10 text-green-600" />
      </div>
      
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h3>
        <p className="text-gray-600">
          Welcome to the 4-Day Virtual Tax Training program!
        </p>
      </div>
      
      <Card className="bg-green-50 border-green-200">
        <CardContent className="p-6">
          <h4 className="font-semibold text-green-800 mb-3">What's Next?</h4>
          <div className="text-left space-y-2 text-sm text-green-700">
            <p>✅ Confirmation email sent to {formData.email}</p>
            <p>✅ Calendar invite with Zoom link will follow</p>
            <p>✅ Training materials will be shared 24 hours before</p>
            <p>✅ WhatsApp group invitation for participants</p>
          </div>
        </CardContent>
      </Card>
      
      <div className="flex flex-col sm:flex-row gap-3">
        <a 
          href={`https://wa.me/${trainingDetails.phone}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1"
        >
          <Button variant="outline" className="w-full">
            <MessageCircle className="w-4 h-4 mr-2" />
            Contact WhatsApp
          </Button>
        </a>
        <Button onClick={onClose} className="flex-1">
          Close
        </Button>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-xl">Training Registration</CardTitle>
            <div className="flex items-center space-x-2 mt-2">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                    ${step === currentStep ? 'bg-amber-600 text-white' : 
                      step < currentStep ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                    {step < currentStep ? <CheckCircle className="w-4 h-4" /> : step}
                  </div>
                  {step < 4 && <div className="w-8 h-0.5 bg-gray-200 mx-1" />}
                </div>
              ))}
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        
        <CardContent>
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}
        </CardContent>
      </Card>
    </div>
  );
};

export default TrainingBookingForm;
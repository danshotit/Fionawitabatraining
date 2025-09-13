
// Email configuration for all forms across the app
export const EMAIL_CONFIG = {
  serviceId: 'default_service',
  templateId: 'template_contact',
  publicKey: 'your_public_key_here',
  toEmail: 'fionawitaba1@gmail.com', // Will be changed to Zoho mail later
  fromName: 'Fiona Witaba CPA Website'
};

export const sendEmail = async (formData: {
  name: string;
  email: string;
  message: string;
  subject?: string;
  phone?: string;
}) => {
  // This will be implemented with EmailJS integration
  // Placeholder for actual email sending implementation
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true });
    }, 1000);
  });
};

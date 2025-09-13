
import React from 'react';

const ProfileImages = () => {
  return (
    <section className="py-16 bg-gray-50" id="profile">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Meet Fiona Witaba, CPA
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your trusted Certified Public Accountant with expertise in tax compliance, financial analysis, and business advisory services.
          </p>
        </div>
        
        {/* Primary professional photo */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-white rounded-lg shadow-md overflow-hidden max-w-sm sm:max-w-md mx-auto">
            <img
              src="/lovable-uploads/dfc540fa-69c0-46bc-bc05-4a34e7d474b3.png"
              alt="Fiona Witaba - Professional headshot"
              className="w-full h-96 sm:h-[28rem] object-contain bg-gray-50"
            />
            <div className="p-4 sm:p-6 text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Fiona Witaba</h3>
              <p className="text-financial-blue font-medium mb-1">Certified Public Accountant (CPA)</p>
              <p className="text-gray-600 text-sm">Data Analytics Specialist</p>
            </div>
          </div>
        </div>

        {/* Additional professional photos gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 max-w-6xl mx-auto">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src="/lovable-uploads/108ae377-c156-4cb8-97e7-075c1813e88d.png"
              alt="Fiona Witaba - Professional portrait"
              className="w-full h-64 sm:h-80 object-cover object-center"
            />
          </div>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src="/lovable-uploads/63516cce-bbfc-49a1-9f20-1674081a2271.png"
              alt="Fiona Witaba - Professional setting"
              className="w-full h-64 sm:h-80 object-cover object-center"
            />
          </div>
          <div className="bg-white rounded-lg shadow-md overflow-hidden sm:col-span-2 lg:col-span-1">
            <img
              src="/lovable-uploads/11bec74d-16f8-4cd2-8216-fa09d8d25fa8.png"
              alt="Financial Analysis and Business Reports"
              className="w-full h-64 sm:h-80 object-cover object-center"
            />
          </div>
        </div>
        
        <div className="text-center">
          <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Professional Specializations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-left">
              <div>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-start">
                    <span className="text-financial-blue mr-2">•</span>
                    <span>Economics & Finance</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-financial-blue mr-2">•</span>
                    <span>Certified Public Accountant (CPA)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-financial-blue mr-2">•</span>
                    <span>Data Analytics Specialist</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-financial-blue mr-2">•</span>
                    <span>Tax Compliance Expert</span>
                  </li>
                </ul>
              </div>
              <div>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-start">
                    <span className="text-financial-blue mr-2">•</span>
                    <span>Kenya Tax Regulations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-financial-blue mr-2">•</span>
                    <span>VAT & Compliance</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-financial-blue mr-2">•</span>
                    <span>Financial Data Analysis</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-financial-blue mr-2">•</span>
                    <span>Business Advisory Services</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileImages;

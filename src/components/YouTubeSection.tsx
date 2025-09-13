
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  embedUrl: string;
}

const YouTubeSection = () => {
  const videos: YouTubeVideo[] = [
    {
      id: '1',
      title: 'Bookkeeping and Business Profitability',
      description: 'How proper bookkeeping practices directly impact your business profitability.',
      embedUrl: 'https://www.youtube.com/embed/B4B0gxUi7To?si=iTwN-RETuzWoFC6Q'
    },
    {
      id: '2', 
      title: 'Finance Bill 2025',
      description: 'Complete overview of Kenya\'s Finance Bill 2025 and its impact on businesses.',
      embedUrl: 'https://www.youtube.com/embed/oZExQJdENZo?si=HtZzLaC-N-vpuKCI'
    },
    {
      id: '3',
      title: 'Tax Compliance & Planning Essentials',
      description: 'Essential guide to tax compliance and strategic planning for your business.',
      embedUrl: 'https://www.youtube.com/embed/xtmeG8_XrW0?si=n7lHGF5rTKgqOxS4'
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Educational Videos
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Watch our comprehensive video tutorials on tax compliance, financial reporting, and business profitability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
          {videos.map((video) => (
            <div key={video.id} className="bg-white rounded-lg shadow-md overflow-hidden hover-lift">
              <div className="relative aspect-video">
                <iframe
                  src={video.embedUrl}
                  title={video.title}
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                  {video.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base mb-4">
                  {video.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default YouTubeSection;

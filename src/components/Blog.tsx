
import { useState } from 'react';
import { Search, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface LinkedInPost {
  id: number;
  title: string;
  embedUrl: string;
  height: number;
  width: number;
  category: string;
}

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const linkedInPosts: LinkedInPost[] = [
    {
      id: 1,
      title: "Latest Tax Updates & Compliance Insights",
      embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7348135269239250944?collapsed=1",
      height: 634,
      width: 504,
      category: "Tax Compliance"
    },
    {
      id: 2,
      title: "Business Advisory & Financial Planning",
      embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7344172460977577984?collapsed=1",
      height: 651,
      width: 504,
      category: "Business Strategy"
    },
    {
      id: 3,
      title: "VAT & Tax Optimization Strategies",
      embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7341721575156559875?collapsed=1",
      height: 634,
      width: 504,
      category: "VAT"
    },
    {
      id: 4,
      title: "Financial Insights & Analysis",
      embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:share:7336196797574303745?collapsed=1",
      height: 264,
      width: 504,
      category: "Data Analytics"
    },
    {
      id: 5,
      title: "Bookkeeping & Internal Controls",
      embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7336196111394615296?collapsed=1",
      height: 634,
      width: 504,
      category: "Bookkeeping"
    },
    {
      id: 6,
      title: "Professional Development & Training",
      embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7336196111394615296?collapsed=1",
      height: 634,
      width: 504,
      category: "Training"
    },
    {
      id: 7,
      title: "Financial Excellence & Best Practices",
      embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7328752349823373312?collapsed=1",
      height: 652,
      width: 504,
      category: "Best Practices"
    }
  ];

  const categories = ['All', 'Tax Compliance', 'VAT', 'Data Analytics', 'Bookkeeping', 'Business Strategy', 'Training', 'Best Practices'];

  const filteredPosts = linkedInPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-financial-blue to-financial-green text-white py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-white">
              Financial Insights & Updates
            </h1>
            <p className="text-lg sm:text-xl text-white/90 mb-6 sm:mb-8">
              Stay informed with the latest tax regulations, compliance updates, and financial strategies from Kenya's leading CPA.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 py-3 bg-white/20 border-white/30 text-white placeholder-white/70 focus:bg-white/30 focus:border-white/50"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-6 sm:py-8 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 sm:gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 sm:px-4 py-2 rounded-full text-sm transition-colors duration-200 border ${
                  selectedCategory === category
                    ? 'bg-financial-blue text-white border-financial-blue shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* LinkedIn Posts Grid */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredPosts.map((post) => (
              <div key={post.id} className="bg-white rounded-lg shadow-md hover-lift overflow-hidden border border-gray-200">
                <div className="p-4 sm:p-6">
                  <span className="inline-block px-3 py-1 bg-financial-blue/10 text-financial-blue text-xs rounded-full mb-3 font-medium">
                    {post.category}
                  </span>
                  
                  <h3 className="text-lg sm:text-xl font-semibold mb-4 text-gray-900">
                    {post.title}
                  </h3>
                  
                  <div className="w-full overflow-hidden rounded-lg">
                    <iframe
                      src={post.embedUrl}
                      height={Math.min(post.height, 400)}
                      width="100%"
                      frameBorder="0"
                      allowFullScreen
                      title="LinkedIn post"
                      className="w-full"
                      style={{ minHeight: '300px' }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No posts found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* LinkedIn Profile Section */}
      <section className="bg-white py-12 sm:py-16 border-t border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              For More Insights & Updates
            </h3>
            <p className="text-gray-600 mb-6">
              Follow CPA Fiona Witaba on LinkedIn for regular updates on tax regulations, financial strategies, and business insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => window.open('https://www.linkedin.com/in/cpa-fiona-witaba-b38302143/', '_blank')}
                className="bg-financial-blue hover:bg-financial-blue-dark text-white font-semibold shadow-lg"
              >
                Visit LinkedIn Profile
                <ExternalLink size={16} className="ml-2" />
              </Button>
              <Button
                onClick={() => window.open('https://www.linkedin.com/in/cpa-fiona-witaba-b38302143/', '_blank')}
                variant="outline"
                className="border-financial-blue text-financial-blue hover:bg-financial-blue hover:text-white font-semibold"
              >
                For More Blogs Visit LinkedIn
                <ExternalLink size={16} className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;

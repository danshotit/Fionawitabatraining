
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Blog from '@/components/Blog';
import Footer from '@/components/Footer';

const BlogPage = () => {
  useEffect(() => {
    // Scroll to top when the component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-16">
        {/* Breadcrumb Navigation */}
        <div className="bg-gray-50 py-4">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="text-sm text-gray-600">
              <Link to="/" className="hover:text-financial-blue transition-colors">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900">Blog</span>
            </nav>
          </div>
        </div>
        <Blog />
      </div>
      <Footer />
    </div>
  );
};

export default BlogPage;

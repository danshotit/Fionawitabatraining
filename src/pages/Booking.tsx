
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingForm from '@/components/BookingForm';

const BookingPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-16">
        <BookingForm />
      </div>
      <Footer />
    </div>
  );
};

export default BookingPage;

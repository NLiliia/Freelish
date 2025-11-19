import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import GiftSection from "@/components/GiftSection";
import CTASection from "@/components/CTASection";

const Gift = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20">
        <GiftSection className="bg-blue-royal" />
        <CTASection />
      </div>
      <Footer />
    </div>
  );
};

export default Gift;

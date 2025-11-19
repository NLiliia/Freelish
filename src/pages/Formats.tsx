import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FormatsSection from "@/components/FormatsSection";
import CTASection from "@/components/CTASection";

const Formats = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20">
        <FormatsSection />
        <CTASection />
      </div>
      <Footer />
    </div>
  );
};

export default Formats;

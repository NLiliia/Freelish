import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CoursesSection from "@/components/CoursesSection";
import CTASection from "@/components/CTASection";

const Courses = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20">
        <CoursesSection />
        <CTASection />
      </div>
      <Footer />
    </div>
  );
};

export default Courses;

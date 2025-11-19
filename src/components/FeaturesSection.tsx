import { Card } from "@/components/ui/card";
import { GraduationCap, Smartphone, Award, Gift } from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "Досвідчені викладачі",
    description: "Професіонали з міжнародними сертифікатами"
  },
  {
    icon: Smartphone,
    title: "Онлайн",
    description: "Навчайтесь зручним способом"
  },
  {
    icon: Award,
    title: "Міжнародні сертифікати",
    description: "Підтвердження вашого рівня"
  },
  {
    icon: Gift,
    title: "Програма лояльності",
    description: "Спеціальні знижки для постійних учнів"
  }
];

const FeaturesSection = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-primary mb-4">
            Чому обирають <span className="italic">Freelish</span>?
          </h2>
          <p className="text-lg text-muted-foreground">
            Наші переваги для вашого успішного навчання
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="p-8 text-center bg-card shadow-lg">
                <div className="w-20 h-20 rounded-full bg-beige-warm flex items-center justify-center mb-6 mx-auto">
                  <Icon className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

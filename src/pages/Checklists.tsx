import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";
import star from "@/assets/star.png";

const checklists = [
  {
    title: "English Grammar Essentials",
    description: "Повний набір граматичних правил та вправ для рівнів A1-B2",
    price: 299,
    items: ["50+ граматичних тем", "200+ вправ з відповідями", "Візуальні схеми", "Аудіо приклади"],
    level: "A1-B2"
  },
  {
    title: "Business English Toolkit",
    description: "Практичні матеріали для професійної англійської",
    price: 399,
    items: ["Email шаблони", "Презентації", "Vocabulary списки", "Case studies"],
    level: "B1-C1"
  },
  {
    title: "IELTS Preparation Pack",
    description: "Комплексна підготовка до іспиту IELTS",
    price: 499,
    items: ["Практичні тести", "Speaking topics", "Writing зразки", "Стратегії та поради"],
    level: "B2-C1"
  },
  {
    title: "Deutsch für Anfänger",
    description: "Стартовий пакет для вивчення німецької мови",
    price: 249,
    items: ["Базова граматика", "1000+ слів з карточками", "Діалоги", "Вправи на вимову"],
    level: "A1-A2"
  },
  {
    title: "Français Voyage",
    description: "Французька для подорожей та спілкування",
    price: 279,
    items: ["Розмовні фрази", "Культурні особливості", "Меню та замовлення", "Орієнтація в місті"],
    level: "A1-B1"
  },
  {
    title: "Spanish Conversations",
    description: "Розмовна іспанська для щоденного спілкування",
    price: 329,
    items: ["Діалоги", "Ідіоми та сленг", "Аудіо матеріали", "Культурний контекст"],
    level: "A2-B2"
  }
];

const Checklists = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-32 pb-20 px-4 bg-background relative overflow-hidden">
        <img src={star} alt="" className="absolute top-20 right-20 w-16 h-auto opacity-20 animate-pulse" />
        <img src={star} alt="" className="absolute bottom-40 left-10 w-12 h-auto opacity-15 animate-pulse" style={{animationDelay: '1.5s'}} />
        
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-black text-primary mb-6">
              Навчальні матеріали
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Готові чек-листи та методичні матеріали для самостійного навчання
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {checklists.map((item, index) => (
              <Card key={index} className="border-2 border-border hover:border-accent transition-all duration-300 hover:shadow-xl group">
                <CardHeader className="bg-secondary/30">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary" className="bg-accent text-accent-foreground">
                      {item.level}
                    </Badge>
                    <span className="text-2xl font-black text-primary">{item.price} ₴</span>
                  </div>
                  <CardTitle className="text-xl group-hover:text-accent transition-colors">
                    {item.title}
                  </CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-3 mb-6">
                    {item.items.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                    Придбати матеріал
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center bg-secondary/20 rounded-xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-primary mb-4">
              Потрібна консультація?
            </h3>
            <p className="text-muted-foreground mb-6">
              Не впевнені який матеріал підходить саме вам? Зв'яжіться з нами для безкоштовної консультації!
            </p>
            <Button size="lg" variant="default" className="bg-primary hover:bg-primary/90">
              Отримати консультацію
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Checklists;
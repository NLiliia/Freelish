import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Star } from "lucide-react";
import star from "@/assets/star.png";

const testimonials = [
  {
    name: "Оксана Петрова",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    rating: 5,
    language: "Англійська",
    level: "B2",
    text: "Завдяки Freelish я здала IELTS на 7.5! Викладачі дуже професійні, а підхід індивідуальний. Особливо сподобалась практика розмовної мови.",
    story: "Почала з рівня B1, через 6 місяців досягла B2 та успішно здала іспит"
  },
  {
    name: "Максим Коваль",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
    rating: 5,
    language: "Німецька",
    level: "B1",
    text: "Вивчаю німецку для переїзду. Freelish допоміг швидко освоїти базу. Тепер можу вільно спілкуватися в повсякденних ситуаціях!",
    story: "За 4 місяці з нуля досяг рівня B1"
  },
  {
    name: "Анна Сидоренко",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
    rating: 5,
    language: "Французька",
    level: "A2",
    text: "Завжди мріяла про французьку! Тут я знайшла чудових викладачів та підтримку. Матеріали цікаві, а уроки проходять на одному диханні.",
    story: "Почала вивчати для подорожей, тепер планую продовжити до B2"
  },
  {
    name: "Дмитро Шевченко",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
    rating: 5,
    language: "Англійська",
    level: "C1",
    text: "Для роботи потрібна була бізнес англійська. Freelish допоміг покращити навички презентацій та ділового листування. Рекомендую!",
    story: "Підвищив рівень з B2 до C1 за 8 місяців"
  },
  {
    name: "Ірина Бондар",
    photo: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop",
    rating: 5,
    language: "Іспанська",
    level: "B1",
    text: "Іспанська - це любов! Дякую Freelish за те, що зробили процес навчання таким захоплюючим. Вже можу дивитися серіали без субтитрів!",
    story: "7 місяців навчання, тепер плануємо поїздку до Іспанії"
  },
  {
    name: "Віктор Мороз",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    rating: 5,
    language: "Німецька",
    level: "A2",
    text: "Гнучкий графік та онлайн формат дозволяють навчатися з будь-якої точки світу. Викладачі завжди підтримують та мотивують.",
    story: "Поєдную навчання з роботою, прогрес очевидний"
  }
];

const TestimonialsSection = () => {
  const [filterLanguage, setFilterLanguage] = useState<string>("all");
  const [filterLevel, setFilterLevel] = useState<string>("all");

  const filteredTestimonials = testimonials.filter(t => {
    const languageMatch = filterLanguage === "all" || t.language === filterLanguage;
    const levelMatch = filterLevel === "all" || t.level === filterLevel;
    return languageMatch && levelMatch;
  });

  return (
    <section id="testimonials" className="py-20 px-4 bg-secondary/30 relative overflow-hidden">
      <img src={star} alt="" className="absolute top-10 right-10 w-16 h-auto opacity-20 animate-pulse" />
      <img src={star} alt="" className="absolute bottom-20 left-20 w-12 h-auto opacity-15 animate-pulse" style={{animationDelay: '1s'}} />
      
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-primary mb-6">
            Відгуки наших студентів
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Реальні історії успіху від тих, хто вже досяг своїх цілей разом з Freelish
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Select value={filterLanguage} onValueChange={setFilterLanguage}>
              <SelectTrigger className="w-full sm:w-[200px] border-2">
                <SelectValue placeholder="Оберіть мову" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Всі мови</SelectItem>
                <SelectItem value="Англійська">Англійська</SelectItem>
                <SelectItem value="Німецька">Німецька</SelectItem>
                <SelectItem value="Французька">Французька</SelectItem>
                <SelectItem value="Іспанська">Іспанська</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterLevel} onValueChange={setFilterLevel}>
              <SelectTrigger className="w-full sm:w-[200px] border-2">
                <SelectValue placeholder="Оберіть рівень" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Всі рівні</SelectItem>
                <SelectItem value="A2">A2</SelectItem>
                <SelectItem value="B1">B1</SelectItem>
                <SelectItem value="B2">B2</SelectItem>
                <SelectItem value="C1">C1</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((testimonial, index) => (
            <Card key={index} className="border-2 border-border hover:border-accent transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="w-16 h-16 border-2 border-accent">
                    <AvatarImage src={testimonial.photo} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {testimonial.language}
                      </Badge>
                      <Badge variant="outline" className="text-xs border-accent">
                        {testimonial.level}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="flex gap-1 mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>

                <p className="text-sm text-muted-foreground mb-3 italic">
                  "{testimonial.text}"
                </p>

                <div className="bg-primary/5 rounded-lg p-3 mt-4">
                  <p className="text-xs text-primary font-semibold">
                    ✨ {testimonial.story}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTestimonials.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              Немає відгуків за обраними фільтрами. Спробуйте інші критерії.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialsSection;
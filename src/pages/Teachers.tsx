import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import stars from "@/assets/stars.png";

const teachers = [
  {
    name: "Олена Коваленко",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    experience: "8 років викладання англійської мови",
    education: "Магістр філології, Київський національний університет",
    certificates: ["CELTA", "TEFL", "IELTS Examiner"],
    specialization: ["Бізнес англійська", "Підготовка до IELTS", "Розмовна практика"]
  },
  {
    name: "Марія Сидоренко",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    experience: "6 років викладання німецької мови",
    education: "Магістр германістики, Львівський національний університет",
    certificates: ["Goethe-Zertifikat", "TestDaF", "DaF Lehrdiplom"],
    specialization: ["Німецька для початківців", "Бізнес німецька", "Підготовка до TestDaF"]
  },
  {
    name: "Андрій Мельник",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    experience: "10 років викладання французької мови",
    education: "Доктор філологічних наук, Сорбонна",
    certificates: ["DELF/DALF", "FLE", "Alliance Française"],
    specialization: ["Французька література", "Підготовка до DELF", "Французька для туризму"]
  },
  {
    name: "Софія Петренко",
    photo: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop",
    experience: "5 років викладання іспанської мови",
    education: "Магістр іспанської філології, Universidad de Barcelona",
    certificates: ["DELE", "SIELE", "ELE"],
    specialization: ["Іспанська для подорожей", "Латиноамериканська іспанська", "DELE підготовка"]
  }
];

const Teachers = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-32 pb-20 px-4 bg-background relative overflow-hidden">
        <img src={stars} alt="" className="absolute top-20 right-10 w-24 h-auto opacity-20 animate-float" />
        <img src={stars} alt="" className="absolute bottom-40 left-20 w-20 h-auto opacity-15 animate-float" style={{animationDelay: '1s'}} />
        
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-black text-primary mb-6">
              Наші викладачі
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Професійна команда сертифікованих викладачів з багаторічним досвідом
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {teachers.map((teacher, index) => (
              <Card key={index} className="border-2 border-border hover:border-accent transition-all duration-300 hover:shadow-xl overflow-hidden group">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-shrink-0">
                      <img 
                        src={teacher.photo} 
                        alt={teacher.name}
                        className="w-32 h-32 rounded-full object-cover border-4 border-accent group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-primary mb-2">{teacher.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{teacher.experience}</p>
                      
                      <div className="mb-4">
                        <h4 className="font-semibold text-foreground mb-2">Освіта:</h4>
                        <p className="text-sm text-muted-foreground">{teacher.education}</p>
                      </div>

                      <div className="mb-4">
                        <h4 className="font-semibold text-foreground mb-2">Сертифікати:</h4>
                        <div className="flex flex-wrap gap-2">
                          {teacher.certificates.map((cert, i) => (
                            <Badge key={i} variant="secondary" className="bg-secondary text-secondary-foreground">
                              {cert}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Спеціалізація:</h4>
                        <div className="flex flex-wrap gap-2">
                          {teacher.specialization.map((spec, i) => (
                            <Badge key={i} variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                              {spec}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Teachers;
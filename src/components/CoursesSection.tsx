import { Card } from "@/components/ui/card";
import { Clock, Calendar, CircleDollarSign } from "lucide-react";
import cross from "@/assets/cross.png";

const courses = [
  {
    id: 1,
    title: "Англійська для початківців",
    description: "Базовий курс англійської мови для тих, хто починає з нуля",
    duration: "3 місяці",
    schedule: "Вечір",
    price: "2500 грн",
    level: "Parent group's Course's level",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Англійська для початківців",
    description: "Базовий курс англійської мови для тих, хто починає з нуля",
    duration: "3 місяці",
    schedule: "Вечір",
    price: "2500 грн",
    level: "Parent group's Course's level",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Англійська для початківців",
    description: "Базовий курс англійської мови для тих, хто починає з нуля",
    duration: "3 місяці",
    schedule: "Вечір",
    price: "2500 грн",
    level: "Parent group's Course's level",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&auto=format&fit=crop"
  }
];

const CoursesSection = () => {
  return (
    <section id="courses" className="py-20 px-4 bg-beige-warm relative overflow-hidden">
      <img src={cross} alt="" className="absolute top-10 right-20 w-16 h-16 opacity-40" />
      <img src={cross} alt="" className="absolute bottom-20 left-10 w-12 h-12 opacity-30" />
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-primary mb-4">
            Наші курси
          </h2>
          <p className="text-lg text-muted-foreground">
            Оберіть курс, який підходить саме вам
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <Card key={course.id} className="overflow-hidden bg-card shadow-lg hover:shadow-xl transition-all hover:scale-105 duration-300">
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className={`inline-block px-4 py-2 rounded-full text-sm font-bold mb-4 ${
                  index === 0 ? 'bg-primary text-primary-foreground' : 'bg-primary/20 text-primary'
                }`}>
                  {course.level}
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">
                  {course.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {course.description}
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span className={index === 0 ? 'text-foreground font-semibold' : 'text-muted-foreground'}>
                      {course.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span className={index === 0 ? 'text-foreground font-semibold' : 'text-muted-foreground'}>
                      {course.schedule}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CircleDollarSign className="h-4 w-4" />
                    <span className="text-primary font-bold text-lg">
                      {course.price}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;

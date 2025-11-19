import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import mascot from "@/assets/mascot.png";
import stars from "@/assets/stars.png";

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-20 px-4 bg-background relative overflow-hidden">
        <img
            src={stars}
            alt=""
            className="absolute top-15 left-10 w-12 h-12 opacity-60 animate-pulse hidden sm:block"
        />
        <img
            src={stars}
            alt=""
            className="absolute bottom-10 right-10 w-16 h-16 opacity-40 animate-pulse hidden sm:block"
            style={{ animationDelay: "1s" }}
        />
        <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-black text-primary mb-6 leading-tight">
              Вивчайте мови з Freelish
            </h1>
            <p className="text-lg md:text-xl text-foreground mb-8 leading-relaxed">
              Професійні курси іноземних мов для всіх рівнів. Індивідуальні, парні та групові заняття з досвідченими викладачами. Почніть свій шлях до вільного володіння мовою вже сьогодні!
            </p>
              <div className="flex gap-4 mt-4 flex-wrap sm:flex-nowrap">
                  <Link to="/courses" className="flex-1">
                      <Button
                          size="lg"
                          className="w-full text-lg py-6 bg-primary hover:bg-primary/90 transition-all hover:scale-105"
                      >
                          Переглянути курси
                      </Button>
                  </Link>

                  <Link to="/formats" className="flex-1">
                      <Button
                          size="lg"
                          // variant="outline"
                          className="w-full text-lg py-6 border-[1px] border-primary text-primary
                 bg-transparent hover:bg-[#ff9210] hover:border-[#ff9210] hover:text-white
                 transition-all duration-300 hover:scale-105"
                      >
                          Дізнатись про заняття
                      </Button>
                  </Link>
              </div>
          </div>
          <div className="flex justify-center items-center">
            <img src={mascot} alt="Freelish Mascot" className="w-full max-w-md animate-bounce-slow" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

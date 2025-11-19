import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gift } from "lucide-react";
import star from "@/assets/star.png";
import cloud from "@/assets/cloud.png";
import {Link} from "react-router-dom";

const GiftSection = ({className}) => {
  return (
    <section id="gift" className={`py-20 px-4 relative overflow-hidden ${className || ''}`}>
        {/*<img*/}
        {/*    src={cloud}*/}
        {/*    alt=""*/}
        {/*    className="absolute top-6 left-4 w-24 h-auto opacity-80 animate-float hidden md:block"*/}
        {/*    style={{ animationDelay: "0.5s" }}*/}
        {/*/>*/}
        <img
            src={star}
            alt=""
            className="absolute top-10 left-10 w-10 h-10 opacity-80 animate-pulse hidden md:block"
        />

        <img
            src={star}
            alt=""
            className="absolute bottom-10 right-10 w-10 h-10 opacity-80 animate-pulse hidden md:block"
            style={{ animationDelay: "0.8s" }}
        />
      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Подарункові сертифікати
          </h2>
          <p className="text-lg text-white">
            Ідеальний подарунок для ваших близьких
          </p>
        </div>
        
        <Card className="p-12 bg-card max-w-3xl mx-auto shadow-xl">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <div className="w-32 h-32 rounded-full bg-primary flex items-center justify-center">
                <Gift className="h-16 w-16 text-primary-foreground" />
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-3xl font-bold mb-4 text-foreground">
                Подаруйте знання
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Подарункові сертифікати на курси іноземних мов - це унікальна можливість подарувати близьким інвестицію в їхнє майбутнє. Оберіть номінал та кількість занять, а ми надамо красиво оформлений сертифікат.
              </p>

                <div className="flex justify-start">
                    <Link to="/certificates" className="w-full md:w-auto">
                        <Button
                            size="lg"
                            className="bg-primary hover:bg-primary/90 text-white px-6 py-4 text-md font-semibold transition-transform hover:scale-105"
                        >
                            Замовити сертифікат
                        </Button>
                    </Link>
                </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default GiftSection;

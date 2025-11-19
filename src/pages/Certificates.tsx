import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gift, CheckCircle2 } from "lucide-react";
import star from "@/assets/star.png";
import cloud from "@/assets/cloud.png";

const certificates = [
    {
        title: "Сертифікат на індивідуальні заняття",
        description: "Подаруйте персональні уроки англійської з викладачем",
        price: "від 400 ₴ / заняття",
        includes: ["1–5 занять на вибір", "Індивідуальний графік", "Рівень A1–C1"],
    },
    {
        title: "Сертифікат на курс англійської",
        description: "Повноцінний курс навчання у групі або онлайн",
        price: "від 2500 ₴ / курс",
        includes: ["3 місяці навчання", "Груповий формат", "Матеріали входять у вартість"],
    },
    {
        title: "Сертифікат з відкритою сумою",
        description: "Надайте можливість обрати будь-який формат навчання самостійно",
        price: "будь-яка сума",
        includes: ["Гнучке використання", "Діє 6 місяців", "Електронний або паперовий формат"],
    },
];

const Certificates = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Navigation />
            <main className="flex-1 pt-32 pb-20 px-4 bg-background relative overflow-hidden">
                {/*<img*/}
                {/*    src={star}*/}
                {/*    alt=""*/}
                {/*    className="*/}
                {/*      absolute*/}
                {/*      top-4 left-4*/}
                {/*      w-8*/}
                {/*      h-auto*/}
                {/*      animate-pulse*/}

                {/*      sm:top-20 sm:left-12  */}
                {/*      sm:w-12*/}

                {/*      md:top-28 md:left-20  /* >=768px */}
                {/*      md:w-14*/}

                {/*      lg:top-32 lg:left-24*/}
                {/*      lg:w-16*/}
                {/*    "*/}
                {/*/>*/}
                <img
                    src={cloud}
                    alt=""
                    className="
                      absolute
                      bottom-10 right-4
                      sm:bottom-16 sm:right-10
                      md:bottom-20 md:right-20
                      w-20 sm:w-22 md:w-24
                      h-auto animate-float
                    "
                    style={{ animationDelay: "1.5s" }}
                />
                <div className="container mx-auto max-w-7xl relative z-10">
                    <div className="text-center mb-16">
                        <h1 className="text-5xl md:text-6xl font-black text-primary mb-6">
                            Подарункові сертифікати
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
                            Ідеальний подарунок для тих, хто хоче вдосконалити англійську або почати з нуля 🎁
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {certificates.map((cert, index) => (
                            <Card
                                key={index}
                                className="flex flex-col justify-between border-2 border-border hover:border-accent transition-all duration-300 hover:shadow-xl group"
                            >
                                <CardHeader className="bg-secondary/30 flex-1">
                                    <div className="flex justify-between items-center mb-3">
                                        <div className="flex items-center gap-2">
                                            <Gift className="text-accent w-6 h-6" />
                                            <span className="text-xl font-bold text-primary">{cert.price}</span>
                                        </div>
                                    </div>
                                    <CardTitle className="text-xl group-hover:text-accent transition-colors">
                                        {cert.title}
                                    </CardTitle>
                                    <CardDescription>{cert.description}</CardDescription>
                                </CardHeader>

                                <CardContent className="flex flex-col justify-between p-6 flex-1">
                                    <ul className="space-y-3 mb-6">
                                        {cert.includes.map((item, i) => (
                                            <li key={i} className="flex items-start gap-2">
                                                <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                                                <span className="text-sm text-muted-foreground">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold mt-auto">
                                        Придбати сертифікат
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                    <div className="mt-16 text-center bg-secondary/20 rounded-xl p-8 max-w-3xl mx-auto">
                        <h3 className="text-2xl font-bold text-primary mb-4">
                            Хочете подарунок на особливу суму?
                        </h3>
                        <p className="text-muted-foreground mb-6">
                            Ми можемо створити персональний сертифікат спеціально під ваш запит 💌
                        </p>
                        <Button
                            className="
                                w-full
                                bg-primary
                                hover:bg-primary/90
                                text-white
                                font-bold
                                py-8
                                text-lg
                                shadow-2xl
                            "
                        >
                            Записатись на консультацію
                        </Button>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Certificates;

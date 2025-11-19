import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User } from "lucide-react";
import { Link } from "react-router-dom";

const formats = [
    {
        title: "Індивідуальні заняття",
        description: "Персональний підхід: викладач зосереджений лише на ваших потребах. Фокус на ваших цілях та індидивідуальному темпі.",
        features: "Гнучкий розклад, швидкий прогрес, індивідуальна програма",
        price: "від 550 ₴ / 60 хв", // (General English, Індивідуальні, 60 хв)
        basePrice: 550,
        unit: "/ 60 хв"
    },
    {
        title: "Парні заняття",
        description: "Навчання з другом або партнером. Ідеально для однакового рівня та спільної мотивації.",
        features: "Ефективність індивідуального підходу за нижчою ціною",
        price: "від 400 ₴ / 60 хв", // (General English, Парні, 60 хв)
        basePrice: 400,
        unit: "/ 60 хв"
    },
    {
        title: "Групові заняття (до 4 осіб)",
        description: "Заняття у міні-групах. Це забезпечує інтенсивне спілкування, але зберігає індивідуальну увагу.",
        features: "Динамічне середовище, взаємна підтримка, найкраща ціна",
        price: "від 300 ₴ / 60 хв", // (General English, Групи до 4, 60 хв)
        basePrice: 300,
        unit: "/ 60 хв"
    },
    {
        title: "Підготовка до іспитів (IELTS, НМТ)",
        description: "Спеціалізовані курси для успішної здачі міжнародних та національних іспитів.",
        features: "Фокус на структурі іспиту, тренувальні тести",
        price: "від 650 ₴ / 60 хв", // (NMT, Індивідуальні, 60 хв)
        basePrice: 650,
        unit: "/ 60 хв"
    },
    {
        title: "Заняття з дітьми",
        description: "Навчання у ігровій формі для дітей. Розвиток навичок через інтерактивні вправи.",
        features: "Спеціальна методика, досвідчені викладачі",
        price: "від 450 ₴ / 60 хв", // (Заняття з дітьми, Індивідуальні, 60 хв)
        basePrice: 450,
        unit: "/ 60 хв"
    },
    {
        title: "Розмовний клуб (Speaking Club)",
        description: "Практика мовлення на актуальні теми у форматі онлайн або гри.",
        features: "Подолання мовного бар'єру, живе спілкування",
        price: "від 300 ₴", // (Speaking Club, Онлайн)
        basePrice: 300,
        unit: ""
    }
];

const FormatsSection = () => {
    return (
        <section id="lessons" className="py-20 px-4 bg-background">
            <div className="container mx-auto max-w-7xl">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-black text-primary mb-4">
                        Формати навчання
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Оберіть зручний для вас формат занять
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {formats.map((format, index) => (
                        <Card
                            key={index}
                            className="p-8 bg-card shadow-lg hover:shadow-xl transition-all hover:scale-105 duration-300 flex flex-col"
                        >
                            <div className="flex-1">
                                <div
                                    className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 ${
                                        index === 0 ? "bg-primary" : "bg-primary/30"
                                    }`}
                                >
                                    <User
                                        className={`h-10 w-10 ${
                                            index === 0 ? "text-primary-foreground" : "text-primary"
                                        }`}
                                    />
                                </div>
                                <h3 className="text-2xl font-bold mb-4 text-foreground">
                                    {format.title}
                                </h3>
                                <p className="text-muted-foreground mb-4">
                                    {format.description}
                                </p>
                                <p className="text-foreground mb-6">{format.features}</p>
                            </div>
                            <div className="mt-auto">
                                <p className="text-2xl font-bold text-primary">{format.price}</p>
                            </div>
                        </Card>
                    ))}
                </div>

                <div className="text-center">
                    <Link to="/formats">
                        <Button
                            size="lg"
                            className="
                                text-lg font-semibold
                                px-8 py-6
                                sm:py-8
                                leading-tight
                                whitespace-normal
                                max-w-[400px] w-full
                                bg-primary hover:bg-primary/90
                                transition-transform hover:scale-105
                              "
                        >
                            Дізнатись більше про формати
                        </Button>
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default FormatsSection;

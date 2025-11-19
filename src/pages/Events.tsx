import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import stars from "@/assets/stars.png";
import cloud from "@/assets/cloud.png";

const Events = () => {
    return (
        <>
            <Navigation />
            <div className="pt-20">
                <main className="relative flex items-center justify-center min-h-screen bg-background overflow-hidden">
                    <div className="container mx-auto max-w-4xl text-center relative z-10 px-4">
                        <div className="relative bg-secondary/30 rounded-3xl p-12 md:p-20 border-2 border-accent shadow-2xl overflow-hidden">

                            {/* Звёздочка — левый верхний угол */}
                            <img
                                src={stars}
                                alt=""
                                className="absolute top-6 left-6 w-24 h-auto animate-float hidden sm:block"
                            />

                            {/* Облачко — правый нижний угол */}
                            <img
                                src={cloud}
                                alt=""
                                className="absolute bottom-6 right-6 w-32 h-auto animate-float hidden sm:block"
                                style={{ animationDelay: "1s" }}
                            />

                            <h1 className="text-5xl customS:text-[2px] md:text-7xl font-black text-primary mb-8 animate-pulse break-words text-balance leading-tight">
                                Незабаром
                            </h1>
                            <p className="text-2xl md:text-3xl text-muted-foreground mb-6">
                                Готуємо для вас щось особливе! 🎉
                            </p>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                Наші офлайн події дозволять вам практикувати мову в живому спілкуванні,
                                знайомитись з однодумцями та насолоджуватись атмосферою культурного
                                обміну.
                            </p>
                            <div className="mt-12 text-accent font-semibold text-xl">
                                Слідкуйте за оновленнями! ✨
                            </div>
                        </div>
                    </div>
                </main>
            </div>
            <Footer />
        </>
    );
};

export default Events;

import { Button } from "@/components/ui/button";
import withLove from "@/assets/with-love.png";
import star from "@/assets/star.png";

const CTASection = () => {
    return (
        <section className="py-20 px-4 bg-white relative overflow-hidden">
            <img
                src={withLove}
                alt=""
                className="
                    absolute
                    top-4 right-4
                    w-20
                    opacity-80
                    pointer-events-none select-none
                    lg:top-10 lg:right-10
                    lg:w-32
                "
            />

            <img
                src={star}
                alt=""
                className="
                    absolute
                    bottom-4 left-4
                    w-6 h-6
                    opacity-80
                    animate-pulse
                    lg:bottom-10 lg:left-10
                    lg:w-10 lg:h-10
                "
            />


            <div className="container mx-auto max-w-4xl text-center relative z-10 px-4">
                <h2 className="text-4xl md:text-5xl font-black text-blue-royal/80 mb-6">
                    Готові почати навчання?
                </h2>
                <p className="text-lg text-blue-royal/90 mb-10 leading-relaxed">
                    Запишіться на безкоштовну консультацію та дізнайтесь більше про наші програми
                </p>

                <div className="flex justify-center">
                    <Button
                        size="lg"
                        variant="secondary"
                        className="
                            w-full max-w-[320px]
                            text-md font-semibold
                            px-10 py-6
                            leading-tight
                            hover:scale-105 transition-transform
                            whitespace-normal
                            text-white
                            bg-[#ff9210] hover:bg-[#ff9210]/90
                          "
                    >
                        Записатись на консультацію
                    </Button>

                </div>
            </div>
        </section>
    );
};

export default CTASection;

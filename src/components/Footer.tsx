import { Globe, Phone, Mail, MapPin, Instagram, Send, ArrowUp } from "lucide-react";
import { RiTelegram2Fill } from "react-icons/ri";
import { BsThreadsFill } from "react-icons/bs";
import logo from "@/assets/logo-footer.png";
import {Link} from "react-router-dom";
import {useEffect, useState} from "react";

const Footer = () => {
    const [isVisible, setIsVisible] = useState(false);

    const toggleVisibility = () => {
        if (window.scrollY > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    useEffect(() => {
        window.addEventListener("scroll", toggleVisibility);
        return () => {
            window.removeEventListener("scroll", toggleVisibility);
        };
    }, []);

  return (
    <footer className="bg-blue-deep text-white py-16 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
                <Link to="/" className="flex items-center">
                    <img
                        src={logo}
                        alt="Freelish"
                        className="w-48 h-auto transition-transform hover:scale-105"
                    />
                </Link>
            </div>
            <p className="text-white/80 leading-relaxed">
              Школа іноземних мов, яка допомагає вам досягти вільного володіння мовою через індивідуальний підхід та професійні програми навчання.
            </p>
          </div>

            <div>
                <h3 className="text-xl font-bold mb-6">Навігація</h3>
                <ul className="space-y-3">
                    <li>
                        <Link
                            to="/"
                            className="text-white/80 hover:text-accent transition-colors font-medium"
                        >
                            Головна
                        </Link>
                    </li>
                    {/*<li>*/}
                    {/*    <Link*/}
                    {/*        to="/courses"*/}
                    {/*        className="text-white/80 hover:text-accent transition-colors font-medium"*/}
                    {/*    >*/}
                    {/*        Курси*/}
                    {/*    </Link>*/}
                    {/*</li>*/}
                    <li>
                        <Link
                            to="/teachers"
                            className="text-white/80 hover:text-accent transition-colors font-medium"
                        >
                            Викладачі
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/formats"
                            className="text-white/80 hover:text-accent transition-colors font-medium"
                        >
                            Формати навчання
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/calculator"
                            className="text-white/80 hover:text-accent transition-colors font-medium"
                        >
                            Ціни
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/checklists"
                            className="text-white/80 hover:text-accent transition-colors font-medium"
                        >
                            Чек-листи
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/events"
                            className="text-white/80 hover:text-accent transition-colors font-medium"
                        >
                            Події
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/gift"
                            className="text-white/80 hover:text-accent transition-colors font-medium"
                        >
                            Сертифікати
                        </Link>
                    </li>
                </ul>
            </div>
          
          <div>
            <h3 className="text-xl font-bold mb-6">Контакти</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5" />
                <span>+380 50 123 45 67</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5" />
                <span>freelish.ua@gmail.com</span>
              </li>
            </ul>
            
            <div className="flex gap-4 mt-6">
                <a href="https://www.instagram.com/freelish.ua?igsh=N3BtcXlhZjU1Mnpm&utm_source=qr" target="_blank" className="hover:text-white/80 transition-colors">
                    <Instagram className="h-6 w-6 hover:text-accent" />
                </a>
              <a href="#" className="hover:text-white/80 transition-colors">
                <RiTelegram2Fill className="h-6 w-6 hover:text-accent" />
              </a>
              <a href="#" className="hover:text-white/80 transition-colors">
                <BsThreadsFill className="h-6 w-6 hover:text-accent" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-8 flex flex-wrap justify-between items-center gap-4">
          <p className="text-white/60">
            © 2025 Freelish. Всі права захищені.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-white/60 hover:text-white transition-colors">
              Політика конфіденційності
            </a>
            <a href="#" className="text-white/60 hover:text-white transition-colors">
              Умови використання
            </a>
          </div>
        </div>
      </div>
        <button
            onClick={scrollToTop}
            className={`
          fixed 
          z-30
          bottom-6 
          right-6 
          p-3 
          rounded-full 
          bg-accent 
          text-accent-foreground 
          hover:bg-accent/90 
          focus:outline-none 
          focus:ring-2 
          focus:ring-accent 
          focus:ring-offset-2 
          focus:ring-offset-blue-deep 
          transition-opacity 
          duration-300
          ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}
        `}
            aria-label="Повернутись нагору"
        >
            <ArrowUp className="h-6 w-6" />
        </button>
    </footer>
  );
};

export default Footer;

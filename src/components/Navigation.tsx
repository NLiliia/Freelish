import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const navLinks = [
    { to: "/", text: "Головна", showInDesktop: true },
    { to: "/formats", text: "Формати навчання", showInDesktop: true },
    { to: "/teachers", text: "Викладачі", showInDesktop: true },
    { to: "/calculator", text: "Ціни", showInDesktop: true },
    // { to: "/courses", text: "Курси", showInDesktop: false },
    { to: "/checklists", text: "Чек-листи", showInDesktop: false },
    { to: "/events", text: "Події", showInDesktop: false },
    { to: "/gift", text: "Сертифікати", showInDesktop: false },
];


const NavLink = ({ to, children, className, onClick }) => (
    <Link
        to={to}
        className={`text-foreground hover:text-accent transition-colors duration-300 font-medium ${className}`}
        onClick={onClick}
    >
        {children}
    </Link>
);

const Navigation = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

    const moreMenuRef = useRef(null);

    const desktopLinks = navLinks.filter((link) => link.showInDesktop);
    const moreLinks = navLinks.filter((link) => !link.showInDesktop);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (moreMenuRef.current && !moreMenuRef.current.contains(event.target)) {
                setIsMoreMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [moreMenuRef]);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setIsMobileMenuOpen(false);
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-20">
                    <Link to="/" className="flex items-center" onClick={() => { setIsMobileMenuOpen(false); setIsMoreMenuOpen(false); }}>
                        <img
                            src={logo}
                            alt="Freelish"
                            className="w-48 h-auto transition-transform hover:scale-105"
                        />
                    </Link>

                    <div className="hidden lg:flex items-center gap-8">
                        {desktopLinks.map((link) => (
                            <NavLink key={link.to} to={link.to} className="">
                                {link.text}
                            </NavLink>
                        ))}

                        <div className="relative" ref={moreMenuRef}>
                            <button
                                onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
                                className="flex items-center gap-2 text-foreground hover:text-accent transition-colors duration-300 font-medium"
                            >
                                Більше
                                <Menu className="h-5 w-5" />
                            </button>

                            {isMoreMenuOpen && (
                                <div className="absolute top-full right-0 mt-3 w-56 bg-background border border-border rounded-md shadow-lg py-2 z-20">
                                    {moreLinks.map((link) => (
                                        <NavLink
                                            key={link.to}
                                            to={link.to}
                                            className="block w-full text-left px-4 py-2 text-sm"
                                            onClick={() => setIsMoreMenuOpen(false)}
                                        >
                                            {link.text}
                                        </NavLink>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <button
                        className="lg:hidden text-foreground"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle mobile menu"
                    >
                        {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {isMobileMenuOpen && (
                <div className="lg:hidden absolute top-20 left-0 right-0 bg-background border-b border-border py-4">
                    <div className="flex flex-col gap-4 px-4">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                className="text-lg"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.text}
                            </NavLink>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navigation;
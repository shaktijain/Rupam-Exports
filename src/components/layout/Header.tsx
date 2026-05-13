import { ShoppingBag, Search, Menu, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-header py-3' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
                {/* Mobile Menu */}
                <button className="md:hidden text-brand-midnight" id="mobile-menu-trigger">
                    <Menu size={24} />
                </button>

                {/* Navigation - Desktop */}
                <nav className="hidden md:flex items-center space-x-8 text-sm font-medium uppercase tracking-widest">
                    <a href="#" className="hover:text-brand-gold transition-colors">Shop</a>
                    <a href="#" className="hover:text-brand-gold transition-colors">Collections</a>
                    <a href="#" className="hover:text-brand-gold transition-colors">Corporate</a>
                </nav>

                {/* Logo */}
                <div className="flex flex-col items-center">
                    <span className="text-2xl md:text-3xl font-serif font-bold tracking-tighter text-brand-midnight">
                        RUPAM <span className="text-brand-gold">EXPORTS</span>
                    </span>
                    <span className="text-[10px] tracking-[0.3em] font-sans font-semibold text-brand-slate uppercase -mt-1">
                        EST. 1994 • PREMIUM MENSWEAR
                    </span>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-4 md:space-x-6">
                    <button className="hidden sm:flex items-center space-x-2 text-sm font-medium text-brand-slate hover:text-brand-gold transition-colors border border-brand-midnight/10 px-3 py-1.5 rounded-full">
                        <Phone size={14} className="text-green-600" />
                        <span>Bulk Inquiry</span>
                    </button>
                    <button className="text-brand-midnight hover:text-brand-gold transition-colors">
                        <Search size={20} />
                    </button>
                    <button className="relative text-brand-midnight hover:text-brand-gold transition-colors">
                        <ShoppingBag size={20} />
                        <span className="absolute -top-2 -right-2 bg-brand-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
                    </button>
                </div>
            </div>
        </header>
    );
}

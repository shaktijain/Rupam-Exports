import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden bg-brand-midnight">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?q=80&w=2000&auto=format&fit=crop" 
                    alt="Man in premium suit" 
                    className="w-full h-full object-cover opacity-60 mix-blend-luminosity"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-midnight via-brand-midnight/40 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-2xl"
                >
                    <span className="inline-block text-brand-gold font-sans font-semibold tracking-[0.4em] uppercase text-xs mb-4">
                        Quality Without Compromise
                    </span>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-serif font-bold leading-[0.9] mb-6">
                        The Art of <br />
                        <span className="text-transparent font-normal italic bg-clip-text bg-gradient-to-r from-brand-gold via-white to-brand-gold">Precision</span> Tailoring
                    </h1>
                    <p className="text-brand-bone/80 text-lg md:text-xl font-sans max-w-lg mb-10 leading-relaxed">
                        Export-grade craftsmanship meets modern masculine aesthetics. 
                        Premium Egyptian cottons and refined linens, crafted for the man of substance.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row items-start gap-4">
                        <motion.button 
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="bg-brand-gold text-brand-midnight px-10 py-5 rounded-none font-sans font-bold text-sm tracking-widest uppercase flex items-center group"
                        >
                            Explore Collection
                            <ArrowRight size={18} className="ml-3 group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                        <motion.button 
                            whileHover={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                            className="border border-white/20 text-white px-10 py-5 rounded-none font-sans font-bold text-sm tracking-widest uppercase transition-colors"
                        >
                            Corporate Orders
                        </motion.button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-50"
            >
                <div className="w-[1px] h-12 bg-white" />
                <span className="text-[10px] text-white uppercase tracking-widest">Scroll</span>
            </motion.div>
        </section>
    );
}

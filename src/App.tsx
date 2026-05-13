import Header from './components/layout/Header';
import Hero from './components/home/Hero';
import Categories from './components/home/Categories';
import BestSellers from './components/home/BestSellers';
import BrandStory from './components/home/BrandStory';
import Footer from './components/layout/Footer';
import { motion, useScroll, useSpring } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-brand-gold z-[100] origin-left"
        style={{ scaleX }}
      />

      <Header />
      
      <main>
        <Hero />
        <Categories />
        <BrandStory />
        <BestSellers />
        
        {/* Newsletter Section */}
        <section className="py-24 bg-brand-bone border-t border-brand-midnight/5">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="bg-brand-midnight p-12 md:p-20 relative overflow-hidden text-center">
               <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.1),transparent)]" />
               <div className="relative z-10 max-w-xl mx-auto">
                  <h2 className="text-3xl md:text-5xl text-white font-serif font-bold mb-6">Join the Rupam Inner <span className="italic text-brand-gold">Circle.</span></h2>
                  <p className="text-white/60 mb-10 text-sm font-sans tracking-wide">
                    Subscribe to receive early access to new collections, export trends, and corporate styling masterclasses.
                  </p>
                  <form className="flex flex-col sm:flex-row gap-0 border border-white/20 p-1">
                    <input 
                      type="email" 
                      placeholder="Enter your professional email" 
                      className="flex-1 bg-transparent border-0 px-6 py-4 text-white placeholder:text-white/30 focus:ring-0 outline-none font-sans"
                    />
                    <button className="bg-brand-gold text-brand-midnight px-10 py-4 font-sans font-bold text-xs uppercase tracking-widest hover:bg-white transition-all">
                      Subscribe
                    </button>
                  </form>
               </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* WhatsApp Floating Action Button */}
      <motion.a 
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-[60] bg-green-500 text-white p-4 rounded-full shadow-2xl flex items-center space-x-2 group"
      >
        <MessageCircle size={24} />
        <span className="max-w-0 overflow-hidden whitespace-nowrap font-sans font-bold text-sm tracking-wider uppercase group-hover:max-w-xs transition-all duration-300">
          Inquire Bulk
        </span>
      </motion.a>
    </div>
  );
}

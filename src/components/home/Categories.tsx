import { motion } from 'motion/react';
import { CATEGORIES } from '../../constants';

export default function Categories() {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
                    <div className="max-w-xl">
                        <span className="text-brand-gold font-sans font-bold tracking-[0.3em] uppercase text-[10px]">Curated Collections</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2 leading-tight">Define Your Signature <br />Perspective.</h2>
                    </div>
                    <p className="text-brand-slate max-w-sm text-sm font-sans leading-relaxed">
                        From the boardroom to the weekend lounge, our collections are engineered for versatility and poise.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {CATEGORIES.map((category, index) => (
                        <motion.div 
                            key={category.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative h-[500px] overflow-hidden cursor-pointer"
                        >
                            <img 
                                src={category.image} 
                                alt={category.name} 
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-midnight/90 via-brand-midnight/20 to-transparent" />
                            <div className="absolute inset-0 flex flex-col justify-end p-8 border border-white/0 group-hover:border-white/20 transition-all duration-500 m-4">
                                <h3 className="text-white text-2xl font-serif mb-2">{category.name}</h3>
                                <p className="text-white/60 text-xs font-sans uppercase tracking-widest mb-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                    {category.description}
                                </p>
                                <button className="self-start text-brand-gold text-[10px] font-bold uppercase tracking-[0.2em] border-b border-brand-gold/50 pb-1 hover:border-brand-gold transition-all">
                                    View Collection
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

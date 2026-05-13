import { motion } from 'motion/react';
import { ShieldCheck, Truck, Globe, Award } from 'lucide-react';

export default function BrandStory() {
    const values = [
        { icon: <ShieldCheck size={32} />, title: "Export Grade", desc: "Fabrics tested for international standards of durability and color fastness." },
        { icon: <Globe size={32} />, title: "Global Vision", desc: "Supplying premium menswear to over 15 countries worldwide since 1994." },
        { icon: <Award size={32} />, title: "Artisan Fit", desc: "Proprietary pattern cuts developed over 3 decades for the perfect silhouette." },
        { icon: <Truck size={32} />, title: "B2B Solutions", desc: "Dedicated logistics for bulk corporate uniforms and retail distribution." }
    ];

    return (
        <section className="py-24 bg-brand-midnight text-white overflow-hidden relative">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-gold/5 -skew-x-12 translate-x-1/2" />
            
            <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="order-2 lg:order-1 grid grid-cols-2 gap-6">
                        {values.map((val, idx) => (
                            <motion.div 
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white/5 border border-white/10 p-8 hover:bg-brand-gold/10 transition-colors group"
                            >
                                <div className="text-brand-gold mb-6 group-hover:scale-110 transition-transform duration-500">
                                    {val.icon}
                                </div>
                                <h3 className="font-serif text-lg font-bold mb-3">{val.title}</h3>
                                <p className="text-white/50 text-xs font-sans leading-relaxed">
                                    {val.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="order-1 lg:order-2">
                        <span className="text-brand-gold font-sans font-bold tracking-[0.3em] uppercase text-[10px]">The Rupam Heritage</span>
                        <h2 className="text-4xl md:text-6xl font-serif font-bold mt-4 mb-8 leading-tight">Heritage in Every <br /><span className="italic text-brand-gold">Stitch.</span></h2>
                        <p className="text-white/70 text-lg font-sans leading-relaxed mb-8">
                            Founded in 1994, Rupam Exports began with a simple mission: to demonstrate that high-performance apparel can be both luxurious and accessible. Today, we are one of India&apos;s leading exporters of premium menswear.
                        </p>
                        <ul className="space-y-4 mb-10">
                            {['100% Egyptian Cotton', 'Interlined Stiff Collars', 'Single-Needle Construction', 'Eco-Friendly Dyeing'].map((item, i) => (
                                <li key={i} className="flex items-center space-x-3 text-sm font-sans font-medium uppercase tracking-widest text-brand-gold">
                                    <div className="w-1.5 h-1.5 bg-brand-gold" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <button className="bg-white text-brand-midnight px-10 py-5 font-sans font-bold text-xs uppercase tracking-widest hover:bg-brand-gold hover:text-white transition-all">
                            Learn Our Process
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

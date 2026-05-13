import { motion } from 'motion/react';
import { BEST_SELLERS } from '../../constants';
import { ShoppingBag, Eye } from 'lucide-react';

export default function BestSellers() {
    return (
        <section className="py-24 bg-brand-bone">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="text-center mb-16">
                    <span className="text-brand-gold font-sans font-bold tracking-[0.3em] uppercase text-[10px]">The Icons</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2">Bestselling Essentials</h2>
                    <div className="w-20 h-[1px] bg-brand-gold mx-auto mt-6" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {BEST_SELLERS.map((product, index) => (
                        <motion.div 
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="relative aspect-[3/4] overflow-hidden bg-gray-200 mb-6">
                                <img 
                                    src={product.image} 
                                    alt={product.name} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                {product.isNew && (
                                    <span className="absolute top-4 left-4 bg-brand-midnight text-white text-[10px] font-bold uppercase py-1 px-3 tracking-widest">
                                        New
                                    </span>
                                )}
                                
                                {/* Overlay Actions */}
                                <div className="absolute inset-0 bg-brand-midnight/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                                    <button className="bg-white text-brand-midnight p-3 rounded-full hover:bg-brand-gold hover:text-white transition-colors duration-300 shadow-xl translate-y-4 group-hover:translate-y-0 delay-75 transition-transform">
                                        <ShoppingBag size={18} />
                                    </button>
                                    <button className="bg-white text-brand-midnight p-3 rounded-full hover:bg-brand-gold hover:text-white transition-colors duration-300 shadow-xl translate-y-4 group-hover:translate-y-0 transition-transform">
                                        <Eye size={18} />
                                    </button>
                                </div>
                            </div>
                            
                            <div className="flex flex-col items-start px-2">
                                <span className="text-brand-slate text-[10px] font-bold uppercase tracking-widest mb-1">{product.category}</span>
                                <h3 className="font-serif text-lg font-bold text-brand-midnight group-hover:text-brand-gold transition-colors">{product.name}</h3>
                                <div className="mt-2 flex items-center space-x-3">
                                    <span className="font-sans font-bold text-brand-midnight">₹ {product.price.toLocaleString()}</span>
                                    <div className="flex space-x-1">
                                        <div className="w-3 h-3 rounded-full bg-white border border-gray-300" title="White" />
                                        <div className="w-3 h-3 rounded-full bg-blue-900" title="Navy" />
                                        <div className="w-3 h-3 rounded-full bg-gray-100" title="Silver" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-20">
                    <button className="border-b-2 border-brand-midnight pb-2 font-sans font-bold text-xs uppercase tracking-widest hover:text-brand-gold hover:border-brand-gold transition-all">
                        View Entire Catalog
                    </button>
                </div>
            </div>
        </section>
    );
}

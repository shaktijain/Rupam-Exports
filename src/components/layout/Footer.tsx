import { Instagram, Facebook, Twitter, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-white pt-24 pb-12 border-t border-brand-midnight/5">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    {/* Brand Column */}
                    <div className="flex flex-col space-y-6">
                        <div className="flex flex-col">
                            <span className="text-2xl font-serif font-bold tracking-tighter text-brand-midnight">
                                RUPAM <span className="text-brand-gold">EXPORTS</span>
                            </span>
                            <span className="text-[10px] tracking-[0.3em] font-sans font-semibold text-brand-slate uppercase">
                                EST. 1994
                            </span>
                        </div>
                        <p className="text-brand-slate text-sm font-sans leading-relaxed">
                            Crafting export-grade premium menswear for the modern explorer. Quality, precision, and heritage in every fiber.
                        </p>
                        <div className="flex space-x-4">
                            {[Instagram, Facebook, Twitter].map((Icon, i) => (
                                <a key={i} href="#" className="p-2 border border-brand-midnight/10 hover:border-brand-gold hover:text-brand-gold transition-all text-brand-midnight">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Column 1 */}
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-6">Collections</h4>
                        <ul className="space-y-4 text-sm font-sans text-brand-slate">
                            {['Formal Shirts', 'Casual Wear', 'Premium Linen', 'Trousers & Chinos', 'Corporate Wear'].map(item => (
                                <li key={item}><a href="#" className="hover:text-brand-gold transition-colors">{item}</a></li>
                            ))}
                        </ul>
                    </div>

                    {/* Links Column 2 */}
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-6">Company</h4>
                        <ul className="space-y-4 text-sm font-sans text-brand-slate">
                            {['Our Heritage', 'Export Inquiry', 'Size Guide', 'Shipping & Returns', 'Privacy Policy'].map(item => (
                                <li key={item}><a href="#" className="hover:text-brand-gold transition-colors">{item}</a></li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-6">Get In Touch</h4>
                        <ul className="space-y-6 text-sm font-sans text-brand-slate text-reveal">
                            <li className="flex items-start space-x-3">
                                <MapPin size={20} className="text-brand-gold shrink-0 mt-1" />
                                <span>Unit 402, Signature Building, Textile District, Gandhinagar, Gujarat - 382010</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone size={18} className="text-brand-gold shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail size={18} className="text-brand-gold shrink-0" />
                                <span>concierge@rupamexports.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-12 border-t border-brand-midnight/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] uppercase font-sans font-bold tracking-widest text-brand-slate">
                    <p>© 2026 Rupam Exports Private Limited. All Rights Reserved.</p>
                    <div className="flex items-center space-x-6">
                        <a href="#" className="hover:text-brand-gold transition-colors">Term of Service</a>
                        <a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
                        <span>Powered by Luxury eCommerce OS</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

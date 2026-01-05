import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-slate-950 text-white pt-20 pb-10 border-t-2 border-sky-blue">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand Section */}
                    <div className="md:col-span-1">
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-sky-blue to-blue-400 bg-clip-text text-transparent mb-6">
                            NextVibe
                        </h3>
                        <p className="text-gray-400 leading-relaxed mb-6">
                            L'agence marketing globale d'élite, transformant la vision des grandes entreprises en réalité digitale percutante.
                        </p>
                        <div className="flex space-x-4">
                            {/* Social Icons Placeholders */}
                            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-blue transition-colors cursor-pointer">In</div>
                            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-blue transition-colors cursor-pointer">X</div>
                            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-blue transition-colors cursor-pointer">Fb</div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-sky-blue mb-6">Navigation</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link href="/" className="hover:text-white transition-colors">Accueil</Link></li>
                            <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
                            <li><Link href="/about" className="hover:text-white transition-colors">À propos</Link></li>
                            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-sky-blue mb-6">Expertises</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li>Digital Strategy</li>
                            <li>Premium Branding</li>
                            <li>Web Development</li>
                            <li>Market Analysis</li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-sky-blue mb-6">Contact</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-center space-x-3">
                                <span>contact@nextvibe.agency</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <span>+33 1 23 45 67 89</span>
                            </li>
                            <li>Paris, France</li>
                        </ul>
                    </div>
                </div>

                <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-sm text-gray-500">
                        © {new Date().getFullYear()} NextVibe Agency. Tous droits réservés.
                    </div>
                    <div className="flex space-x-6 text-sm text-gray-500">
                        <Link href="#" className="hover:text-gray-300">Confidentialité</Link>
                        <Link href="#" className="hover:text-gray-300">Mentions Légales</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

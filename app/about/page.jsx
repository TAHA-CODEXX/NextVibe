import Button from '@/components/ui/Button';

export default function About() {
    return (
        <div className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16 space-y-4">
                        <h1 className="text-3xl md:text-5xl font-bold text-gray-900">À propos de NextVibe</h1>
                        <p className="text-xl text-gray-500">
                            L'agence des visionnaires.
                        </p>
                    </div>

                    {/* Content */}
                    <div className="grid gap-12">
                        <div className="prose prose-lg text-gray-500 max-w-none">
                            <p className="text-lg leading-relaxed">
                                Fondée avec une vision claire, <span className="font-semibold text-sky-blue">NextVibe</span> est née de la volonté d'accompagner les grandes entreprises dans leur transformation numérique. Nous ne sommes pas simplement des exécutants, mais des partenaires stratégiques investis dans votre succès.
                            </p>
                            <p className="text-lg leading-relaxed mt-6">
                                Notre équipe réunit des talents du monde entier : stratèges, designers, développeurs et experts marketing, tous animés par la même passion pour l'excellence et l'innovation.
                            </p>
                        </div>

                        {/* Values */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
                            <div className="text-center p-6 bg-gray-50 rounded-2xl">
                                <div className="text-4xl font-bold text-sky-blue mb-2">01</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Innovation</h3>
                                <p className="text-gray-500 text-sm">Toujours à la pointe des dernières tendances.</p>
                            </div>
                            <div className="text-center p-6 bg-gray-50 rounded-2xl">
                                <div className="text-4xl font-bold text-sky-blue mb-2">02</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Excellence</h3>
                                <p className="text-gray-500 text-sm">Aucun compromis sur la qualité.</p>
                            </div>
                            <div className="text-center p-6 bg-gray-50 rounded-2xl">
                                <div className="text-4xl font-bold text-sky-blue mb-2">03</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Transparence</h3>
                                <p className="text-gray-500 text-sm">Une communication claire et honnête.</p>
                            </div>
                        </div>

                        <div className="pt-8 text-center border-t border-gray-100">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Prêt à collaborer ?</h2>
                            <Button href="/contact" variant="primary">
                                Rejoignez l'aventure
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

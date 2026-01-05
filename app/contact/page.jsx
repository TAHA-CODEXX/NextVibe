"use client";

import { useState } from 'react';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const { name, email, subject, message } = formData;

        // Reset previous toasts
        toast.dismiss();

        // 1. Check all fields are filled
        if (!name || !email || !subject || !message) {
            toast.error("Veuillez remplir tous les champs.");
            return;
        }

        // 2. Validate email structure
        if (!validateEmail(email)) {
            toast.error("Veuillez entrer une adresse email valide.");
            return;
        }

        // 3. Success
        toast.success("Votre message a été envoyé avec succès !");

        // Clear inputs after 500ms
        setTimeout(() => {
            setFormData({
                name: '',
                email: '',
                subject: '',
                message: ''
            });
        }, 500);
    };

    return (
        <div className="py-10 bg-gray-50/50">
            <div className="container mx-auto px-0 md:px-6">
                <div className="text-center mb-16 space-y-4">
                    <h1 className="text-3xl md:text-5xl font-bold text-gray-900">Contactez-nous</h1>
                </div>

                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    {/* Contact Info */}
                    <div className="p-10 bg-sky-blue text-white flex flex-col justify-between">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Discutons.</h2>
                            <p className="text-sky-blue-light text-lg mb-12">
                                Envoyez-nous un email ou appelez-nous. Notre équipe est prête à vous répondre.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-center space-x-4">
                                    <svg className="w-6 h-6 text-sky-blue-light" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                    <span>contact@nextvibe.agency</span>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <svg className="w-6 h-6 text-sky-blue-light" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                    <span>+33 1 23 45 67 89</span>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <svg className="w-6 h-6 text-sky-blue-light" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                    <span>Paris, France</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 flex space-x-4">
                            {/* Social placeholders */}
                            <div className="w-10 h-10 bg-sky-blue-dark rounded-full flex items-center justify-center">In</div>
                            <div className="w-10 h-10 bg-sky-blue-dark rounded-full flex items-center justify-center">X</div>
                            <div className="w-10 h-10 bg-sky-blue-dark rounded-full flex items-center justify-center">Fb</div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="p-10">
                        <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                                    <input
                                        type="text"
                                        id="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-blue focus:border-transparent outline-none transition-all"
                                        placeholder="Votre nom"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input
                                        type="text"
                                        id="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-blue focus:border-transparent outline-none transition-all"
                                        placeholder="votre@email.com"
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Sujet</label>
                                <input
                                    type="text"
                                    id="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-blue focus:border-transparent outline-none transition-all"
                                    placeholder="Comment pouvons-nous aider ?"
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                <textarea
                                    id="message"
                                    rows="4"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-blue focus:border-transparent outline-none transition-all"
                                    placeholder="Votre message..."
                                ></textarea>
                            </div>
                            <Button type="submit" variant="primary" className="w-full py-3">
                                Envoyer le message
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

"use client";

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Image from 'next/image';

export default function Home() {
    const events = [
        {
            id: 1,
            title: "Global Tech Summit 2025",
            location: "San Francisco, USA",
            image: "/images/event1.png"
        },
        {
            id: 2,
            title: "NextVibe Network Night",
            location: "New York, USA",
            image: "/images/event2.png"
        },
        {
            id: 3,
            title: "Innovation Keynote",
            location: "Paris, France",
            image: "/images/event3.png"
        }
    ];

    const [currentEvent, setCurrentEvent] = useState(0);

    const nextEvent = () => {
        setCurrentEvent((prev) => (prev + 1) % events.length);
    };

    const prevEvent = () => {
        setCurrentEvent((prev) => (prev - 1 + events.length) % events.length);
    };

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section - Perfectly Centered */}
            <section className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-white">
                <div className="container mx-auto px-4 md:px-6 text-center">
                    <div className="max-w-3xl mx-auto space-y-6">
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-gray-900">
                            Propulsez votre entreprise <br />
                            <span className="text-sky-blue">vers l'avenir</span>
                        </h1>
                        <p className="text-xl text-gray-500 md:text-2xl max-w-2xl mx-auto">
                            Nous sommes NextVibe, une agence globale dédiée à la croissance des grandes entreprises par l'innovation digitale.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                            <Button href="/services" variant="primary" className="text-lg px-8 py-3">
                                Découvrir nos services
                            </Button>
                            <Button href="/contact" variant="outline" className="text-lg px-8 py-3">
                                Nous contacter
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Events Slider Section */}
            <section className="py-15 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos Événements Globaux</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">
                            Retrouvez NextVibe au cœur de l'innovation mondiale.
                        </p>
                    </div>

                    <div className="max-w-5xl mx-auto relative group">
                        <div className="relative overflow-hidden rounded-2xl aspect-video shadow-xl">
                            <div
                                className="flex transition-transform duration-500 ease-in-out h-full"
                                style={{ transform: `translateX(-${currentEvent * 100}%)` }}
                            >
                                {events.map((event) => (
                                    <div key={event.id} className="w-full flex-shrink-0 relative">
                                        <div className="relative w-full h-full">
                                            <Image
                                                src={event.image}
                                                alt={event.title}
                                                fill
                                                className="object-cover"
                                                priority={event.id === 1}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8 md:p-12">
                                                <div className="text-white">
                                                    <h3 className="text-2xl md:text-4xl font-bold mb-2">{event.title}</h3>
                                                    <div className="flex items-center text-sky-blue-light">
                                                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                                        <span className="text-lg">{event.location}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Slider Controls */}
                        <button
                            onClick={prevEvent}
                            className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white p-3 rounded-full transition-all focus:outline-none"
                            aria-label="Previous event"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button
                            onClick={nextEvent}
                            className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white p-3 rounded-full transition-all focus:outline-none"
                            aria-label="Next event"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        {/* Indicators */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                            {events.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentEvent(idx)}
                                    className={`w-2.5 h-2.5 rounded-full transition-colors ${idx === currentEvent ? 'bg-sky-blue' : 'bg-white/50 hover:bg-white'
                                        }`}
                                    aria-label={`Go to slide ${idx + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}

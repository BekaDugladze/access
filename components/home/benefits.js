'use client'

import logo from '@/app/favicon.ico'
import dash from '@/components/ui/dash.png'
import Image from "next/image";
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';

export function Benefits() {
    const locale = useLocale();
    const t = useTranslations('Benefits');

    const [isTitleVisible, setIsTitleVisible] = useState(false);
    const [isCard1Visible, setIsCard1Visible] = useState(false);
    const [isCard2Visible, setIsCard2Visible] = useState(false);
    const [isCard3Visible, setIsCard3Visible] = useState(false);

    const titleRef = useRef(null);
    const card1Ref = useRef(null);
    const card2Ref = useRef(null);
    const card3Ref = useRef(null);

    useEffect(() => {
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px'
        };

        const titleObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setIsTitleVisible(true);
                }
            });
        }, observerOptions);

        const card1Observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setIsCard1Visible(true);
                }
            });
        }, observerOptions);

        const card2Observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => setIsCard2Visible(true), 150); // Staggered delay
                }
            });
        }, observerOptions);

        const card3Observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => setIsCard3Visible(true), 300); // Staggered delay
                }
            });
        }, observerOptions);

        if (titleRef.current) titleObserver.observe(titleRef.current);
        if (card1Ref.current) card1Observer.observe(card1Ref.current);
        if (card2Ref.current) card2Observer.observe(card2Ref.current);
        if (card3Ref.current) card3Observer.observe(card3Ref.current);

        return () => {
            if (titleRef.current) titleObserver.unobserve(titleRef.current);
            if (card1Ref.current) card1Observer.unobserve(card1Ref.current);
            if (card2Ref.current) card2Observer.unobserve(card2Ref.current);
            if (card3Ref.current) card3Observer.unobserve(card3Ref.current);
        };
    }, []);

    return (
       <section className="relative w-full py-20 px-5 md:px-10">
            {/* Background Image with Dark Overlay */}
            <div 
                className="absolute inset-0 z-0"
                style={{
                background: `
                    linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)),
                    url(${dash.src})
                `,
                backgroundRepeat: 'no-repeat',
                backgroundSize: 'cover',
                backgroundPosition: 'top',
                }}
            />
  
            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto">
                <h2 
                    ref={titleRef}
                    className={`text-3xl md:text-4xl font-bold text-white text-center mb-16 transition-all duration-700 ${
                        isTitleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
                    }`}
                >
                    {t('title')}
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Benefit Card 1 */}
                    <div 
                        ref={card1Ref}
                        className={`flex flex-col items-center p-8 rounded-2xl shadow-xl bg-white/95 backdrop-blur-sm hover:scale-105 transition-all duration-700 ${
                            isCard1Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                        }`}
                    >
                        <Image src={logo} alt="Benefit 1" className="w-16 h-16 mb-4 object-contain rounded-full" />
                        <h3 className="text-xl font-semibold mb-3 text-primary">{t('benefit1.title')}</h3>
                        <p className="text-center text-gray-600">{t('benefit1.description')}</p>
                    </div>
                    
                    {/* Benefit Card 2 */}
                    <div 
                        ref={card2Ref}
                        className={`flex flex-col items-center p-8 rounded-2xl shadow-xl bg-white/95 backdrop-blur-sm hover:scale-105 transition-all duration-700 ${
                            isCard2Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                        }`}
                    >
                        <Image src={logo} alt="Benefit 2" className="w-16 h-16 mb-4 object-contain rounded-full" />
                        <h3 className="text-xl font-semibold mb-3 text-primary">{t('benefit2.title')}</h3>
                        <p className="text-center text-gray-600">{t('benefit2.description')}</p>
                    </div>
                    
                    {/* Benefit Card 3 */}
                    <div 
                        ref={card3Ref}
                        className={`flex flex-col items-center p-8 rounded-2xl shadow-xl bg-white/95 backdrop-blur-sm hover:scale-105 transition-all duration-700 ${
                            isCard3Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                        }`}
                    >
                        <Image src={logo} alt="Benefit 3" className="w-16 h-16 mb-4 object-contain rounded-full" />
                        <h3 className="text-xl font-semibold mb-3 text-primary">{t('benefit3.title')}</h3>
                        <p className="text-center text-gray-600">{t('benefit3.description')}</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
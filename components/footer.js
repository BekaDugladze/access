'use client'

import logo from '@/app/favicon.ico'
import Image from "next/image";
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export function Footer() {
    const locale = useLocale();
    const t = useTranslations('Footer');

    const [isVisible, setIsVisible] = useState(false);
    const footerRef = useRef(null);

    useEffect(() => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px'
        };

        const footerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            });
        }, observerOptions);

        if (footerRef.current) {
            footerObserver.observe(footerRef.current);
        }

        return () => {
            if (footerRef.current) {
                footerObserver.unobserve(footerRef.current);
            }
        };
    }, []);

    return(
        <footer 
            ref={footerRef}
            className={`w-full py-6 transition-all duration-700 animate__animated ${
                isVisible ? 'opacity-100 animate__fadeInUp' : 'opacity-0 animate__fadeOut'
            }`}
            style={{
                background:
                "radial-gradient(circle at top center, hsl(0 0% 100%) 0%, hsl(35 100% 92%) 20%, hsl(35 100% 85%) 100%)",
            }}
        >
            <div className="container mx-auto px-4 text-center">
                <Image src={logo} alt="Logo" className="w-10 h-10 mx-auto scale-125 mb-4 rounded-full" />
                <div className='grid grid-cols-1 md:grid-cols-3 w-full justify-center my-6 gap-y-6'>
                    <div className='flex flex-col'>
                        <h3 className="mb-2 font-bold">{t('contact')}</h3>
                        <p className='text-gray-600 font-semibold'>{t('email')}: <Link href='mailto:info@accessplus.com' className="text-primary">info@accessplus.com</Link></p>
                        <p className='text-gray-600 font-semibold'>{t('mobile')}: <Link href='tel:+123456789101' className="text-primary">+123 456 789 101</Link></p>
                    </div>
                    <div className='flex flex-col'>
                        <h3 className="mb-2 font-bold">{t('followUs')}</h3> 
                        <Link href={`/${locale}/contact`} className="text-primary">{t('demo')}</Link>
                    </div>
                    <div className='flex flex-col'>
                        <h3 className="mb-2 font-bold">{t('privacy')}</h3>
                        <p className='text-gray-600 font-semibold'>{t('terms')}: <Link href='mailto:info@accessplus.com' className="text-primary">info@accessplus.com</Link></p>
                    </div>
                </div>
            </div>
            <p className="text-sm text-center font-semibold text-gray-800 w-screen m-0 p-3 bg-white/50">&copy; {new Date().getFullYear()} Access+. All rights reserved.</p>
        </footer>
    )
}
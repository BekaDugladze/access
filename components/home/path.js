'use client'

import Link from "next/link";
import { useLocale, useTranslations } from 'next-intl';
import nfc from '@/components/ui/nfc.png'
import Image from "next/image";
import { useEffect, useRef, useState } from 'react';

export function Path() {
    const locale = useLocale();
    const t = useTranslations('Path');
    
    const [isImageVisible, setIsImageVisible] = useState(false);
    const [isStep1Visible, setIsStep1Visible] = useState(false);
    const [isStep2Visible, setIsStep2Visible] = useState(false);
    const [isStep3Visible, setIsStep3Visible] = useState(false);
    
    const imageRef = useRef(null);
    const step1Ref = useRef(null);
    const step2Ref = useRef(null);
    const step3Ref = useRef(null);
    
    useEffect(() => {
        const observerOptions = {
            threshold: 0.2, // Trigger when 20% of element is visible
            rootMargin: '0px'
        };
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setIsImageVisible(true);
                }
            });
        }, observerOptions);
        
        const step1Observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setIsStep1Visible(true);
                }
            });
        }, observerOptions);
        
        const step2Observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setIsStep2Visible(true);
                }
            });
        }, observerOptions);
        
        const step3Observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setIsStep3Visible(true);
                }
            });
        }, observerOptions);
        
        if (imageRef.current) imageObserver.observe(imageRef.current);
        if (step1Ref.current) step1Observer.observe(step1Ref.current);
        if (step2Ref.current) step2Observer.observe(step2Ref.current);
        if (step3Ref.current) step3Observer.observe(step3Ref.current);
        
        return () => {
            if (imageRef.current) imageObserver.unobserve(imageRef.current);
            if (step1Ref.current) step1Observer.unobserve(step1Ref.current);
            if (step2Ref.current) step2Observer.unobserve(step2Ref.current);
            if (step3Ref.current) step3Observer.unobserve(step3Ref.current);
        };
    }, []);
    
    return (
        <section
          className="flex md:flex-row flex-col justify-center items-center h-screen w-screen overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at bottom left, hsl(0 0% 100%) 0%, hsl(35 100% 92%) 80%, hsl(35 100% 85%) 100%)",
          }}
        >
            {/* Image */}
          <div ref={imageRef} className="inherit flex justify-center items-center md:w-full md:h-auto h-3/4 md:px-10">
            <Image
              src={nfc}
              alt="Dash"
              className={`
                md:inherit md:right-[50vw]
                md:sticky min-w-[150%] md:min-w-[100%]
                md:h-[60vh] md:w-auto
                h-full w-full
                md:translate-[30vw] md:translate-y-5
                pointer-events-none select-none
                ${isImageVisible ? 'animate__animated animate__fadeInLeft' : 'opacity-0'}
                rounded-xl shadow-black shadow-xl

                md:[mask-image:linear-gradient(to_bottom_left,rgba(0,0,0,1),rgba(0,0,0,0.8))]
                md:[-webkit-mask-image:linear-gradient(to_bottom_left,rgba(0,0,0,1),rgba(0,0,0,0.8))]

                [mask-image:linear-gradient(to_bottom_right,rgba(0,0,0,1),rgba(0,0,0,0.8))]
                [-webkit-mask-image:linear-gradient(to_bottom_right,rgba(0,0,0,1),rgba(0,0,0,0.8))]
              `}
              priority
            />
          </div>

          {/* Text */}
          <div className="flex flex-col text-justify w-full md:h-auto h-full 
          justify-center items-center pt-20 md:p-10 p-5 gap-3 z-10">
            <h2 ref={step1Ref} className={`font-semibold ${locale === 'en' ? 'md:text-2xl' : 'text-xl'} text-xl 
            ${isStep1Visible ? 'animate__animated animate__zoomIn' : 'opacity-0'}
            w-full hover:bg-white/50 bg-white/70 text-center px-5 py-3 rounded-lg shadow-md text-primary border-primary border-2 
            `}>{t('step1')}</h2>
            <p className={`text-center text-3xl text-primary font-extrabold ${isStep1Visible ? 'animate__animated animate__fadeIn' : 'opacity-0'}`}>↓</p>
            <h2 ref={step2Ref} className={`font-semibold ${locale === 'en' ? 'md:text-2xl' : 'text-xl'} text-xl 
            ${isStep2Visible ? 'animate__animated animate__zoomIn' : 'opacity-0'}
            w-full hover:bg-white/50 bg-white/70 text-center px-5 py-3 rounded-lg shadow-md text-primary border-primary border-2
            `}>{t('step2')}</h2>
            <p className={`text-center text-3xl text-primary font-extrabold ${isStep2Visible ? 'animate__animated animate__fadeIn' : 'opacity-0'}`}>↓</p>
            <h2 ref={step3Ref} className={`font-semibold ${locale === 'en' ? 'md:text-2xl' : 'text-xl'} text-xl 
            ${isStep3Visible ? 'animate__animated animate__zoomIn' : 'opacity-0'}
            w-full hover:bg-white/50 bg-white/70 text-center px-5 py-3 rounded-lg shadow-md text-primary border-primary border-2
            `}>{t('step3')}</h2>
          </div>
        </section>
    )
}
'use client'

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { LocaleSwitcher } from './localeswitcher';
import logo from '@/app/favicon.ico'
import Image from 'next/image';
import { Button } from './ui/button';
import { useState } from 'react';

export function Navbar() {
  const locale = useLocale();
  const t = useTranslations('Navbar');

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/50 backdrop-blur-md border-b border-border 
    animate__animated animate__fadeInDown">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> 
        <div className="flex items-center justify-between h-15"> 
            
            {/* Logo */} 
            <Link href={`/${locale}`} className="flex items-center gap-2"> 
              <Image src={logo} alt="Access+" width={50} height={50} className='w-full h-full rounded-full'/> 
            </Link> 
            
            {/* Desktop Navigation Links */} 
            <div className="hidden md:flex items-center gap-8"> 
                <Link href={`/${locale}`} 
                className="text-sm font-normal text-foreground hover:text-primary transition-colors"
                onMouseOver={(e) => {
                    e.target.style.color = 'hsl(35 91% 55%)';
                    e.target.style.transition = '0.5s all'
                }}
                onMouseOut={(e) => {
                    e.target.style.color = 'black';
                }}>
                  {t('home')}
                </Link> 
                <Link href={`/${locale}/about`} 
                className="text-sm font-normal text-foreground hover:text-primary transition-colors"
                onMouseOver={(e) => {
                    e.target.style.color = 'hsl(35 91% 55%)';
                    e.target.style.transition = '0.5s all'
                }}
                onMouseOut={(e) => {
                    e.target.style.color = 'black';
                }}>
                  {t('about')}
                </Link> 
                <Link href={`/${locale}/pricing`} 
                className="text-sm font-normal text-foreground hover:text-primary transition-colors"
                onMouseOver={(e) => {
                    e.target.style.color = 'hsl(35 91% 55%)';
                    e.target.style.transition = '0.5s all'
                }}
                onMouseOut={(e) => {
                    e.target.style.color = 'black';
                }}>
                  {t('pricing')}
                </Link> 
                <Link href={`/${locale}/contact`} 
                className="text-sm font-normal text-foreground hover:text-primary transition-colors"
                onMouseOver={(e) => {
                    e.target.style.color = 'hsl(35 91% 55%)';
                    e.target.style.transition = '0.5s all'
                }}
                onMouseOut={(e) => {
                    e.target.style.color = 'black';
                }}>
                  {t('contact')}
                </Link> 
            </div>

            {/* Mobile Navigation Links */}
            <div 
              className="md:hidden flex flex-col items-center gap-4 gap-y-10 absolute top-full left-0 right-0 bg-background border-b border-border overflow-hidden transition-all duration-300 ease-in-out"
              style={{
                maxHeight: isMenuOpen ? '400px' : '0',
                opacity: isMenuOpen ? 1 : 0,
                padding: isMenuOpen ? '1rem 0' : '0',
              }}
            > 
                <Link href={`/${locale}`} 
                className="text-sm font-normal text-foreground hover:text-primary transition-colors"
                onMouseOver={(e) => {
                    e.target.style.color = 'hsl(35 91% 55%)';
                    e.target.style.transition = '0.5s all'
                }}
                onMouseOut={(e) => {
                    e.target.style.color = 'black';
                }}>
                  {t('home')}
                </Link> 
                <Link href={`/${locale}/about`} 
                className="text-sm font-normal text-foreground hover:text-primary transition-colors"
                onMouseOver={(e) => {
                    e.target.style.color = 'hsl(35 91% 55%)';
                    e.target.style.transition = '0.5s all'
                }}
                onMouseOut={(e) => {
                    e.target.style.color = 'black';
                }}>
                  {t('about')}
                </Link> 
                <Link href={`/${locale}/pricing`} 
                className="text-sm font-normal text-foreground hover:text-primary transition-colors"
                onMouseOver={(e) => {
                    e.target.style.color = 'hsl(35 91% 55%)';
                    e.target.style.transition = '0.5s all'
                }}
                onMouseOut={(e) => {
                    e.target.style.color = 'black';
                }}>
                  {t('pricing')}
                </Link> 
                <Link href={`/${locale}/contact`} 
                className="text-sm font-normal text-foreground hover:text-primary transition-colors"
                onMouseOver={(e) => {
                    e.target.style.color = 'hsl(35 91% 55%)';
                    e.target.style.transition = '0.5s all'
                }}
                onMouseOut={(e) => {
                    e.target.style.color = 'black';
                }}>
                  {t('contact')}
                </Link> 
            </div>
            
            <div className='flex items-center gap-2 flex-row'>
                <Button 
                  className="md:hidden flex transition-transform duration-300" 
                  variant='menu' 
                  size="icon"
                  alt="Menu Button"
                  onClick={() => {setIsMenuOpen(!isMenuOpen)}}
                >
                    <span className="inline-block transition-transform duration-300"
                    style={{
                      transform: isMenuOpen ? 'rotate(90deg)' : 'rotate(0deg)'
                    }}>
                      {isMenuOpen ? '✖' : '☰'}
                    </span>
                </Button>
                <LocaleSwitcher />
            </div>
        </div>
      </div>
    </nav>
  );
}
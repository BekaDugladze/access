'use client'

import { usePathname, useRouter } from 'next/navigation';
import { Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export function LocaleSwitcher() {
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (nextLocale) => {
    const parts = pathname.split('/');
    parts[1] = nextLocale;
    router.replace(parts.join('/'));
  };

  const [visible, setVisible] = useState(false)

  return (
    <nav>
      <ul >
        <Button variant="language" size="icon" className="h-9 w-9"
        onClick={() => setVisible(!visible)}>
          <Languages className="h-5 w-5" />
        </Button>
      </ul>
      <ul className={`${visible ? 'animate__flipInX' : 'animate__flipOutX'} animate__animated overflow-hidden absolute gap-2 px-1 right-5 bg-white rounded-2xl`}
      style={{visibility: visible ? 'visible' : 'none'}}>
        <li 
        className='my-2 px-4 hover:bg-secondary/10 hover:text-primary transition-all rounded-full cursor-pointer'
        onClick={() => switchLocale('ka')}>
          ქართული
        </li>
        <li 
        className='my-2 px-4 hover:bg-secondary/10 hover:text-primary transition-all rounded-full cursor-pointer'
        onClick={() => switchLocale('en')}>
          English
        </li>
      </ul>
    </nav>
  );
}
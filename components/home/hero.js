import Link from "next/link";
import { useLocale, useTranslations } from 'next-intl';
import dash from '@/components/ui/dash.png'
import Image from "next/image";


export function Hero() {
    const locale = useLocale();
    const t = useTranslations('Hero');
    return (
        <section
  className="flex md:flex-row flex-col justify-center items-center h-screen w-screen overflow-hidden"
  style={{
    background:
      "radial-gradient(circle at top left, hsl(0 0% 100%) 0%, hsl(35 100% 92%) 80%, hsl(35 100% 85%) 100%)",
  }}
>
  {/* Text */}
  <div className="flex flex-col text-justify w-full md:h-auto h-full 
  justify-center items-center pt-20 md:p-10 p-5 gap-3 z-10">
    <h1 className={`font-bold ${locale === 'en' ? 'md:text-4xl' : 'text-3xl'} text-3xl text-primary 
    animate__animated animate__fadeInDown`}>{t('title')}</h1>
    <h2 className={`font-semibold ${locale === 'en' ? 'md:text-2xl' : 'text-xl'} text-xl 
    animate__animated animate__fadeInLeft`}>{t('subtitle')}</h2>

    <div className="my-5 flex flex-row">
      <Link
        className="w-fit bg-primary/90 text-white hover:bg-primary/10 hover:text-primary 
        transition-all duration-300 ease-in-out font-medium py-3 px-5 rounded-3xl
        animate__animated animate__fadeInUp"
        href={`${locale}/contact`}
      >
        {t('getStarted')}
      </Link>
    </div>
  </div>

  {/* Image */}
  <div className="inherit flex justify-center items-center md:w-full md:h-auto h-3/4 md:pl-32">
    <Image
      src={dash}
      alt="Dash"
      className="
        md:absolute md:left-[50vw]
        sticky min-w-[150%] md:min-w-[100%]
        md:h-[80vh] md:w-[100vw]
        bottom-0 h-full w-full
        md:translate-[30vw] md:translate-y-5
        md:scale-x-150 md:scale-y-150
        pointer-events-none select-none
        animate__animated animate__fadeInRight

        md:[mask-image:linear-gradient(to_bottom_right,rgba(0,0,0,1),rgba(0,0,0,0.6))]
        md:[-webkit-mask-image:linear-gradient(to_bottom_right,rgba(0,0,0,1),rgba(0,0,0,0.6))]

        [mask-image:linear-gradient(to_bottom_right,rgba(0,0,0,1),rgba(0,0,0,0.8))]
        [-webkit-mask-image:linear-gradient(to_bottom_right,rgba(0,0,0,1),rgba(0,0,0,0.8))]
      "
      priority
    />
  </div>
</section>

    )
}
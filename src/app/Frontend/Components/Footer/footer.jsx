import { Facebook, Linkedin, Instagram } from 'lucide-react';
import ManageCookiesButton from '@/components/manageCookiesButton';


export default function Footer() {
    return (
        <section className='left-0 min-h-16 py-3 w-full bg-[var(--color-bg1)] flex flex-wrap justify-center gap-4 items-center px-4 z-50 shadow'>
            <a href="https://www.facebook.com/kalelithos" className='text-[var(--color-title)] rounded-full'>
                <Facebook />
            </a>
            <a href="https://www.instagram.com/kalelithos/" className='text-[var(--color-title)] rounded-full'>
                <Instagram />
            </a>
            <a href="https://www.linkedin.com/company/kalelithos/?originalSubdomain=fr" className='text-[var(--color-title)] rounded-full'>
                <Linkedin />
            </a>
            <a href="/confidentialite" className='ml-4 text-sm underline text-[var(--color-font)]'>
                Mentions légales
            </a>
            <ManageCookiesButton className='text-sm text-[var(--color-font)]' />

        </section>
    )
}
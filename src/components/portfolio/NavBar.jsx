import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Record', href: '#experience' },
  { label: 'Tools', href: '#skills' },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTo = (event, href) => {
    event.preventDefault();
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.18, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-x-0 top-4 z-50 px-4 md:px-8"
      >
        <div
          className={`relative mx-auto flex h-14 w-[min(calc(100vw-2rem),22rem)] max-w-6xl items-center justify-between rounded-full border border-silver/10 bg-obsidian/80 px-3 pl-5 text-silver shadow-[0_18px_54px_rgba(17,17,17,0.2)] backdrop-blur-2xl transition-all duration-300 md:w-full md:pl-6 ${
            scrolled
              ? 'md:h-14 md:max-w-5xl'
              : 'md:h-16 md:max-w-6xl'
          }`}
        >
          <a
            href="#hero"
            onClick={(event) => goTo(event, '#hero')}
            className="max-w-[72%] truncate font-heading text-xl font-black leading-none md:max-w-none md:text-2xl"
            data-cursor-hover
          >
            Abdul Rehman<span className="text-copper">.</span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => goTo(event, item.href)}
                className="rounded-full px-4 py-2 font-mono text-sm text-silver/70 transition-colors duration-300 hover:bg-silver/10 hover:text-silver"
                data-cursor-hover
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            onClick={(event) => goTo(event, '#contact')}
            className="hidden rounded-full bg-ion px-5 py-3 font-mono text-sm text-obsidian transition-colors duration-300 hover:bg-silver md:inline-flex"
            data-cursor-hover
            data-cursor-label="Talk"
          >
            Let's talk
          </a>

        </div>
      </motion.nav>

      <button
        type="button"
        className="mobile-nav-toggle fixed left-[calc(min(100vw,24rem)-4.25rem)] top-6 z-[60] h-10 w-10 place-items-center rounded-full border border-silver/10 bg-obsidian text-silver shadow-[0_10px_24px_rgba(17,17,17,0.18)]"
        onClick={() => setMobileOpen((value) => !value)}
        aria-label="Toggle menu"
        data-cursor-hover
      >
        {mobileOpen ? <X size={19} /> : <Menu size={19} />}
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-obsidian px-6 pt-28 text-silver"
          >
            <div className="flex flex-col gap-5">
              {[...navItems, { label: 'Contact', href: '#contact' }].map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => goTo(event, item.href)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ delay: index * 0.05, duration: 0.35 }}
                  className="border-b border-silver/10 py-4 font-heading text-5xl font-black"
                  data-cursor-hover
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

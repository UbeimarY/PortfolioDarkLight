'use client';

import Link from 'next/link';
import { Lang, languages } from '@/app/i18n/config';

export default function LanguageSwitcher({ currentLang }: { currentLang: Lang }) {
  return (
    <nav className="fixed top-6 right-6 z-50 flex gap-2">
      {languages.map((l) => {
        const active = currentLang === l;
        return (
          <Link
            key={l}
            href={`/${l}`}
            className={`ui-switch border ${
              active
                ? 'bg-[color:var(--pill-bg)] text-[color:var(--pill-text)] border-[color:var(--chip-divider)]'
                : 'bg-[color:var(--bg)] text-[color:var(--text)] border-[color:var(--chip-divider)]'
            }`}
            aria-current={active ? 'true' : undefined}
          >
            {l.toUpperCase()}
          </Link>
        );
      })}
    </nav>
  );
}
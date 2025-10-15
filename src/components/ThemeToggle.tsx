'use client';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const isDark = (theme ?? resolvedTheme) === 'dark';

  return (
    <button
      aria-label="Cambiar tema"
      className="fixed top-6 left-6 z-50 ui-switch border border-[color:var(--chip-divider)] bg-[color:var(--bg)] text-[color:var(--text)]"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    >
      {isDark ? 'Light' : 'Dark'}
    </button>
  );
}
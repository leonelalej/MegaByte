import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export interface ThemeToggleProps {
  className?: string;
}

const THEME_STORAGE_KEY = 'megabyte_theme';

export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setTheme(isDark ? 'dark' : 'light');
    setMounted(true);
  }, []);

  const handleToggle = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    const nextTheme = isDark ? 'dark' : 'light';
    setTheme(nextTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }
  };

  const isDark = mounted && theme === 'dark';
  const label = isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro';

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className={[
        'inline-flex items-center justify-center min-h-11 min-w-11 rounded-xl border border-border-subtle bg-surface-card hover:bg-surface-hover text-text-secondary hover:text-text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-[0.96] cursor-pointer',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {isDark ? (
        <Sun className="h-4.5 w-4.5 shrink-0" strokeWidth={2} aria-hidden="true" />
      ) : (
        <Moon className="h-4.5 w-4.5 shrink-0" strokeWidth={2} aria-hidden="true" />
      )}
    </button>
  );
}

export default ThemeToggle;

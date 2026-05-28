import { useThemeStore } from '../stores/themeStore';

export default function ThemeToggle() {
  const { darkMode, toggle } = useThemeStore();

  return (
    <button className="theme-toggle" onClick={toggle} title={darkMode ? 'Modo claro' : 'Modo oscuro'}>
      {darkMode ? '☀️' : '🌙'}
    </button>
  );
}

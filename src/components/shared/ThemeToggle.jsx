'use client';

import { useTheme } from 'next-themes';
import { MdOutlineDarkMode, MdOutlineLightMode } from 'react-icons/md';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  
  return (
    <button className='text-xl' onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      {theme === 'dark' ? <MdOutlineLightMode  /> : <MdOutlineDarkMode />}
    </button>
  );
}

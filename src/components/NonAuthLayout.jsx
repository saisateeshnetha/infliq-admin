import { useEffect } from 'react';
import { useSelector } from 'react-redux';

export default function NonAuthLayout({ children }) {
  const { layoutModeType, direction } = useSelector((state) => state.layout);

  useEffect(() => {
    const root = document.documentElement;
    if (layoutModeType === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.setAttribute('dir', direction);
  }, [layoutModeType, direction]);

  return <div className="min-h-screen bg-[var(--surface-canvas)] text-[var(--text-primary)]">{children}</div>;
}

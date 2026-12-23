import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useTranslation } from '../../assets/js/themeConfig';
import { NAV_GROUPS } from '../../common/data/navConfig';

export default function Menu() {
  const { lang } = useSelector((state) => state.layout);
  const t = useTranslation(lang);

  const flatItems = NAV_GROUPS.flatMap((g) => g.items).slice(0, 9);

  return (
    <nav className="infliq-horizontal-nav px-4 sm:px-6 py-2.5 overflow-x-auto">
      <div className="max-w-[1600px] mx-auto flex items-center gap-1.5 min-w-max">
        {flatItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `inline-flex items-center gap-2 px-3.5 py-2 rounded-[12px] text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'bg-[#f2eefd] text-[#5f03ff] dark:bg-[#5f03ff]/20 dark:text-[#a78bfa] font-semibold'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{t(item.key)}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

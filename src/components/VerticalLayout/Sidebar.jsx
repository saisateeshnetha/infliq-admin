import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { X, Zap } from 'lucide-react';
import { setMobileMenuOpen } from '../../store/slices/layoutSlice';
import { useTranslation } from '../../assets/js/themeConfig';
import { NAV_GROUPS } from '../../common/data/navConfig';
import { leftSidebarTypes, leftSideBarThemeTypes } from '../../common/data/layoutConstants';

export default function Sidebar() {
  const dispatch = useDispatch();
  const { leftSideBarType, leftSideBarTheme, mobileMenuOpen, lang } = useSelector(
    (state) => state.layout
  );
  const t = useTranslation(lang);

  const isIconOnly = leftSideBarType === leftSidebarTypes.ICON;
  const isCompact = leftSideBarType === leftSidebarTypes.COMPACT;

  const themeClasses =
    leftSideBarTheme === leftSideBarThemeTypes.COLORED
      ? 'bg-gradient-to-b from-[#4900cc] to-[#5f03ff] text-white border-e border-white/10'
      : leftSideBarTheme === leftSideBarThemeTypes.DARK
      ? 'bg-[#0c0a1d] text-slate-300 border-e border-[#29263d]'
      : 'bg-[var(--surface-nav)] text-[var(--text-secondary)] border-e border-[var(--border-default)]';

  const isColoredOrDark =
    leftSideBarTheme === leftSideBarThemeTypes.COLORED ||
    leftSideBarTheme === leftSideBarThemeTypes.DARK;

  const closeMobile = () => {
    if (mobileMenuOpen) dispatch(setMobileMenuOpen(false));
  };

  const renderContent = (iconOnly) => (
    <div className="flex flex-col h-full">
      <div
        className={`h-[74px] flex items-center justify-between px-5 shrink-0 border-b ${
          isColoredOrDark ? 'border-white/10' : 'border-[var(--border-default)]'
        }`}
      >
        <NavLink to="/dashboard" onClick={closeMobile} className="flex items-center gap-2.5 overflow-hidden">
          <div
            className={`w-9 h-9 rounded-[12px] flex items-center justify-center shrink-0 ${
              leftSideBarTheme === leftSideBarThemeTypes.COLORED
                ? 'bg-white text-[#5f03ff]'
                : 'bg-[#5f03ff] text-white'
            }`}
          >
            <Zap className="w-4 h-4 fill-current" />
          </div>
          {!iconOnly && (
            <div className="flex flex-col leading-none">
              <span
                className={`font-bold text-[18px] tracking-tight ${
                  isColoredOrDark ? 'text-white' : 'text-[var(--text-primary)]'
                }`}
              >
                INFLIQ
              </span>
              <span
                className={`text-[10px] font-semibold uppercase tracking-widest ${
                  leftSideBarTheme === leftSideBarThemeTypes.COLORED
                    ? 'text-white/80'
                    : 'text-[#5f03ff] dark:text-[#a78bfa]'
                }`}
              >
                Admin Console
              </span>
            </div>
          )}
        </NavLink>

        <button
          type="button"
          onClick={closeMobile}
          className="lg:hidden p-1.5 rounded-[10px] hover:bg-white/10"
          aria-label="Close navigation menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
        {NAV_GROUPS.map((group) => (
          <div key={group.key}>
            {!iconOnly && (
              <div
                className={`px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider ${
                  isColoredOrDark ? 'text-white/55' : 'text-[var(--text-muted)]'
                }`}
              >
                {t(group.key)}
              </div>
            )}
            <ul className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      onClick={closeMobile}
                      title={iconOnly ? t(item.key) : undefined}
                      className={({ isActive }) => {
                        const base = `flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-[13.5px] font-medium transition-colors ${
                          iconOnly ? 'justify-center px-2' : ''
                        }`;
                        if (isActive) {
                          if (leftSideBarTheme === leftSideBarThemeTypes.COLORED) {
                            return `${base} bg-white/20 text-white font-semibold`;
                          }
                          if (leftSideBarTheme === leftSideBarThemeTypes.DARK) {
                            return `${base} bg-[#5f03ff]/25 text-white font-semibold`;
                          }
                          return `${base} bg-[var(--brand-subtle)] text-[#5f03ff] dark:text-[#a78bfa] font-semibold`;
                        }
                        return isColoredOrDark
                          ? `${base} text-white/75 hover:text-white hover:bg-white/10`
                          : `${base} text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]`;
                      }}
                    >
                      <Icon className="w-[18px] h-[18px] shrink-0" />
                      {!iconOnly && (
                        <>
                          <span className="flex-1 truncate">{t(item.key)}</span>
                          {item.badge && (
                            <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-[#5f03ff] text-white">
                              {item.badge}
                            </span>
                          )}
                          {item.dot && (
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          )}
                        </>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );

  return (
    <>
      <aside
        className={`hidden lg:block shrink-0 transition-all duration-200 ${themeClasses} ${
          isIconOnly ? 'w-[76px]' : isCompact ? 'w-[210px]' : 'w-[260px]'
        }`}
      >
        <div className="sticky top-0 h-screen">{renderContent(isIconOnly)}</div>
      </aside>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={closeMobile}
            aria-hidden="true"
          />
          <aside className={`relative z-10 w-[265px] max-w-[82vw] h-full shadow-2xl ${themeClasses}`}>
            {renderContent(false)}
          </aside>
        </div>
      )}
    </>
  );
}

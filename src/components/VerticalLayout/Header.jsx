import { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import {
  Menu as MenuIcon,
  Search,
  Bell,
  Sun,
  Moon,
  Languages,
  Settings,
  ChevronDown,
  Building2,
  User,
  CreditCard,
  LogOut,
  Zap,
  Lock,
} from 'lucide-react';
import {
  changeSidebarType,
  setMobileMenuOpen,
  setActiveTenant,
  showRightSidebarAction,
  markAllNotificationsReadAsync,
  runAdminSearch,
  changeLayoutMode,
  setLanguage,
} from '../../store/slices/layoutSlice';
import { logoutUser } from '../../store/slices/authSlice';
import { LANGUAGES, useTranslation } from '../../assets/js/themeConfig';
import {
  layoutTypes,
  layoutModeTypes,
  leftSidebarTypes,
  topBarThemeTypes,
} from '../../common/data/layoutConstants';

export default function Header({ searchQuery, onSearchChange }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    layoutModeType,
    layoutType,
    leftSideBarType,
    topbarTheme,
    activeTenant,
    tenantsList,
    notifications,
    searchResults,
    lang,
  } = useSelector((state) => state.layout);
  const { adminUser } = useSelector((state) => state.auth);
  const t = useTranslation(lang);

  const [tenantOpen, setTenantOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const dropdownRef = useRef(null);
  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    if (!searchQuery || !searchQuery.trim()) {
      return;
    }
    const timer = setTimeout(() => {
      dispatch(runAdminSearch(searchQuery));
    }, 300);
    return () => clearTimeout(timer);
  }, [dispatch, searchQuery]);

  const isColored = topbarTheme === topBarThemeTypes.COLORED;
  const isDarkBar = topbarTheme === topBarThemeTypes.DARK;

  const headerBg = isColored
    ? 'bg-[#5f03ff] text-white border-b border-white/10'
    : isDarkBar
    ? 'bg-[#110f24] text-slate-100 border-b border-[#29263d]'
    : 'bg-[var(--surface-nav)]/95 text-[var(--text-primary)] border-b border-[var(--border-default)]';

  useEffect(() => {
    function handleOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setTenantOpen(false);
        setLangOpen(false);
        setNotifOpen(false);
        setProfileOpen(false);
        setSearchOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const toggleSidebar = () => {
    dispatch(
      changeSidebarType(
        leftSideBarType === leftSidebarTypes.ICON
          ? leftSidebarTypes.DEFAULT
          : leftSidebarTypes.ICON
      )
    );
  };

  return (
    <header
      ref={dropdownRef}
      className={`sticky top-0 z-30 h-[74px] backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-3 ${headerBg}`}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {layoutType === layoutTypes.HORIZONTAL ? (
          <Link to="/dashboard" className="flex items-center gap-2 shrink-0 me-2">
            <div className="w-9 h-9 rounded-[12px] bg-[#5f03ff] text-white flex items-center justify-center">
              <Zap className="w-4 h-4 fill-white" />
            </div>
            <span className="font-bold text-[18px] tracking-tight hidden sm:inline">INFLIQ</span>
          </Link>
        ) : (
          <>
            <button
              type="button"
              onClick={toggleSidebar}
              className="hidden lg:inline-flex p-2 rounded-[12px] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle sidebar"
            >
              <MenuIcon className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => dispatch(setMobileMenuOpen(true))}
              className="lg:hidden p-2 rounded-[12px] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              aria-label="Open menu"
            >
              <MenuIcon className="w-5 h-5" />
            </button>
          </>
        )}

        <div className="relative hidden sm:block max-w-xs w-full">
          <Search className="w-4 h-4 opacity-60 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onFocus={() => setSearchOpen(true)}
            onChange={(e) => {
              onSearchChange(e.target.value);
              setSearchOpen(Boolean(e.target.value.trim()));
            }}
            placeholder={t('searchPlaceholder')}
            className={`w-full h-[38px] ps-10 pe-4 rounded-full text-[13px] focus:outline-none ${
              isColored || isDarkBar
                ? 'bg-white/10 text-white placeholder:text-white/60'
                : 'bg-[var(--surface-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]'
            }`}
          />

          {searchOpen && searchQuery.trim() && searchResults && (
            <div className="absolute start-0 mt-2 w-80 infliq-card py-2 z-50 text-[var(--text-primary)] max-h-80 overflow-y-auto">
              {[
                { label: 'Creators', items: searchResults.creators || searchResults.users || [], path: '/users' },
                { label: 'Posts', items: searchResults.posts || [], path: '/moderation' },
                { label: 'Invoices', items: searchResults.invoices || [], path: '/billing/invoices' },
              ].map((group) =>
                group.items.length > 0 ? (
                  <div key={group.label} className="px-3 py-1.5">
                    <div className="text-[10.5px] font-bold uppercase text-[var(--text-muted)] mb-1">
                      {group.label}
                    </div>
                    {group.items.slice(0, 4).map((item, idx) => (
                      <button
                        key={item.id || item._id || idx}
                        type="button"
                        onClick={() => {
                          navigate(group.path);
                          setSearchOpen(false);
                        }}
                        className="w-full text-start px-2 py-1.5 rounded-[8px] text-[12.5px] hover:bg-[var(--surface-subtle)] truncate"
                      >
                        {item.name ||
                          item.username ||
                          item.title ||
                          item.caption ||
                          item.customer_name ||
                          item.invoice_code ||
                          item.id}
                      </button>
                    ))}
                  </div>
                ) : null
              )}
              {!(
                (searchResults.creators || searchResults.users || []).length ||
                (searchResults.posts || []).length ||
                (searchResults.invoices || []).length
              ) && (
                <div className="px-4 py-3 text-xs text-[var(--text-muted)] text-center">
                  No global search matches.
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Tenant Switcher */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setTenantOpen(!tenantOpen);
              setLangOpen(false);
              setNotifOpen(false);
              setProfileOpen(false);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[12px] text-[12.5px] font-medium ${
              isColored
                ? 'bg-white/20 text-white'
                : 'bg-[var(--brand-subtle)] text-[#5f03ff] dark:text-[#a78bfa]'
            }`}
          >
            <Building2 className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden md:inline max-w-[125px] truncate">{activeTenant || 'Workspace'}</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>

          {tenantOpen && (
            <div className="absolute end-0 mt-2 w-52 infliq-card py-1.5 z-50 text-[var(--text-primary)]">
              {tenantsList.length === 0 ? (
                <div className="px-3.5 py-2 text-xs text-[var(--text-muted)]">No workspaces</div>
              ) : (
                tenantsList.map((tenant) => (
                  <button
                    key={tenant}
                    type="button"
                    onClick={() => {
                      dispatch(setActiveTenant(tenant));
                      setTenantOpen(false);
                    }}
                    className={`w-full text-start px-3.5 py-2 text-[13px] hover:bg-[var(--surface-subtle)] ${
                      activeTenant === tenant ? 'text-[#5f03ff] font-semibold' : ''
                    }`}
                  >
                    {tenant}
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {/* Language & RTL */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setLangOpen(!langOpen);
              setTenantOpen(false);
              setNotifOpen(false);
              setProfileOpen(false);
            }}
            className="p-2 rounded-[12px] hover:bg-black/5 dark:hover:bg-white/10"
            aria-label="Language & RTL"
          >
            <Languages className="w-[18px] h-[18px]" />
          </button>

          {langOpen && (
            <div className="absolute end-0 mt-2 w-44 infliq-card py-1.5 z-50 text-[var(--text-primary)]">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => {
                    dispatch(setLanguage(l.code));
                    setLangOpen(false);
                  }}
                  className={`w-full text-start px-3.5 py-2 text-[13px] hover:bg-[var(--surface-subtle)] ${
                    lang === l.code ? 'text-[#5f03ff] font-semibold' : ''
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Light / Dark Toggle */}
        <button
          type="button"
          onClick={() =>
            dispatch(
              changeLayoutMode(
                layoutModeType === layoutModeTypes.DARK
                  ? layoutModeTypes.LIGHT
                  : layoutModeTypes.DARK
              )
            )
          }
          className="p-2 rounded-[12px] hover:bg-black/5 dark:hover:bg-white/10"
          aria-label="Toggle dark mode"
        >
          {layoutModeType === layoutModeTypes.DARK ? (
            <Sun className="w-[18px] h-[18px] text-amber-400" />
          ) : (
            <Moon className="w-[18px] h-[18px]" />
          )}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen(!notifOpen);
              setTenantOpen(false);
              setLangOpen(false);
              setProfileOpen(false);
            }}
            className="relative p-2 rounded-[12px] hover:bg-black/5 dark:hover:bg-white/10"
            aria-label="Notifications"
          >
            <Bell className="w-[18px] h-[18px]" />
            {unreadCount > 0 && (
              <span className="absolute top-1 end-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute end-0 mt-2 w-80 max-w-[90vw] infliq-card z-50 overflow-hidden text-[var(--text-primary)]">
              <div className="px-4 py-3 border-b border-[var(--border-default)] flex items-center justify-between">
                <span className="text-[13.5px] font-semibold">Notifications</span>
                <button
                  type="button"
                  onClick={() => dispatch(markAllNotificationsReadAsync())}
                  className="text-[12px] text-[#5f03ff] hover:underline"
                >
                  Mark all read
                </button>
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-[var(--border-default)]">
                {notifications.length === 0 ? (
                  <div className="px-4 py-6 text-center text-xs text-[var(--text-muted)]">
                    No notifications yet
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div key={n.id} className={`px-4 py-3 ${n.unread ? 'bg-[var(--brand-subtle)]/40' : ''}`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-semibold">{n.title}</span>
                        <span className="text-[11px] text-[var(--text-muted)] shrink-0">{n.time}</span>
                      </div>
                      <p className="text-[12px] text-[var(--text-secondary)] mt-0.5">{n.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen(!profileOpen);
              setTenantOpen(false);
              setLangOpen(false);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2 p-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10"
          >
            <div className="w-8 h-8 rounded-full bg-[#5f03ff] text-white text-xs font-semibold flex items-center justify-center ring-2 ring-white/40">
              {adminUser.avatar}
            </div>
            <span className="hidden xl:inline text-[13px] font-medium pe-1">{adminUser.name}</span>
          </button>

          {profileOpen && (
            <div className="absolute end-0 mt-2 w-48 infliq-card py-1.5 z-50 text-[var(--text-primary)]">
              <button
                type="button"
                onClick={() => {
                  navigate('/profile');
                  setProfileOpen(false);
                }}
                className="w-full text-start px-3.5 py-2 text-[13px] hover:bg-[var(--surface-subtle)] flex items-center gap-2"
              >
                <User className="w-4 h-4 text-[var(--text-muted)]" /> Profile
              </button>
              <button
                type="button"
                onClick={() => {
                  navigate('/billing/plans');
                  setProfileOpen(false);
                }}
                className="w-full text-start px-3.5 py-2 text-[13px] hover:bg-[var(--surface-subtle)] flex items-center gap-2"
              >
                <CreditCard className="w-4 h-4 text-[var(--text-muted)]" /> Subscription Plans
              </button>
              <button
                type="button"
                onClick={() => {
                  navigate('/pages-lock-screen');
                  setProfileOpen(false);
                }}
                className="w-full text-start px-3.5 py-2 text-[13px] hover:bg-[var(--surface-subtle)] flex items-center gap-2"
              >
                <Lock className="w-4 h-4 text-[var(--text-muted)]" /> Lock Screen
              </button>
              <div className="my-1 border-t border-[var(--border-default)]" />
              <button
                type="button"
                onClick={async () => {
                  await dispatch(logoutUser());
                  navigate('/login');
                  setProfileOpen(false);
                }}
                className="w-full text-start px-3.5 py-2 text-[13px] text-rose-500 hover:bg-rose-500/10 flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          )}
        </div>

        {/* RightSidebar Customizer Trigger */}
        <button
          type="button"
          onClick={() => dispatch(showRightSidebarAction(true))}
          className="p-2 rounded-[12px] hover:bg-black/5 dark:hover:bg-white/10"
          aria-label="Open Layout Settings"
        >
          <Settings className="w-[18px] h-[18px]" />
        </button>
      </div>
    </header>
  );
}

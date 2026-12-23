import { useDispatch, useSelector } from 'react-redux';
import { X } from 'lucide-react';
import {
  changeLayout,
  changeLayoutMode,
  changeLayoutWidth,
  changeSidebarTheme,
  changeSidebarType,
  changeTopbarTheme,
  changePreloader,
  showRightSidebarAction,
  changeDirection,
} from '../../store/slices/layoutSlice';
import {
  layoutTypes,
  layoutModeTypes,
  layoutWidthTypes,
  topBarThemeTypes,
  leftSidebarTypes,
  leftSideBarThemeTypes,
} from '../../common/data/layoutConstants';

export default function RightSidebar() {
  const dispatch = useDispatch();
  const {
    showRightSidebar,
    layoutType,
    layoutModeType,
    layoutWidth,
    leftSideBarTheme,
    leftSideBarType,
    topbarTheme,
    isPreloader,
    direction,
  } = useSelector((state) => state.layout);

  if (!showRightSidebar) return null;

  const pillClass = (active) =>
    `px-3 py-2 rounded-[10px] border text-xs font-semibold transition-colors ${
      active
        ? 'border-[#5f03ff] bg-[var(--brand-subtle)] text-[#5f03ff] dark:text-[#a78bfa]'
        : 'border-[var(--border-default)] text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)]'
    }`;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={() => dispatch(showRightSidebarAction(false))}
      />
      <aside className="relative z-10 w-80 max-w-[90vw] bg-[var(--surface-raised)] h-full shadow-2xl border-s border-[var(--border-default)] flex flex-col">
        <div className="px-5 py-4 border-b border-[var(--border-default)] flex items-center justify-between">
          <h2 className="text-[15px] font-bold">Settings &amp; Layout</h2>
          <button
            type="button"
            onClick={() => dispatch(showRightSidebarAction(false))}
            className="p-1.5 rounded-[10px] hover:bg-[var(--surface-subtle)] text-[var(--text-muted)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 overflow-y-auto flex-1">
          {/* Layouts */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2">
              Layouts
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => dispatch(changeLayout(layoutTypes.VERTICAL))}
                className={pillClass(layoutType === layoutTypes.VERTICAL)}
              >
                Vertical
              </button>
              <button
                type="button"
                onClick={() => dispatch(changeLayout(layoutTypes.HORIZONTAL))}
                className={pillClass(layoutType === layoutTypes.HORIZONTAL)}
              >
                Horizontal
              </button>
            </div>
          </div>

          {/* Mode */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2">
              Mode
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => dispatch(changeLayoutMode(layoutModeTypes.LIGHT))}
                className={pillClass(layoutModeType === layoutModeTypes.LIGHT)}
              >
                Light
              </button>
              <button
                type="button"
                onClick={() => dispatch(changeLayoutMode(layoutModeTypes.DARK))}
                className={pillClass(layoutModeType === layoutModeTypes.DARK)}
              >
                Dark
              </button>
            </div>
          </div>

          {/* Layout Width */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2">
              Layout Width
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => dispatch(changeLayoutWidth(layoutWidthTypes.FLUID))}
                className={pillClass(layoutWidth === layoutWidthTypes.FLUID)}
              >
                Fluid
              </button>
              <button
                type="button"
                onClick={() => dispatch(changeLayoutWidth(layoutWidthTypes.BOXED))}
                className={pillClass(layoutWidth === layoutWidthTypes.BOXED)}
              >
                Boxed
              </button>
            </div>
          </div>

          {/* Topbar Theme */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2">
              Topbar Theme
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => dispatch(changeTopbarTheme(topBarThemeTypes.LIGHT))}
                className={pillClass(topbarTheme === topBarThemeTypes.LIGHT)}
              >
                Light
              </button>
              <button
                type="button"
                onClick={() => dispatch(changeTopbarTheme(topBarThemeTypes.DARK))}
                className={pillClass(topbarTheme === topBarThemeTypes.DARK)}
              >
                Dark
              </button>
              <button
                type="button"
                onClick={() => dispatch(changeTopbarTheme(topBarThemeTypes.COLORED))}
                className={pillClass(topbarTheme === topBarThemeTypes.COLORED)}
              >
                Colored
              </button>
            </div>
          </div>

          {/* Left Sidebar Type & Theme (Vertical only) */}
          {layoutType === layoutTypes.VERTICAL && (
            <>
              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                  Left Sidebar Type
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => dispatch(changeSidebarType(leftSidebarTypes.DEFAULT))}
                    className={pillClass(leftSideBarType === leftSidebarTypes.DEFAULT)}
                  >
                    Default
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatch(changeSidebarType(leftSidebarTypes.COMPACT))}
                    className={pillClass(leftSideBarType === leftSidebarTypes.COMPACT)}
                  >
                    Compact
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatch(changeSidebarType(leftSidebarTypes.ICON))}
                    className={pillClass(leftSideBarType === leftSidebarTypes.ICON)}
                  >
                    Icon
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                  Left Sidebar Color
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => dispatch(changeSidebarTheme(leftSideBarThemeTypes.LIGHT))}
                    className={pillClass(leftSideBarTheme === leftSideBarThemeTypes.LIGHT)}
                  >
                    Light
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatch(changeSidebarTheme(leftSideBarThemeTypes.COLORED))}
                    className={pillClass(leftSideBarTheme === leftSideBarThemeTypes.COLORED)}
                  >
                    Colored
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatch(changeSidebarTheme(leftSideBarThemeTypes.DARK))}
                    className={pillClass(leftSideBarTheme === leftSideBarThemeTypes.DARK)}
                  >
                    Dark
                  </button>
                </div>
              </div>
            </>
          )}

          {/* RTL Direction */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2">
              Direction
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => dispatch(changeDirection('ltr'))}
                className={pillClass(direction === 'ltr')}
              >
                LTR
              </button>
              <button
                type="button"
                onClick={() => dispatch(changeDirection('rtl'))}
                className={pillClass(direction === 'rtl')}
              >
                RTL
              </button>
            </div>
          </div>

          {/* Preloader */}
          <div className="flex items-center justify-between pt-2 border-t border-[var(--border-default)]">
            <span className="text-xs font-semibold">Preloader</span>
            <button
              type="button"
              onClick={() => dispatch(changePreloader(!isPreloader))}
              className={`relative inline-flex h-6 w-11 rounded-full border-2 border-transparent transition-colors ${
                isPreloader ? 'bg-[#5f03ff]' : 'bg-slate-300 dark:bg-slate-700'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  isPreloader ? 'translate-x-5 rtl:-translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}

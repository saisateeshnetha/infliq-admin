import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Outlet } from 'react-router-dom';
import Header from '../VerticalLayout/Header';
import Navbar from './Navbar';
import Footer from '../Common/Footer';
import RightSidebar from '../Common/RightSidebar';
import { layoutWidthTypes, layoutModeTypes } from '../../common/data/layoutConstants';
import { fetchAdminProfile } from '../../store/slices/authSlice';
import { fetchWorkspaces, fetchNotifications } from '../../store/slices/layoutSlice';

export default function HorizontalLayout() {
  const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState('');
  const { layoutModeType, layoutWidth, direction } = useSelector((state) => state.layout);

  useEffect(() => {
    dispatch(fetchAdminProfile());
    dispatch(fetchWorkspaces());
    dispatch(fetchNotifications());
  }, [dispatch]);

  useEffect(() => {
    const root = document.documentElement;
    if (layoutModeType === layoutModeTypes.DARK) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.setAttribute('dir', direction);
  }, [layoutModeType, direction]);

  const isBoxed = layoutWidth === layoutWidthTypes.BOXED;

  return (
    <div
      className={`min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--text-primary)] ${
        isBoxed ? 'max-w-[1320px] mx-auto shadow-2xl border-x border-[var(--border-default)]' : ''
      }`}
    >
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <Navbar />

      <main className="flex-1 p-4 sm:p-6 max-w-[1600px] w-full mx-auto">
        <Outlet context={{ searchQuery }} />
      </main>

      <Footer />
      <RightSidebar />
    </div>
  );
}

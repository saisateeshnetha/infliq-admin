import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useSelector } from 'react-redux';
import VerticalLayout from './components/VerticalLayout';
import HorizontalLayout from './components/HorizontalLayout';
import NonAuthLayout from './components/NonAuthLayout';
import Authmiddleware from './routes/route';
import { authProtectedRoutes, publicRoutes } from './routes';
import { layoutTypes } from './common/data/layoutConstants';
import Error404 from './pages/errors/Error404';

export default function App() {
  const { layoutType } = useSelector((state) => state.layout);

  const Layout = layoutType === layoutTypes.HORIZONTAL ? HorizontalLayout : VerticalLayout;

  return (
    <BrowserRouter>
      <Routes>
        {publicRoutes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={<NonAuthLayout>{route.element}</NonAuthLayout>}
          />
        ))}

        <Route
          path="/"
          element={
            <Authmiddleware>
              <Layout />
            </Authmiddleware>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          {authProtectedRoutes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
        </Route>

        <Route
          path="*"
          element={
            <NonAuthLayout>
              <Error404 />
            </NonAuthLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

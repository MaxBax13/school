import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import App from './App.tsx';
import { LoginPage } from './pages/LoginPage.tsx';
import { SchedulePage } from './pages/admin/SchedulePage.tsx';
import { BookingsPage } from './pages/admin/BookingsPage.tsx';
import { CallbacksPage } from './pages/admin/CallbacksPage.tsx';
import { TeacherPage } from './pages/admin/TeacherPage.tsx';
import { GalleryPage } from './pages/admin/GalleryPage.tsx';
import { CertificatesPage } from './pages/admin/CertificatesPage.tsx';
import { TrackersPage } from './pages/admin/TrackersPage.tsx';
import { AuthProvider } from './contexts/AuthContext.tsx';
import { ProtectedRoute } from './components/admin/ProtectedRoute.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <Navigate to="/admin/schedule" replace />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/schedule"
            element={
              <ProtectedRoute>
                <SchedulePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/bookings"
            element={
              <ProtectedRoute>
                <BookingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/callbacks"
            element={
              <ProtectedRoute>
                <CallbacksPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/teacher"
            element={
              <ProtectedRoute>
                <TeacherPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/gallery"
            element={
              <ProtectedRoute>
                <GalleryPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/certificates"
            element={
              <ProtectedRoute>
                <CertificatesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/trackers"
            element={
              <ProtectedRoute>
                <TrackersPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </StrictMode>
);

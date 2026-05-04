import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './pages/Login/LoginPage';
import { DashboardPage } from './pages/Dashboard/DashboardPage';
import { ParticipantesListPage } from './pages/Participantes/ParticipantesListPage';
import { ParticipantesFormPage } from './pages/Participantes/ParticipantesFormPage';
import { ActividadesListPage } from './pages/Actividades/ActividadesListPage';
import { ActividadFormPage } from './pages/Actividades/ActividadFormPage';
import { InscripcionesListPage } from './pages/Inscripciones/InscripcionesListPage';
import { InscripcionesFormPage } from './pages/Inscripciones/InscripcionesFormPage';
import { PagosListPage } from './pages/Pagos/PagosListPage';
import { PagoFormPage } from './pages/Pagos/PagoFormPage';
import { ComunicacionesListPage } from './pages/Comunicaciones/ComunicacionesListPage';
import { ComunicacionFormPage } from './pages/Comunicaciones/ComunicacionFormPage';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { Navbar } from './components/layout/Navbar';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/participantes"
          element={
            <ProtectedRoute roles={['ADMINISTRACION', 'DIRECCION']}>
              <ParticipantesListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/participantes/nuevo"
          element={
            <ProtectedRoute roles={['ADMINISTRACION']}>
              <ParticipantesFormPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/participantes/:id"
          element={
            <ProtectedRoute roles={['ADMINISTRACION']}>
              <ParticipantesFormPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/actividades"
          element={
            <ProtectedRoute roles={['ADMINISTRACION', 'DIRECCION']}>
              <ActividadesListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/actividades/nueva"
          element={
            <ProtectedRoute roles={['ADMINISTRACION', 'DIRECCION']}>
              <ActividadFormPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/actividades/:id"
          element={
            <ProtectedRoute roles={['ADMINISTRACION', 'DIRECCION']}>
              <ActividadFormPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/inscripciones"
          element={
            <ProtectedRoute roles={['ADMINISTRACION', 'DIRECCION']}>
              <InscripcionesListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/inscripciones/nueva"
          element={
            <ProtectedRoute roles={['ADMINISTRACION']}>
              <InscripcionesFormPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pagos"
          element={
            <ProtectedRoute roles={['ADMINISTRACION', 'DIRECCION']}>
              <PagosListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/pagos/nuevo"
          element={
            <ProtectedRoute roles={['ADMINISTRACION']}>
              <PagoFormPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/comunicaciones"
          element={
            <ProtectedRoute roles={['ADMINISTRACION', 'DIRECCION']}>
              <ComunicacionesListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/comunicaciones/nueva"
          element={
            <ProtectedRoute roles={['ADMINISTRACION', 'DIRECCION']}>
              <ComunicacionFormPage />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

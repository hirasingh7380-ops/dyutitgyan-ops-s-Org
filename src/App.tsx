import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { ErrorBoundary } from './components/academy/ErrorBoundary';
import { AcademyShell } from './components/academy/AcademyShell';

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AcademyShell />
      </AuthProvider>
    </ErrorBoundary>
  );
}

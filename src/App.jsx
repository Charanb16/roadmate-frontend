import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { ActiveJobProvider } from './context/ActiveJobContext';
import { AppRoutes } from './routes/AppRoutes';

export function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <ActiveJobProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </ActiveJobProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;

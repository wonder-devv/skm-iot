'use client';

import { AuthGuard } from 'src/auth/guard';
import DashboardLayout from 'src/layouts/dashboard';

import AppProvider from 'src/sections/provider/app-provider';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <AuthGuard>
      <AppProvider>
        <DashboardLayout>{children}</DashboardLayout>
      </AppProvider>
    </AuthGuard>
  );
}

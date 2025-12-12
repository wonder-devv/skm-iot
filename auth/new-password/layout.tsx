'use client';

import { GuestGuard } from 'src/auth/guard';
import HeaderSimple from 'src/layouts/common/header-simple';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <GuestGuard>
      <HeaderSimple />
      {children}
    </GuestGuard>
  );
}

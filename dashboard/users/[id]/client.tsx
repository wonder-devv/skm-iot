'use client';

import { notFound } from 'next/navigation';
import { useState, useEffect } from 'react';

import { UserRole } from 'src/types';
import Loading from 'src/app/loading';
import { useAuthContext } from 'src/auth/hooks';
import { useUserContext } from 'src/management/hooks';

import { UserDetailView } from 'src/sections/user/view';

type IUserDetailClientViewProps = {
  id: number;
};

export default function Client({ id }: IUserDetailClientViewProps) {
  const { user: loggedInUser } = useAuthContext();
  const { loading: userLoading, userDetail, fetchUserDetail } = useUserContext();
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        await fetchUserDetail(Number(id));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [fetchUserDetail, id]);

  if (loggedInUser && loggedInUser.id !== id && loggedInUser.role === UserRole.USER) {
    return notFound();
  }

  if (loading || userLoading) return <Loading />;

  if (!userDetail) return notFound();

  return <UserDetailView data={userDetail} />;
}

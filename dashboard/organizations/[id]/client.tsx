'use client';

import { notFound } from 'next/navigation';
import { useState, useEffect } from 'react';

import { UserRole } from 'src/types';
import Loading from 'src/app/loading';
import { useAuthContext } from 'src/auth/hooks';
import { useOrganizationContext } from 'src/management/hooks/use-organization-context';

import OrganizationDetailView from 'src/sections/organization/view/organization-detail-view';

type IOrganizationDetailClientViewProps = {
  id: number;
};

export default function Client({ id }: IOrganizationDetailClientViewProps) {
  const { user: loggedInUser } = useAuthContext();
  const {
    loading: userLoading,
    organizationDetail,
    fetchOrganizationDetail,
  } = useOrganizationContext();
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        await fetchOrganizationDetail(Number(id));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [fetchOrganizationDetail, id]);

  if (loggedInUser && loggedInUser.id !== id && loggedInUser.role === UserRole.USER) {
    return notFound();
  }

  if (loading || userLoading) return <Loading />;

  if (!organizationDetail) return notFound();

  return <OrganizationDetailView data={organizationDetail} />;
}

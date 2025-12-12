'use client';

import { notFound } from 'next/navigation';
import { useState, useEffect } from 'react';

import Loading from 'src/app/loading';
import { useGroupContext } from 'src/management/hooks';

import { GroupDetailView } from 'src/sections/group/view';

type IGroupDetailClientViewProps = {
  id: number;
};

export default function Client({ id }: IGroupDetailClientViewProps) {
  const { loading: groupLoading, fetchGroupDetail, groupDetail } = useGroupContext();
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        await fetchGroupDetail(id);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [fetchGroupDetail, id]);

  if (loading || groupLoading) return <Loading />;

  if (!groupDetail) return notFound();

  return <GroupDetailView data={groupDetail} />;
}

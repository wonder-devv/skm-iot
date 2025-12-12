'use client';

import { notFound } from 'next/navigation';
import { useState, useEffect } from 'react';

import Loading from 'src/app/loading';
import { useDeviceContext } from 'src/management/hooks';

import { DeviceDetailView } from 'src/sections/device/view';

type IDeviceDetailClientViewProps = {
  id: number;
};

export default function Client({ id }: IDeviceDetailClientViewProps) {
  const { deviceDetail, loading: deviceLoading, fetchDeviceDetail } = useDeviceContext();
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        await fetchDeviceDetail(id);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [fetchDeviceDetail, id]);

  if (loading || deviceLoading) return <Loading />;

  if (!deviceDetail) return notFound();

  return <DeviceDetailView data={deviceDetail} />;
}

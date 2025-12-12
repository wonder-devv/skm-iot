import Client from './client';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Dashboard: Device: Detail',
};

type Props = {
  params: {
    id: string;
  };
};

export default function DeviceDetailPage({ params }: Props) {
  const { id } = params;

  return <Client id={Number(id)} />;
}

import Client from './client';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Dashboard: Group: Detail',
};

type Props = {
  params: {
    id: string;
  };
};

export default function GroupDetailPage({ params }: Props) {
  const { id } = params;

  return <Client id={Number(id)} />;
}

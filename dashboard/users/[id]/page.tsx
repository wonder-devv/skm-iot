import Client from './client';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Dashboard Details User',
};

type Props = {
  params: {
    id: string;
  };
};

export default function UserDetailPage({ params }: Props) {
  const { id } = params;

  return <Client id={Number(id)} />;
}

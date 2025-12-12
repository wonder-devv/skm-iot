import Client from './client';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Superadmin Dashboard Organization Details',
};

type Props = {
  params: {
    id: string;
  };
};

export default function OrganizationDetailPage({ params }: Props) {
  const { id } = params;

  return <Client id={Number(id)} />;
}

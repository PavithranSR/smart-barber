import RegisterServiceForm from "./register-form";

type PageProps = {
  searchParams?: {
    id?: string | string[];
  };
};

export default function RegisterServicePage({ searchParams }: PageProps) {
  const rawId = searchParams?.id;
  const serviceId = Number(
    Array.isArray(rawId) ? rawId[0] || 0 : rawId || 0
  );

  return <RegisterServiceForm initialServiceId={Number.isNaN(serviceId) ? 0 : serviceId} />;
}

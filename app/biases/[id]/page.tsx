import { redirect } from "next/navigation";

type BiasPageProps = {
  params: Promise<{ id: string }>;
};

export const dynamicParams = false;

export default async function BiasDetailPage({ params }: BiasPageProps) {
  const { id } = await params;
  redirect(`/en/biases/${id}`);
}

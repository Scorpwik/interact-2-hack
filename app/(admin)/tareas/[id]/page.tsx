import { redirect } from "next/navigation";

export default async function PaginaTarea({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/tablero/${id}?desde=tareas`);
}

export default async function Product({
  params,
}: {
  params: Promise<{ id: string; x: string }>;
}) {
  const { id } = await params;
  const { x } = await params;

  return (
    <div>
      <h1>{JSON.stringify(id)}</h1>
      params completo: {JSON.stringify((await params).id)}
    </div>
  );
}

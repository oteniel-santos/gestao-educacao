export default async function Home() {
  await new Promise((resolve) => setTimeout(resolve, 5000));

  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "no-store",
  });
  const data = await response.json();

  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}

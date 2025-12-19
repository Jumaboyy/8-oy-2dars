export default async function page({ searchParams = {} }) {
  const type = searchParams.type || "comedy";

  const todos = await fetch(`https://jsonbek.uz/api/todos?style=${type}`, {
    cache: "no-store", 
  }).then((res) => res.json());

  return (
    <div>
      <TypeSelect />
      <ul>
        {todos.map((t) => (
          <li key={t.id}>{t.title}</li>
        ))}
      </ul>
    </div>
  );
}

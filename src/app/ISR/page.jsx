import TypeSelect from "@/components/TypeSelect";

export const revalidate = 60; 

const fetchTodos = async (type) => {
  const res = await fetch(`https://jsonbek.uz/api/todos?style=${type}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("API xatosi");
  return res.json();
};

export default async function ISRPage({ searchParams = {} }) {
  const type = searchParams.type || "comedy";
  let todos = [];
  let error = "";

  try {
    todos = await fetchTodos(type);
  } catch (err) {
    error = err instanceof Error ? err.message : "Noma'lum xato";
  }

  return (
    <div className="max-w-xl mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold text-center">ISR Todos</h1>

      <TypeSelect />

      {error && <p className="text-red-500">{error}</p>}

      <ul className="space-y-2">
        {todos.map((t) => (
          <li
            key={t.id}
            className="p-2 border rounded hover:bg-gray-100 transition"
          >
            {t.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

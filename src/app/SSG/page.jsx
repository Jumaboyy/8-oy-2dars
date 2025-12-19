import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

import TypeSelect from "@/components/TypeSelect";


const fetchTodos = async (type = "comedy") => {
  const res = await fetch(`https://jsonbek.uz/api/todos?style=${type}`, {
    cache: "force-cache",
  });

  if (!res.ok) throw new Error("API xatosi");
  return res.json();
};

export default async function page() {
  const type = "comedy";
  let todos = [];
  let error = "";

  try {
    todos = await fetchTodos(type);
  } catch (err) {
    error = err instanceof Error ? err.message : "Noma'lum xato";
  }

  return (
    <div className="max-w-xl mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold text-center">SSG Todos</h1>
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

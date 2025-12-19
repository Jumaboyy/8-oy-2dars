"use client";

import { useState, useEffect } from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import TodoSkeleton from "@/components/TodoSkeleton";
import ErrorBlock from "@/components/ErrorBlock";

export default function CSRPage() {
  const [todos, setTodos] = useState([]);
  const [type, setType] = useState("comedy");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTodos = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`https://jsonbek.uz/api/todos?style=${type}`);
      if (!res.ok) throw new Error("API xatosi");
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Noma'lum xato yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [type]);

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl sm:text-4xl font-bold text-center text-gray-800">
        CSR Todos
      </h1>
      <Select value={type} onValueChange={setType}>
        <SelectTrigger className="w-full border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500">
          <SelectValue placeholder="Select type" />
        </SelectTrigger>
        <SelectContent className="bg-white rounded-lg shadow-lg">
          {["comedy", "drama", "romance", "adventure"].map((t) => (
            <SelectItem key={t} value={t}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {loading && <TodoSkeleton />}
      {error && <ErrorBlock message={error} />}
      {!loading && !error && (
        <ul className="space-y-3">
          {todos.map((t) => (
            <li
              key={t.id}
              className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition-shadow border border-gray-200"
            >
              <p className="font-medium text-gray-800">{t.title}</p>
              <p className="text-sm text-gray-500 mt-1 capitalize">{t.style}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

export default function TypeSelect() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const type = searchParams.get("type") || "comedy";

  const handleChange = (val) => {
    router.push(`/SSR?type=${val}`);
  };

  return (
    <Select value={type} onValueChange={handleChange}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select type" />
      </SelectTrigger>
      <SelectContent>
        {["comedy", "drama", "romance", "adventure"].map((t) => (
          <SelectItem key={t} value={t}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

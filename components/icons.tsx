import { Construction, Trash2, Droplets, Lamp, Waves, Landmark, CircleEllipsis } from "lucide-react";
import type { Category } from "@/lib/domain";
export const categoryIcons = {
  "Road damage": Construction, "Garbage accumulation": Trash2, "Water leakage": Droplets,
  "Streetlight failure": Lamp, "Drainage problems": Waves, "Public property damage": Landmark, Other: CircleEllipsis
} satisfies Record<Category, typeof Construction>;
export const categoryColors: Record<Category, string> = {
  "Road damage": "#e48831", "Garbage accumulation": "#37996c", "Water leakage": "#2684df",
  "Streetlight failure": "#8c67d6", "Drainage problems": "#1b9d9b", "Public property damage": "#d35a82", Other: "#64748b"
};

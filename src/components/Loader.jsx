import { Loader2 } from "lucide-react";

export default function Loader({ text = "Loading..." }) {
  return (
    <div className="flex items-center justify-center gap-2 py-12 text-sm text-pink-600 dark:text-pink-300">
      <Loader2 size={18} className="animate-spin" />
      {text}
    </div>
  );
}

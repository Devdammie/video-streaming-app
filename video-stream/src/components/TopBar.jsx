import { Settings } from "lucide-react";
export default function TopBar() {
  return (
    <div className="sticky top-0 z-10 flex items-center justify-between bg-background-light dark:bg-background-dark p-4">
      <div className="w-12" />
      <h2 className="flex-1 text-center text-lg font-bold text-zinc-900 dark:text-white">
        Profile
      </h2>
      <button className="h-10 w-10 rounded-full flex items-center justify-center text-zinc-900 dark:text-white">
        <Settings size={20} />
      </button>
    </div>
  );
}

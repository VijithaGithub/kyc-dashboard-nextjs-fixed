"use client";

import { Bell, Calendar, Search, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { format } from "date-fns";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const today = format(new Date(), "EEE, dd MMM yyyy");

  return (
    <header className="flex items-center justify-between border-b border-gray-200 dark:border-gray-800 p-4">
      <div className="text-sm text-gray-500 dark:text-gray-400">Home / <span className="text-gray-900 dark:text-gray-100 font-medium">Dashboard</span></div>
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400"/>
          <input className="pl-8 pr-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 focus:outline-none" placeholder="Search..." />
        </div>
        <button className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800" aria-label="Notifications">
          <Bell className="h-5 w-5" />
        </button>
        <div className="hidden md:flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
          <Calendar className="h-4 w-4" />
          <span>{today}</span>
        </div>
        <button
          className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-indigo-500" />
          <div className="text-sm">
            <div className="font-medium">Vijitha</div>
            <div className="text-gray-500 dark:text-gray-400">Profile</div>
          </div>
        </div>
      </div>
    </header>
  );
}

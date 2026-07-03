import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"

function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light"
  })

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }

    localStorage.setItem("theme", theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${
            theme === "dark"
              ? "bg-indigo-500/20 text-indigo-300"
              : "bg-amber-500/20 text-amber-300"
          }`}
        >
          {theme === "dark" ? <Moon size={20} /> : <Sun size={20} />}
        </div>

        <span>{theme === "dark" ? "Mode Malam" : "Mode Siang"}</span>
      </div>

      <span
        className={`rounded-full px-3 py-1 text-xs ${
          theme === "dark"
            ? "bg-indigo-500/20 text-indigo-200"
            : "bg-amber-500/20 text-amber-200"
        }`}
      >
        {theme === "dark" ? "Dark" : "Light"}
      </span>
    </button>
  )
}

export default ThemeToggle
import * as React from "react"
import { Moon, Sun } from "lucide-react"

export function MobileModeToggle() {
    const [theme, setThemeState] = React.useState<"light" | "dark">("light")
    const [mounted, setMounted] = React.useState(false)

    React.useEffect(() => {
        setMounted(true)
        const isDarkMode = document.documentElement.classList.contains("dark")
        setThemeState(isDarkMode ? "dark" : "light")
    }, [])

    const toggleTheme = () => {
        const newTheme = theme === "dark" ? "light" : "dark"
        setThemeState(newTheme)
        document.documentElement.classList[newTheme === "dark" ? "add" : "remove"]("dark")
        localStorage.setItem("theme", newTheme)
    }

    if (!mounted) {
        return (
            <div className="w-10 h-10 rounded-full bg-muted border border-border/50 animate-pulse"></div>
        )
    }

    return (
        <button
            onClick={toggleTheme}
            className="group relative flex items-center justify-center w-10 h-10 rounded-full bg-card border border-border/50 shadow-sm transition-colors hover:bg-muted/80 focus:outline-none focus:ring-2 focus:ring-primary/50 overflow-hidden"
            aria-label="Toggle theme"
            title="Toggle theme"
        >
            <span className="sr-only">Toggle theme</span>
            
            <Sun 
                className={`absolute h-5 w-5 text-orange-500 transition-all duration-500 ${
                    theme === "dark" ? "scale-0 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100"
                }`} 
            />
            <Moon 
                className={`absolute h-5 w-5 text-primary transition-all duration-500 ${
                    theme === "dark" ? "scale-100 rotate-0 opacity-100" : "scale-0 -rotate-90 opacity-0"
                }`} 
            />
        </button>
    )
}

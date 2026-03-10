import * as React from "react"
import { Moon, Sun } from "lucide-react"

export function ModeToggle() {
    const [theme, setThemeState] = React.useState<"light" | "dark">("light")
    const [mounted, setMounted] = React.useState(false)

    React.useEffect(() => {
        setMounted(true)
        const isDarkMode = document.documentElement.classList.contains("dark")
        setThemeState(isDarkMode ? "dark" : "light")
    }, [])

    const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
        const newTheme = theme === "dark" ? "light" : "dark"
        const applyTheme = () => {
            setThemeState(newTheme)
            document.documentElement.classList[newTheme === "dark" ? "add" : "remove"]("dark")
            localStorage.setItem("theme", newTheme)
        }

        if (
            !("startViewTransition" in document) ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            applyTheme()
            return
        }

        const x = e.clientX
        const y = e.clientY
        const endRadius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
        )

        const transition = (document as any).startViewTransition(applyTheme)
        
        transition.ready.then(() => {
            const clipPath = [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`
            ]
            
            document.documentElement.animate(
                {
                    clipPath: clipPath
                },
                {
                    duration: 500,
                    easing: "cubic-bezier(0.4, 0.0, 0.2, 1)",
                    pseudoElement: "::view-transition-new(root)"
                }
            )
        })
    }

    if (!mounted) {
        // Prevent hydration mismatch by rendering a generic placeholder with the same dimensions
        return (
            <div className="w-16 h-8 rounded-full bg-muted border border-border/50 animate-pulse"></div>
        )
    }

    return (
        <button
            onClick={toggleTheme}
            className="group relative flex flex-row items-center justify-between w-16 h-8 px-1.5 rounded-full bg-muted dark:bg-black/20 border border-border/50 transition-colors hover:bg-muted/80 focus:outline-none focus:ring-2 focus:ring-primary/50 overflow-hidden"
            aria-label="Toggle theme"
            title="Toggle theme"
        >
            <span className="sr-only">Toggle theme</span>

            {/* Background Icons (Stationary) */}
            <div className="absolute inset-0 flex flex-row items-center justify-between px-2 pointer-events-none">
                <Sun className="h-3.5 w-3.5 text-muted-foreground/40" />
                <Moon className="h-3.5 w-3.5 text-muted-foreground/40" />
            </div>

            {/* Sliding Pill */}
            <div
                className={`absolute left-1 w-6 h-6 rounded-full bg-background dark:bg-[#1a1a1a] border border-border/50 shadow-md shadow-black/10 transition-transform duration-500 cubic-bezier(0.34, 1.56, 0.64, 1) flex items-center justify-center ${theme === "dark" ? "translate-x-8" : "translate-x-0"
                    }`}
            >
                <div className="relative w-full h-full flex items-center justify-center">
                    <Sun
                        className={`absolute h-3.5 w-3.5 text-orange-500 transition-all duration-500 ${theme === "dark" ? "scale-0 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100"
                            }`}
                    />
                    <Moon
                        className={`absolute h-3.5 w-3.5 text-primary transition-all duration-500 ${theme === "dark" ? "scale-100 rotate-0 opacity-100" : "scale-0 -rotate-90 opacity-0"
                            }`}
                    />
                </div>
            </div>
        </button>
    )
}
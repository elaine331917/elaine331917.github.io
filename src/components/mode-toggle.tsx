import { Moon, Sun } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { Switch } from "@/components/ui/switch"

export function ModeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="flex min-h-11 items-center gap-2 text-muted-foreground">
      <Sun size={18} aria-hidden="true" />
      <Switch
        aria-label="Dark mode"
        checked={theme === "dark"}
        onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
        className="data-[state=checked]:bg-muted-foreground data-[state=unchecked]:bg-muted-foreground"
      />
      <Moon size={18} aria-hidden="true" />
    </div>
  )
}

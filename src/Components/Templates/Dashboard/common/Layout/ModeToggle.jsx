import { Moon, Sun } from "lucide-react";
import { Button } from "@/Components/Ui/shadcn/button";
import { useTheme } from "@/Components/Templates/Dashboard/common/ThemeProvider";

const ModeToggle = ({ className = "" }) => {
    const { setTheme } = useTheme();

    const toggle = () => {
        const isDark = document.documentElement.classList.contains("dark");
        setTheme(isDark ? "light" : "dark");
    };

    return (
        <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={toggle}
            aria-label="تغییر تم"
            title="تغییر تم"
            className={`relative ${className}`}
        >
            <Sun className="size-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
            <Moon className="absolute size-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
        </Button>
    );
};

export default ModeToggle;
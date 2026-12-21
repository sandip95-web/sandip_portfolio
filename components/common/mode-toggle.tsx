"use client";

import { Check, Moon, Palette, Scroll, SunMedium } from "lucide-react";
import { useTheme } from "next-themes";
import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const THEME_OPTIONS = [
  { value: "light", label: "Light", icon: SunMedium },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "paper", label: "Paper", icon: Scroll },
  { value: "retro", label: "Retro", icon: Palette },
] as const;

export function ModeToggle() {
  const { setTheme, theme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = mounted ? theme || "light" : "light";
  const ActiveOption =
    THEME_OPTIONS.find((opt) => opt.value === currentTheme) || THEME_OPTIONS[0];
  const ActiveIcon = ActiveOption.icon;

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-9 gap-2 rounded-lg border-border/70 bg-background/80 px-2.5 text-xs font-medium text-foreground shadow-sm transition-colors hover:bg-muted"
          aria-label={`Switch theme (current: ${ActiveOption.label})`}
        >
          <ActiveIcon className="h-4 w-4 transition-transform duration-200" />
          <span className="hidden sm:inline">{ActiveOption.label}</span>
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-36 rounded-xl p-1">
        {THEME_OPTIONS.map((option) => {
          const Icon = option.icon;
          const isActive = currentTheme === option.value;
          return (
            <DropdownMenuItem
              key={option.value}
              onClick={() => setTheme(option.value)}
              className={cn(
                "flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium transition-colors",
                isActive && "bg-accent text-accent-foreground font-semibold"
              )}
            >
              <span className="flex items-center gap-2">
                <Icon className="h-3.5 w-3.5" />
                {option.label}
              </span>
              {isActive && <Check className="h-3.5 w-3.5 text-primary" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

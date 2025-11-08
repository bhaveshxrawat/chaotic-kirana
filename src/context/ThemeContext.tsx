import { createContext, useCallback, useContext, useLayoutEffect } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

type Theme = "light" | "dark";

interface ThemeContextType {
	stored: Theme;
	toggleTheme: () => void;
}

const userPrefers =
	typeof window !== "undefined" &&
	typeof window.matchMedia === "function" &&
	window.matchMedia("(prefers-color-scheme: dark)").matches
		? "dark"
		: "light";

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
	children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
	const [stored, setStored] = useLocalStorage<Theme>(
		"chaotic-kirana__theme",
		userPrefers,
	);

	const toggleTheme = useCallback(() => {
		setStored(stored === "dark" ? "light" : "dark");
	}, [stored, setStored]);

	useLayoutEffect(() => {
		document.documentElement.classList.toggle("dark", stored === "dark");
	}, [stored]);

	return (
		<ThemeContext.Provider value={{ stored, toggleTheme }}>
			{children}
		</ThemeContext.Provider>
	);
}

export function useTheme() {
	const context = useContext(ThemeContext);
	if (context === undefined) {
		throw new Error("useTheme must be used within a ThemeProvider");
	}
	return context;
}

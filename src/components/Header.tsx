import { useTheme } from "@/context/ThemeContext";
import ThemeToggleIcon from "./icons/ThemeToggleIcon";
import Button from "./ui/Button";

export default function Header() {
	const { toggleTheme } = useTheme();
	return (
		<header className="flex items-center justify-between">
			<h1 className="text-ck-950 font-black text-xl cursor-default glitch">
				chaotic kirana
			</h1>
			<Button
				onClick={toggleTheme}
				className="p-0 hover:opacity-80 transition-opacity"
				aria-label="Toggle theme"
			>
				<ThemeToggleIcon width={24} height={24} color="#450a10" className="transition-[rotate] dark:rotate-180"/>
			</Button>
		</header>
	);
}
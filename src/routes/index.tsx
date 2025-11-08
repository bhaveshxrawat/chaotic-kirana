import { createFileRoute } from "@tanstack/react-router";
import ProductList from "@/components/ProductList";
import UtilityBar from "@/components/UtilityBar";

export const Route = createFileRoute("/")({ component: App });

function App() {
	return (
		<main className="space-y-6">
			<UtilityBar />
			<ProductList />
		</main>
	);
}
	
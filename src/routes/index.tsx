import { createFileRoute } from "@tanstack/react-router";
import UtilityBar from "@/features/misc/components/UtilityBar";
import ProductList from "@/features/products/components/ProductList.tsx";

export const Route = createFileRoute("/")({ component: App });

function App() {
	return (
		<main className="space-y-6">
			<UtilityBar />
			<ProductList />
		</main>
	);
}

import { mockRootProps } from "@/data/productsMockData";
import ProductCard from "./ProductCard";

export default function ProductList() {
	return (
		<ul className="grid gap-2.5 grid-cols-[repeat(auto-fit,minmax(min(100%,306px),1fr))]">
			{mockRootProps.products.map((product) => (
				<li key={product.id}>
					<ProductCard product={product} />
				</li>
			))}
		</ul>
	);
}

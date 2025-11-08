import { useRef, useState } from "react";
import DeleteIcon from "@/components/icons/DeleteIcon";
import HeartIcon from "@/components/icons/HeartIcon";
import Button from "@/components/ui/Button";
import type { Product } from "@/types/product";
import { formatPrice } from "@/utils/formatters";

interface ProductCardProps {
	product: Product;
}

const DEFAULT_LIKES = 20;
export default function ProductCard({ product }: ProductCardProps) {
	const likesRef = useRef(DEFAULT_LIKES);
	const [isLiked, setIsLiked] = useState(false);

	const { current: likes } = likesRef;

	const handleLike = () => {
		if (isLiked) {
			likesRef.current -= 1;
		} else {
			likesRef.current += 1;
		}
		setIsLiked(!isLiked);
	};

	return (
		<div
			className="flex flex-col gap-2.5 p-2.5"
			aria-describedby="product-description"
		>
			<img
				src={product.imageUrl}
				alt={product.name}
				className="w-full h-[170px] object-cover"
			/>
			<div className="flex flex-col gap-2">
				<div className="flex flex-col gap-1">
					<h3 className="text-ck-950 font-medium text-xl" id={product.name}>
						{product.name}
					</h3>
					<p className="text-ck-950/80 text-xs" id="product-description">
						{product.description}
					</p>
				</div>
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-2">
						<div className="relative flex items-center gap-0.5">
							<Button
								onClick={handleLike}
								className="p-1 hover:opacity-80 transition-opacity before:absolute before:inset-0"
								aria-label="Like product"
							>
								<HeartIcon width={18} height={16} color="#450a10" />
							</Button>
								<span className="text-ck-950 w-[3ch]">{likes}</span>
						</div>
						<Button
							onClick={() => {}}
							className="p-1 hover:opacity-80 transition-opacity"
							aria-label="Delete product"
						>
							<DeleteIcon width={13} height={15} color="#450a10" />
						</Button>
					</div>
					<span className="text-ck-950 font-bold text-lg">
						{formatPrice(product.price)}
					</span>
				</div>
			</div>
		</div>
	);
}

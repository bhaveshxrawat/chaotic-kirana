import { useRef, useState } from "react";
import type { Product } from "../types/product";
import { formatPrice } from "../utils/formatters";
import DeleteIcon from "./icons/DeleteIcon";
import HeartIcon from "./icons/HeartIcon";
import Button from "./ui/button";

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
					<h3
						className="text-[#450a10] font-medium text-[20px]"
						id={product.name}
					>
						{product.name}
					</h3>
					<p className="text-[#7f1d26] text-[12px]" id="product-description">
						{product.description}
					</p>
				</div>
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-2">
						<Button
							onClick={handleLike}
							className="flex items-center gap-0.5 hover:opacity-80 transition-opacity"
							aria-label="Like product"
						>
							<HeartIcon width={18} height={16} color="#450a10" />
							<span className="text-[#450a10] text-[16px]">{likes}</span>
						</Button>
						<Button
							onClick={() => {}}
							className="hover:opacity-80 transition-opacity"
							aria-label="Delete product"
						>
							<DeleteIcon width={13} height={15} color="#450a10" />
						</Button>
					</div>
					<span className="text-[#450a10] font-bold text-[18px]">
						{formatPrice(product.price)}
					</span>
				</div>
			</div>
		</div>
	);
}

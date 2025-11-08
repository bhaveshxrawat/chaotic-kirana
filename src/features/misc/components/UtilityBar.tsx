import AddIcon from "@/components/icons/AddIcon";
import ChaosMeterIcon from "@/components/icons/ChaosMeterIcon";
import RefreshIcon from "@/components/icons/RefreshIcon";
import Button from "@/components/ui/Button";
import { formatItemCount } from "@/utils/formatters";

export default function UtilityBar() {
	return (
		<div className="flex items-center justify-between">
			<ChaosMeterIcon width={156} height={24} color="#450a10" />
			<div className="flex items-center gap-4">
				<Button
					type="button"
					onClick={() => null}
					className="flex items-center gap-1 hover:opacity-80 transition-opacity text-ck-950"
					aria-label="Refresh products"
				>
					<RefreshIcon width={24} height={24} color="currentColor" />
					<span className="text-ck-950 font-medium">refresh</span>
				</Button>
				<Button
					type="button"
					onClick={() => null}
					className="flex items-center gap-1 bg-ck-700 px-3 py-1.5 hover:opacity-90 transition-opacity"
					aria-label="Add product"
				>
					<AddIcon width={24} height={24} color="#fee2e5" />
					<span className="text-[#fee2e5] font-medium">add product</span>
				</Button>
				<span className="text-ck-950 font-bold">{formatItemCount(5000)}</span>
			</div>
		</div>
	);
}

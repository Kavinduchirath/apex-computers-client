import { Link } from "react-router-dom";
import getFormattedPrice from "../lib/price-format";

export default function ProductCard(props) {
	const product = props.product;
	const primaryImage = product.images?.[0];
	const secondaryImage = product.images?.[1];

	return (
		<Link
			to={"/overview/" + product.productId}
			state={product}
			className="group bg-white border border-[#E4E4E7] hover:border-[#09090B] rounded-xl flex flex-col overflow-hidden transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B]"
		>
			<div className="w-full aspect-[4/3] bg-[#FAFAFA] border-b border-[#E4E4E7] relative overflow-hidden">
				<img
					src={primaryImage}
					alt={product.name}
					className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-[1.03]"
				/>
				{secondaryImage && (
					<img
						src={secondaryImage}
						alt=""
						className="w-full h-full object-contain p-4 absolute inset-0 bg-[#FAFAFA] opacity-100 group-hover:opacity-0 transition-opacity duration-500"
					/>
				)}
			</div>

			<div className="p-5 flex flex-col flex-1 justify-between gap-3">
				<div>
					<span className="text-xs font-medium uppercase tracking-wider text-[#52525B]">
						{product.productId}
					</span>
					<h2 className="text-base font-semibold text-[#111111] mt-1 line-clamp-2 leading-snug">
						{product.name}
					</h2>
				</div>

				<div className="pt-2 border-t border-[#E4E4E7] flex items-baseline gap-2.5">
					<span className="text-lg font-bold text-[#111111]">
						{getFormattedPrice(product.price)}
					</span>
					{product.labelledPrice > product.price && (
						<span className="text-xs text-[#52525B] line-through">
							{getFormattedPrice(product.labelledPrice)}
						</span>
					)}
				</div>
			</div>
		</Link>
	);
}

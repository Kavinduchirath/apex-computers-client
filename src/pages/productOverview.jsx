import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import api from "../lib/api";
import LoadingAnimation from "../components/loadingAnimation";
import toast from "react-hot-toast";
import ImageSlideShow from "../components/imageSlideShow";
import { BiCategory } from "react-icons/bi";
import { FaAngleRight } from "react-icons/fa";
import { HiOutlineBadgeCheck } from "react-icons/hi";
import getFormattedPrice from "../lib/price-format";
import { addToCart } from "../lib/cart";

export default function ProductOverview() {
	const params = useParams();
	const location = useLocation();
	const [product, setProduct] = useState(location.state);
	const [loading, setLoading] = useState(true);
	const navigate = useNavigate();

	useEffect(() => {
		if (loading) {
			api
				.get("/products/" + params.productId)
				.then((response) => {
					setProduct(response.data);
					setLoading(false);
				})
				.catch(() => {
					toast.error("Error fetching product details");
					setProduct(null);
					setLoading(false);
				});
		}
	}, [loading, params.productId]);

	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
			{loading && <LoadingAnimation />}

			{product != null && (
				<div className="bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
					<div className="flex justify-center">
						<ImageSlideShow images={product.images} />
					</div>

					<div className="flex flex-col">
						<span className="text-xs font-semibold uppercase tracking-widest text-[#52525B]">
							{product.productId}
						</span>

						<h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] mt-2">
							{product.name}
							{product.altNames?.map((name, index) => (
								<span key={index} className="font-normal text-[#52525B]">
									{" "}
									| {name}
								</span>
							))}
						</h1>

						<div className="flex flex-wrap gap-2.5 mt-5">
							<span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAFAFA] border border-[#E4E4E7] text-xs font-medium text-[#111111]">
								<BiCategory className="text-sm text-[#52525B]" />
								<span className="text-[#52525B]">Category</span>
								<FaAngleRight className="text-[10px] text-[#52525B]" />
								<span>{product.category}</span>
							</span>
							<span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAFAFA] border border-[#E4E4E7] text-xs font-medium text-[#111111]">
								<HiOutlineBadgeCheck className="text-sm text-[#52525B]" />
								<span>{product.brand}</span>
								<FaAngleRight className="text-[10px] text-[#52525B]" />
								<span>{product.model}</span>
							</span>
						</div>

						<div className="mt-6 pt-6 border-t border-[#E4E4E7] flex items-baseline gap-3">
							<p className="text-3xl font-bold text-[#111111]">
								{getFormattedPrice(product.price)}
							</p>
							{product.labelledPrice > product.price && (
								<span className="text-base font-normal line-through text-[#52525B]">
									{getFormattedPrice(product.labelledPrice)}
								</span>
							)}
						</div>

						<p className="text-sm sm:text-base text-[#52525B] leading-relaxed mt-5">
							{product.description}
						</p>

						<div className="flex flex-col sm:flex-row gap-3 mt-8 pt-6 border-t border-[#E4E4E7]">
							<button
								className="flex-1 h-12 px-6 bg-white text-[#111111] border border-[#09090B] hover:bg-[#FAFAFA] font-semibold rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
								onClick={() => {
									addToCart(product, 1);
									toast.success("Product added to cart");
								}}
							>
								Add to Cart
							</button>

							<button
								onClick={() => {
									navigate("/checkout", {
										state: [
											{
												product: {
													productId: product.productId,
													name: product.name,
													price: product.price,
													labelledPrice: product.labelledPrice,
													image: product.images[0],
												},
												qty: 1,
											},
										],
									});
								}}
								className="flex-1 h-12 px-6 bg-[#09090B] text-white hover:bg-[#27272A] font-semibold rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
							>
								Buy now
							</button>
						</div>
					</div>
				</div>
			)}

			{product == null && !loading && (
				<div className="bg-white border border-[#E4E4E7] rounded-2xl p-16 text-center">
					<h1 className="text-2xl font-bold text-[#111111]">Product not found</h1>
					<p className="text-sm text-[#52525B] mt-2">
						The requested product could not be loaded.
					</p>
				</div>
			)}
		</div>
	);
}

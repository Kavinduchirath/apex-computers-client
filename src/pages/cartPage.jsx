import { useState } from "react";
import { addToCart, getCart, getCartTotal } from "../lib/cart";
import getFormattedPrice from "../lib/price-format";
import { Link } from "react-router-dom";

export default function CartPage() {
	const [cart, setCart] = useState(getCart());

	return (
		<div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
			<div className="pb-6 border-b border-[#E4E4E7] flex items-end justify-between">
				<div>
					<span className="text-xs font-semibold uppercase tracking-widest text-[#52525B]">
						Shopping Bag
					</span>
					<h1 className="text-3xl font-bold tracking-tight text-[#111111] mt-1">
						Your Cart
					</h1>
				</div>
				<span className="text-sm text-[#52525B]">
					{cart.length} {cart.length === 1 ? "item" : "items"}
				</span>
			</div>

			{cart.length === 0 ? (
				<div className="bg-white border border-[#E4E4E7] rounded-2xl p-12 text-center mt-8">
					<h2 className="text-lg font-semibold text-[#111111]">Your cart is empty</h2>
					<p className="text-sm text-[#52525B] mt-1">
						Browse our hardware catalog to add items to your cart.
					</p>
					<Link
						to="/products"
						className="inline-flex items-center justify-center bg-[#09090B] text-white hover:bg-[#27272A] px-6 py-2.5 rounded-lg text-sm font-semibold mt-6 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
					>
						Explore Products
					</Link>
				</div>
			) : (
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8 items-start">
					<div className="lg:col-span-2 flex flex-col gap-4">
						{cart.map((item, index) => (
							<div
								key={item.product.productId || index}
								className="bg-white border border-[#E4E4E7] rounded-xl p-4 flex flex-col sm:flex-row gap-4 items-center sm:items-stretch"
							>
								<div className="w-28 h-28 bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg overflow-hidden shrink-0">
									<img
										src={item.product.image}
										alt={item.product.name}
										className="w-full h-full object-contain p-2"
									/>
								</div>

								<div className="flex-1 w-full flex flex-col justify-between gap-3">
									<div>
										<h2 className="text-base font-semibold text-[#111111]">
											{item.product.name}
										</h2>
										<div className="flex items-baseline gap-2 mt-1">
											<span className="text-sm font-bold text-[#111111]">
												{getFormattedPrice(item.product.price)}
											</span>
											{item.product.labelledPrice > item.product.price && (
												<span className="text-xs line-through text-[#52525B]">
													{getFormattedPrice(item.product.labelledPrice)}
												</span>
											)}
										</div>
									</div>

									<div className="flex items-center justify-between gap-4 pt-2 border-t border-[#E4E4E7]">
										<div className="inline-flex items-center border border-[#E4E4E7] rounded-lg overflow-hidden bg-white">
											<button
												type="button"
												aria-label="Decrease quantity"
												onClick={() => {
													addToCart(item.product, -1);
													setCart(getCart());
												}}
												className="w-9 h-9 flex items-center justify-center text-[#111111] hover:bg-[#09090B] hover:text-white font-semibold transition-colors"
											>
												-
											</button>
											<span className="w-10 h-9 flex items-center justify-center text-sm font-medium text-[#111111] border-x border-[#E4E4E7]">
												{item.qty}
											</span>
											<button
												type="button"
												aria-label="Increase quantity"
												onClick={() => {
													addToCart(item.product, 1);
													setCart(getCart());
												}}
												className="w-9 h-9 flex items-center justify-center text-[#111111] hover:bg-[#09090B] hover:text-white font-semibold transition-colors"
											>
												+
											</button>
										</div>

										<p className="text-base font-bold text-[#111111]">
											{getFormattedPrice(item.product.price * item.qty)}
										</p>
									</div>
								</div>
							</div>
						))}
					</div>

					<div className="bg-white border border-[#E4E4E7] rounded-xl p-6 flex flex-col gap-4 lg:sticky lg:top-24">
						<h2 className="text-lg font-semibold text-[#111111]">Order Summary</h2>
						<div className="flex items-center justify-between text-sm text-[#52525B] pt-3 border-t border-[#E4E4E7]">
							<span>Subtotal</span>
							<span className="text-[#111111] font-semibold">
								{getFormattedPrice(getCartTotal(cart))}
							</span>
						</div>
						<div className="flex items-center justify-between text-base font-bold text-[#111111] pt-3 border-t border-[#E4E4E7]">
							<span>Total</span>
							<span>{getFormattedPrice(getCartTotal(cart))}</span>
						</div>
						<Link
							state={cart}
							to="/checkout"
							className="w-full h-11 bg-[#09090B] hover:bg-[#27272A] text-white rounded-lg text-sm font-semibold flex items-center justify-center transition-colors mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
						>
							Checkout
						</Link>
					</div>
				</div>
			)}
		</div>
	);
}

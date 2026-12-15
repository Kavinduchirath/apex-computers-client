import { Link } from "react-router-dom";

export default function Footer() {
	return (
		<footer className="w-full bg-[#09090B] text-white border-t border-zinc-800">
			<div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
				<div className="flex flex-col gap-4">
					<Link
						to="/"
						className="inline-flex items-center w-fit rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
					>
						<img
							src="/logo-image.jpg"
							alt="Isuri Computers Logo"
							className="h-12 w-auto rounded-md object-contain"
						/>
					</Link>
					<p className="text-sm text-[#D4D4D8] leading-relaxed max-w-xs">
						Curated laptops, workstations, components, and accessories built for performance and reliability.
					</p>
				</div>

				<div className="flex flex-col gap-3">
					<h2 className="text-xs font-semibold uppercase tracking-widest text-white">
						Navigation
					</h2>
					<ul className="flex flex-col gap-2 text-sm">
						<li>
							<Link
								to="/"
								className="text-[#D4D4D8] hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
							>
								Home
							</Link>
						</li>
						<li>
							<Link
								to="/products"
								className="text-[#D4D4D8] hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
							>
								Products
							</Link>
						</li>
						<li>
							<Link
								to="/about"
								className="text-[#D4D4D8] hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
							>
								About
							</Link>
						</li>
						<li>
							<Link
								to="/cart"
								className="text-[#D4D4D8] hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
							>
								Cart
							</Link>
						</li>
					</ul>
				</div>

				<div className="flex flex-col gap-3">
					<h2 className="text-xs font-semibold uppercase tracking-widest text-white">
						Account
					</h2>
					<ul className="flex flex-col gap-2 text-sm">
						<li>
							<Link
								to="/login"
								className="text-[#D4D4D8] hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
							>
								Login
							</Link>
						</li>
						<li>
							<Link
								to="/register"
								className="text-[#D4D4D8] hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
							>
								Register
							</Link>
						</li>
						<li>
							<Link
								to="/my-orders"
								className="text-[#D4D4D8] hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
							>
								My Orders
							</Link>
						</li>
						<li>
							<Link
								to="/settings"
								className="text-[#D4D4D8] hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
							>
								Settings
							</Link>
						</li>
					</ul>
				</div>
			</div>

			<div className="border-t border-zinc-800">
				<div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-400">
					<span>&copy; {new Date().getFullYear()} Apex Computers. All rights reserved.</span>
					<span>Design & Developed By Arche.lk</span>
				</div>
			</div>
		</footer>
	);
}

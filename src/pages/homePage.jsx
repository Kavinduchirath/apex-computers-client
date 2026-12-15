import { Link, Route, Routes } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";
import ProductsPage from "./productsPage";
import ProductOverview from "./productOverview";
import CartPage from "./cartPage";
import CheckoutPage from "./checkout";
import MyOrdersPage from "./myOrdersPage";
import SettingsPage from "./settingsPage";
import LandingPage from "./landingPage";

function AboutPage() {
	return (
		<div className="max-w-5xl mx-auto px-6 py-16">
			<div className="bg-white border border-[#E4E4E7] rounded-2xl p-8 sm:p-12">
				<span className="text-xs font-semibold uppercase tracking-widest text-[#52525B]">
					About Us
				</span>
				<h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] mt-2">
					Apex Computers
				</h1>
				<p className="text-[#52525B] text-base sm:text-lg leading-relaxed mt-4 max-w-2xl">
					Your one-stop destination for curated laptops, custom desktop hardware, peripherals, and precision accessories built for everyday productivity and high-performance workflows.
				</p>
				<div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 pt-8 border-t border-[#E4E4E7]">
					<div>
						<h2 className="text-sm font-semibold text-[#111111]">Curated Hardware</h2>
						<p className="text-sm text-[#52525B] mt-1">
							Tested components and trusted brands across every category.
						</p>
					</div>
					<div>
						<h2 className="text-sm font-semibold text-[#111111]">Transparent Pricing</h2>
						<p className="text-sm text-[#52525B] mt-1">
							Clear specifications and honest pricing with fast order tracking.
						</p>
					</div>
					<div>
						<h2 className="text-sm font-semibold text-[#111111]">Dedicated Support</h2>
						<p className="text-sm text-[#52525B] mt-1">
							Reliable guidance from build selection to post-delivery care.
						</p>
					</div>
				</div>
				<div className="mt-8">
					<Link
						to="/products"
						className="inline-flex items-center justify-center bg-[#09090B] text-white hover:bg-[#27272A] px-6 py-3 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
					>
						Browse Products
					</Link>
				</div>
			</div>
		</div>
	);
}

function NotFoundPage() {
	return (
		<div className="max-w-xl mx-auto px-6 py-24 text-center">
			<div className="bg-white border border-[#E4E4E7] rounded-2xl p-10">
				<p className="text-xs font-semibold uppercase tracking-widest text-[#52525B]">
					404
				</p>
				<h1 className="text-3xl font-bold text-[#111111] mt-2">Page Not Found</h1>
				<p className="text-sm text-[#52525B] mt-2">
					The page you are looking for does not exist or has been moved.
				</p>
				<Link
					to="/"
					className="inline-flex items-center justify-center bg-[#09090B] text-white hover:bg-[#27272A] px-5 py-2.5 rounded-lg text-sm font-semibold mt-6 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
				>
					Back to Home
				</Link>
			</div>
		</div>
	);
}

export default function HomePage() {
	return (
		<div className="min-h-screen w-full bg-[#FAFAFA] text-[#111111] flex flex-col pb-[72px] lg:pb-0">
			<Header />
			<main className="flex-1 w-full">
				<Routes>
					<Route path="/" element={<LandingPage />} />
					<Route path="/about" element={<AboutPage />} />
					<Route path="/products" element={<ProductsPage />} />
					<Route path="/overview/:productId" element={<ProductOverview />} />
					<Route path="/cart" element={<CartPage />} />
					<Route path="/checkout" element={<CheckoutPage />} />
					<Route path="/my-orders" element={<MyOrdersPage />} />
					<Route path="/settings" element={<SettingsPage />} />
					<Route path="/*" element={<NotFoundPage />} />
				</Routes>
			</main>
			<Footer />
		</div>
	);
}

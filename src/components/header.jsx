import { PiShoppingCartSimpleLight } from "react-icons/pi";
import { Link, useLocation } from "react-router-dom";
import UserData from "./userData";
import { CiBoxList, CiHome, CiPhone, CiShoppingCart } from "react-icons/ci";

export default function Header() {
	const { pathname } = useLocation();

	const navLinkClass = (path) =>
		`px-3.5 py-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
			pathname === path
				? "bg-zinc-900 text-white"
				: "text-[#D4D4D8] hover:text-white hover:bg-zinc-900/70"
		}`;

	const mobileLinkClass = (path) =>
		`h-full flex-1 flex flex-col items-center justify-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${
			pathname === path ? "text-white" : "text-[#D4D4D8] hover:text-white"
		}`;

	return (
		<>
			<header className="sticky top-0 z-40 w-full h-[72px] bg-[#09090B] border-b border-zinc-800 px-4 sm:px-6 lg:px-10">
				<div className="max-w-7xl mx-auto h-full flex items-center justify-center lg:justify-between">
					<Link
						to="/"
						className="h-11 flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
					>
						<img
							src="/logo-image.jpg"
							referrerPolicy="no-referrer"
							alt="Isuri Computers Logo"
							className="h-11 w-auto rounded-md object-contain"
						/>
					</Link>

					<nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
						<Link to="/" className={navLinkClass("/")}>
							Home
						</Link>
						<Link to="/products" className={navLinkClass("/products")}>
							Products
						</Link>
						<Link to="/about" className={navLinkClass("/about")}>
							About
						</Link>
					</nav>

					<div className="hidden lg:flex items-center gap-5">
						<Link
							to="/cart"
							aria-label="Shopping Cart"
							className="p-2 rounded-md text-[#D4D4D8] hover:text-white hover:bg-zinc-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
						>
							<PiShoppingCartSimpleLight className="text-2xl" />
						</Link>
						<UserData />
					</div>
				</div>
			</header>

			<nav
				className="fixed bottom-0 left-0 right-0 flex lg:hidden w-full h-[72px] z-40 bg-[#09090B] border-t border-zinc-800 justify-evenly items-center px-2"
				aria-label="Mobile Navigation"
			>
				<Link className={mobileLinkClass("/")} to="/">
					<CiHome className="text-2xl" />
					<span className="text-xs font-medium">Home</span>
				</Link>
				<Link className={mobileLinkClass("/products")} to="/products">
					<CiBoxList className="text-2xl" />
					<span className="text-xs font-medium">Products</span>
				</Link>
				<Link className={mobileLinkClass("/about")} to="/about">
					<CiPhone className="text-2xl" />
					<span className="text-xs font-medium">About</span>
				</Link>
				<Link className={mobileLinkClass("/cart")} to="/cart">
					<CiShoppingCart className="text-2xl" />
					<span className="text-xs font-medium">Cart</span>
				</Link>
				<UserData />
			</nav>
		</>
	);
}

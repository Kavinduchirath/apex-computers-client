import { BsBox, BsCart2 } from "react-icons/bs";
import { LuUsersRound } from "react-icons/lu";
import { Link, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import AdminProductsPage from "./admin/adminProductsPage";
import AddProductForm from "./admin/adminAddProductForm";
import EditProductForm from "./admin/adminEditProductForm";
import AdminOrdersPage from "./admin/adminOrdersPage";
import AdminUsersPage from "./admin/adminUsersPage";
import { useContext, useEffect } from "react";
import UserContext from "../context/userContext";

export default function AdminPage() {
	const userData = useContext(UserContext);
	const navigate = useNavigate();
	const { pathname } = useLocation();

	useEffect(() => {
		if (!userData.user || !userData.user.isAdmin) {
			navigate("/login");
		}
	}, [userData, navigate]);

	const navClass = (active) =>
		`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
			active
				? "bg-white text-[#09090B] font-semibold"
				: "text-[#D4D4D8] hover:text-white hover:bg-zinc-900"
		}`;

	return (
		<div className="min-h-screen lg:h-screen w-full flex flex-col lg:flex-row bg-[#FAFAFA] text-[#111111]">
			<aside className="w-full lg:w-[270px] bg-[#09090B] text-white border-b lg:border-b-0 lg:border-r border-zinc-800 p-4 flex flex-col gap-6 shrink-0">
				<div className="flex items-center justify-between lg:justify-start gap-3 px-2 py-1 border-b border-zinc-800 pb-4">
					<Link to="/" className="rounded-md overflow-hidden">
						<img
							src="/logo-image.jpg"
							alt="Isuri Computers Logo"
							className="h-10 w-auto object-contain rounded-md"
						/>
					</Link>
					<span className="text-xs font-semibold uppercase tracking-widest px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-[#D4D4D8]">
						Admin
					</span>
				</div>

				<nav className="flex lg:flex-col gap-2 overflow-x-auto" aria-label="Admin Navigation">
					<Link to="/admin" className={navClass(pathname === "/admin")}>
						<BsCart2 className="text-lg shrink-0" />
						<span>Orders</span>
					</Link>
					<Link
						to="/admin/products"
						className={navClass(
							pathname.startsWith("/admin/products") ||
								pathname.startsWith("/admin/add-product") ||
								pathname.startsWith("/admin/edit-product")
						)}
					>
						<BsBox className="text-lg shrink-0" />
						<span>Products</span>
					</Link>
					<Link
						to="/admin/users"
						className={navClass(pathname.startsWith("/admin/users"))}
					>
						<LuUsersRound className="text-lg shrink-0" />
						<span>Users</span>
					</Link>
				</nav>
			</aside>

			<main className="flex-1 h-full overflow-y-auto bg-[#FAFAFA]">
				<Routes>
					<Route path="/" element={<AdminOrdersPage />} />
					<Route path="/products" element={<AdminProductsPage />} />
					<Route path="/users" element={<AdminUsersPage />} />
					<Route path="/add-product" element={<AddProductForm />} />
					<Route path="/edit-product" element={<EditProductForm />} />
				</Routes>
			</main>
		</div>
	);
}

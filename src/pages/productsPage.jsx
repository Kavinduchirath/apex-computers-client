import { useEffect, useState } from "react";
import api from "../lib/api";
import toast from "react-hot-toast";
import LoadingAnimation from "../components/loadingAnimation";
import ProductCard from "../components/productCard";
import { FiRefreshCcw, FiSearch } from "react-icons/fi";

export default function ProductsPage() {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [searching, setSearching] = useState(false);
	const [query, setQuery] = useState("");

	useEffect(() => {
		if (loading) {
			api
				.get("/products")
				.then((response) => {
					setProducts(response.data);
					setLoading(false);
				})
				.catch(() => {
					toast.error("Error fetching products");
					setLoading(false);
				});
		}
	}, [loading]);

	async function handleSearch() {
		setSearching(true);
		try {
			const response = await api.get(`/products/search/` + query);
			setProducts(response.data);
		} catch {
			toast.error("Error searching products");
		}
		setSearching(false);
	}

	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
			<div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E4E4E7]">
				<div>
					<span className="text-xs font-semibold uppercase tracking-widest text-[#52525B]">
						Catalog
					</span>
					<h1 className="text-3xl font-bold tracking-tight text-[#111111] mt-1">
						All Products
					</h1>
				</div>

				<div className="flex w-full md:w-auto items-center gap-2">
					<div className="relative flex-1 md:w-[340px]">
						<FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#52525B] text-base pointer-events-none" />
						<input
							type="text"
							placeholder="Search products..."
							className="w-full h-11 pl-10 pr-3.5 bg-white text-[#111111] placeholder:text-zinc-400 border border-[#E4E4E7] rounded-lg text-sm focus:outline-none focus:border-[#09090B] focus:ring-2 focus:ring-[#09090B]/15 transition"
							value={query}
							onChange={(e) => setQuery(e.target.value)}
							onKeyDown={(e) => {
								if (e.key === "Enter") {
									handleSearch();
								}
							}}
						/>
					</div>
					<button
						onClick={handleSearch}
						className="h-11 px-5 bg-[#09090B] text-white hover:bg-[#27272A] rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
					>
						Search
					</button>
					<button
						aria-label="Reset product list"
						className="h-11 w-11 flex items-center justify-center bg-white text-[#111111] border border-[#E4E4E7] hover:border-[#09090B] hover:bg-[#FAFAFA] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
						onClick={() => {
							setQuery("");
							setLoading(true);
						}}
					>
						<FiRefreshCcw className="w-4 h-4" />
					</button>
				</div>
			</div>

			{loading || searching ? (
				<LoadingAnimation />
			) : products.length === 0 ? (
				<div className="bg-white border border-[#E4E4E7] rounded-xl p-12 text-center mt-8">
					<p className="text-base font-semibold text-[#111111]">No products found</p>
					<p className="text-sm text-[#52525B] mt-1">
						Try another search term or refresh the catalog.
					</p>
				</div>
			) : (
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
					{products.map((product) => (
						<ProductCard product={product} key={product.productId} />
					))}
				</div>
			)}
		</div>
	);
}

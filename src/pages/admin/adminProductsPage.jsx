import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import { CiEdit } from "react-icons/ci";
import LoadingAnimation from "../../components/loadingAnimation";
import DeleteProductModal from "../../components/deleteProductModal";

export default function AdminProductsPage() {
	const [products, setProducts] = useState([]);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		api
			.get("/products")
			.then((response) => {
				if (isLoading) {
					setProducts(response.data);
					setIsLoading(false);
				}
			})
			.catch(() => {
				setIsLoading(false);
			});
	}, [isLoading]);

	return ( 
		<div className="w-full p-6 lg:p-8 flex flex-col gap-6 pb-24">
			{isLoading && <LoadingAnimation />}

			<div className="w-full bg-white border border-[#E4E4E7] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
				<div>
					<span className="text-xs font-semibold uppercase tracking-widest text-[#52525B]">
						Inventory
					</span>
					<h1 className="text-2xl font-bold text-[#111111] mt-0.5">Products</h1>
				</div>

				<div className="flex items-center gap-3">
					<span className="text-sm font-medium text-[#52525B]">
						{products.length} Products
					</span>
					<button
						onClick={() => setIsLoading(true)}
						className="bg-white text-[#111111] border border-[#E4E4E7] hover:border-[#09090B] px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
					>
						Refresh
					</button>
					<Link
						to="/admin/add-product"
						className="bg-[#09090B] hover:bg-[#27272A] text-white px-4 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-2 transition-colors"
					>
						<FaPlus className="text-xs" />
						<span>Add Product</span>
					</Link>
				</div>
			</div>

			<div className="w-full bg-white border border-[#E4E4E7] rounded-xl overflow-x-auto">
				<table className="w-full text-sm text-left">
					<thead className="bg-[#09090B] text-white text-xs uppercase tracking-wider">
						<tr>
							<th className="px-4 py-3.5 font-semibold">Image</th>
							<th className="px-4 py-3.5 font-semibold">Product ID</th>
							<th className="px-4 py-3.5 font-semibold">Name</th>
							<th className="px-4 py-3.5 font-semibold">Price</th>
							<th className="px-4 py-3.5 font-semibold">Labelled</th>
							<th className="px-4 py-3.5 font-semibold">Stock</th>
							<th className="px-4 py-3.5 font-semibold">Availability</th>
							<th className="px-4 py-3.5 font-semibold">Category</th>
							<th className="px-4 py-3.5 font-semibold">Brand</th>
							<th className="px-4 py-3.5 font-semibold">Model</th>
							<th className="px-4 py-3.5 font-semibold text-right">Actions</th>
						</tr>
					</thead>

					<tbody className="divide-y divide-[#E4E4E7]">
						{products.map((item) => (
							<tr key={item.productId} className="hover:bg-[#FAFAFA] transition-colors">
								<td className="px-4 py-3">
									<img
										src={item.images[0]}
										alt={item.name}
										className="w-11 h-11 object-contain bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-1"
									/>
								</td>
								<td className="px-4 py-3 font-medium text-[#111111] whitespace-nowrap">
									{item.productId}
								</td>
								<td className="px-4 py-3 font-medium text-[#111111]">{item.name}</td>
								<td className="px-4 py-3 text-[#111111] font-semibold">
									{item.price}
								</td>
								<td className="px-4 py-3 text-[#52525B]">{item.labelledPrice}</td>
								<td className="px-4 py-3 text-[#52525B]">{item.stock}</td>
								<td className="px-4 py-3">
									<span
										className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
											item.isAvailable
												? "bg-[#09090B] text-white border-[#09090B]"
												: "bg-[#FAFAFA] text-[#52525B] border-[#E4E4E7]"
										}`}
									>
										{item.isAvailable ? "Available" : "Not Available"}
									</span>
								</td>
								<td className="px-4 py-3 text-[#52525B]">{item.category}</td>
								<td className="px-4 py-3 text-[#52525B]">{item.brand}</td>
								<td className="px-4 py-3 text-[#52525B]">{item.model}</td>
								<td className="px-4 py-3 text-right">
									<div className="inline-flex items-center gap-1">
										<Link
											state={item}
											to="/admin/edit-product"
											aria-label={`Edit ${item.name}`}
											className="p-2 rounded-lg text-[#52525B] hover:text-[#111111] hover:bg-[#FAFAFA] border border-transparent hover:border-[#E4E4E7] transition-colors"
										>
											<CiEdit className="text-lg" />
										</Link>
										<DeleteProductModal
											product={item}
											refresh={() => {
												setIsLoading(true);
											}}
										/>
									</div>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			<Link
				to="/admin/add-product"
				aria-label="Add product"
				className="w-14 h-14 bg-[#09090B] hover:bg-[#27272A] text-white border border-zinc-800 rounded-full text-lg flex justify-center items-center fixed right-8 bottom-8 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
			>
				<FaPlus />
			</Link>
		</div>
	);
}

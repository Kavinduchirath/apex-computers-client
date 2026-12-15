import { useEffect, useState } from "react";
import api from "../../lib/api";
import LoadingAnimation from "../../components/loadingAnimation";
import getFormattedPrice from "../../lib/price-format";
import formatTimestamp from "../../lib/date-format";
import AdminOrderDetailsModal from "../../components/adminOrderDetailsModal";

export default function AdminOrdersPage() {
	const [orders, setOrders] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [pageSize, setPageSize] = useState(3);
	const [currentPage, setCurrentPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [totalOrders, setTotalOrders] = useState(0);

	useEffect(() => {
		const token = localStorage.getItem("token");
		api
			.get("/orders/" + pageSize + "/" + currentPage, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			})
			.then((response) => {
				if (isLoading) {
					setOrders(response.data.orders);
					setTotalPages(response.data.totalPages);
					setTotalOrders(response.data.totalCount);
					setIsLoading(false);
				}
			})
			.catch(() => {
				setIsLoading(false);
			});
	}, [isLoading, pageSize, currentPage]);

	return (
		<div className="w-full p-6 lg:p-8 flex flex-col gap-6">
			{isLoading && <LoadingAnimation />}

			<div className="w-full bg-white border border-[#E4E4E7] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
				<div>
					<span className="text-xs font-semibold uppercase tracking-widest text-[#52525B]">
						Dashboard
					</span>
					<h1 className="text-2xl font-bold text-[#111111] mt-0.5">Orders</h1>
				</div>

				<div className="flex items-center gap-4">
					<span className="text-sm font-medium text-[#52525B]">{totalOrders} Orders</span>
					<button
						onClick={() => setIsLoading(true)}
						className="bg-[#09090B] hover:bg-[#27272A] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
					>
						Refresh
					</button>
				</div>
			</div>

			<div className="w-full bg-white border border-[#E4E4E7] rounded-xl overflow-x-auto">
				<table className="w-full text-sm text-left">
					<thead className="bg-[#09090B] text-white text-xs uppercase tracking-wider">
						<tr>
							<th className="px-4 py-3.5 font-semibold">Order ID</th>
							<th className="px-4 py-3.5 font-semibold">Date</th>
							<th className="px-4 py-3.5 font-semibold">Email</th>
							<th className="px-4 py-3.5 font-semibold">First Name</th>
							<th className="px-4 py-3.5 font-semibold">Last Name</th>
							<th className="px-4 py-3.5 font-semibold">City</th>
							<th className="px-4 py-3.5 font-semibold">Phone</th>
							<th className="px-4 py-3.5 font-semibold">Status</th>
							<th className="px-4 py-3.5 font-semibold">Items</th>
							<th className="px-4 py-3.5 font-semibold">Total</th>
							<th className="px-4 py-3.5 font-semibold text-right">Actions</th>
						</tr>
					</thead>

					<tbody className="divide-y divide-[#E4E4E7]">
						{orders.map((item) => (
							<tr key={item.orderId} className="hover:bg-[#FAFAFA] transition-colors">
								<td className="px-4 py-3.5 font-medium text-[#111111] whitespace-nowrap">
									{item.orderId}
								</td>
								<td className="px-4 py-3.5 text-[#52525B] whitespace-nowrap">
									{formatTimestamp(item.date)}
								</td>
								<td className="px-4 py-3.5 text-[#52525B]">{item.email}</td>
								<td className="px-4 py-3.5 text-[#111111]">{item.firstName}</td>
								<td className="px-4 py-3.5 text-[#111111]">{item.lastName}</td>
								<td className="px-4 py-3.5 text-[#52525B]">{item.city}</td>
								<td className="px-4 py-3.5 text-[#52525B] whitespace-nowrap">
									{item.phone}
								</td>
								<td className="px-4 py-3.5">
									<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#FAFAFA] text-[#111111] border border-[#E4E4E7]">
										{item.status}
									</span>
								</td>
								<td className="px-4 py-3.5 text-[#52525B]">{item.items.length}</td>
								<td className="px-4 py-3.5 font-semibold text-[#111111] whitespace-nowrap">
									{getFormattedPrice(item.totalAmount)}
								</td>
								<td className="px-4 py-3.5 text-right">
									<AdminOrderDetailsModal
										order={item}
										refresh={() => setIsLoading(true)}
									/>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			<div className="bg-white border border-[#E4E4E7] rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-4 text-sm">
				<button
					className="px-4 py-2 rounded-lg border border-[#E4E4E7] text-[#111111] hover:border-[#09090B] disabled:opacity-40 disabled:cursor-not-allowed font-medium transition-colors"
					disabled={currentPage == 1}
					onClick={() => {
						setCurrentPage(currentPage - 1);
						setIsLoading(true);
					}}
				>
					&lt;&lt; Previous
				</button>

				<div className="flex items-center gap-4 text-[#52525B]">
					<div className="flex items-center gap-2">
						<label htmlFor="admin-orders-page-size">Page Size:</label>
						<select
							id="admin-orders-page-size"
							className="bg-white border border-[#E4E4E7] rounded-md px-2 py-1 text-[#111111] focus:outline-none focus:border-[#09090B]"
							value={pageSize}
							onChange={(e) => {
								setPageSize(e.target.value);
								setIsLoading(true);
							}}
						>
							<option value={3}>3</option>
							<option value={5}>5</option>
							<option value={10}>10</option>
						</select>
					</div>
					<span className="font-medium text-[#111111]">
						Page {currentPage} of {totalPages}
					</span>
				</div>

				<button
					disabled={currentPage == totalPages}
					onClick={() => {
						setCurrentPage(currentPage + 1);
						setIsLoading(true);
					}}
					className="px-4 py-2 rounded-lg border border-[#E4E4E7] text-[#111111] hover:border-[#09090B] disabled:opacity-40 disabled:cursor-not-allowed font-medium transition-colors"
				>
					Next &gt;&gt;
				</button>
			</div>
		</div>
	);
}

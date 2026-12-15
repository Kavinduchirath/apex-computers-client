import { useState } from "react";
import { IoEyeOutline } from "react-icons/io5";
import Modal from "react-modal";
import getFormattedPrice from "../lib/price-format";
import formatTimestamp from "../lib/date-format";
import toast from "react-hot-toast";
import api from "../lib/api";

export default function AdminOrderDetailsModal(props) {
	const refresh = props.refresh;
	const order = props.order;
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [status, setStatus] = useState(order.status);

	async function updateOrderStatus() {
		try {
			const token = localStorage.getItem("token");

			await api.put(
				"/orders/" + order.orderId + "/" + status,
				{},
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);

			toast.success("Order status updated successfully");
			refresh();
			setIsModalOpen(false);
		} catch (err) {
			console.log(err);
			toast.error("Failed to update order status");
		}
	}

	return (
		<>
			<button
				type="button"
				aria-label={`View order ${order.orderId}`}
				onClick={() => setIsModalOpen(true)}
				className="p-2 rounded-lg text-[#52525B] hover:text-[#111111] hover:bg-[#FAFAFA] border border-transparent hover:border-[#E4E4E7] transition-colors"
			>
				<IoEyeOutline className="text-lg" />
			</button>

			<Modal
				isOpen={isModalOpen}
				onRequestClose={() => setIsModalOpen(false)}
				ariaHideApp={false}
				overlayClassName="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4"
				className="w-full max-w-lg max-h-[90vh] bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden flex flex-col outline-none"
			>
				<div className="bg-[#09090B] text-white px-6 py-4 flex items-center justify-between border-b border-zinc-800">
					<h1 className="text-lg font-semibold">Order Summary</h1>
					<button
						type="button"
						onClick={() => setIsModalOpen(false)}
						className="text-sm text-[#D4D4D8] hover:text-white px-2 py-1 rounded transition-colors"
					>
						Close
					</button>
				</div>

				<div className="p-6 overflow-y-auto flex flex-col gap-5">
					<div className="grid grid-cols-3 gap-3 bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl p-4 text-sm">
						<div>
							<p className="text-xs text-[#52525B]">Order ID</p>
							<p className="font-semibold text-[#111111] mt-0.5">{order.orderId}</p>
						</div>
						<div>
							<p className="text-xs text-[#52525B]">Total</p>
							<p className="font-semibold text-[#111111] mt-0.5">
								{getFormattedPrice(order.totalAmount)}
							</p>
						</div>
						<div>
							<p className="text-xs text-[#52525B]">Items</p>
							<p className="font-semibold text-[#111111] mt-0.5">
								{order.items.length} Items
							</p>
						</div>
					</div>

					<div className="text-sm flex flex-col gap-2.5 border-b border-[#E4E4E7] pb-4">
						<p className="text-[#52525B]">
							<span className="font-medium text-[#111111]">Date: </span>
							{formatTimestamp(order.date)}
						</p>
						<p className="text-[#52525B]">
							<span className="font-medium text-[#111111]">Shipping: </span>
							{order.firstName} {order.lastName}, {order.addressLine1}, {order.addressLine2},{" "}
							{order.city}, {order.postalCode}, {order.country} ({order.phone} /{" "}
							{order.secondaryPhone})
						</p>
						{order.customerNotes && (
							<p className="text-[#52525B]">
								<span className="font-medium text-[#111111]">Notes: </span>
								{order.customerNotes}
							</p>
						)}
						<div className="flex items-center gap-3 pt-1">
							<label htmlFor="admin-order-status" className="font-medium text-[#111111]">
								Order Status:
							</label>
							<select
								id="admin-order-status"
								className="bg-white border border-[#E4E4E7] text-[#111111] rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-[#09090B]"
								value={status}
								onChange={(e) => setStatus(e.target.value)}
							>
								<option value="Pending">Pending</option>
								<option value="Processing">Processing</option>
								<option value="Shipped">Shipped</option>
								<option value="Delivered">Delivered</option>
							</select>
						</div>
					</div>

					<div className="flex flex-col gap-3">
						{order.items.map((item, index) => (
							<div
								key={index}
								className="flex items-center gap-4 bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl p-3"
							>
								<img
									src={item.product.image}
									alt={item.product.name}
									className="w-16 h-16 object-contain bg-white border border-[#E4E4E7] rounded-lg p-1 shrink-0"
								/>
								<div className="flex flex-col">
									<h3 className="text-sm font-semibold text-[#111111]">
										{item.product.name}
									</h3>
									<p className="text-xs text-[#52525B] mt-1">
										{getFormattedPrice(item.product.price)} x {item.qty} ={" "}
										<span className="font-semibold text-[#111111]">
											{getFormattedPrice(item.product.price * item.qty)}
										</span>
									</p>
								</div>
							</div>
						))}
					</div>
				</div>

				{status != order.status && (
					<div className="bg-[#FAFAFA] border-t border-[#E4E4E7] px-6 py-4 flex justify-end">
						<button
							onClick={updateOrderStatus}
							className="bg-[#09090B] hover:bg-[#27272A] px-5 py-2 rounded-lg text-sm text-white font-semibold transition-colors"
						>
							Update Status
						</button>
					</div>
				)}
			</Modal>
		</>
	);
}

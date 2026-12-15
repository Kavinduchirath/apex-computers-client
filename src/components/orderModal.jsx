import { useContext, useState } from "react";
import Modal from "react-modal";
import { getCartTotal } from "../lib/cart";
import getFormattedPrice from "../lib/price-format";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../lib/api";
import UserContext from "../context/userContext";

export default function OrderModal(props) {
	const userData = useContext(UserContext);
	const [modalIsOpen, setModalIsOpen] = useState(false);
	const [firstName, setFirstName] = useState(userData.user?.firstName || "");
	const [lastName, setLastName] = useState(userData.user?.lastName || "");
	const [addressLine1, setAddressLine1] = useState("");
	const [addressLine2, setAddressLine2] = useState("");
	const [city, setCity] = useState("");
	const [postalCode, setPostalCode] = useState("");
	const [phoneNumber, setPhoneNumber] = useState("");
	const [secondaryPhoneNumber, setSecondaryPhoneNumber] = useState("");
	const [specialNotes, setSpecialNotes] = useState("");
	const navigate = useNavigate();

	async function handleConfirmOrder() {
		const token = localStorage.getItem("token");
		if (!token) {
			toast.error("Please login to place an order");
			navigate("/login");
			return;
		}

		const orderData = {
			firstName: firstName,
			lastName: lastName,
			addressLine1: addressLine1,
			addressLine2: addressLine2,
			city: city,
			postalCode: postalCode,
			phone: phoneNumber,
			secondaryPhone: secondaryPhoneNumber,
			customerNotes: specialNotes,
			items: [],
		};

		for (let i = 0; i < props.cart.length; i++) {
			orderData.items.push({
				productId: props.cart[i].product.productId,
				qty: props.cart[i].qty,
			});
		}

		try {
			await api.post("/orders", orderData, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});

			toast.success("Order placed successfully");
			setModalIsOpen(false);
			navigate("/products");
		} catch (err) {
			console.log(err);
			toast.error("Failed to place order");
		}
	}

	const inputClass =
		"w-full h-10 bg-white border border-[#E4E4E7] rounded-lg px-3 text-sm text-[#111111] placeholder:text-zinc-400 focus:outline-none focus:border-[#09090B] focus:ring-2 focus:ring-[#09090B]/15 transition";

	return (
		<>
			<button
				type="button"
				onClick={() => setModalIsOpen(true)}
				className="w-full h-11 bg-[#09090B] hover:bg-[#27272A] text-white rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
			>
				Order
			</button>

			<Modal
				isOpen={modalIsOpen}
				onRequestClose={() => setModalIsOpen(false)}
				ariaHideApp={false}
				overlayClassName="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4"
				className="w-full max-w-2xl max-h-[90vh] bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden flex flex-col outline-none"
			>
				<div className="bg-[#09090B] text-white px-6 py-4 flex items-center justify-between border-b border-zinc-800">
					<h1 className="text-lg font-semibold">Order Summary</h1>
					<button
						type="button"
						onClick={() => setModalIsOpen(false)}
						className="text-sm text-[#D4D4D8] hover:text-white px-2 py-1 rounded transition-colors"
					>
						Close
					</button>
				</div>

				<div className="bg-[#FAFAFA] border-b border-[#E4E4E7] px-6 py-3 flex items-center justify-between text-sm">
					<div className="flex items-center gap-2">
						<span className="text-[#52525B]">Total:</span>
						<span className="font-bold text-[#111111]">
							{getFormattedPrice(getCartTotal(props.cart))}
						</span>
					</div>
					<div className="flex items-center gap-2">
						<span className="text-[#52525B]">Items:</span>
						<span className="font-bold text-[#111111]">{props.cart.length}</span>
					</div>
				</div>

				<div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
					<div className="flex flex-col gap-1.5">
						<label className="font-medium text-[#111111]">First Name</label>
						<input
							value={firstName}
							onChange={(e) => setFirstName(e.target.value)}
							placeholder="John"
							className={inputClass}
						/>
					</div>

					<div className="flex flex-col gap-1.5">
						<label className="font-medium text-[#111111]">Last Name</label>
						<input
							value={lastName}
							onChange={(e) => setLastName(e.target.value)}
							placeholder="Doe"
							className={inputClass}
						/>
					</div>

					<div className="sm:col-span-2 flex flex-col gap-1.5">
						<label className="font-medium text-[#111111]">Address Line 1</label>
						<input
							value={addressLine1}
							onChange={(e) => setAddressLine1(e.target.value)}
							placeholder="123 Main St"
							className={inputClass}
						/>
					</div>

					<div className="sm:col-span-2 flex flex-col gap-1.5">
						<label className="font-medium text-[#111111]">Address Line 2</label>
						<input
							value={addressLine2}
							onChange={(e) => setAddressLine2(e.target.value)}
							placeholder="Apt 4B"
							className={inputClass}
						/>
					</div>

					<div className="flex flex-col gap-1.5">
						<label className="font-medium text-[#111111]">City</label>
						<input
							value={city}
							onChange={(e) => setCity(e.target.value)}
							placeholder="Colombo"
							className={inputClass}
						/>
					</div>

					<div className="flex flex-col gap-1.5">
						<label className="font-medium text-[#111111]">Postal Code</label>
						<input
							value={postalCode}
							onChange={(e) => setPostalCode(e.target.value)}
							placeholder="12345"
							className={inputClass}
						/>
					</div>

					<div className="flex flex-col gap-1.5">
						<label className="font-medium text-[#111111]">Phone</label>
						<input
							value={phoneNumber}
							onChange={(e) => setPhoneNumber(e.target.value)}
							placeholder="+94 123 456 789"
							className={inputClass}
						/>
					</div>

					<div className="flex flex-col gap-1.5">
						<label className="font-medium text-[#111111]">Secondary Phone</label>
						<input
							value={secondaryPhoneNumber}
							onChange={(e) => setSecondaryPhoneNumber(e.target.value)}
							placeholder="+94 987 654 321"
							className={inputClass}
						/>
					</div>

					<div className="sm:col-span-2 flex flex-col gap-1.5">
						<label className="font-medium text-[#111111]">Special Notes</label>
						<textarea
							value={specialNotes}
							onChange={(e) => setSpecialNotes(e.target.value)}
							placeholder="Any special instructions for delivery..."
							className="w-full h-24 bg-white border border-[#E4E4E7] rounded-lg p-3 text-sm text-[#111111] placeholder:text-zinc-400 focus:outline-none focus:border-[#09090B] focus:ring-2 focus:ring-[#09090B]/15 transition resize-none"
						/>
					</div>
				</div>

				<div className="bg-[#FAFAFA] border-t border-[#E4E4E7] px-6 py-4 flex items-center justify-end gap-3">
					<button
						type="button"
						onClick={() => setModalIsOpen(false)}
						className="px-5 h-10 bg-white text-[#111111] border border-[#E4E4E7] hover:border-[#09090B] rounded-lg text-sm font-semibold transition-colors"
					>
						Cancel
					</button>
					<button
						type="button"
						onClick={handleConfirmOrder}
						className="px-5 h-10 bg-[#09090B] hover:bg-[#27272A] text-white rounded-lg text-sm font-semibold transition-colors"
					>
						Confirm Order
					</button>
				</div>
			</Modal>
		</>
	);
}

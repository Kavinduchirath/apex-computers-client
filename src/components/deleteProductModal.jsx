import { useState } from "react";
import { CiTrash } from "react-icons/ci";
import api from "../lib/api";
import toast from "react-hot-toast";

export default function DeleteProductModal(props) {
	const [showModal, setShowModal] = useState(false);
	const refresh = props.refresh;
	const product = props.product;

	async function handleDelete() {
		const token = localStorage.getItem("token");

		try {
			await api.delete(`/products/${product.productId}`, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			toast.success("Product deleted successfully");
			refresh();
		} catch (error) {
			console.log(error);
		} finally {
			setShowModal(false);
		}
	}

	return (
		<>
			<button
				type="button"
				aria-label={`Delete ${product.name}`}
				onClick={() => setShowModal(true)}
				className="p-2 rounded-lg text-[#52525B] hover:text-[#111111] hover:bg-[#FAFAFA] border border-transparent hover:border-[#E4E4E7] transition-colors"
			>
				<CiTrash className="text-lg" />
			</button>

			{showModal && (
				<div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex justify-center items-center p-4">
					<div className="w-full max-w-md bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden flex flex-col">
						<div className="w-full bg-[#09090B] text-white px-5 py-3.5 flex items-center justify-between border-b border-zinc-800">
							<h1 className="text-base font-semibold">Delete Confirmation</h1>
							<button
								type="button"
								onClick={() => setShowModal(false)}
								className="text-sm text-[#D4D4D8] hover:text-white px-2 py-0.5 rounded transition-colors"
							>
								Close
							</button>
						</div>

						<div className="p-6">
							<p className="text-sm text-[#111111] leading-relaxed">
								Are you sure you want to delete this product with ID{" "}
								<span className="font-semibold">{product.productId}</span>?
							</p>

							<div className="flex justify-end gap-3 mt-6">
								<button
									type="button"
									className="px-4 py-2 bg-white text-[#111111] border border-[#E4E4E7] hover:border-[#09090B] rounded-lg text-sm font-semibold transition-colors"
									onClick={() => setShowModal(false)}
								>
									Cancel
								</button>
								<button
									type="button"
									onClick={handleDelete}
									className="px-5 py-2 bg-[#09090B] hover:bg-[#27272A] text-white rounded-lg text-sm font-semibold transition-colors"
								>
									Confirm
								</button>
							</div>
						</div>
					</div>
				</div>
			)}
		</>
	);
}

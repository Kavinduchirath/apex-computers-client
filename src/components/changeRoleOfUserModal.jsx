import { useState } from "react";
import toast from "react-hot-toast";
import { GoShieldCheck, GoShieldSlash } from "react-icons/go";
import Modal from "react-modal";
import api from "../lib/api";

export default function ChangeRoleOfUserModal(props) {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const user = props.user;
	const refresh = props.refresh;

	async function changeUserRole() {
		const token = localStorage.getItem("token");
		try {
			await api.put(
				"/users/role",
				{
					email: user.email,
					isAdmin: !user.isAdmin,
				},
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);

			toast.success("User role changed successfully");
			refresh();
			setIsModalOpen(false);
		} catch (err) {
			console.log(err);
			toast.error("Failed to change user role");
			setIsModalOpen(false);
		}
	}

	return (
		<>
			<button
				type="button"
				aria-label={`Change role for ${user.email}`}
				onClick={() => setIsModalOpen(true)}
				className="p-2 rounded-lg text-[#52525B] hover:text-[#111111] hover:bg-[#FAFAFA] border border-transparent hover:border-[#E4E4E7] transition-colors"
			>
				{user.isAdmin ? (
					<GoShieldSlash className="text-lg" />
				) : (
					<GoShieldCheck className="text-lg" />
				)}
			</button>

			<Modal
				isOpen={isModalOpen}
				onRequestClose={() => setIsModalOpen(false)}
				ariaHideApp={false}
				overlayClassName="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4"
				className="w-full max-w-md bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden outline-none"
			>
				<div className="bg-[#09090B] text-white px-5 py-3.5 flex items-center justify-between border-b border-zinc-800">
					<h1 className="text-base font-semibold">Update User Role</h1>
					<button
						type="button"
						onClick={() => setIsModalOpen(false)}
						className="text-sm text-[#D4D4D8] hover:text-white px-2 py-0.5 rounded transition-colors"
					>
						Close
					</button>
				</div>

				<div className="p-6">
					<p className="text-sm text-[#111111] leading-relaxed">
						Are you sure you want to change the role of{" "}
						<span className="font-semibold">{user.email}</span> to{" "}
						<span className="font-semibold">
							{user.isAdmin ? "Customer" : "Admin"}
						</span>
						?
					</p>

					<div className="flex justify-end gap-3 mt-6">
						<button
							type="button"
							onClick={() => setIsModalOpen(false)}
							className="px-4 py-2 bg-white text-[#111111] border border-[#E4E4E7] hover:border-[#09090B] rounded-lg text-sm font-semibold transition-colors"
						>
							No
						</button>
						<button
							type="button"
							onClick={changeUserRole}
							className="px-5 py-2 bg-[#09090B] hover:bg-[#27272A] text-white rounded-lg text-sm font-semibold transition-colors"
						>
							Yes
						</button>
					</div>
				</div>
			</Modal>
		</>
	);
}

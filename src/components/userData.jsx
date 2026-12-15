import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import UserContext from "../context/userContext";
import { CiUser } from "react-icons/ci";

export default function UserData() {
	const userData = useContext(UserContext);
	const [selectedOption, setSelectedOption] = useState("name");
	const navigate = useNavigate();

	return (
		<>
			{userData.user == null ? (
				<>
					<div className="hidden lg:flex items-center gap-3 text-sm font-medium">
						<Link
							to="/login"
							className="text-[#D4D4D8] hover:text-white px-3 py-1.5 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
						>
							Login
						</Link>
						<Link
							to="/register"
							className="bg-white text-[#09090B] hover:bg-zinc-200 px-3.5 py-1.5 rounded-md font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
						>
							Register
						</Link>
					</div>
					<Link
						className="h-full flex-1 flex lg:hidden flex-col items-center justify-center gap-1 text-[#D4D4D8] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
						to="/login"
					>
						<CiUser className="text-2xl" />
						<span className="text-xs font-medium">Login</span>
					</Link>
				</>
			) : (
				<div className="flex flex-col lg:flex-row h-full flex-1 lg:flex-none lg:h-auto lg:gap-2.5 justify-center items-center">
					<img
						src={userData.user.image || "/images/default-profile.png"}
						alt="Avatar"
						className="w-7 h-7 lg:w-9 lg:h-9 rounded-full object-cover border border-zinc-700 bg-zinc-900"
					/>
					<select
						aria-label="User account menu"
						value={selectedOption}
						onChange={(e) => {
							const value = e.target.value;
							setSelectedOption("name");
							if (value === "settings") {
								navigate("/settings");
							} else if (value === "my-orders") {
								navigate("/my-orders");
							} else if (value === "logout") {
								localStorage.removeItem("token");
								userData.setUser(null);
								navigate("/login");
							}
						}}
						className="bg-transparent lg:bg-zinc-900 text-[#D4D4D8] lg:text-white lg:border lg:border-zinc-800 lg:px-2.5 lg:py-1.5 rounded-md text-xs lg:text-sm font-medium max-w-[76px] lg:max-w-[160px] truncate cursor-pointer focus:outline-none focus:ring-2 focus:ring-white"
					>
						<option value="name" className="bg-white text-[#111111]">
							{userData.user.firstName} {userData.user.lastName}
						</option>
						<option value="settings" className="bg-white text-[#111111]">
							Settings
						</option>
						<option value="my-orders" className="bg-white text-[#111111]">
							My Orders
						</option>
						<option value="logout" className="bg-white text-[#111111]">
							Logout
						</option>
					</select>
				</div>
			)}
		</>
	);
}

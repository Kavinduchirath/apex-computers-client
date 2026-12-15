import { useContext, useState } from "react";
import UserContext from "../context/userContext";
import uploadMedia from "../lib/uploadMedia";
import api from "../lib/api";
import LoadingAnimation from "../components/loadingAnimation";
import toast from "react-hot-toast";

export default function SettingsPage() {
	const userInfo = useContext(UserContext);

	const [firstName, setFirstName] = useState(userInfo.user?.firstName || "");
	const [lastName, setLastName] = useState(userInfo.user?.lastName || "");
	const [image, setImage] = useState(null);

	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");

	const [isLoading, setIsLoading] = useState(false);

	async function handleProfileUpdate() {
		const token = localStorage.getItem("token");

		if (token != null) {
			try {
				setIsLoading(true);

				const data = {
					firstName: firstName,
					lastName: lastName,
					image: userInfo.user?.image,
				};

				if (image != null) {
					data.image = await uploadMedia(image);
				}

				await api.put("/users/update", data, {
					headers: {
						Authorization: `Bearer ${token}`,
					},
				});

				window.location.reload();
			} catch (err) {
				console.log(err);
				toast.error("Failed to update profile");
				setIsLoading(false);
			}
		}
	}

	async function handlePasswordUpdate() {
		const token = localStorage.getItem("token");

		if (token != null) {
			if (password != confirmPassword) {
				toast.error("Passwords do not match");
				return;
			}

			try {
				setIsLoading(true);

				const data = {
					password: password,
				};

				await api.put("/users/password", data, {
					headers: {
						Authorization: `Bearer ${token}`,
					},
				});

				localStorage.removeItem("token");
				userInfo.setUser(null);
				toast.success("Password updated successfully. Please login again.");
				window.location.href = "/login";
			} catch (err) {
				console.log(err);
				toast.error("Failed to update password");
				setIsLoading(false);
			}
		}
	}

	const inputClass =
		"w-full h-11 bg-white border border-[#E4E4E7] rounded-lg px-3.5 text-sm text-[#111111] focus:outline-none focus:border-[#09090B] focus:ring-2 focus:ring-[#09090B]/15 transition";

	return (
		<div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
			<div className="pb-6 border-b border-[#E4E4E7]">
				<span className="text-xs font-semibold uppercase tracking-widest text-[#52525B]">
					Account
				</span>
				<h1 className="text-3xl font-bold tracking-tight text-[#111111] mt-1">
					Settings
				</h1>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
				<div className="bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
					<div className="flex flex-col gap-4">
						<div>
							<h2 className="text-xl font-semibold text-[#111111]">Update Profile</h2>
							<p className="text-sm text-[#52525B] mt-1">
								Keep your name and profile avatar up to date.
							</p>
						</div>

						<div className="flex flex-col gap-1.5">
							<label className="text-sm font-medium text-[#111111]">First Name</label>
							<input
								type="text"
								value={firstName}
								onChange={(e) => setFirstName(e.target.value)}
								className={inputClass}
							/>
						</div>

						<div className="flex flex-col gap-1.5">
							<label className="text-sm font-medium text-[#111111]">Last Name</label>
							<input
								type="text"
								value={lastName}
								onChange={(e) => setLastName(e.target.value)}
								className={inputClass}
							/>
						</div>

						<div className="flex flex-col gap-1.5">
							<label className="text-sm font-medium text-[#111111]">Profile Image</label>
							<input
								type="file"
								onChange={(e) => setImage(e.target.files[0])}
								className="w-full bg-white border border-[#E4E4E7] rounded-lg p-2 text-sm text-[#52525B] file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border file:border-[#E4E4E7] file:text-xs file:font-semibold file:bg-[#FAFAFA] file:text-[#111111] hover:file:bg-zinc-100 cursor-pointer"
							/>
						</div>
					</div>

					<button
						className="w-full h-11 bg-[#09090B] hover:bg-[#27272A] text-white text-sm font-semibold rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
						onClick={handleProfileUpdate}
					>
						Update Profile
					</button>
				</div>

				<div className="bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
					<div className="flex flex-col gap-4">
						<div>
							<h2 className="text-xl font-semibold text-[#111111]">Change Password</h2>
							<p className="text-sm text-[#52525B] mt-1">
								Choose a strong password to protect your account.
							</p>
						</div>

						<div className="flex flex-col gap-1.5">
							<label className="text-sm font-medium text-[#111111]">New Password</label>
							<input
								type="password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								className={inputClass}
							/>
						</div>

						<div className="flex flex-col gap-1.5">
							<label className="text-sm font-medium text-[#111111]">
								Confirm Password
							</label>
							<input
								type="password"
								value={confirmPassword}
								onChange={(e) => setConfirmPassword(e.target.value)}
								className={inputClass}
							/>
						</div>
					</div>

					<button
						className="w-full h-11 bg-[#09090B] hover:bg-[#27272A] text-white text-sm font-semibold rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
						onClick={handlePasswordUpdate}
					>
						Change Password
					</button>
				</div>
			</div>

			{isLoading && <LoadingAnimation />}
		</div>
	);
}

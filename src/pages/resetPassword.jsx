import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LoadingAnimation from "../components/loadingAnimation";
import toast from "react-hot-toast";
import api from "../lib/api";

export default function ResetPasswordPage() {
	const [email, setEmail] = useState("");
	const [otp, setOtp] = useState("");
	const [newPassword, setNewPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [isOtpSent, setIsOtpSent] = useState(false);
	const navigate = useNavigate();

	async function handleOTPRequest(e) {
		if (e) e.preventDefault();
		setIsLoading(true);
		try {
			await api.post("/users/otp", { email: email });
			setIsOtpSent(true);
		} catch (err) {
			console.log(err);
			toast.error("Something went wrong");
		}
		setIsLoading(false);
	}

	async function handlePasswordReset(e) {
		if (e) e.preventDefault();
		setIsLoading(true);
		try {
			if (newPassword !== confirmPassword) {
				toast.error("Passwords do not match");
				setIsLoading(false);
				return;
			}

			await api.post("/users/reset-password", {
				email: email,
				otp: otp,
				newPassword: newPassword,
			});
			navigate("/login");
			toast.success("Password reset successful");
		} catch (err) {
			console.log(err);
			toast.error("Something went wrong");
		}
		setIsLoading(false);
	}

	return (
		<div className="min-h-screen w-full bg-[url('/login-background-image.jpg')] bg-cover bg-center relative flex justify-center items-center p-4">
			<div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

			{isOtpSent ? (
				<form
					onSubmit={handlePasswordReset}
					className="relative z-10 w-full max-w-[420px] bg-white border border-[#E4E4E7] rounded-2xl p-8 flex flex-col gap-4"
				>
					<div className="flex flex-col items-center text-center gap-2">
						<Link to="/" className="rounded-lg overflow-hidden bg-[#09090B] p-1">
							<img
								src="/logo-image.jpg"
								alt="Isuri Computers Logo"
								className="h-12 w-auto object-contain rounded-md"
							/>
						</Link>
						<h1 className="text-2xl font-bold text-[#111111] mt-1">Reset Password</h1>
						<p className="text-sm text-[#52525B]">{email}</p>
					</div>

					<div className="flex flex-col gap-1.5">
						<label htmlFor="otp" className="text-sm font-medium text-[#111111]">
							OTP
						</label>
						<input
							type="text"
							name="otp"
							id="otp"
							placeholder="Enter OTP"
							className="w-full h-11 bg-white border border-[#E4E4E7] rounded-lg px-3.5 text-sm text-[#111111] placeholder:text-zinc-400 focus:outline-none focus:border-[#09090B] focus:ring-2 focus:ring-[#09090B]/15 transition"
							value={otp}
							onChange={(e) => setOtp(e.target.value)}
						/>
					</div>

					<div className="flex flex-col gap-1.5">
						<label htmlFor="newPassword" className="text-sm font-medium text-[#111111]">
							New Password
						</label>
						<input
							type="password"
							name="newPassword"
							id="newPassword"
							placeholder="Enter new password"
							className="w-full h-11 bg-white border border-[#E4E4E7] rounded-lg px-3.5 text-sm text-[#111111] placeholder:text-zinc-400 focus:outline-none focus:border-[#09090B] focus:ring-2 focus:ring-[#09090B]/15 transition"
							value={newPassword}
							onChange={(e) => setNewPassword(e.target.value)}
						/>
					</div>

					<div className="flex flex-col gap-1.5">
						<label htmlFor="confirmPassword" className="text-sm font-medium text-[#111111]">
							Confirm Password
						</label>
						<input
							type="password"
							name="confirmPassword"
							id="confirmPassword"
							placeholder="Confirm new password"
							className="w-full h-11 bg-white border border-[#E4E4E7] rounded-lg px-3.5 text-sm text-[#111111] placeholder:text-zinc-400 focus:outline-none focus:border-[#09090B] focus:ring-2 focus:ring-[#09090B]/15 transition"
							value={confirmPassword}
							onChange={(e) => setConfirmPassword(e.target.value)}
						/>
					</div>

					<button
						type="submit"
						className="w-full h-11 bg-[#09090B] hover:bg-[#27272A] text-white rounded-lg text-sm font-semibold mt-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
					>
						Reset Password
					</button>

					<Link
						to="/login"
						className="text-center text-sm font-medium text-[#52525B] hover:text-[#111111] underline underline-offset-4"
					>
						Back to Login
					</Link>
				</form>
			) : (
				<form
					onSubmit={handleOTPRequest}
					className="relative z-10 w-full max-w-[420px] bg-white border border-[#E4E4E7] rounded-2xl p-8 flex flex-col gap-5"
				>
					<div className="flex flex-col items-center text-center gap-2">
						<Link to="/" className="rounded-lg overflow-hidden bg-[#09090B] p-1">
							<img
								src="/logo-image.jpg"
								alt="Isuri Computers Logo"
								className="h-12 w-auto object-contain rounded-md"
							/>
						</Link>
						<h1 className="text-2xl font-bold text-[#111111] mt-1">Reset Password</h1>
						<p className="text-sm text-[#52525B]">
							Enter your email address to receive a verification code
						</p>
					</div>

					<div className="flex flex-col gap-1.5">
						<label htmlFor="email" className="text-sm font-medium text-[#111111]">
							Email
						</label>
						<input
							type="email"
							name="email"
							id="email"
							placeholder="Enter your email"
							className="w-full h-11 bg-white border border-[#E4E4E7] rounded-lg px-3.5 text-sm text-[#111111] placeholder:text-zinc-400 focus:outline-none focus:border-[#09090B] focus:ring-2 focus:ring-[#09090B]/15 transition"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
						/>
					</div>

					<button
						type="submit"
						className="w-full h-11 bg-[#09090B] hover:bg-[#27272A] text-white rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
					>
						Send Reset Code
					</button>

					<Link
						to="/login"
						className="text-center text-sm font-medium text-[#52525B] hover:text-[#111111] underline underline-offset-4"
					>
						Back to Login
					</Link>
				</form>
			)}

			{isLoading && <LoadingAnimation />}
		</div>
	);
}

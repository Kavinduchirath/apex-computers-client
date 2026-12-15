import { useState } from "react";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import api from "../lib/api";

export default function RegisterPage() {
	const [email, setEmail] = useState("");
	const [firstName, setFirstName] = useState("");
	const [lastName, setLastName] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const navigate = useNavigate();

	function handleRegister(e) {
		if (e) e.preventDefault();

		if (password !== confirmPassword) {
			toast.error("Passwords do not match");
			return;
		}

		api
			.post("/users/", {
				email: email,
				firstName: firstName,
				lastName: lastName,
				password: password,
			})
			.then(() => {
				toast.success("Registration successful");
				navigate("/login");
			})
			.catch((err) => {
				console.log(err);
				toast.error("Registration failed");
			});
	}

	return (
		<div className="min-h-screen w-full bg-[url('/login-background-image.jpg')] bg-cover bg-center relative flex justify-center items-center p-4">
			<div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

			<form
				onSubmit={handleRegister}
				className="relative z-10 w-full max-w-[460px] bg-white border border-[#E4E4E7] rounded-2xl p-8 flex flex-col gap-4"
			>
				<div className="flex flex-col items-center text-center gap-3 mb-1">
					<Link to="/" className="rounded-lg overflow-hidden bg-[#09090B] p-1">
						<img
							src="/logo-image.jpg"
							alt="Isuri Computers Logo"
							className="h-14 w-auto object-contain rounded-md"
						/>
					</Link>
					<div>
						<h1 className="text-2xl font-bold tracking-tight text-[#111111]">
							Create an account
						</h1>
						<p className="text-sm text-[#52525B] mt-1">
							Register to start shopping and tracking orders
						</p>
					</div>
				</div>

				<div className="flex flex-col gap-1.5">
					<label htmlFor="register-email" className="text-sm font-medium text-[#111111]">
						Email
					</label>
					<input
						id="register-email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						type="email"
						className="w-full h-11 rounded-lg bg-white border border-[#E4E4E7] focus:border-[#09090B] focus:ring-2 focus:ring-[#09090B]/15 outline-none px-3.5 text-sm text-[#111111] placeholder:text-zinc-400 transition"
						placeholder="user@gmail.com"
					/>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
					<div className="flex flex-col gap-1.5">
						<label htmlFor="register-first-name" className="text-sm font-medium text-[#111111]">
							First Name
						</label>
						<input
							id="register-first-name"
							value={firstName}
							onChange={(e) => setFirstName(e.target.value)}
							type="text"
							className="w-full h-11 rounded-lg bg-white border border-[#E4E4E7] focus:border-[#09090B] focus:ring-2 focus:ring-[#09090B]/15 outline-none px-3.5 text-sm text-[#111111] placeholder:text-zinc-400 transition"
							placeholder="John"
						/>
					</div>
					<div className="flex flex-col gap-1.5">
						<label htmlFor="register-last-name" className="text-sm font-medium text-[#111111]">
							Last Name
						</label>
						<input
							id="register-last-name"
							value={lastName}
							onChange={(e) => setLastName(e.target.value)}
							type="text"
							className="w-full h-11 rounded-lg bg-white border border-[#E4E4E7] focus:border-[#09090B] focus:ring-2 focus:ring-[#09090B]/15 outline-none px-3.5 text-sm text-[#111111] placeholder:text-zinc-400 transition"
							placeholder="Doe"
						/>
					</div>
				</div>

				<div className="flex flex-col gap-1.5">
					<label htmlFor="register-password" className="text-sm font-medium text-[#111111]">
						Password
					</label>
					<input
						id="register-password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						type="password"
						className="w-full h-11 rounded-lg bg-white border border-[#E4E4E7] focus:border-[#09090B] focus:ring-2 focus:ring-[#09090B]/15 outline-none px-3.5 text-sm text-[#111111] placeholder:text-zinc-400 transition"
						placeholder="••••••••"
					/>
				</div>

				<div className="flex flex-col gap-1.5">
					<label htmlFor="register-confirm-password" className="text-sm font-medium text-[#111111]">
						Confirm Password
					</label>
					<input
						id="register-confirm-password"
						value={confirmPassword}
						onChange={(e) => setConfirmPassword(e.target.value)}
						type="password"
						className="w-full h-11 rounded-lg bg-white border border-[#E4E4E7] focus:border-[#09090B] focus:ring-2 focus:ring-[#09090B]/15 outline-none px-3.5 text-sm text-[#111111] placeholder:text-zinc-400 transition"
						placeholder="••••••••"
					/>
				</div>

				<button
					type="submit"
					className="w-full h-11 bg-[#09090B] hover:bg-[#27272A] text-white rounded-lg text-sm font-semibold mt-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
				>
					Register
				</button>

				<button
					type="button"
					className="w-full h-11 bg-white hover:bg-[#FAFAFA] text-[#111111] border border-[#E4E4E7] hover:border-[#09090B] rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
				>
					<FcGoogle className="text-lg" />
					Register with Google
				</button>

				<p className="text-center text-sm text-[#52525B] mt-1">
					Already have an account?{" "}
					<Link
						to="/login"
						className="text-[#111111] font-semibold underline underline-offset-4 hover:text-[#52525B]"
					>
						Login here
					</Link>
				</p>
			</form>
		</div>
	);
}

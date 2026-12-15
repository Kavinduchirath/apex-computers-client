import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import api from "../lib/api";
import { useGoogleLogin } from "@react-oauth/google";
import UserContext from "../context/userContext";

export default function LoginPage() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const userData = useContext(UserContext);
	const navigate = useNavigate();

	const googleLogin = useGoogleLogin({
		onSuccess: (response) => {
			api
				.post("/users/google", {
					accessToken: response.access_token,
				})
				.then((res) => {
					toast.success("Login successful");
					localStorage.setItem("token", res.data.token);
					userData.setUser(res.data.user);

					if (res.data.isAdmin) {
						navigate("/admin");
					} else {
						navigate("/");
					}
				})
				.catch((err) => {
					console.log(err);
					toast.error("Google Login failed");
				});
		},
		onError: (error) => {
			console.log(error);
			toast.error("Google Login failed");
		},
	});

	function handleLogin(e) {
		if (e) e.preventDefault();

		api.post("/users/login", {
				email: email,
				password: password,
			})
			.then((res) => {
				toast.success("Login successful");
				localStorage.setItem("token", res.data.token);
				userData.setUser(res.data.user);

				if (res.data.isAdmin) {
					navigate("/admin", { replace: true });
				} else {
					navigate("/");
				}
			})
			.catch((err) => {
				console.log(err);
				toast.error("Login failed");
			});
	}

	return (
		<div className="min-h-screen w-full bg-[url('/login-background-image.jpg')] bg-cover bg-center relative flex justify-center items-center p-4">
			<div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

			<form
				onSubmit={handleLogin}
				className="relative z-10 w-full max-w-[440px] bg-white border border-[#E4E4E7] rounded-2xl p-8 flex flex-col gap-5"
			>
				<div className="flex flex-col items-center text-center gap-3">
					<Link to="/" className="rounded-lg overflow-hidden bg-[#09090B] p-1">
						<img
							src="/logo-image.jpg"
							alt="Isuri Computers Logo"
							className="h-14 w-auto object-contain rounded-md"
						/>
					</Link>
					<div>
						<h1 className="text-2xl font-bold tracking-tight text-[#111111]">
							Welcome back
						</h1>
						<p className="text-sm text-[#52525B] mt-1">
							Sign in to your account to continue
						</p>
					</div>
				</div>

				<div className="flex flex-col gap-1.5">
					<label htmlFor="login-email" className="text-sm font-medium text-[#111111]">
						Email
					</label>
					<input
						id="login-email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						type="email"
						className="w-full h-11 rounded-lg bg-white border border-[#E4E4E7] focus:border-[#09090B] focus:ring-2 focus:ring-[#09090B]/15 outline-none px-3.5 text-sm text-[#111111] placeholder:text-zinc-400 transition"
						placeholder="user@gmail.com"
					/>
				</div>

				<div className="flex flex-col gap-1.5">
					<div className="flex items-center justify-between">
						<label htmlFor="login-password" className="text-sm font-medium text-[#111111]">
							Password
						</label>
						<Link
							to="/reset-password"
							className="text-xs font-medium text-[#52525B] hover:text-[#111111] underline underline-offset-4 transition-colors"
						>
							Forgot password?
						</Link>
					</div>
					<input
						id="login-password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						type="password"
						className="w-full h-11 rounded-lg bg-white border border-[#E4E4E7] focus:border-[#09090B] focus:ring-2 focus:ring-[#09090B]/15 outline-none px-3.5 text-sm text-[#111111] placeholder:text-zinc-400 transition"
						placeholder="••••••••"
					/>
				</div>

				<button
					type="submit"
					className="w-full h-11 bg-[#09090B] hover:bg-[#27272A] text-white rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
				>
					Login
				</button>

				<div className="relative flex items-center py-1">
					<div className="flex-grow border-t border-[#E4E4E7]" />
					<span className="mx-3 text-xs uppercase tracking-wider text-[#52525B]">or</span>
					<div className="flex-grow border-t border-[#E4E4E7]" />
				</div>

				<button
					type="button"
					onClick={() => googleLogin()}
					className="w-full h-11 bg-white hover:bg-[#FAFAFA] text-[#111111] border border-[#E4E4E7] hover:border-[#09090B] rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
				>
					<FcGoogle className="text-lg" />
					Login with Google
				</button>

				<p className="text-center text-sm text-[#52525B]">
					Do not have an account?{" "}
					<Link
						to="/register"
						className="text-[#111111] font-semibold underline underline-offset-4 hover:text-[#52525B]"
					>
						Register here
					</Link>
				</p>
			</form>
		</div>
	);
}

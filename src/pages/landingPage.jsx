import { Link } from "react-router-dom";

export default function LandingPage() {
	return (
		<div className="w-full min-h-[calc(100vh-72px)] bg-[#09090B] flex items-center justify-center relative overflow-hidden">
			<video
				src="/720p.mp4"
				autoPlay
				loop
				muted
				playsInline
				className="w-full h-full object-cover absolute inset-0 z-0 opacity-60 grayscale"
			/>
			<div className="w-full h-full absolute inset-0 z-10 bg-gradient-to-b from-black/70 via-black/55 to-[#09090B]/90 flex flex-col justify-center items-center text-center px-6 gap-5">
				<span className="px-3.5 py-1 rounded-full border border-white/20 bg-black/40 text-xs font-medium uppercase tracking-widest text-[#D4D4D8]">
					Precision Computing &amp; Hardware
				</span>
				<h1 className="text-4xl sm:text-5xl lg:text-6xl text-white font-bold tracking-tight max-w-3xl">
					Welcome to Apex Computers
				</h1>
				<p className="text-[#D4D4D8] text-base sm:text-lg lg:text-xl max-w-xl leading-relaxed">
					Your one-stop shop for all your computer needs
				</p>
				<div className="flex flex-wrap items-center justify-center gap-3 mt-2">
					<Link
						to="/products"
						className="bg-white text-[#09090B] hover:bg-zinc-200 px-6 py-3 rounded-lg text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
					>
						Shop Now
					</Link>
					<Link
						to="/about"
						className="bg-transparent text-white border border-white/30 hover:border-white hover:bg-white/10 px-6 py-3 rounded-lg text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
					>
						Learn More
					</Link>
				</div>
			</div>
		</div>
	);
}

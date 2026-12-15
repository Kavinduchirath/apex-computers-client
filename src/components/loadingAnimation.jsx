export default function LoadingAnimation() {
	return (
		<div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex justify-center items-center">
			<div className="bg-white border border-[#E4E4E7] rounded-2xl p-6 flex flex-col items-center gap-3">
				<div className="w-12 h-12 border-4 border-[#E4E4E7] border-t-[#09090B] rounded-full animate-spin" />
				<span className="text-xs font-medium uppercase tracking-widest text-[#52525B]">
					Loading
				</span>
			</div>
		</div>
	);
}

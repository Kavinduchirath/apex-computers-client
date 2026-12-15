import { useState } from "react";

export default function ImageSlideShow(props) {
	const images = props.images || [];
	const [activeImageIndex, setActiveImageIndex] = useState(0);

	return (
		<div className="w-full max-w-[520px] flex flex-col gap-4">
			<div className="w-full aspect-square bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden flex items-center justify-center p-6">
				{images[activeImageIndex] && (
					<img
						src={images[activeImageIndex]}
						alt="Selected product view"
						className="w-full h-full object-contain"
					/>
				)}
			</div>

			<div className="w-full flex flex-wrap justify-center items-center gap-2.5">
				{images.map((image, index) => (
					<button
						key={index}
						type="button"
						onClick={() => setActiveImageIndex(index)}
						className={`w-18 h-18 rounded-lg bg-white p-1.5 overflow-hidden transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] ${
							index === activeImageIndex
								? "border-2 border-[#09090B]"
								: "border border-[#E4E4E7] hover:border-zinc-400"
						}`}
					>
						<img
							src={image}
							alt={`Product thumbnail ${index + 1}`}
							className="w-full h-full object-contain"
						/>
					</button>
				))}
			</div>
		</div>
	);
}

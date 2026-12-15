import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import uploadMedia from "../../lib/uploadMedia";
import { CiCircleInfo } from "react-icons/ci";
import api from "../../lib/api";
import LoadingAnimation from "../../components/loadingAnimation";

export default function AddProductForm() {
	const [productId, setProductId] = useState("");
	const [name, setName] = useState("");
	const [altNames, setAltNames] = useState("");
	const [description, setDescription] = useState("");
	const [images, setImages] = useState([]);
	const [price, setPrice] = useState("");
	const [labelledPrice, setLabelledPrice] = useState("");
	const [stock, setStock] = useState("");
	const [isAvailable, setIsAvailable] = useState(true);
	const [category, setCategory] = useState("Laptop");
	const [brand, setBrand] = useState("");
	const [model, setModel] = useState("");
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	async function handleSave() {
		setLoading(true);
		const token = localStorage.getItem("token");
		if (token == null) {
			toast.error("You are not logged in");
			navigate("/login");
			return;
		}

		const productData = {
			productId: productId,
			name: name,
			altNames: [],
			description: description,
			images: [],
			price: price,
			labelledPrice: labelledPrice,
			stock: stock,
			isAvailable: isAvailable,
			category: category,
			brand: brand,
			model: model,
		};

		try {
			const imageUploadPromises = [];
			for (let i = 0; i < images.length; i++) {
				imageUploadPromises[i] = uploadMedia(images[i]);
			}

			productData.images = await Promise.all(imageUploadPromises);
			productData.altNames = altNames.split(",");

			await api.post("/products", productData, {
				headers: {
					Authorization: "Bearer " + token,
				},
			});

			toast.success("Product added successfully");
			navigate("/admin/products");
		} catch (err) {
			console.log(err);
			toast.error("Failed to add product");
			setLoading(false);
		}
	}

	const inputClass =
		"w-full h-11 bg-white border border-[#E4E4E7] rounded-lg px-3.5 text-sm text-[#111111] focus:outline-none focus:border-[#09090B] focus:ring-2 focus:ring-[#09090B]/15 transition";

	return (
		<div className="w-full p-6 lg:p-8 flex flex-col gap-6">
			{loading && <LoadingAnimation />}

			<div className="w-full bg-white border border-[#E4E4E7] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
				<div>
					<span className="text-xs font-semibold uppercase tracking-widest text-[#52525B]">
						Inventory
					</span>
					<h1 className="text-2xl font-bold text-[#111111] mt-0.5">Add Product</h1>
				</div>

				<div className="flex items-center gap-3">
					<Link
						to="/admin/products"
						className="px-4 py-2 bg-white text-[#111111] border border-[#E4E4E7] hover:border-[#09090B] rounded-lg text-sm font-semibold transition-colors"
					>
						Cancel
					</Link>
					<button
						className="px-5 py-2 bg-[#09090B] hover:bg-[#27272A] text-white rounded-lg text-sm font-semibold transition-colors"
						onClick={handleSave}
					>
						Save
					</button>
				</div>
			</div>

			<div className="bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
				<div className="flex flex-col gap-1.5">
					<label className="text-sm font-medium text-[#111111]">Product ID</label>
					<input
						type="text"
						value={productId}
						onChange={(e) => setProductId(e.target.value)}
						className={inputClass}
					/>
				</div>

				<div className="lg:col-span-2 flex flex-col gap-1.5">
					<label className="text-sm font-medium text-[#111111]">Product Name</label>
					<input
						type="text"
						value={name}
						onChange={(e) => setName(e.target.value)}
						className={inputClass}
					/>
				</div>

				<div className="flex flex-col gap-1.5">
					<label className="text-sm font-medium text-[#111111] flex items-center gap-1.5">
						<span>Alternative Names</span>
						<span className="relative inline-flex items-center text-[#52525B] tooltip cursor-help">
							<CiCircleInfo />
							<span className="tooltip-text absolute left-5 top-0 bg-[#09090B] text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
								Comma-separated
							</span>
						</span>
					</label>
					<input
						type="text"
						value={altNames}
						onChange={(e) => setAltNames(e.target.value)}
						className={inputClass}
					/>
				</div>

				<div className="md:col-span-2 lg:col-span-4 flex flex-col gap-1.5">
					<label className="text-sm font-medium text-[#111111]">Description</label>
					<textarea
						value={description}
						onChange={(e) => setDescription(e.target.value)}
						className="w-full h-28 bg-white border border-[#E4E4E7] rounded-lg p-3.5 text-sm text-[#111111] focus:outline-none focus:border-[#09090B] focus:ring-2 focus:ring-[#09090B]/15 transition resize-none"
					/>
				</div>

				<div className="md:col-span-2 flex flex-col gap-1.5">
					<label className="text-sm font-medium text-[#111111]">Images</label>
					<input
						type="file"
						multiple={true}
						onChange={(e) => setImages(e.target.files)}
						className="w-full bg-white border border-[#E4E4E7] rounded-lg p-2 text-sm text-[#52525B] file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border file:border-[#E4E4E7] file:text-xs file:font-semibold file:bg-[#FAFAFA] file:text-[#111111] hover:file:bg-zinc-100 cursor-pointer"
					/>
				</div>

				<div className="flex flex-col gap-1.5">
					<label className="text-sm font-medium text-[#111111]">Price</label>
					<input
						type="number"
						value={price}
						onChange={(e) => setPrice(e.target.value)}
						className={inputClass}
					/>
				</div>

				<div className="flex flex-col gap-1.5">
					<label className="text-sm font-medium text-[#111111]">Labelled Price</label>
					<input
						type="number"
						value={labelledPrice}
						onChange={(e) => setLabelledPrice(e.target.value)}
						className={inputClass}
					/>
				</div>

				<div className="flex flex-col gap-1.5">
					<label className="text-sm font-medium text-[#111111]">Stock</label>
					<input
						type="number"
						value={stock}
						onChange={(e) => setStock(e.target.value)}
						className={inputClass}
					/>
				</div>

				<div className="flex flex-col gap-1.5">
					<label className="text-sm font-medium text-[#111111]">Availability</label>
					<select
						value={isAvailable}
						onChange={(e) => setIsAvailable(e.target.value)}
						className={inputClass}
					>
						<option value={true}>Available</option>
						<option value={false}>Not Available</option>
					</select>
				</div>

				<div className="flex flex-col gap-1.5">
					<label className="text-sm font-medium text-[#111111]">Category</label>
					<select
						value={category}
						onChange={(e) => setCategory(e.target.value)}
						className={inputClass}
					>
						<option value="Laptop">Laptop</option>
						<option value="Desktop">Desktop</option>
						<option value="Monitor">Monitor</option>
						<option value="Keyboard">Keyboard</option>
						<option value="Mouse">Mouse</option>
						<option value="Graphics Card">Graphics Card</option>
						<option value="Processor">Processor</option>
						<option value="Motherboard">Motherboard</option>
						<option value="Power Supply">Power Supply</option>
						<option value="RAM">RAM</option>
					</select>
				</div>

				<div className="flex flex-col gap-1.5">
					<label className="text-sm font-medium text-[#111111]">Brand</label>
					<input
						type="text"
						value={brand}
						onChange={(e) => setBrand(e.target.value)}
						className={inputClass}
					/>
				</div>

				<div className="flex flex-col gap-1.5">
					<label className="text-sm font-medium text-[#111111]">Model</label>
					<input
						type="text"
						value={model}
						onChange={(e) => setModel(e.target.value)}
						className={inputClass}
					/>
				</div>
			</div>
		</div>
	);
}

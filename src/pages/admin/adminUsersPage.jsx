import { useEffect, useState } from "react";
import api from "../../lib/api";
import LoadingAnimation from "../../components/loadingAnimation";
import BlockUserModal from "../../components/blockUserModal";
import ChangeRoleOfUserModal from "../../components/changeRoleOfUserModal";

export default function AdminUsersPage() {
	const [users, setUsers] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [pageSize, setPageSize] = useState(3);
	const [currentPage, setCurrentPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [totalUsers, setTotalUsers] = useState(0);

	useEffect(() => {
		const token = localStorage.getItem("token");
		api
			.get("/users/" + pageSize + "/" + currentPage, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			})
			.then((response) => {
				if (isLoading) {
					setUsers(response.data.users);
					setTotalPages(response.data.totalPages);
					setTotalUsers(response.data.totalCount);
					setIsLoading(false);
				}
			})
			.catch(() => {
				setIsLoading(false);
			});
	}, [isLoading, pageSize, currentPage]);

	return (
		<div className="w-full p-6 lg:p-8 flex flex-col gap-6">
			{isLoading && <LoadingAnimation />}

			<div className="w-full bg-white border border-[#E4E4E7] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
				<div>
					<span className="text-xs font-semibold uppercase tracking-widest text-[#52525B]">
						Directory
					</span>
					<h1 className="text-2xl font-bold text-[#111111] mt-0.5">Users</h1>
				</div>

				<div className="flex items-center gap-4">
					<span className="text-sm font-medium text-[#52525B]">{totalUsers} Users</span>
					<button
						onClick={() => setIsLoading(true)}
						className="bg-[#09090B] hover:bg-[#27272A] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
					>
						Refresh
					</button>
				</div>
			</div>

			<div className="w-full bg-white border border-[#E4E4E7] rounded-xl overflow-x-auto">
				<table className="w-full text-sm text-left">
					<thead className="bg-[#09090B] text-white text-xs uppercase tracking-wider">
						<tr>
							<th className="px-4 py-3.5 font-semibold">Avatar</th>
							<th className="px-4 py-3.5 font-semibold">Email</th>
							<th className="px-4 py-3.5 font-semibold">First Name</th>
							<th className="px-4 py-3.5 font-semibold">Last Name</th>
							<th className="px-4 py-3.5 font-semibold">Role</th>
							<th className="px-4 py-3.5 font-semibold">Email Verification</th>
							<th className="px-4 py-3.5 font-semibold">Status</th>
							<th className="px-4 py-3.5 font-semibold text-right">Actions</th>
						</tr>
					</thead>

					<tbody className="divide-y divide-[#E4E4E7]">
						{users.map((item) => (
							<tr key={item.email} className="hover:bg-[#FAFAFA] transition-colors">
								<td className="px-4 py-3">
									<img
										src={item.image || "/images/default-profile.png"}
										alt={item.firstName}
										className="h-9 w-9 object-cover border border-[#E4E4E7] rounded-full bg-[#FAFAFA]"
									/>
								</td>
								<td className="px-4 py-3 font-medium text-[#111111]">{item.email}</td>
								<td className="px-4 py-3 text-[#111111]">{item.firstName}</td>
								<td className="px-4 py-3 text-[#111111]">{item.lastName}</td>
								<td className="px-4 py-3">
									<span
										className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
											item.isAdmin
												? "bg-[#09090B] text-white border-[#09090B]"
												: "bg-[#FAFAFA] text-[#52525B] border-[#E4E4E7]"
										}`}
									>
										{item.isAdmin ? "Admin" : "User"}
									</span>
								</td>
								<td className="px-4 py-3 text-[#52525B]">
									{item.isEmailVerified ? "Verified" : "Not Verified"}
								</td>
								<td className="px-4 py-3">
									<span
										className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
											item.isBlocked
												? "bg-[#FAFAFA] text-[#52525B] border-[#E4E4E7]"
												: "bg-white text-[#111111] border-[#09090B]"
										}`}
									>
										{item.isBlocked ? "Blocked" : "Active"}
									</span>
								</td>
								<td className="px-4 py-3 text-right">
									<div className="inline-flex items-center gap-1">
										<BlockUserModal
											refresh={() => setIsLoading(true)}
											user={item}
										/>
										<ChangeRoleOfUserModal
											refresh={() => setIsLoading(true)}
											user={item}
										/>
									</div>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			<div className="bg-white border border-[#E4E4E7] rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-4 text-sm">
				<button
					className="px-4 py-2 rounded-lg border border-[#E4E4E7] text-[#111111] hover:border-[#09090B] disabled:opacity-40 disabled:cursor-not-allowed font-medium transition-colors"
					disabled={currentPage == 1}
					onClick={() => {
						setCurrentPage(currentPage - 1);
						setIsLoading(true);
					}}
				>
					&lt;&lt; Previous
				</button>

				<div className="flex items-center gap-4 text-[#52525B]">
					<div className="flex items-center gap-2">
						<label htmlFor="admin-users-page-size">Page Size:</label>
						<select
							id="admin-users-page-size"
							className="bg-white border border-[#E4E4E7] rounded-md px-2 py-1 text-[#111111] focus:outline-none focus:border-[#09090B]"
							value={pageSize}
							onChange={(e) => {
								setPageSize(e.target.value);
								setIsLoading(true);
							}}
						>
							<option value={3}>3</option>
							<option value={5}>5</option>
							<option value={10}>10</option>
						</select>
					</div>
					<span className="font-medium text-[#111111]">
						Page {currentPage} of {totalPages}
					</span>
				</div>

				<button
					disabled={currentPage == totalPages}
					onClick={() => {
						setCurrentPage(currentPage + 1);
						setIsLoading(true);
					}}
					className="px-4 py-2 rounded-lg border border-[#E4E4E7] text-[#111111] hover:border-[#09090B] disabled:opacity-40 disabled:cursor-not-allowed font-medium transition-colors"
				>
					Next &gt;&gt;
				</button>
			</div>
		</div>
	);
}

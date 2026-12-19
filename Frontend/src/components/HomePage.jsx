import React, { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { axiosInstance as axios } from "../axios.js";
import { useNavigate } from "react-router-dom";
import { Users } from "lucide-react";
import Profile from "../components/Profile.jsx";
import PostCreation from "../components/PostCreation.jsx";
import Post from "../components/Post.jsx";
import RecommendedUser from "../components/RecommendedUser.jsx";

const HomePage = () => {
	const navigate = useNavigate();
	const token = localStorage.getItem("token");

	useEffect(() => {
		if (!token) {
			navigate("/login"); // Redirect to login if not authenticated
		}
	}, [token, navigate]);

	// Fetch authenticated user data with error handling
	const { data: authUser, error: authError } = useQuery({
		queryKey: ["authUser"],
		queryFn: async () => {
			const res = await axios.get("/user/profile", {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			return res.data;
		},
		onError: (error) => {
			console.error("Error fetching authenticated user data:", error);
		},
	});

	// Fetch recommended users with error handling
	const { data: recommendedUsers, error: recommendedUsersError } = useQuery({
		queryKey: ["recommendedUsers"],
		queryFn: async () => {
			const res = await axios.get("/post/suggestions/users", {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			return res.data;
		},
		onError: (error) => {
			console.error("Error fetching recommended users:", error);
		},
	});

	// Log recommended users for debugging
	console.log("Recommended Users:", recommendedUsers);

	// Fetch posts
	const {
		data: posts = [],
		error: postsError,
		refetch,
	} = useQuery({
		queryKey: ["posts"],
		queryFn: async () => {
			const res = await axios.get("/post", {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			return res.data;
		},
		enabled: !!token, // Only run this query if the token exists
	});

	// Handle errors
	if (postsError) {
		console.error("Error fetching posts:", postsError);
		if (postsError.response?.status === 401) {
			localStorage.removeItem("token");
			refetch();
		}
	}

	console.log("Token:", token); // Log the token value
	console.log("Posts:", posts);

	return (
		<div className='grid grid-cols-1 lg:grid-cols-4 gap-6'>
			{/* Left Sidebar - Profile */}
			<div className='hidden lg:block lg:col-span-1'>
				<Profile user={authUser || {}} />
				{authError && <p className='text-red-500'>Error loading user data.</p>}
			</div>

			{/* Main Content - Posts */}
			<div className='col-span-1 lg:col-span-2 order-first lg:order-none'>
				<PostCreation user={authUser} />

				{posts.map((post) => (
					<Post key={post._id} post={post} />
				))}

				{posts.length === 0 && (
					<div className='bg-white rounded-lg shadow p-8 text-center'>
						<div className='mb-6'>
							<Users size={64} className='mx-auto text-blue-500' />
						</div>
						<h2 className='text-2xl font-bold mb-4 text-gray-800'>No Posts Yet</h2>
						<p className='text-gray-600 mb-6'>
							Connect with others to start seeing posts in your feed!
						</p>
					</div>
				)}
			</div>

			{/* Right Sidebar - Recommended Users */}
			{recommendedUsers?.length > 0 && (
				<div className='col-span-1 lg:col-span-1 hidden lg:block'>
					<div className='bg-secondary rounded-lg shadow p-4'>
						<h2 className='font-semibold mb-4'>People you may know</h2>
						{recommendedUsers.map((user) => (
							<RecommendedUser key={user._id} user={user} />
						))}
					</div>
				</div>
			)}
		</div>
	);
};

export default HomePage;

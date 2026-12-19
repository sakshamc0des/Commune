import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosInstance as axios } from "../axios.js";
import { Image, Loader } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../AuthProvider";
import Avatar from "./Avatar";

const PostCreation = () => {
	const [content, setContent] = useState("");
	const [image, setImage] = useState(null);
	const [imagePreview, setImagePreview] = useState(null);
	const [isPending, setIsPending] = useState(false);
	const queryClient = useQueryClient();
	const { authUser, logout } = useAuth();
	const token = localStorage.getItem("token");

	// Create post mutation
	const { mutate: createPostMutation } = useMutation({
		mutationFn: async (postData) => {
			const res = await axios.post("/post/create", postData, {
				headers: {
					Authorization: `Bearer ${token}`,
					// Do not set Content-Type; let axios set it automatically
				},
			});
			return res.data;
		},
		onSuccess: () => {
			resetForm();
			toast.success("Post created successfully");
			queryClient.invalidateQueries({ queryKey: ["posts"] });
		},
		onError: (err) => {
			toast.error(err.response?.data?.message || "Failed To Create Post");
		},
	});

	const handlePostCreation = async () => {
		try {
			const postData = new FormData(); // Create a FormData object
			postData.append("content", content); // Append content
			if (image) postData.append("image", image); // Append image file
			createPostMutation(postData);
		} catch (error) {
			console.error("Error in handlePostCreation:", error);
		}
	};

	const resetForm = () => {
		setContent("");
		setImage(null);
		setImagePreview(null);
	};

	const handleImageChange = (e) => {
		const file = e.target.files[0];
		setImage(file);
		if (file) {
			readFileAsDataURL(file).then(setImagePreview);
		} else {
			setImagePreview(null);
		}
	};

	const readFileAsDataURL = (file) => {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.onloadend = () => resolve(reader.result);
			reader.onerror = reject;
			reader.readAsDataURL(file);
		});
	};

	return (
		<div className='bf-secondary rounded-lg shadow mb-4 p-4'>
			<div className='flex space-x-3'>
				<Avatar src={authUser?.profilePicture} user={authUser} alt={authUser?.name} className='size -12 rounded-full' />
				<textarea
					placeholder="What's on your mind?"
					className='w-full p-3 rounded-lg bg-base-100 hover:bg-base-200 focus:bg-base-200 focus:outline-none resize-none transition-colors duration-200 min-h-[100px]'
					value={content}
					onChange={(e) => setContent(e.target.value)}
				/>
			</div>
			{imagePreview && (
				<div className='mt-4'>
					<img src={imagePreview} alt='Selected' className='w-full h-auto rounded-lg' />
				</div>
			)}
			<div className='flex justify-between items-center mt-4'>
				<div className='flex space-x-4'>
					<label className='flex items-center text-info hover:text-info-dark transiton-colors duration-200 cursor-pointer'>
						<Image size={20} className='mr-2' />
						<span>Photos</span>
						<input type='file' accept='image/*' className='hidden' onChange={handleImageChange} />
					</label>
				</div>
				<button
					className='bg-primary text-white rounded-lg px-4 py-2 hover:bg-primary-dark transition-colors duration-200'
					onClick={handlePostCreation}
					disabled={isPending}
				>
					{isPending ? <Loader className='size-5 aniamte-spin' /> : "Share"}
				</button>
			</div>
		</div>
	);
};

export default PostCreation;

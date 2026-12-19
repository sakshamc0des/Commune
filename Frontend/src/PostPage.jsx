import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import axios from "axios"; // Import axios directly
import Profile from "./components/Profile.jsx";
import Post from "./components/Post.jsx";

const PostPage = () => {
	const { postId } = useParams();
	const { data: authUser } = useQuery({ queryKey: ["authUser"] });

	const { data: post, isLoading } = useQuery({
		queryKey: ["post", postId],
		queryFn: () => axios.get(`/posts/${postId}`), // Use axios directly
	});

	if (isLoading) return <div>Loading post...</div>;
	if (!post?.data) return <div>Post not found</div>;

	return (
		<div className='grid grid-cols-1 lg:grid-cols-4 gap-6'>
			<div className='hidden lg:block lg:col-span-1'>
				<Profile user={authUser} />
			</div>

			<div className='col-span-1 lg:col-span-3'>
				<Post post={post.data} />
			</div>
		</div>
	);
};
export default PostPage;
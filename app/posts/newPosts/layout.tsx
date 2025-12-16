import Link from "next/link";
import React from "react";

interface layoutProps {
	children: React.ReactNode;
}

const layout: React.FC<layoutProps> = ({ children }) => {
	return (
		<div>
			{children}
			<Link href="/posts/newPosts/new">create new post</Link>
		</div>
	);
};

export default layout;

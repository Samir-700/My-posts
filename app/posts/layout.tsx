import Link from "next/link";
import React from "react";

interface layoutProps {
	children: React.ReactNode;
}

export default function layout({ children }: layoutProps) {
	return (
        <div className="flex min-h-screen">
            <aside className="w-64 bg-white border-r p-6 hidden md:block">
                <h1 className="text-2xl font-bold mb-8">Posts</h1>
                <nav className="space-y-3 flex flex-col">
                <Link href="/posts" className="w-full justify-start">Posts</Link>
                <Link href="/posts/newPosts" className="w-full justify-start">newPosts</Link>
                </nav>
            </aside>
            <main className="flex-1 p-6">{children}</main>
        </div>
	);
}

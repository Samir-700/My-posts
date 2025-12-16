"use client";

import React from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function AuthComponent() {
	const { data: session } = useSession();
	const [open, setOpen] = React.useState(false);

	if (session) {
		const user = session.user;

		return (
			<>
				<div className="flex justify-center">
					<Button onClick={() => setOpen(true)} className="flex items-center gap-3 px-4 py-2">
						<Avatar className="w-8 h-8">
							<AvatarImage src={user?.image || ""} />
							<AvatarFallback>{user?.name?.slice(0, 2).toUpperCase() || "US"}</AvatarFallback>
						</Avatar>
						<span>{user?.name || "User"}</span>
					</Button>
				</div>

				{open && (
					<div className="fixed inset-0 z-50 flex items-center justify-center">
						<div
							className="fixed inset-0 bg-black/50"
							onClick={() => setOpen(false)}
							aria-hidden
						/>

						<div className="relative z-10 w-full max-w-sm px-4">
							<Card className="mx-auto mt-0 shadow-lg">
								<Link href="/profile" className="absolute top-1 right-8 text-red-600">Profile</Link>
								<CardHeader className="flex flex-col items-center">
									<Avatar className="w-20 h-20">
										<AvatarImage src={user?.image || ""} />
										<AvatarFallback>
											{user?.name?.slice(0, 2).toUpperCase() || "US"}
										</AvatarFallback>
									</Avatar>

									<CardTitle className="mt-4 text-center">{user?.name || "User"}</CardTitle>
								</CardHeader>

								<CardContent className="text-center space-y-4">
									<p className="text-muted-foreground">{user?.email}</p>

									<Button
										variant="destructive"
										className="w-full"
										onClick={() => {
											signOut();
											setOpen(false);
										}}
									>
										Sign out
									</Button>

									<Button className="w-full mt-2" onClick={() => setOpen(false)}>
										Close
									</Button>
								</CardContent>
							</Card>
						</div>
					</div>
				)}
			</>
		);
	}

	return (
		<div className="flex justify-center">
			<Button onClick={() => signIn()} className="px-6 py-3">
				Sign in
			</Button>
		</div>
	);
}

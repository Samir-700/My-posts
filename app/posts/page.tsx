import prisma from "@/lib/prisma";

export default async function Home() {
	try {
		const users = await prisma.user.findMany();

		return (
			<div>
				<h1 className="text-4xl font-bold mb-8 font-[family-name:var(--font-geist-sans)] text-[#333333]">
					Posts
				</h1>
				<ol className="list-decimal list-inside font-[family-name:var(--font-geist-sans)]">
					{users.map((user) => (
						<li key={user.id} className="mb-2">
							{user.name} {user.email}
						</li>
					))}
				</ol>
			</div>
		);
	} catch (err) {
		// Показываем текст ошибки на странице для отладки
		return (
			<div className="p-6">
				<h2 className="text-2xl font-bold mb-4">Ошибка при запросе к базе</h2>
				<pre className="whitespace-pre-wrap bg-red-50 p-4 rounded">{String(err)}</pre>
				<p className="mt-4 text-sm text-muted-foreground">Проверьте `DATABASE_URL`, запустите `npx prisma validate` и `npx prisma generate`.</p>
			</div>
		);
	}
}

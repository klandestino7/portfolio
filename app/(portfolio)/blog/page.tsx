import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/content";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
	title: "Blog",
	description: "Lista de posts do portfolio."
};

export default function BlogPage() {
	const posts = getAllPosts();

	return (
		<main className="space-y-8">
			<div className="space-y-2">
				<p className="text-sm uppercase tracking-[0.3em] text-zinc-500">Journal</p>
				<h1 className="text-3xl font-black tracking-tight text-white">Blog</h1>
			</div>
			<section>
				<ul className="grid gap-4">
					{posts.map((post) => (
						<li key={post.slug} className="border-b border-white/10 pb-4 last:border-none">
							<Link
								href={`/blog/${post.slug}`}
								className="flex flex-col gap-1 rounded-2xl px-1 py-2 transition hover:bg-white/5"
							>
								<p className="text-base font-medium tracking-tight text-white">{post.title}</p>
								<p className="text-sm text-zinc-500">{formatDate(post.date)}</p>
								<p className="text-sm text-zinc-300">{post.description}</p>
							</Link>
						</li>
					))}
				</ul>
			</section>
		</main>
	);
}

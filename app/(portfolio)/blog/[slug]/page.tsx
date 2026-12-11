import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getAllPosts, getPostBySlug } from "@/lib/content";
import { formatDate } from "@/lib/utils";

type PageProps = {
	params: Promise<{
		slug: string;
	}>;
};

export async function generateStaticParams() {
	return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
	const { slug } = await params;
	const post = getPostBySlug(slug);

	if (!post) {
		return {
			title: "Post not found"
		};
	}

	return {
		title: post.title,
		description: post.description,
		openGraph: {
			type: "article",
			title: post.title,
			description: post.description
		}
	};
}

export default async function BlogPostPage({ params }: PageProps) {
	const { slug } = await params;
	const post = getPostBySlug(slug);

	if (!post) {
		notFound();
	}

	return (
		<article className="space-y-6">
			<div className="-mt-4">
				<Link
					href="/blog"
					className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-zinc-200"
				>
					<ArrowLeft className="h-4 w-4" />
					Back
				</Link>
			</div>

			<header className="space-y-4">
				<div className="space-y-2">
					<h1 className="max-w-[650px] text-3xl font-semibold tracking-tight text-white">
						{post.title}
					</h1>
					<p className="text-sm text-zinc-500">{formatDate(post.date)}</p>
				</div>
				<div className="flex flex-wrap gap-2">
					{post.categories.map((category) => (
						<Badge
							key={category}
							variant="outline"
							className="rounded-md border-white/15 bg-white/5 text-zinc-100"
						>
							{category}
						</Badge>
					))}
				</div>
				<Separator className="bg-white/10" />
			</header>

			<div className="portfolio-prose" dangerouslySetInnerHTML={{ __html: post.html }} />
		</article>
	);
}

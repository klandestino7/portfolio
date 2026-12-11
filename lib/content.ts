import fs from "node:fs";
import path from "node:path";
import { cache } from "react";

export type Post = {
	title: string;
	slug: string;
	description: string;
	date: string;
	categories: string[];
	published: boolean;
};

export type PostDetail = Post & {
	content: string;
	html: string;
};

const contentDirectory = path.join(process.cwd(), "content");

function parseFrontmatter(source: string) {
	const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);

	if (!match) {
		return {
			metadata: {
				title: "Untitled",
				description: "",
				date: "",
				categories: [] as string[],
				published: false
			},
			content: source
		};
	}

	const [, rawFrontmatter, content] = match;
	const metadata = {
		title: "",
		description: "",
		date: "",
		categories: [] as string[],
		published: false
	};

	let currentKey: keyof typeof metadata | null = null;

	for (const line of rawFrontmatter.split(/\r?\n/)) {
		const categoryMatch = line.match(/^\s*-\s+(.*)$/);
		if (currentKey === "categories" && categoryMatch) {
			metadata.categories.push(categoryMatch[1].trim());
			continue;
		}

		const kvMatch = line.match(/^([A-Za-z]+):\s*(.*)$/);
		if (!kvMatch) {
			continue;
		}

		const [, key, rawValue] = kvMatch;
		currentKey = key as keyof typeof metadata;
		const value = rawValue.trim().replace(/^['"]|['"]$/g, "");

		if (key === "published") {
			metadata.published = value === "true";
			continue;
		}

		if (key === "categories") {
			metadata.categories = [];
			continue;
		}

		if (key in metadata && key !== "categories") {
			(metadata[key as "title" | "description" | "date"] as string) = value;
		}
	}

	return { metadata, content };
}

function escapeHtml(value: string) {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
}

function renderInlineMarkdown(value: string) {
	return value
		.replace(/`([^`]+)`/g, "<code>$1</code>")
		.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
		.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="my-4 rounded-lg border border-border" />')
		.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
}

function markdownToHtml(markdown: string) {
	const normalized = markdown.replace(/\r\n/g, "\n").trim();
	const codeBlocks: string[] = [];

	const withoutCode = normalized.replace(/```(\w+)?\n([\s\S]*?)```/g, (_, language = "", code = "") => {
		const placeholder = `__CODE_BLOCK_${codeBlocks.length}__`;
		codeBlocks.push(
			`<pre><code class="language-${escapeHtml(String(language))}">${escapeHtml(String(code).trim())}</code></pre>`
		);
		return placeholder;
	});

	const blocks = withoutCode.split(/\n{2,}/);
	const rendered = blocks
		.map((block) => {
			const trimmed = block.trim();
			if (!trimmed) {
				return "";
			}

			if (trimmed.startsWith("__CODE_BLOCK_")) {
				return trimmed;
			}

			if (trimmed.startsWith("### ")) {
				return `<h3>${renderInlineMarkdown(escapeHtml(trimmed.slice(4)))}</h3>`;
			}

			if (trimmed.startsWith("## ")) {
				return `<h2>${renderInlineMarkdown(escapeHtml(trimmed.slice(3)))}</h2>`;
			}

			if (trimmed.startsWith("# ")) {
				return `<h1>${renderInlineMarkdown(escapeHtml(trimmed.slice(2)))}</h1>`;
			}

			if (trimmed.startsWith("- ")) {
				const items = trimmed
					.split("\n")
					.map((line) => line.replace(/^- /, "").trim())
					.map((item) => `<li>${renderInlineMarkdown(escapeHtml(item))}</li>`)
					.join("");
				return `<ul>${items}</ul>`;
			}

			return `<p>${renderInlineMarkdown(escapeHtml(trimmed).replace(/\n/g, "<br />"))}</p>`;
		})
		.join("\n");

	return codeBlocks.reduce(
		(html, block, index) => html.replace(`__CODE_BLOCK_${index}__`, block),
		rendered
	);
}

export const getAllPosts = cache((): Post[] => {
	if (!fs.existsSync(contentDirectory)) {
		return [];
	}

	return fs
		.readdirSync(contentDirectory)
		.filter((file) => file.endsWith(".md"))
		.map((fileName) => {
			const slug = fileName.replace(/\.md$/, "");
			const source = fs.readFileSync(path.join(contentDirectory, fileName), "utf8");
			const { metadata } = parseFrontmatter(source);

			return {
				...metadata,
				slug
			} satisfies Post;
		})
		.filter((post) => post.published)
		.sort((first, second) => new Date(second.date).getTime() - new Date(first.date).getTime());
});

export const getPostBySlug = cache((slug: string): PostDetail | null => {
	const filePath = path.join(contentDirectory, `${slug}.md`);
	if (!fs.existsSync(filePath)) {
		return null;
	}

	const source = fs.readFileSync(filePath, "utf8");
	const { metadata, content } = parseFrontmatter(source);

	return {
		...metadata,
		slug,
		content,
		html: markdownToHtml(content)
	};
});

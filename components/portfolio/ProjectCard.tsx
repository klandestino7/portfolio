import Link from "next/link";
import { Badge } from "@/components/ui/badge";

type ProjectLink = {
	icon: React.ComponentType<{ className?: string }>;
	type: string;
	href: string;
};

type ProjectCardProps = {
	title: string;
	href?: string;
	description: string;
	dates: string;
	tags: readonly string[];
	link?: string;
	image?: string;
	video?: string;
	links?: ProjectLink[];
};

export function ProjectCard({
	title,
	href = "#",
	description,
	dates,
	tags,
	link = "",
	image = "",
	video = "",
	links = []
}: ProjectCardProps) {
	return (
		<div className="flex h-full flex-col overflow-hidden rounded-lg border bg-card text-card-foreground transition-all duration-300 ease-out hover:shadow-lg">
			<Link href={href} className="block cursor-pointer">
				{video ? (
					<video
						className="pointer-events-none mx-auto h-40 w-full object-cover object-top"
						src={video}
						autoPlay
						loop
						muted
						playsInline
					/>
				) : image ? (
					<img className="h-40 w-full overflow-hidden object-cover object-top" src={image} alt={title} />
				) : null}
			</Link>
			<div className="flex flex-col px-3 pt-3">
				<div className="space-y-1">
					<div className="text-base">{title}</div>
					<time className="font-sans text-xs">{dates}</time>
					{link ? (
						<div className="hidden font-sans text-xs underline print:visible">
							{link.replace("https://", "").replace("www.", "").replace("/", "")}
						</div>
					) : null}
					<p className="max-w-full text-pretty font-sans text-xs text-muted-foreground">{description}</p>
				</div>
			</div>
			<div className="mt-auto flex flex-col px-3 pt-3 text-sm text-muted-foreground">
				{tags.length > 0 ? (
					<div className="mt-2 flex flex-wrap gap-1">
						{tags.map((tag) => (
							<Badge key={tag} className="rounded-[4px] px-1 py-0 text-[10px]" variant="secondary">
								{tag}
							</Badge>
						))}
					</div>
				) : null}
			</div>
			<div className="flex items-center px-3 pb-3 pt-2">
				{links.length > 0 ? (
					<div className="flex flex-row flex-wrap items-start gap-1">
						{links.map((item) => {
							const Icon = item.icon;
							return (
								<Link key={`${title}-${item.type}`} href={item.href} target="_blank">
									<Badge className="flex items-center justify-center gap-1 px-2 py-1 text-[10px]">
										<Icon className="size-3" />
										{item.type}
									</Badge>
								</Link>
							);
						})}
					</div>
				) : null}
			</div>
		</div>
	);
}

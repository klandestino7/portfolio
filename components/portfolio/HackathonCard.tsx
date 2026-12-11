import type { ComponentType } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type HackathonLink = {
	icon?: ComponentType<{ className?: string }>;
	title: string;
	href: string;
};

type HackathonCardProps = {
	title: string;
	description: string;
	dates: string;
	location: string;
	image?: string;
	links?: readonly HackathonLink[];
};

export function HackathonCard({
	title,
	description,
	dates,
	location,
	image = "",
	links = []
}: HackathonCardProps) {
	return (
		<div className="relative ml-10 py-4">
			<div className="absolute -left-16 top-2 flex items-center justify-center rounded-full bg-white">
				<Avatar className="m-auto h-12 w-12 border">
					<AvatarImage src={image} alt={title} className="object-contain" />
					<AvatarFallback>{title[0]}</AvatarFallback>
				</Avatar>
			</div>
			<div className="flex flex-1 flex-col justify-start gap-1">
				<time className="text-xs text-muted-foreground">{dates}</time>
				<h2 className="font-semibold leading-none">{title}</h2>
				<p className="text-sm text-muted-foreground">{location}</p>
				<span className="text-sm text-muted-foreground">{description}</span>
			</div>
			{links.length > 0 ? (
				<div className="mt-2 flex flex-row flex-wrap items-start gap-2">
					{links.map((link) => {
						const Icon = link.icon;
						return (
							<Link key={`${title}-${link.title}`} href={link.href}>
								<Badge title={link.title} className="flex gap-2">
									{Icon ? <Icon className="h-4 w-4" /> : null}
									{link.title}
								</Badge>
							</Link>
						);
					})}
				</div>
			) : null}
		</div>
	);
}

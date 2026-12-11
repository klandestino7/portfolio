"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	GlassAccordion,
	GlassAccordionContent,
	GlassAccordionItem,
	GlassAccordionTrigger
} from "@/components/liquid-glass/glass-accordion";

type WorkItem = {
	company: string;
	title: string;
	href: string;
	location: string;
	logoUrl: string;
	start: string;
	end: string;
	description: string;
};

export function ExperienceSection({ items }: { items: readonly WorkItem[] }) {
	return (
		<div className="rounded-[2rem] bg-gradient-to-br from-cyan-500/20 via-fuchsia-500/15 to-amber-400/20 p-3 sm:p-5">
			<GlassAccordion
				variant="tiles"
				tempo="quick"
				defaultValue={items[0] ? [items[0].company] : []}
				className="overflow-hidden rounded-2xl border border-white/20 bg-white/40 dark:bg-black/30"
			>
				{items.map((item) => (
					<GlassAccordionItem key={item.company} value={item.company} className="px-5 py-3">
						<GlassAccordionTrigger>
							<span className="flex items-center gap-3">
								<Avatar className="h-9 w-9 border border-border bg-white">
									<AvatarImage src={item.logoUrl} alt="" className="object-contain" />
									<AvatarFallback>{item.company[0]}</AvatarFallback>
								</Avatar>
								<span className="flex flex-col items-start gap-1">
									<span className="font-semibold">{item.title}</span>
									<span className="text-xs opacity-70">
										{item.company} · {item.start} – {item.end}
									</span>
								</span>
							</span>
						</GlassAccordionTrigger>
						<GlassAccordionContent>
							<div className="space-y-3 pb-3 text-sm leading-6">
								<p>{item.description}</p>
								<p className="text-xs opacity-70">{item.location}</p>
								<Link
									href={item.href}
									target="_blank"
									rel="noreferrer"
									className="inline-flex text-xs font-semibold underline underline-offset-4"
								>
									Conheça {item.company}
								</Link>
							</div>
						</GlassAccordionContent>
					</GlassAccordionItem>
				))}
			</GlassAccordion>
		</div>
	);
}

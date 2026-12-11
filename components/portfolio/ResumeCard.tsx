"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

type ResumeCardProps = {
	logoUrl?: string;
	company?: string;
	title?: string;
	subtitle?: string;
	href?: string;
	badges?: string[];
	description?: string;
	start?: string;
	end?: string;
};

export function ResumeCard({
	logoUrl = "",
	company = "",
	title = "",
	subtitle = "",
	href = "",
	badges = [],
	description = "",
	start = "",
	end = ""
}: ResumeCardProps) {
	const [isExpanded, setIsExpanded] = React.useState(false);

	const content = (
		<div className="flex rounded-lg bg-card text-card-foreground">
			<div className="flex-none">
				<Avatar className="m-auto h-12 w-12 border bg-muted dark:bg-foreground">
					<AvatarImage src={logoUrl} alt={company} className="object-contain" />
					<AvatarFallback>{company[0]}</AvatarFallback>
				</Avatar>
			</div>
			<div className="group ml-4 flex-grow flex-col items-center">
				<div className="flex flex-col">
					<div className="flex items-center justify-between gap-x-2 text-base">
						<h3 className="inline-flex items-center justify-center text-xs font-semibold leading-none sm:text-sm">
							{company}
							{badges.length > 0 ? (
								<span className="inline-flex gap-x-1">
									{badges.map((badge) => (
										<Badge key={badge} variant="secondary" className="align-middle text-xs">
											{badge}
										</Badge>
									))}
								</span>
							) : null}
							<ChevronRightIcon
								className={cn(
									"size-4 translate-x-0 transform opacity-0 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100",
									isExpanded ? "rotate-90" : "rotate-0"
								)}
							/>
						</h3>
						<div className="text-right text-xs tabular-nums text-muted-foreground sm:text-sm">
							{start} - {end || "Present"}
						</div>
					</div>
					{title ? <div className="font-sans text-xs">{title}</div> : null}
					{subtitle ? <div className="font-sans text-xs text-muted-foreground">{subtitle}</div> : null}
				</div>
				{description && isExpanded ? <div className="mt-2 text-xs sm:text-sm">{description}</div> : null}
			</div>
		</div>
	);

	if (description) {
		return (
			<button
				type="button"
				onClick={() => setIsExpanded((current) => !current)}
				className="w-full text-left"
			>
				{content}
			</button>
		);
	}

	if (href) {
		return (
			<Link href={href} className="block">
				{content}
			</Link>
		);
	}

	return content;
}

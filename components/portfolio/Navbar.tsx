"use client";

import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { Dock, DockIcon } from "@/components/magic/dock";
import { ModeToggle } from "@/components/portfolio/ModeToggle";
import { DATA } from "@/data/resume";

export function Navbar() {
	return (
		<div className="pointer-events-none fixed inset-x-0 bottom-10 z-30 mx-auto mb-4 flex h-full max-h-14 origin-bottom">
			<div className="fixed inset-x-0 bottom-0 h-16 w-full bg-background to-transparent backdrop-blur-lg [-webkit-mask-image:linear-gradient(to_top,black,transparent)]" />
			<Dock className="pointer-events-auto relative z-50 mx-auto flex h-full min-h-full transform-gpu items-center gap-1 rounded-full bg-background px-1 shadow-[0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)] dark:border dark:border-white/10 dark:shadow-[0_-20px_80px_-20px_#ffffff1f_inset] md:gap-2">
				{DATA.navbar.map((item) => {
					const Icon = item.icon;
					return (
						<DockIcon key={item.href}>
							<Link
								href={item.href}
								className="flex h-12 w-12 items-center justify-center rounded-full text-foreground transition hover:bg-accent"
								aria-label={item.label}
								title={item.label}
							>
								<Icon className="size-[18px]" strokeWidth={1.5} />
							</Link>
						</DockIcon>
					);
				})}
				<Separator orientation="vertical" className="h-full" />
				{DATA.contact.social.filter((social) => social.navbar).map((social) => {
					const Icon = social.icon;
					return (
						<DockIcon key={social.name}>
							<Link
								href={social.url}
								className="flex h-12 w-12 items-center justify-center rounded-full text-foreground transition hover:bg-accent"
								aria-label={social.name}
								title={social.name}
							>
								<Icon className="size-[18px]" />
							</Link>
						</DockIcon>
					);
				})}
				<Separator orientation="vertical" className="h-full py-2" />
				<DockIcon>
					<ModeToggle />
				</DockIcon>
			</Dock>
		</div>
	);
}

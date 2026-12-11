"use client";

import Link from "next/link";
import { Copy } from "lucide-react";
import { DATA } from "@/data/resume";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { toast } from "@/components/liquid-glass/glass-toast";

export function ContactActions() {
	const socials = DATA.contact.social.filter((item) => item.name !== "Email");

	return (
		<div className="mt-6 flex flex-wrap items-center justify-center gap-2">
			{socials.map((item) => {
				const Icon = item.icon;
				return (
					<GlassButton
						key={item.name}
						asChild
						material="tinted"
						className="bg-white/75 text-neutral-900 dark:bg-neutral-800 dark:text-white"
					>
						<Link href={item.url} target="_blank" rel="noreferrer">
							<Icon className="size-4" />
							{item.name}
						</Link>
					</GlassButton>
				);
			})}
			<GlassButton
				material="tinted"
				className="bg-white/75 text-neutral-900 dark:bg-neutral-800 dark:text-white"
				onClick={async () => {
					try {
						await navigator.clipboard.writeText(DATA.contact.email);
						toast.success("E-mail copiado", { description: DATA.contact.email });
					} catch {
						toast.error("Não foi possível copiar o e-mail");
					}
				}}
			>
				<Copy className="size-4" />
				Copiar e-mail
			</GlassButton>
		</div>
	);
}

import type { ReactNode } from "react";
import { Navbar } from "@/components/portfolio/Navbar";
import { GlassToaster } from "@/components/liquid-glass/glass-toast";

export function PortfolioShell({ children }: { children: ReactNode }) {
	return (
		<div className="min-h-screen bg-background text-foreground">
			<div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-6 py-10 sm:px-8 sm:py-16">
				{children}
			</div>
			<GlassToaster side="top" align="end" title="Notificações" />
			<Navbar />
		</div>
	);
}

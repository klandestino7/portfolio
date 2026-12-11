import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PortfolioShell } from "@/components/portfolio/portfolio-shell";

export const metadata: Metadata = {
	title: {
		default: "klandestino",
		template: "%s | klandestino"
	},
	description: "Portfólio de klandestino, engenheiro de software full-stack e fundador de produtos digitais."
};

export default function PortfolioLayout({
	children
}: Readonly<{
	children: ReactNode;
}>) {
	return <PortfolioShell>{children}</PortfolioShell>;
}

"use client";

import { Code2 } from "lucide-react";
import { GlassSearch, type GlassSearchLayer } from "@/components/liquid-glass/glass-search";
import { DATA } from "@/data/resume";

const projectLayer: GlassSearchLayer = {
	value: "projects",
	label: "Projetos",
	icon: <Code2 className="size-4" />,
	items: DATA.projects.map((project) => ({
		value: project.href,
		label: project.title,
		description: project.description,
		keywords: [...project.technologies]
	}))
};

export function ProjectSearch() {
	return (
		<div className="flex justify-center rounded-[2rem] bg-gradient-to-r from-cyan-500/25 via-fuchsia-500/20 to-amber-400/25 p-5 sm:p-6">
			<GlassSearch
				label="Buscar projetos"
				placeholder="Busque por nome ou tecnologia"
				layers={[projectLayer]}
				limit={6}
				empty="Nenhum projeto encontrado"
				className="w-full max-w-xl"
				onAction={(item) => {
					window.open(item.value, "_blank", "noopener,noreferrer");
				}}
			/>
		</div>
	);
}

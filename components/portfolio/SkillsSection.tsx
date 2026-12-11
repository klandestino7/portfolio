"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";

const categories = [
	{ value: "all", label: "Tudo" },
	{ value: "code", label: "Código" },
	{ value: "backend", label: "Backend" },
	{ value: "frontend", label: "Frontend" },
	{ value: "games", label: "Games" }
] as const;

type Category = (typeof categories)[number]["value"];

const skillsByCategory: Record<Exclude<Category, "all">, readonly string[]> = {
	code: ["TypeScript", "JavaScript", "Go", "Lua", "C#", "Dart", "Python"],
	backend: [
		"Node.js", "Next.js", "Go", "MySQL", "MongoDB", "PostgreSQL", "Redis", "Docker",
		"Git", "GitHub", "Arquitetura", "Banco de dados", "Microsserviços", "APIs em tempo real"
	],
	frontend: ["React", "Redux.js", "Flutter", "AngularJS", "jQuery", "HTML5", "CSS"],
	games: ["Unity3D", "C#", "Lua", "Game Development"]
};

export function SkillsSection({ skills }: { skills: readonly string[] }) {
	const [category, setCategory] = useState<Category>("all");
	const visibleSkills = category === "all"
		? skills
		: skills.filter((skill) => skillsByCategory[category].includes(skill));

	return (
		<div className="space-y-4">
			<GlassTabs
				aria-label="Filtrar competências por área"
				value={category}
				onValueChange={setCategory}
				options={categories}
				size="sm"
				highlightClassName="bg-cyan-300"
				className="max-w-full"
			/>
			<div aria-live="polite" className="flex flex-wrap gap-2">
				{visibleSkills.map((skill) => (
					<Badge
						key={skill}
						variant="outline"
						className="rounded-md border-border bg-muted px-3 py-1 text-foreground"
					>
						{skill}
					</Badge>
				))}
			</div>
		</div>
	);
}

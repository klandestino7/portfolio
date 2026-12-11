import type { ReactNode } from "react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BlurFade } from "@/components/magic/blur-fade";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { SkillsSection } from "@/components/portfolio/SkillsSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { ProjectSearch } from "@/components/portfolio/ProjectSearch";
import { ContactActions } from "@/components/portfolio/ContactActions";
import { DATA } from "@/data/resume";
import { GlassBadge } from "@/components/liquid-glass/glass-badge";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { DeployButton } from "@/components/portfolio/DeployButton";

function SectionTitle({ children }: { children: ReactNode }) {
	return <h2 className="text-xl font-bold tracking-tight text-foreground">{children}</h2>;
}

export default function PortfolioPage() {
	return (
		<main className="flex min-h-[100dvh] flex-col gap-12">
			<BlurFade>
				<section className="rounded-[2rem] border border-border bg-gradient-to-br from-card via-card/80 to-background p-8 shadow-2xl shadow-black/5 dark:border-white/10 dark:from-white/10 dark:via-white/5 dark:to-transparent dark:shadow-black/20">
					<div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
						<div className="space-y-4">
							<p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Engenharia de software · Produtos digitais</p>
							<div className="space-y-2">
								<h1 className="text-4xl font-black tracking-tight text-foreground sm:text-5xl">
									Olá, eu sou {DATA.name}
								</h1>
								<p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
									{DATA.description}
								</p>
							</div>
							<div className="flex flex-wrap gap-3">
								<DeployButton />
								<GlassButton
									asChild
									material="tinted"
									className="bg-white/80 text-neutral-900 dark:bg-neutral-800 dark:text-white"
								>
									<Link href="#contact">Fale comigo</Link>
								</GlassButton>
							</div>
						</div>
						<div className="flex w-full max-w-xs flex-col items-end gap-3">
							<Avatar className="h-24 w-24 border border-border sm:h-28 sm:w-28">
								<AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
								<AvatarFallback>{DATA.initials}</AvatarFallback>
							</Avatar>
							<div className="relative w-full overflow-hidden rounded-2xl">
								<img
									src="/projects/loja.png"
									alt=""
									aria-hidden="true"
									className="h-32 w-full object-cover"
								/>
								<div className="absolute inset-0 flex items-center p-3">
									<div className="relative w-full">
										<GlassCard className="w-full bg-white/75 p-3 text-neutral-900 dark:bg-neutral-900/70 dark:text-white">
											<p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">Em destaque</p>
											<p className="mt-1 text-lg font-bold">Loja.gg</p>
											<p className="text-xs opacity-80">SaaS para servidores de jogos</p>
										</GlassCard>
										<GlassBadge className="absolute -right-1 -top-2 bg-cyan-500 text-white" tint={0.35}>
											SaaS
										</GlassBadge>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>
			</BlurFade>

			<BlurFade delay={0.08} className="space-y-4">
				<SectionTitle>Sobre</SectionTitle>
				<p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
					{DATA.summary}
				</p>
			</BlurFade>

			<BlurFade delay={0.12} className="space-y-4">
				<SectionTitle>Competências</SectionTitle>
				<SkillsSection skills={DATA.skills} />
			</BlurFade>

			<section className="space-y-4">
				<SectionTitle>Experiência</SectionTitle>
				<BlurFade delay={0.16}>
					<ExperienceSection items={DATA.work} />
				</BlurFade>
			</section>

			<section id="projects" className="space-y-4">
				<SectionTitle>Projetos</SectionTitle>
				<ProjectSearch />
				<div className="grid gap-4 md:grid-cols-2">
					{DATA.projects.map((project, index) => (
						<BlurFade key={project.title} delay={0.24 + index * 0.06}>
							<ProjectCard
								href={project.href}
								title={project.title}
								description={project.description}
								dates={project.dates}
								tags={project.technologies}
								image={project.image}
								video={project.video}
								links={project.links}
							/>
						</BlurFade>
					))}
				</div>
			</section>

			<section
				id="contact"
				className="rounded-[2rem] border border-border bg-card p-8 text-center"
			>
				<p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Contato</p>
				<h2 className="mt-3 text-3xl font-black tracking-tight text-foreground">Vamos conversar</h2>
				<p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
					Estou aberto a conversas sobre produtos, engenharia de software e oportunidades de alto impacto.
				</p>
				<ContactActions />
			</section>
		</main>
	);
}

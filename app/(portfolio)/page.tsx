import type { ReactNode } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BlurFade } from "@/components/magic/blur-fade";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { ResumeCard } from "@/components/portfolio/ResumeCard";
import { DATA } from "@/data/resume";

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
								<Link
									href="#contact"
									className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition hover:bg-accent"
								>
									Fale comigo
								</Link>
							</div>
						</div>
						<Avatar className="h-24 w-24 border border-border sm:h-28 sm:w-28">
							<AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
							<AvatarFallback>{DATA.initials}</AvatarFallback>
						</Avatar>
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
				<div className="flex flex-wrap gap-2">
					{DATA.skills.map((skill) => (
						<Badge
							key={skill}
							variant="outline"
							className="rounded-md border-border bg-muted px-3 py-1 text-foreground"
						>
							{skill}
						</Badge>
					))}
				</div>
			</BlurFade>

			<section className="space-y-4">
				<SectionTitle>Experiência</SectionTitle>
				<div className="space-y-4">
					{DATA.work.map((work, index) => (
						<BlurFade key={`${work.company}-${work.start}`} delay={0.16 + index * 0.05}>
							<ResumeCard {...work} />
						</BlurFade>
					))}
				</div>
			</section>

			<section id="projects" className="space-y-4">
				<SectionTitle>Projetos</SectionTitle>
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
				<div className="mt-6 flex flex-wrap items-center justify-center gap-3">
					{DATA.contact.social.map((item) => {
						const Icon = item.icon;
						return (
							<Link
								key={item.name}
								href={item.url}
								className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-foreground transition hover:bg-accent"
							>
								<Icon className="h-4 w-4" />
								{item.name}
							</Link>
						);
					})}
				</div>
			</section>
		</main>
	);
}

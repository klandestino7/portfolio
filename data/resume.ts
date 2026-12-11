import {
	Code2,
	Github,
	Globe,
	Home,
	Linkedin,
	Mail,
	Twitter,
	Youtube
} from "lucide-react";

export const DATA = {
	name: "klandestino",
	initials: "knd",
	url: "https://github.com/klandestino7",
	img: "/thumbnail.jpg",
	location: "Santa Catarina, Brasil",
	locationLink: "https://www.google.com/maps/place/santa+catarina",
	description:
		"Engenheiro de software full-stack e empreendedor, construindo produtos SaaS e experiências interativas.",
	summary:
		"Engenheiro de software full-stack com quase uma década de experiência projetando e escalando arquiteturas orientadas a eventos, produtos SaaS multi-tenant e aplicações de alta performance. Minha experiência inclui backend, tecnologia financeira — roteamento de pagamentos e automação de split —, sistemas em tempo real e interfaces interativas. Levo produtos da concepção à produção, otimizo gargalos e tomo decisões de arquitetura alinhadas às necessidades do negócio. Também atuo com desenvolvimento de jogos e mods para GTA V e RedM.",
	avatarUrl: "/profile.jpg",
	skills: [
		"TypeScript", "JavaScript", "Go", "Lua", "C#", "Python", "Node.js", "Next.js", "React", "Redux.js",
		"Flutter", "Dart", "AngularJS", "jQuery", "HTML5", "CSS", "Unity3D", "MySQL", "MongoDB",
		"PostgreSQL", "Redis", "Docker", "Git", "GitHub", "Arquitetura", "Banco de dados",
		"Microsserviços", "APIs em tempo real", "Game Development",
	],
	navbar: [
		{ href: "/", icon: Home, label: "Home" },
		{ href: "/#projects", icon: Code2, label: "Projects" }
	],
	contact: {
		email: "klandestinodev@gmail.com",
		tel: "+55",
		social: [
			{
				name: "GitHub",
				url: "https://github.com/klandestino7",
				icon: Github,
				navbar: true
			},
			// {
			// 	name: "LinkedIn",
			// 	url: "https://www.linkedin.com/in/sikandar-bhide/",
			// 	icon: Linkedin,
			// 	navbar: true
			// },
			{
				name: "X",
				url: "https://x.com/klandestinodev",
				icon: Twitter,
				navbar: true
			},
			{
				name: "Email",
				url: "mailto:klandestinodev@gmail.com",
				icon: Mail,
				navbar: false
			}
		]
	},
	work: [
		{ company: "Loja.gg", href: "https://loja.gg", badges: [], location: "Remoto", title: "Fundador & Lead Software Engineer", logoUrl: "/projects/loja-logo.png", start: "Abril de 2026", end: "O momento", description: "Idealizador e responsável pela arquitetura e desenvolvimento da Loja.gg, uma plataforma SaaS multi-tenant focada na monetização e automação de entregas para servidores de jogos." },
		{ company: "NXT Studio", href: "https://nxtstudio.tebex.io", badges: [], location: "Brasil · Autônomo", title: "Programmer", logoUrl: "/projects/nxt-studio.jpg", start: "Janeiro de 2018", end: "O momento", description: "Desenvolvimento de jogos e scripts para GTA 5 e Red Dead Redemption 2, com foco em mods, gameplay e ferramentas para comunidades de roleplay." },
		{ company: "Onve", href: "https://onve.app", badges: [], location: "Balneário Camboriú, Santa Catarina · Remoto", title: "Fundador", logoUrl: "/projects/onve.png", start: "Junho de 2023", end: "Janeiro de 2026", description: "Fundador da Onve, comparador de preços. Atuação na concepção do produto, arquitetura e desenvolvimento da plataforma." }
	],
	education: [
		{
			school: "Buildspace",
			href: "https://buildspace.so",
			degree: "s3, s4, sf1, s5",
			logoUrl: "/placeholder-logo.svg",
			start: "2023",
			end: "2024"
		},
		{
			school: "University of Waterloo",
			href: "https://uwaterloo.ca",
			degree: "Bachelor's Degree of Computer Science (BCS)",
			logoUrl: "/placeholder-logo.svg",
			start: "2016",
			end: "2021"
		},
		{
			school: "Wilfrid Laurier University",
			href: "https://wlu.ca",
			degree: "Bachelor's Degree of Business Administration (BBA)",
			logoUrl: "/placeholder-logo.svg",
			start: "2016",
			end: "2021"
		}
	],
	projects: [
		{ title: "Loja.gg", href: "https://loja.gg", dates: "2026 – atual", active: true, description: "Plataforma SaaS multi-tenant para monetização e automação de entregas em servidores de jogos.", technologies: ["Next.js", "TypeScript", "Node.js", "SaaS", "Multi-tenant"], links: [{ type: "Website", href: "https://loja.gg", icon: Globe }], image: "/projects/loja.png", video: "" },
		{ title: "Onve", href: "https://onve.app", dates: "2023 – 2026", active: false, description: "Comparador de preços criado pela Onve.", technologies: ["Next.js", "Go", "MongoDB"], links: [{ type: "Website", href: "https://onve.app", icon: Globe }], image: "/projects/onve.png", video: "" },
		{ title: "Curso Dominando FiveM/RedM", href: "https://curso.klandestino.dev", dates: "Curso", active: false, description: "Conteúdo de desenvolvimento para FiveM e RedM.", technologies: ["FiveM", "RedM", "Lua"], links: [{ type: "Website", href: "https://curso.klandestino.dev", icon: Globe }], image: "/projects/curso.jpg", video: "" },
		{ title: "iRiffa", href: "https://iriffa.vercel.app", dates: "Projeto", active: false, description: "Sistema de rifas online com backend desenvolvido em Go.", technologies: ["Go", "Backend"], links: [{ type: "Website", href: "https://iriffa.vercel.app", icon: Globe }], image: "/projects/iriffa.png", video: "" },
		{ title: "FRP Framework", href: "https://github.com/Faroeste-Roleplay/frp_core", dates: "Open source", active: false, description: "Framework open source para RedM.", technologies: ["Lua", "RedM", "Game Development"], links: [{ type: "GitHub", href: "https://github.com/Faroeste-Roleplay/frp_core", icon: Github }], image: "/projects/faroeste.png", video: "" }
	],
	hackathons: [
		{
			title: "Hack Western 5",
			dates: "November 23rd - 25th, 2018",
			location: "London, Ontario",
			description:
				"Developed a mobile application that delivered bedtime stories to children using augmented reality.",
			image: "/placeholder.jpg",
			links: []
		},
		{
			title: "Hack The North",
			dates: "September 14th - 16th, 2018",
			location: "Waterloo, Ontario",
			description:
				"Developed a mobile application to distribute university campus events in real time.",
			image: "/placeholder.jpg",
			links: []
		},
		{
			title: "DeveloperWeek Hackathon",
			dates: "February 3rd - 4th, 2018",
			location: "San Francisco, California",
			description:
				"Built a web application that aggregated social media signals around cryptocurrencies and forecast price movement.",
			image: "/placeholder.jpg",
			links: [{ title: "Github", href: "https://github.com/cryptotrends/cryptotrends", icon: Github }]
		},
		{
			title: "Make School's Student App Competition 2017",
			dates: "May 19th - 21st, 2017",
			location: "International",
			description: "Improved PocketDoc and submitted it to an online student competition.",
			image: "/placeholder.jpg",
			links: [
				{ title: "Devpost", href: "https://devpost.com/software/pocketdoc-react-native", icon: Globe },
				{ title: "YouTube", href: "https://www.youtube.com/watch?v=XwFdn5Rmx68", icon: Youtube }
			]
		}
	]
};

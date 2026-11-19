import { Globe, type LucideIcon } from "lucide-react"

export type Project = {
	id: string
	title: string
	category: "web" | "games" | "music"
	icon: LucideIcon
	description: string
	longDescription: string
	additionalDescription: string
	tools: string[]
	image: string
	features: string[]
	liveLink?: string
}

export const projects: Project[] = [
	{
		id: "liaison-pro",
		title: "LiaisonPro",
		category: "web",
		icon: Globe,
		description: "Notary Checklist PWA for liaison work.",
		longDescription: "Installable on mobile, works offline, with document checklists, client tracker, and auto-generated messages. Built for real field use.",
		additionalDescription: "Try It: Tap 3 dots on your mobile browser then find install and create shortcut. Enjoy!",
		tools: ["React", "Tailwind", "Vite", "VitePWA", "Vercel"],
		image: "/liaison_home.jpg",
		features: ["Mobile friendly", "Installable", "Works offline"],
		liveLink: "https://liason-pro.vercel.app/",
	},
	{
		id: "notary-public",
		title: "Notary Public",
		category: "web",
		icon: Globe,
		description: "Demo landing page for notaty public office.",
		longDescription: "Introduce the business details to users who wants to know the notary details.",
		additionalDescription: "Demo Only.",
		tools: ["React", "Tailwind", "Vite", "VitePWA", "Vercel"],
		image: "/notary_public.jpg",
		features: ["Mobile friendly", "Installable", "Works offline"],
		liveLink: "https://notary-public.jomarescalera.workers.dev",
	},
]

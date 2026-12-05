import { Globe, Music, Joystick, type LucideIcon } from "lucide-react"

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
	{
		id: "chop",
		title: "Lo-Fi | Chop",
		category: "music",
		icon: Music,
		description: "Lo-Fi Music giving upbeat vibes.",
		longDescription: "Feel the sound of every kick!",
		additionalDescription: "",
		tools: ["FL Studio"],
		image: "https://res.cloudinary.com/zkouog4k/image/upload/f_auto,q_auto/chop",
		features: ["Improvising", "Listening to old schools"],
		liveLink: "https://www.youtube.com/watch?v=rgVKpgRpoUU",
	},
	{
		id: "ban",
		title: "Future Bass | Ban",
		category: "music",
		icon: Music,
		description: "Futuristic Type Music",
		longDescription: "Listen and enjoy the nature of this genre.",
		additionalDescription: "",
		tools: ["FL Studio"],
		image: "https://res.cloudinary.com/zkouog4k/image/upload/v1796486572/ban.jpg",
		features: ["Music drop", "Unique sounds", "Start to Finish"],
		liveLink: "https://www.youtube.com/watch?v=lUAdt7AK2_Q",
	},
	{
		id: "solo-improvise",
		title: "Guitar Solo Improvise",
		category: "music",
		icon: Music,
		description: "Solo improvising/composing",
		longDescription: "Just noodling.",
		additionalDescription: "",
		tools: ["Electric Guitar", "Multi-FX", "In-ear Earphones"],
		image: "https://res.cloudinary.com/zkouog4k/image/upload/v1796486968/guitar-improvise.jpg",
		features: ["Guitar Solo", "Alternative Rock"],
		liveLink: "https://www.youtube.com/watch?v=Kuj6EpnGn0o",
	},
	{
		id: "paghinga",
		title: "Paghinga",
		category: "music",
		icon: Music,
		description: "Original composed.",
		longDescription: "I wrote this for me. So it will remind myself, no matter what happened i need to rest.",
		additionalDescription: "Even just for a little bit then fight again. Go with the flow of life.",
		tools: ["Acoustic Guitar", "In-ear Earphones"],
		image: "https://res.cloudinary.com/zkouog4k/image/upload/v1796488185/paghinga-jmr.jpg",
		features: ["Original compose", "Pop", "Sentimental", "Acoustic"],
		liveLink: "https://open.spotify.com/album/7MDlQMCy9E8z2GjWNirNq0",
	},
	{
		id: "the-tunnel",
		title: "The Tunnel",
		category: "games",
		icon: Joystick,
		description: "A meticulously crafted, dark tunnel environment.",
		longDescription: "Dive into 'THE TUNNEL,' my latest Roblox horror project! This video showcases the current state of a psychological horror experience I'm building, focusing on atmosphere, dread, and unsettling encounters.",
		additionalDescription: "",
		tools: ["Roblox"],
		image: "https://res.cloudinary.com/zkouog4k/image/upload/f_auto,q_auto/the-tunnel",
		features: ["Disturbing blood-like decals", "Cryptic graffiti", "Numerous faceless figures"],
		liveLink: "https://www.youtube.com/watch?v=dHx4ZjjgdTM&t=187s",
	},
]

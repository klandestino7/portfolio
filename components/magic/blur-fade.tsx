"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type BlurFadeProps = {
	children: React.ReactNode;
	className?: string;
	duration?: number;
	delay?: number;
	yOffset?: number;
	blur?: string;
};

export function BlurFade({
	children,
	className,
	duration = 0.4,
	delay = 0,
	yOffset = 8,
	blur = "2px"
}: BlurFadeProps) {
	return (
		<motion.div
			initial={{ opacity: 0, y: yOffset, filter: `blur(${blur})` }}
			animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
			transition={{ duration, delay: 0.04 + delay, ease: "easeOut" }}
			className={cn(className)}
		>
			{children}
		</motion.div>
	);
}

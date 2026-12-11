"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

type DockDirection = "top" | "middle" | "bottom";

type DockContextValue = {
	mouseX: number;
	magnification: number;
	distance: number;
};

const DockContext = React.createContext<DockContextValue>({
	mouseX: Number.POSITIVE_INFINITY,
	magnification: 60,
	distance: 140
});

const dockVariants = cva(
	"mx-auto mt-8 flex h-[58px] w-max gap-2 rounded-2xl border border-border bg-background/80 p-2 backdrop-blur-md"
);

type DockProps = React.HTMLAttributes<HTMLDivElement> & {
	magnification?: number;
	distance?: number;
	direction?: DockDirection;
};

export function Dock({
	className,
	magnification = 60,
	distance = 140,
	direction = "middle",
	children,
	...props
}: DockProps) {
	const [mouseX, setMouseX] = React.useState(Number.POSITIVE_INFINITY);

	return (
		<DockContext.Provider value={{ mouseX, magnification, distance }}>
			<div
				onMouseMove={(event) => setMouseX(event.pageX)}
				onMouseLeave={() => setMouseX(Number.POSITIVE_INFINITY)}
				className={cn(
					dockVariants(),
					direction === "top" && "items-start",
					direction === "middle" && "items-center",
					direction === "bottom" && "items-end",
					className
				)}
				{...props}
			>
				{children}
			</div>
		</DockContext.Provider>
	);
}

type DockIconProps = React.HTMLAttributes<HTMLDivElement> & {
	magnification?: number;
	distance?: number;
};

export function DockIcon({
	className,
	children,
	magnification,
	distance,
	...props
}: DockIconProps) {
	const context = React.useContext(DockContext);
	const iconRef = React.useRef<HTMLDivElement>(null);
	const [width, setWidth] = React.useState(38);

	React.useEffect(() => {
		const node = iconRef.current;
		if (!node) {
			return;
		}

		const nextMagnification = magnification ?? context.magnification;
		const nextDistance = distance ?? context.distance;
		const bounds = node.getBoundingClientRect();
		const distanceFromCenter = context.mouseX - bounds.x - bounds.width / 2;

		if (!Number.isFinite(context.mouseX)) {
			setWidth(38);
			return;
		}

		const ratio = Math.max(0, 1 - Math.abs(distanceFromCenter) / nextDistance);
		setWidth(38 + (nextMagnification - 38) * ratio);
	}, [context.distance, context.magnification, context.mouseX, distance, magnification]);

	return (
		<div
			ref={iconRef}
			style={{ width, height: width }}
			className={cn(
				"flex aspect-square cursor-pointer items-center justify-center rounded-full transition-[width,height] duration-200",
				className
			)}
			{...props}
		>
			{children}
		</div>
	);
}

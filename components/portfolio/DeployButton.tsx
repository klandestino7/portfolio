"use client";

import { GlassActionButton } from "@/components/liquid-glass/glass-action-button";

export function DeployButton() {
	return (
		<GlassActionButton
			size="md"
			material="tinted"
			className="bg-neutral-900 text-white transition-colors duration-300 data-[state=success]:bg-[#30d158] data-[state=success]:text-neutral-950 dark:bg-white dark:text-neutral-900 dark:data-[state=success]:bg-[#30d158] dark:data-[state=success]:text-neutral-950"
			pendingLabel="Deploying…"
			successLabel="Deployed"
			onAction={async () => Promise.resolve()}
		>
			Deploy
		</GlassActionButton>
	);
}

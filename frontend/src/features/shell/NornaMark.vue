<script setup lang="ts">
import {cn} from 'audhumla'
import type {HTMLAttributes} from 'vue'

const props = defineProps<{
	class?: HTMLAttributes['class']
}>()
</script>

<template>
	<!-- Three threads, one per Norn, woven at a single knot. Brand colors, the same in both themes. -->
	<span
		:class="cn('inline-block size-6 shrink-0 overflow-hidden rounded-ctl', props.class)"
		aria-hidden="true"
	>
		<svg
			viewBox="0 0 24 24"
			class="block size-full"
			fill="none"
		>
			<rect
				width="24"
				height="24"
				class="fill-(--norna-mark-ground)"
			/>
			<g
				stroke-linecap="round"
				stroke-width="1.2"
			>
				<path
					d="M3 7C7.5 7 9.2 17 12 12S16.5 7 21 17M3 17C7.5 17 9.2 7 12 12S16.5 17 21 7"
					class="stroke-(--norna-mark-thread)"
				/>
				<path
					d="M3 12H21"
					class="stroke-(--norna-mark-ink)"
					stroke-width="1.45"
				/>
			</g>
			<rect
				x="10.2"
				y="10.2"
				width="3.6"
				height="3.6"
				rx="0.55"
				class="fill-(--norna-mark-ink)"
				transform="rotate(45 12 12)"
			/>
		</svg>
	</span>
</template>

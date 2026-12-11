<script setup lang="ts">
import {AuSkeleton, cn} from 'audhumla'

defineProps<{
	inPanel: boolean
}>()
</script>

<template>
	<div
		aria-hidden="true"
		:class="cn('grid gap-3 pt-18', inPanel ? 'px-5' : 'mx-auto max-w-3xl px-4 md:px-6')"
	>
		<div class="flex items-center gap-3">
			<AuSkeleton class="size-5.5 rounded-inner" />
			<AuSkeleton class="h-6 w-3/4" />
		</div>
		<div
			v-for="index in 4"
			:key="index"
			class="flex gap-4 pt-2"
		>
			<AuSkeleton class="h-4 w-24" />
			<AuSkeleton class="h-4 w-40" />
		</div>
		<AuSkeleton class="mt-6 h-24 w-full" />
	</div>
</template>

<script setup lang="ts">
import {AuChip} from 'audhumla'
import type {Label} from '@/client/generated'

/** A task's featured labels as small chips, before its title wherever the task shows up. */
defineProps<{
	labels: readonly Label[]
}>()
</script>

<template>
	<span
		v-if="labels.length"
		class="inline-flex shrink-0 gap-1"
	>
		<AuChip
			v-for="label in labels"
			:key="label.id"
			size="sm"
			:color="label.hex_color"
			class="max-w-28"
		>
			{{ label.title }}
		</AuChip>
	</span>
</template>

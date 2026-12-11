<script setup lang="ts">
import {AuIcon, AuMenu, type AuMenuEntry} from 'audhumla'
import {Ellipsis} from '@lucide/vue'


/** A row of an admin list that opens its actions: a menu on wide screens, an action sheet on phones. */
defineProps<{
	items: AuMenuEntry[]
	// Heads the action sheet.
	title: string
}>()

// The menu root renders no element: attributes go to the row itself.
defineOptions({inheritAttrs: false})
</script>

<template>
	<AuMenu
		:items="items"
		:title="title"
	>
		<template #trigger>
			<button
				v-bind="$attrs"
				type="button"
				class="
					flex min-h-13 w-full cursor-pointer items-center gap-3 px-4 py-2 text-start transition-colors
					hover:bg-surface-sunken
					focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent
					data-[state=open]:bg-surface-sunken
					@2xl:px-6
					pointer-coarse:min-h-15
				"
			>
				<slot />
				<AuIcon
					:icon="Ellipsis"
					class="shrink-0 text-ink-faint"
				/>
			</button>
		</template>
	</AuMenu>
</template>

<script setup lang="ts">
import {AuIcon, AuKbd, cn, type AuMenuAction, type AuMenuEntry} from 'audhumla'
import {computed} from 'vue'
import {
	ContextMenuItem,
	ContextMenuLabel,
	ContextMenuSeparator,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
} from 'reka-ui'

import {Check} from '@lucide/vue'


const props = defineProps<{
	items: AuMenuEntry[]
	// dropdown and context render Reka menu items; sheet renders a touch list of buttons.
	kind: 'dropdown' | 'context' | 'sheet'
}>()

const emit = defineEmits<{
	// Sheet only: the parent closes the sheet after an action runs.
	select: []
}>()

const parts = computed(() => props.kind === 'context'
	? {item: ContextMenuItem, label: ContextMenuLabel, separator: ContextMenuSeparator}
	: {item: DropdownMenuItem, label: DropdownMenuLabel, separator: DropdownMenuSeparator})

function isAction(entry: AuMenuEntry): entry is AuMenuAction {
	return entry.type === undefined || entry.type === 'item'
}

function runFromSheet(action: AuMenuAction) {
	emit('select')
	action.onSelect()
}
</script>

<template>
	<template v-if="kind === 'sheet'">
		<template
			v-for="(entry, i) in items"
			:key="i"
		>
			<div
				v-if="entry.type === 'separator'"
				class="my-1 h-px bg-line"
				role="separator"
			/>
			<p
				v-else-if="entry.type === 'label'"
				class="px-5 pt-3 pb-1 caption"
			>
				{{ entry.label }}
			</p>
			<button
				v-else-if="isAction(entry)"
				type="button"
				:disabled="entry.disabled"
				:class="cn(
					'flex h-12 w-full cursor-pointer items-center gap-3.5 px-5 text-start text-md',
					'active:bg-surface-sunken disabled:opacity-50',
					entry.tone === 'danger' ? 'text-danger' : 'text-ink',
				)"
				@click="runFromSheet(entry)"
			>
				<AuIcon
					v-if="entry.icon"
					:icon="entry.icon"
					size="lg"
					:class="entry.tone === 'danger' ? undefined : 'text-ink-muted'"
				/>
				<span class="flex-1">{{ entry.label }}</span>
				<AuIcon
					v-if="entry.checked"
					:icon="Check"
					size="lg"
					class="text-accent"
				/>
			</button>
		</template>
	</template>
	<template v-else>
		<template
			v-for="(entry, i) in items"
			:key="i"
		>
			<component
				:is="parts.separator"
				v-if="entry.type === 'separator'"
				class="-mx-1 my-1 h-px bg-line"
			/>
			<component
				:is="parts.label"
				v-else-if="entry.type === 'label'"
				class="px-2 pt-2 pb-1 caption"
			>
				{{ entry.label }}
			</component>
			<component
				:is="parts.item"
				v-else-if="isAction(entry)"
				:disabled="entry.disabled"
				:class="cn(
					'flex h-8 cursor-pointer items-center gap-2.5 rounded-inner px-2 text-base outline-none select-none',
					'data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-surface-sunken',
					entry.tone === 'danger' ? 'text-danger' : 'text-ink',
				)"
				@select="entry.onSelect"
			>
				<AuIcon
					v-if="entry.icon"
					:icon="entry.icon"
					:class="entry.tone === 'danger' ? undefined : 'text-ink-faint'"
				/>
				<span class="flex-1 truncate">{{ entry.label }}</span>
				<AuIcon
					v-if="entry.checked"
					:icon="Check"
					class="text-accent"
				/>
				<AuKbd
					v-if="entry.shortcut"
					:shortcut="entry.shortcut"
				/>
			</component>
		</template>
	</template>
</template>

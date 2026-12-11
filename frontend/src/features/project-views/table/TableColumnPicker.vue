<script setup lang="ts">
import {AuAdaptivePopover, AuButton, AuCheckbox} from 'audhumla'
import {useI18n} from 'vue-i18n'
import {Columns3} from '@lucide/vue'


import {TABLE_COLUMNS, type TableColumnKey} from './columns'

/** Which columns the table shows; remembered on this device. */
const visible = defineModel<TableColumnKey[]>({required: true})

const {t} = useI18n()

function toggle(key: TableColumnKey, shown: boolean | 'indeterminate') {
	visible.value = shown === true
		? TABLE_COLUMNS.filter(column => column.key === key || visible.value.includes(column.key)).map(column => column.key)
		: visible.value.filter(candidate => candidate !== key)
}
</script>

<template>
	<AuAdaptivePopover
		:title="t('projectView.table.columns')"
		align="end"
		class="w-60"
	>
		<template #trigger>
			<AuButton
				variant="ghost"
				size="sm"
				:icon="Columns3"
				:aria-label="t('projectView.table.columns')"
				class="shrink-0 text-ink-muted"
			>
				<span class="hidden @md:inline">{{ t('projectView.table.columns') }}</span>
			</AuButton>
		</template>
		<div class="grid gap-0.5 p-2">
			<AuCheckbox
				v-for="column in TABLE_COLUMNS"
				:key="column.key"
				:model-value="visible.includes(column.key)"
				:disabled="column.required"
				class="rounded-inner px-2 py-1.5 hover:bg-surface-sunken pointer-coarse:py-2.5"
				@update:modelValue="shown => toggle(column.key, shown)"
			>
				{{ t(`projectView.table.column.${column.key}`) }}
			</AuCheckbox>
		</div>
	</AuAdaptivePopover>
</template>

<script setup lang="ts">
import {AuAdaptivePopover, AuChip} from 'audhumla'
import {ref} from 'vue'
import {CalendarDays} from '@lucide/vue'

import {useAuthStore} from '@/stores/auth'
import UiCalendar from '@/ui/UiCalendar.vue'

/** One end of a custom range: a chip that opens a calendar. */
defineProps<{
	// Names the calendar ("From", "To").
	title: string
	// What the chip shows, e.g. "From 1 Sep".
	text: string
}>()

const model = defineModel<Date>({required: true})

const authStore = useAuthStore()
const open = ref(false)

function pick(day: Date | null) {
	if (day) {
		model.value = day
		open.value = false
	}
}
</script>

<template>
	<AuAdaptivePopover
		v-model:open="open"
		:title="title"
		class="w-72"
	>
		<template #trigger>
			<AuChip
				as="button"
				pressed
				:icon="CalendarDays"
				class="shrink-0 tabular-nums pointer-coarse:h-10 pointer-coarse:px-3"
			>
				{{ text }}
			</AuChip>
		</template>
		<div class="p-3 pointer-coarse:px-4">
			<UiCalendar
				:model-value="model"
				:week-starts-on="authStore.settings.week_start"
				@update:modelValue="pick"
			/>
		</div>
	</AuAdaptivePopover>
</template>

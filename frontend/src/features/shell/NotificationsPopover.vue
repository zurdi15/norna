<script setup lang="ts">
import {AuAdaptivePopover} from 'audhumla'
import {ref} from 'vue'
import {useI18n} from 'vue-i18n'


import NotificationList from './NotificationList.vue'

// Wraps any trigger (a sidebar link, a bell button) around the notification list.
withDefaults(defineProps<{
	side?: 'top' | 'right' | 'bottom' | 'left'
	align?: 'start' | 'center' | 'end'
}>(), {
	side: 'right',
	align: 'start',
})

const {t} = useI18n()
const open = ref(false)
</script>

<template>
	<AuAdaptivePopover
		v-model:open="open"
		:title="t('notifications.title')"
		:side="side"
		:align="align"
		class="w-auto p-0"
	>
		<template #trigger>
			<slot />
		</template>
		<NotificationList @navigate="open = false" />
	</AuAdaptivePopover>
</template>

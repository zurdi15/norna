<script setup lang="ts">
import {AuAlert, AuButton} from 'audhumla'
import {useI18n} from 'vue-i18n'


/** Something didn't load, with a way to try again. */
const emit = defineEmits<{
	retry: []
}>()

const {t} = useI18n()
</script>

<template>
	<AuAlert tone="danger">
		<div class="flex flex-wrap items-center gap-x-3 gap-y-1">
			<span class="flex-1">{{ t('settingsIntegrations.loadFailed') }}</span>
			<AuButton
				variant="ghost"
				size="sm"
				class="-my-1 pointer-coarse:h-9"
				@click="emit('retry')"
			>
				{{ t('settingsIntegrations.retry') }}
			</AuButton>
		</div>
	</AuAlert>
</template>

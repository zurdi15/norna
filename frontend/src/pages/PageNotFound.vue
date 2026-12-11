<script setup lang="ts">
import {AuButton, AuEmptyState} from 'audhumla'
import {RouterLink} from 'vue-router'
import {useI18n} from 'vue-i18n'
import {House} from '@lucide/vue'

import {useTitle} from '@/composables/useTitle'

const {t} = useI18n()
useTitle(() => t('notFound.title'))
</script>

<template>
	<div class="grid min-h-[70dvh] place-items-center px-4">
		<AuEmptyState
			:title="t('notFound.title')"
			:description="t('notFound.description')"
		>
			<template #actions>
				<AuButton
					:as="RouterLink"
					:to="{name: 'home'}"
					variant="primary"
					:icon="House"
				>
					{{ t('notFound.home') }}
				</AuButton>
			</template>
		</AuEmptyState>
	</div>
</template>

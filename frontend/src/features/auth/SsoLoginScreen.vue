<script setup lang="ts">
import {LogIn} from '@lucide/vue'
import {useI18n} from 'vue-i18n'

import type {Provider} from '@/client/generated'
import NornaMark from '@/features/shell/NornaMark.vue'
import {redirectToProvider} from '@/helpers/redirectToProvider'
import UiAlert from '@/ui/UiAlert.vue'
import UiButton from '@/ui/UiButton.vue'

// The signed-out screen when single sign-on is the only way in. Mirrors Audhumla's
// AuLoginScreen, which replaces it once Norna uses the library.
defineProps<{
	providers: readonly Provider[]
	error?: string
}>()

const {t} = useI18n()
</script>

<template>
	<main class="flex min-h-dvh items-center justify-center px-4 pt-safe pb-safe">
		<div class="w-full max-w-sm rounded-lg border border-line bg-surface p-6 text-center shadow-raised">
			<NornaMark class="mx-auto size-16 rounded-sheet" />
			<h1 class="mt-4 text-lg font-semibold tracking-tight">
				Norna
			</h1>
			<p class="mt-1 text-sm text-pretty text-ink-muted">
				{{ t('about.tagline') }}
			</p>
			<UiAlert
				v-if="error"
				tone="danger"
				class="mt-4 text-start"
			>
				{{ error }}
			</UiAlert>
			<div class="mt-6 grid gap-2">
				<UiButton
					v-for="provider in providers"
					:key="provider.key"
					variant="primary"
					size="lg"
					block
					:icon="LogIn"
					@click="redirectToProvider(provider)"
				>
					{{ provider.name }}
				</UiButton>
			</div>
		</div>
	</main>
</template>

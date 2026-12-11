import {computed, readonly, ref, watch} from 'vue'
import {createSharedComposable, tryOnMounted, usePreferredColorScheme} from '@vueuse/core'
import {applyColorScheme, type ColorSchemePreference} from 'audhumla'

import {useAuthStore} from '@/stores/auth'

/**
 * Applies the user's saved choice (light, dark or auto) to the page: Audhumla pins it on
 * `<html data-scheme>` and syncs the browser chrome with the canvas token.
 */
export const useColorScheme = createSharedComposable(() => {
	const authStore = useAuthStore()
	const store = computed(() => authStore.settings.frontend_settings.color_schema)
	const preference = computed<ColorSchemePreference>(() => store.value === 'auto' ? 'system' : store.value)
	const isDark = ref(false)

	function apply() {
		isDark.value = applyColorScheme(preference.value) === 'dark'
	}

	watch(preference, apply, {flush: 'post'})

	const systemScheme = usePreferredColorScheme()
	watch(systemScheme, () => preference.value === 'system' && apply())

	tryOnMounted(apply)

	return {
		store,
		isDark: readonly(isDark),
	}
})

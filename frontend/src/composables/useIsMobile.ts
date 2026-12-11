import {useBreakpoints} from 'audhumla'
import {computed} from 'vue'
import {createSharedComposable} from '@vueuse/core'


// "Mobile" is everything below Tailwind's md breakpoint.
export const useIsMobile = createSharedComposable(() => {
	const {isMd} = useBreakpoints()
	return computed(() => !isMd.value)
})

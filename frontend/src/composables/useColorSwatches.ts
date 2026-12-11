import {computed} from 'vue'
import {useI18n} from 'vue-i18n'
import type {AuColorSwatch} from 'audhumla'

import palette from '@/constants/labelColors.json'

/** Norna's palette for labels and projects, named in the user's language. */
export function useColorSwatches() {
	const {t} = useI18n()
	return computed<AuColorSwatch[]>(() => palette.swatches.map(swatch => ({
		value: swatch.value,
		label: t(`ui.color.swatches.${swatch.name}`),
	})))
}

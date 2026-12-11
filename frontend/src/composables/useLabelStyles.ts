import type {Label} from '@/client/generated'
import {contrastInk} from 'audhumla'

export function getLabelColor(label: Label): string {
	const color = label.hex_color ?? ''
	if (color === '' || color.startsWith('#') || color.startsWith('var(')) {
		return color
	}

	return `#${color}`
}

export function useLabelStyles() {
	function getLabelStyles(label: Label) {
		const color = getLabelColor(label)
		return {
			'background': color || 'var(--au-line)',
			'color': color ? contrastInk(color) : 'var(--au-ink)',
		}
	}

	return {
		getLabelStyles,
	}
}

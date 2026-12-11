import type {Component} from 'vue'

export interface UiMenuAction {
	type?: 'item'
	label: string
	icon?: Component
	// Hint only; the shortcut itself is registered elsewhere.
	shortcut?: string
	tone?: 'default' | 'danger'
	// Shows a check mark: for picking one option out of a group, like the theme.
	checked?: boolean
	disabled?: boolean
	onSelect: () => void
}

export interface UiMenuSeparator {
	type: 'separator'
}

export interface UiMenuHeading {
	type: 'label'
	label: string
}

export type UiMenuEntry = UiMenuAction | UiMenuSeparator | UiMenuHeading

export const menuPanelClass = [
	'z-(--z-popover) min-w-52 rounded-card border border-line bg-surface-raised p-1 shadow-overlay focus:outline-none',
	'data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in',
]

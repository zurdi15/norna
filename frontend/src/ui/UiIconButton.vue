<script setup lang="ts">
import {AuIconButton, AuTooltip, type ButtonSize, type ButtonTone, type ButtonVariant} from 'audhumla'
import type {Component, HTMLAttributes} from 'vue'

import vShortcut from '@/directives/shortcut'

/**
 * Icon-only button with Norna's conventions on top of AuIconButton: the label doubles as a
 * tooltip, which also shows the shortcut, and `bindShortcut` makes that shortcut press it.
 */
const props = withDefaults(defineProps<{
	icon: Component
	label: string
	variant?: ButtonVariant
	tone?: ButtonTone
	size?: ButtonSize
	as?: string | Component
	type?: 'button' | 'submit' | 'reset'
	disabled?: boolean
	loading?: boolean
	shortcut?: string
	bindShortcut?: boolean
	tooltip?: boolean
	tooltipSide?: 'top' | 'right' | 'bottom' | 'left'
	class?: HTMLAttributes['class']
}>(), {
	variant: 'ghost',
	tone: 'default',
	size: 'md',
	as: 'button',
	type: 'button',
	disabled: false,
	loading: false,
	shortcut: undefined,
	bindShortcut: false,
	tooltip: true,
	tooltipSide: 'top',
	class: undefined,
})

// The root is the tooltip wrapper (a fragment), so attributes and listeners from a parent,
// such as a menu trigger using as-child, must be forwarded to the button explicitly.
defineOptions({inheritAttrs: false})
</script>

<template>
	<AuTooltip
		:content="label"
		:shortcut="shortcut"
		:side="tooltipSide"
		:disabled="!tooltip"
	>
		<AuIconButton
			v-shortcut="props.bindShortcut && props.shortcut ? props.shortcut : ''"
			v-bind="$attrs"
			:icon="icon"
			:label="label"
			:as="as"
			:type="type"
			:variant="variant"
			:tone="tone"
			:size="size"
			:disabled="disabled"
			:loading="loading"
			:class="props.class"
		/>
	</AuTooltip>
</template>

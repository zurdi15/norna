<script setup lang="ts">
import {AuColorSwatches, AuField, AuInput, AuTextarea, toCssHex} from 'audhumla'
import {computed, ref} from 'vue'
import {useI18n} from 'vue-i18n'

import {useColorSwatches} from '@/composables/useColorSwatches'

export interface LabelFormValue {
	title: string
	hex_color: string
	description: string
}

/** A label's name, color and note. The page owns the submit button. */
defineProps<{
	formId: string
}>()

const emit = defineEmits<{
	submit: []
}>()

const model = defineModel<LabelFormValue>({required: true})

const {t} = useI18n()
const swatches = useColorSwatches()
const touched = ref(false)
const titleError = computed(() => touched.value && model.value.title.trim() === '' ? t('labels.titleRequired') : undefined)

const color = computed({
	get: () => toCssHex(model.value.hex_color) ?? '',
	set: hex => model.value = {...model.value, hex_color: hex},
})

function submit() {
	touched.value = true
	if (model.value.title.trim() !== '') {
		emit('submit')
	}
}
</script>

<template>
	<form
		:id="formId"
		class="grid gap-5"
		novalidate
		@submit.prevent="submit"
	>
		<AuField
			:label="t('labels.titleLabel')"
			:error="titleError"
			required
		>
			<AuInput
				v-model="model.title"
				data-autofocus
				autocomplete="off"
				@blur="touched = true"
			/>
		</AuField>
		<AuField :label="t('labels.color')">
			<AuColorSwatches
				v-model="color"
				:swatches="swatches"
				:label="t('labels.color')"
			/>
		</AuField>
		<AuField :label="t('labels.description')">
			<AuTextarea
				v-model="model.description"
				rows="2"
			/>
		</AuField>
	</form>
</template>

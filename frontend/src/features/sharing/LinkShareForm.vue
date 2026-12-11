<script setup lang="ts">
import {AuButton, AuField, AuInput, AuSelect} from 'audhumla'
import {computed} from 'vue'
import {useI18n} from 'vue-i18n'

import type {createLinkShareDraft} from '@/client/queries/linkShares'
import {normalizeSharePermission} from '@/client/queries/projectShares'
import type {Permission} from '@/constants/permissions'

import {usePermissions} from './permissions'

export type LinkShareDraft = ReturnType<typeof createLinkShareDraft>

/** A new public link: what it lets people do, and optionally a name and a password. */
defineProps<{
	loading: boolean
}>()

const emit = defineEmits<{
	submit: []
	cancel: []
}>()

const model = defineModel<LinkShareDraft>({required: true})

const {t} = useI18n()
const permissions = usePermissions()

const permission = computed<Permission>({
	get: () => normalizeSharePermission(model.value.permission),
	set: value => model.value = {...model.value, permission: value},
})
const name = computed({
	get: () => model.value.name,
	set: value => model.value = {...model.value, name: value},
})
const password = computed({
	get: () => model.value.password,
	set: value => model.value = {...model.value, password: value},
})
</script>

<template>
	<form
		class="grid gap-4 rounded-card border border-line bg-surface-sunken p-4"
		@submit.prevent="emit('submit')"
	>
		<AuField
			:label="t('projectShare.links.permission')"
			:hint="t('projectShare.links.permissionHint')"
		>
			<AuSelect
				v-model="permission"
				:items="permissions.options.value"
			/>
		</AuField>
		<div class="grid gap-4 sm:grid-cols-2">
			<AuField
				:label="t('projectShare.links.name')"
				:hint="t('projectShare.links.nameHint')"
			>
				<AuInput
					v-model="name"
					data-autofocus
					autocomplete="off"
					:placeholder="t('projectShare.links.namePlaceholder')"
				/>
			</AuField>
			<AuField
				:label="t('projectShare.links.password')"
				:hint="t('projectShare.links.passwordHint')"
			>
				<AuInput
					v-model="password"
					type="password"
					autocomplete="new-password"
				/>
			</AuField>
		</div>
		<div class="flex flex-wrap items-center justify-end gap-2">
			<AuButton
				variant="ghost"
				@click="emit('cancel')"
			>
				{{ t('ui.cancel') }}
			</AuButton>
			<AuButton
				type="submit"
				variant="primary"
				:loading="loading"
			>
				{{ t('projectShare.links.create') }}
			</AuButton>
		</div>
	</form>
</template>

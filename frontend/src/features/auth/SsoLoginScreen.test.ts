import {mount} from '@vue/test-utils'
import {describe, expect, it, vi} from 'vitest'

import type {Provider} from '@/client/generated'

import SsoLoginScreen from './SsoLoginScreen.vue'

vi.mock('vue-i18n', () => ({useI18n: () => ({t: (key: string) => key})}))

describe('SsoLoginScreen', () => {
	it('offers one button per provider, named after it, and stays put until pressed', () => {
		const location = {href: 'https://norna.example/login'}
		vi.stubGlobal('location', location)

		const wrapper = mount(SsoLoginScreen, {props: {providers: [{key: 'authelia', name: 'SSO'} as Provider]}})

		expect(wrapper.get('h1').text()).toBe('Norna')
		expect(wrapper.findAll('button').map(button => button.text())).toEqual(['SSO'])
		expect(location.href).toBe('https://norna.example/login')
		vi.unstubAllGlobals()
	})
})

import {describe, it, expect, vi} from 'vitest'

import type {Provider} from '@/client/generated'

describe('redirectToProvider', () => {
	it('builds an encoded authorization URL and keeps the provider query', async () => {
		const {redirectToProvider} = await import('./redirectToProvider')
		const location = {href: 'https://norna.example/login'}
		vi.stubGlobal('location', location)

		redirectToProvider({
			key: 'authentik',
			auth_url: 'https://id.example/authorize?prompt=login',
			client_id: 'norna',
			scope: '',
		} as Provider)

		const url = new URL(location.href)
		expect(url.origin + url.pathname).toBe('https://id.example/authorize')
		expect(url.searchParams.get('prompt')).toBe('login')
		expect(url.searchParams.get('client_id')).toBe('norna')
		expect(url.searchParams.get('scope')).toBe('openid email profile')
		expect(url.searchParams.get('redirect_uri')).toMatch(/\/auth\/openid\/authentik$/)
		expect(url.searchParams.get('state')).toBe(localStorage.getItem('state'))
		vi.unstubAllGlobals()
	})
})

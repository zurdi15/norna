import {getFullBaseUrl} from '@/helpers/getFullBaseUrl'
import {createRandomID} from '@/helpers/randomId'
import type {Provider} from '@/client/generated'
import {parseURL} from 'ufo'

export function getRedirectUrlFromCurrentFrontendPath(provider: Provider): string {
	// We're not using the redirect url provided by the server to allow redirects when using the electron app.
	// The implications are not quite clear yet hence the logic to pass in another redirect url still exists.
	const url = parseURL(window.location.href)
	const base = getFullBaseUrl()
	return `${url.protocol}//${url.host}${base}auth/openid/${provider.key}`
}

export const redirectToProvider = (provider: Provider) => {

	const redirectUrl = getRedirectUrlFromCurrentFrontendPath(provider)
	const state = createRandomID(24)
	localStorage.setItem('state', state)

	// URL keeps any query the provider's auth_url already carries and encodes our params.
	const url = new URL(provider.auth_url ?? '')
	url.searchParams.set('client_id', provider.client_id ?? '')
	url.searchParams.set('redirect_uri', redirectUrl)
	url.searchParams.set('response_type', 'code')
	url.searchParams.set('scope', provider.scope || 'openid email profile')
	url.searchParams.set('state', state)
	window.location.href = url.toString()
}

export const redirectToProviderOnLogout = (provider: Provider): boolean => {
	if (provider.logout_url) {
		window.location.href = provider.logout_url
		return true
	}
	return false
}

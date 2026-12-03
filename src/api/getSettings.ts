const BASE_URL = process.env.NEXT_PUBLIC_API_URL
const SETTINGS_URL = process.env.NEXT_PUBLIC_SETTINGS_URL

const getSettings = async () => {
	try {
		const res = await fetch(`${BASE_URL}${SETTINGS_URL}/get-settings`, {
			next: { revalidate: 3600 },
		})
		if (!res.ok) return []

		const { settings } = (await res.json()) ?? {}

		return settings ?? {}
	} catch (error) {
		console.log('Faild to fetch settings:', error)
	}
}
const getSiteName = async (): Promise<string> => {
	const { name } = await getSettings()
	return name || process.env.NEXT_PUBLIC_SITE_NAME || 'Access Denied'
}
export { getSettings, getSiteName }

import { useSyncExternalStore, useCallback } from 'react'

export const useMediaQuery = (query: string): boolean => {
	const subscribe = useCallback(
		(callback: () => void) => {
			const media = window.matchMedia(query)
			media.addEventListener('change', callback)
			return () => media.removeEventListener('change', callback)
		},
		[query],
	)

	const getSnapshot = () => window.matchMedia(query).matches

	// Wartość zwracana podczas renderowania po stronie serwera (SSR)
	const getServerSnapshot = () => false

	return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
export const useIsMobile = () => useMediaQuery('(max-width: 1200px)')
export const useIsMobilePanel = () => useMediaQuery('(max-width: 599px)')
export const useWidthGreater900 = () => useMediaQuery('(min-width: 901px)')
export const useWidthLess1300 = () => useMediaQuery('(max-width: 1299px)')
export const useWidthLess1100 = () => useMediaQuery('(max-width: 1099px)')
export const useWidthLess900 = () => useMediaQuery('(max-width: 899px)')
export const useWidthLess800 = () => useMediaQuery('(max-width: 799px)')
export const useWidthLess700 = () => useMediaQuery('(max-width: 699px)')
export const useWidthLess600 = () => useMediaQuery('(max-width: 599px)')

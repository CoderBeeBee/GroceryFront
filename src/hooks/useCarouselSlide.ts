import { MouseEvent, TouchEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react'

interface CarouselSlideProps<T> {
	data: T[]
}

const useCarouselSlide = <T, R extends HTMLElement = HTMLAnchorElement>({ data }: CarouselSlideProps<T>) => {
	const [visible, setVisible] = useState(4)
	const [isTransitioning, setIsTransitioning] = useState<boolean>(true)
	const [currentWidth, setCurrentWidth] = useState<number>(0)
	const [swipeStartX, setSwipeStartX] = useState<number>(0)

	const observerRef = useRef<ResizeObserver | null>(null)
	const trackRef = useRef<HTMLDivElement | null>(null)
	const isAnimatingRef = useRef<boolean>(false)

	const total = data.length
	// Czy w ogóle jest co przewijać?
	const canLoop = total > visible
	const clonesCount = canLoop ? visible : 0

	const [currentIndex, setCurrentIndex] = useState(clonesCount)
	const [prevResetKey, setPrevResetKey] = useState(`${clonesCount}-${total}`)

	// ✅ Zamiast useEffect: aktualizacja stanu w trakcie renderowania
	const resetKey = `${clonesCount}-${total}`
	if (resetKey !== prevResetKey) {
		setPrevResetKey(resetKey)
		setIsTransitioning(false)
		setCurrentIndex(clonesCount)
	}

	const extendedCards = useMemo(() => {
		if (!total) return []
		if (!canLoop) return data
		return [...data.slice(-clonesCount), ...data, ...data.slice(0, clonesCount)]
	}, [data, total, canLoop, clonesCount])

	useEffect(() => {
		const mq650 = window.matchMedia('(max-width: 649px)')
		const mq1000 = window.matchMedia('(max-width: 999px)')
		const mq1500 = window.matchMedia('(max-width: 1499px)')

		const handleBreakpointChange = () => {
			if (mq650.matches) setVisible(1)
			else if (mq1000.matches) setVisible(2)
			else if (mq1500.matches) setVisible(3)
			else setVisible(4)
		}

		handleBreakpointChange()

		mq650.addEventListener('change', handleBreakpointChange)
		mq1000.addEventListener('change', handleBreakpointChange)
		mq1500.addEventListener('change', handleBreakpointChange)

		return () => {
			mq650.removeEventListener('change', handleBreakpointChange)
			mq1000.removeEventListener('change', handleBreakpointChange)
			mq1500.removeEventListener('change', handleBreakpointChange)
		}
	}, [])

	const slideRef = useCallback((node: R | null) => {
		if (observerRef.current) {
			observerRef.current.disconnect()
			observerRef.current = null
		}

		if (!node) return

		const observer = new ResizeObserver(entries => {
			const width = entries[0]?.borderBoxSize[0]?.inlineSize ?? 0
			const track = trackRef.current
			if (!track) return

			const styles = getComputedStyle(track)
			const gap = parseFloat(styles.columnGap) || 0

			setCurrentWidth(width + gap)
		})

		observer.observe(node)
		observerRef.current = observer
	}, [])

	// Obsługa zapętlenia po dojściu do klonów
	useEffect(() => {
		if (!canLoop) return

		if (currentIndex >= total + clonesCount) {
			const timeout = setTimeout(() => {
				setIsTransitioning(false)
				setCurrentIndex(clonesCount)
				isAnimatingRef.current = false
			}, 500)
			return () => clearTimeout(timeout)
		}

		if (currentIndex < clonesCount) {
			const timeout = setTimeout(() => {
				setIsTransitioning(false)
				setCurrentIndex(total + clonesCount - 1)
				isAnimatingRef.current = false
			}, 500)
			return () => clearTimeout(timeout)
		}

		const unlockTimeout = setTimeout(() => {
			isAnimatingRef.current = false
		}, 300)
		return () => clearTimeout(unlockTimeout)
	}, [currentIndex, total, clonesCount, canLoop])

	// Przywrócenie animacji po cichym przeskoku
	useEffect(() => {
		if (!isTransitioning) {
			const raf = requestAnimationFrame(() => {
				requestAnimationFrame(() => {
					setIsTransitioning(true)
				})
			})
			return () => cancelAnimationFrame(raf)
		}
	}, [isTransitioning])

	const translateX = currentWidth * currentIndex

	const getClientX = (e: MouseEvent | TouchEvent): number => {
		if ('touches' in e && e.touches.length > 0) return e.touches[0].clientX
		if ('changedTouches' in e && e.changedTouches.length > 0) return e.changedTouches[0].clientX
		if ('clientX' in e) return e.clientX
		return 0
	}

	const handleSwipeStart = (e: MouseEvent | TouchEvent) => {
		setSwipeStartX(getClientX(e))
	}

	const handleSwipeEnd = (e: MouseEvent | TouchEvent) => {
		const swipeEndX = getClientX(e)
		const diff = +swipeEndX.toFixed(0) - +swipeStartX.toFixed(0)

		if (diff > 60) prevSlide()
		else if (diff < -60) nextSlide()

		setSwipeStartX(0)
	}

	const nextSlide = () => {
		if (!canLoop || isAnimatingRef.current) return
		isAnimatingRef.current = true
		setIsTransitioning(true)
		setCurrentIndex(i => i + 1)
	}

	const prevSlide = () => {
		if (!canLoop || isAnimatingRef.current) return
		isAnimatingRef.current = true
		setIsTransitioning(true)
		setCurrentIndex(i => i - 1)
	}

	return {
		slideRef,
		trackRef,
		isTransitioning,
		translateX,
		prevSlide,
		nextSlide,
		extendedCards,
		handleSwipeEnd,
		handleSwipeStart,
		canLoop,
	}
}

export default useCarouselSlide

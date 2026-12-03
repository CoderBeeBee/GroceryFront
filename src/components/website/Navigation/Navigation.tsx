'use client'
import Logo from '../../ui/Logo/Logo'
import DesktopNav from './DesktopNav/DesktopNav'
import MobileNav from './MobileNav/MobileNav'
import styles from './Navigation.module.scss'
import Hamburger from '../../../features/navigation/components/Hamburger/Hamburger'

import LanguageSwitcher from '../../../features/localization/components/Language/LanguageSwitcher'

import { toggleNavActions } from '@/src/store/useMenuStore'
import { Suspense, useEffect, useRef, useState } from 'react'
import NavCart from '../../../features/navigation/components/NavCart/NavCart'
import NavAccount from '@/src/features/navigation/components/NavAccount/NavAccount'
import NavSearch from '@/src/features/navigation/components/NavSearch/NavSearch'
import NavButton from '../../ui/NavButton/NavButton'
import { SearchSVG } from '@/src/assets/icons/GeneralIcons'
import { toggleSearch } from '@/src/store/useSearchStore'
import { Provider } from 'react-redux'
import { store } from '@/src/lib/store'
import clsx from 'clsx'
import { useIsMobile, useWidthLess600 } from '@/src/hooks/useMediaQuery'

const Navigation = ({ brandName }: { brandName: string }) => {
	const isMobile = useIsMobile()
	const widthLess600 = useWidthLess600()

	const actionRef = useRef<HTMLDivElement | null>(null)
	const [isScrollActive, setIsScrollActive] = useState<boolean>(false)
	const [isTransform, setIsTransform] = useState<boolean>(false)

	useEffect(() => {
		if (isMobile) return
		const handleClickOutside = (e: globalThis.MouseEvent) => {
			const target = e.target as HTMLElement
			const el = actionRef.current

			if (el && !el.contains(target)) {
				toggleNavActions(null)
			}
		}

		window.addEventListener('mousedown', handleClickOutside)

		return () => window.removeEventListener('mousedown', handleClickOutside)
	}, [isMobile])

	useEffect(() => {
		let lastScrollY = window.scrollY

		const handleScroll = () => {
			const currentScrollY = window.scrollY

			if (currentScrollY < 100) {
				setIsScrollActive(false)
			} else if (currentScrollY > lastScrollY) {
				// Scroll w dół
				setIsScrollActive(true)
				setIsTransform(true)
			} else if (currentScrollY < lastScrollY) {
				// Scroll w górę
				// setIsScrollActive(false)
				setIsTransform(false)
			}

			lastScrollY = currentScrollY
		}

		window.addEventListener('scroll', handleScroll, {
			passive: true,
		})

		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	return (
		<Provider store={store}>
			<header
				className={clsx(styles.navigationContainer, {
					[styles.pinNavigation]: isScrollActive,
					[styles.transformNavigation]: isTransform,
				})}>
				<div ref={actionRef} className={`row ${styles.navigationWrapper}`}>
					<Logo brandName={brandName} />
					<DesktopNav />
					<MobileNav />
					<div className={`${styles.navActions}`}>
						
						<NavSearch />
						{widthLess600 && (

							<NavButton ariaLabel="Open search" fn={toggleSearch}>
								{' '}
								<SearchSVG />
							</NavButton>
						)}
						<NavCart />
						{isMobile ? (
							<Hamburger />
						) : (
							<>
								<NavAccount />
								<Suspense fallback={null}>
									<LanguageSwitcher />
								</Suspense>
							</>
						)}
					</div>
				</div>
			</header>
		</Provider>
	)
}

export default Navigation

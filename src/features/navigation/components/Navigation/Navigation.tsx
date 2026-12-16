'use client'

import styles from './Navigation.module.scss'
import { toggleNavActions } from '@/src/store/useMenuStore'
import { Suspense, useEffect, useRef, useState } from 'react'
import NavAccount from '@/src/features/navigation/components/NavAccount/NavAccount'
import NavSearch from '@/src/features/navigation/components/NavSearch/NavSearch'
import { SearchSVG } from '@/src/assets/icons/GeneralIcons'
import { toggleSearch } from '@/src/store/useSearchStore'
import clsx from 'clsx'
import { useIsMobile, useWidthLess600 } from '@/src/hooks/useMediaQuery'
import Logo from '@/src/components/Logo/Logo'
import DesktopNav from '../DesktopNav/DesktopNav'
import MobileNav from '../MobileNav/MobileNav'
import NavButton from '@/src/components/NavButton/NavButton'
import NavCart from '../NavCart/NavCart'
import Hamburger from '../Hamburger/Hamburger'
import LanguageSwitcher from '@/src/features/localization/components/Language/LanguageSwitcher'
import Providers from '@/src/Providers/Providers'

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
		<Providers>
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
		</Providers>
	)
}

export default Navigation

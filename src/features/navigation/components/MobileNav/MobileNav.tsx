import styles from './MobileNav.module.scss'
import clsx from 'clsx'
import { closeMobileMenu, useMobileStore } from '@/src/store/useMobileStore'
import { useEffect } from 'react'
import MobileSettings from '../MobileSettings/MobileSettings'
import MobileMenu from '../MobileMenu/MobileMenu'
import CloseMobileMenu from '../CloseMobileMenu/CloseMobileMenu'
import { useAuthStore } from '@/src/store/useAuthStore'
import AuthNav from '../AuthNav/AuthNav'
import MobileNavAccount from '../MobileNavAccount/MobileNavAccount'
import { useIsMobile } from '@/src/hooks/useMediaQuery'

const MobileNav = () => {
	const { isOpen, isVisible } = useMobileStore()
	const { isLogged } = useAuthStore()

	const isMobile = useIsMobile()
	useEffect(() => {
		if (!isMobile) closeMobileMenu()
	}, [isMobile])

	return (
		<nav
			className={clsx(styles.mobileNav, {
				[styles.activeMobile]: isOpen,
				[styles.activeAnim]: isVisible,
			})}>
			<div className={`${styles.mobileNavWrapper}`}>
				<CloseMobileMenu />
				{!isLogged ? <AuthNav /> : <MobileNavAccount />}

				<MobileSettings />
				<MobileMenu />
			</div>
		</nav>
	)
}

export default MobileNav

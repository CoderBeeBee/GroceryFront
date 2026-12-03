import ActionLink from '@/src/features/navigation/components/ActionLink/ActionLink'
import styles from './AuthNav.module.scss'

import { useIsMobile } from '@/src/hooks/useMediaQuery'

const AuthNav = () => {
	const  isMobile  = useIsMobile()
	return (
		<div className={`${styles.authNavWrapper}`}>
			<ActionLink href="/sign-in" translation="AuthLink" styles={styles}>
				Log in
			</ActionLink>
			{!isMobile && (
				<ActionLink href="/create-account" translation="AuthLink" styles={styles}>
					Create Account
				</ActionLink>
			)}
		</div>
	)
}

export default AuthNav

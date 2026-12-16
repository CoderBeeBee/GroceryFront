import Providers from '@/src/Providers/Providers'
import Logo from '../../../../components/Logo/Logo'
import styles from './AuthLayout.module.scss'
import { getSiteName } from '@/src/api/getSettings'
import SocialLinks from '../../../../components/SocialLinks/SocialLinks'
import { ReactNode } from 'react'

const AuthLayout = async ({ children }: { children: ReactNode }) => {
	const name = await getSiteName()

	return (
		<div className={`${styles.authWrapper}`}>
			<div className={styles.authBackground}></div>
			<div className={styles.authFormWrapper}>
				<div className={styles.logoWrapper}>
					<Logo brandName={name} />
				</div>

				<Providers>{children}</Providers>
				<SocialLinks />
			</div>
		</div>
	)
}

export default AuthLayout

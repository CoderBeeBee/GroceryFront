import Providers from '@/src/features/Providers/Providers'
import Logo from '../../ui/Logo/Logo'
import styles from './Authorization.module.scss'
import { getSiteName } from "@/src/api/getSettings"
import SocialLinks from '../../ui/SocialLinks/SocialLinks'
import { ReactNode } from 'react'

const Authorization = async({children}:{children:ReactNode}) => {
 
	const name = await getSiteName()

	return (
		<div className={`${styles.authorizationWrapper}`}>
			<div className={styles.authorizationBackground}></div>
			<div className={styles.authorizationFormWrapper}>
				<div className={styles.logoWrapper}>
					<Logo brandName={name} />
				</div>
				
				<Providers>
					{children}
				</Providers>
				<SocialLinks />
			</div>
		</div>
	)
}

export default Authorization
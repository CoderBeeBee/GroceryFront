import { ReactNode } from 'react'
import styles from './VerifySubLayout.module.scss'
import Logo from '../../../../components/Logo/Logo'
import Providers from '@/src/Providers/Providers'
import { getTranslations } from 'next-intl/server'
import { getSiteName } from '@/src/api/getSettings'

interface SubscriptionLayoutProps {
	children: ReactNode
}

const VerifySubLayout = async ({ children }: SubscriptionLayoutProps) => {
	const t = await getTranslations('SubscriptionLayout')
	const name = await getSiteName()
	return (
		<Providers>
			<main className={styles.verifySubWrapper}>
				<div className={styles.verifySubContent}>
					<header className={styles.verifySubHeader}>
						<Logo brandName={name} />
					</header>

					{children}

					<footer className={styles.verifySubFooter}>
						<p>
							© {new Date().getFullYear()} {name}
						</p>
						<p>{t('Healthy choices every day')}</p>
					</footer>
				</div>
			</main>
		</Providers>
	)
}

export default VerifySubLayout

import { ReactNode } from 'react'
import styles from './SubscriptionLayout.module.scss'
import Logo from '../ui/Logo/Logo'
import Providers from '@/src/features/Providers/Providers'
import { getTranslations } from 'next-intl/server'
import { getSiteName } from '@/src/api/getSettings'

interface SubscriptionLayoutProps {
	children: ReactNode
}

const SubscriptionLayout = async ({ children }: SubscriptionLayoutProps) => {
	const t = await getTranslations('SubscriptionLayout')
	const name = await getSiteName()
	return (
		<Providers>
			<main className={styles.subscriptionLayout}>
				<div className={styles.subscriptionLayoutContainer}>
					<header className={styles.subscriptionLayoutHeader}>
						<Logo brandName={name}/>
					</header>

					{children}

					<footer className={styles.subscriptionLayoutFooter}>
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

export default SubscriptionLayout

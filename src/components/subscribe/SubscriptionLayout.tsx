
import { ReactNode } from 'react'
import styles from './SubscriptionLayout.module.scss'
import Logo from '../ui/Logo/Logo'
import { SITE_NAME } from '@/src/config/site'
import Providers from '@/src/features/Providers/Providers'
import { getTranslations } from 'next-intl/server'

interface SubscriptionLayoutProps {
	children: ReactNode
}

const SubscriptionLayout = async ({ children }: SubscriptionLayoutProps) => {
	const t = await getTranslations('SubscriptionLayout')
	return (
		<Providers>
			<main className={styles.subscriptionLayout}>
				<div className={styles.subscriptionLayoutContainer}>
					<header className={styles.subscriptionLayoutHeader}>
						<Logo />
					</header>

					{children}

					<footer className={styles.subscriptionLayoutFooter}>
						<p>
							© {new Date().getFullYear()} {SITE_NAME}
						</p>
						<p>{t('Healthy choices every day')}</p>
					</footer>
				</div>
			</main>
		</Providers>
	)
}

export default SubscriptionLayout

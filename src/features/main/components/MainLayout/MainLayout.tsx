import clsx from 'clsx'
import styles from './MainLayout.module.scss'

import BestSellers from '@/src/features/main/components/BestSellers/BestSellers'
import Categories from '@/src/features/main/components/Categories/Categories'
import Hero from '@/src/features/main/components/Hero/Hero'
import TrustSection from '@/src/features/main/components/TrustSection/TrustSection'
import Subscribe from '@/src/features/subscribe/components/Subscribe/Subscribe'

const MainLayout = () => {
	return (
		<main className={clsx(styles.mainLayoutWrapper)}>
			<Hero />
			<div className={styles.section}>
				<Categories />

				<BestSellers />
			</div>
			<TrustSection />
			<Subscribe />
		</main>
	)
}

export default MainLayout

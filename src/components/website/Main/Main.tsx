import clsx from 'clsx'
import styles from './Main.module.scss'

import BestSellers from '@/src/features/main/components/BestSellers/BestSellers'
import Categories from '@/src/features/main/components/Categories/Categories'
import Hero from '@/src/features/main/components/Hero/Hero'
import TrustSection from '@/src/features/main/components/TrustSection/TrustSection'
import Subscribe from '@/src/features/subscribe/Subscribe/Subscribe'


const Main = () => {
	return (
		<main className={clsx(styles.main)}>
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

export default Main

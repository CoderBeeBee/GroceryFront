import clsx from 'clsx'
import ProductCarousel from '../ProductCarousel/ProductCarousel'
import styles from './Categories.module.scss'
import Badges from '@/src/components/ui/Badges/Badges'
import { heroBadges, heroBadgesIcons } from '../../data/heroBadges'
import { getTranslations } from 'next-intl/server'
const Categories =async () => {
	const t = await getTranslations('Categories')
	return (
		<section className={clsx('row', styles.categoriesSection)}>
			<div className={styles.categoriesHeader}>
				<h2 className={styles.categoriesTitle}>{t('CategoriesTitle')}</h2>
				<p className={styles.categoriesDescription}> {t('CategoriesDescription')}</p>
			</div>
			<ProductCarousel />
			<div className={styles.categoriesBadges}>
				<Badges data={heroBadges} badgesIcons={heroBadgesIcons} />
			</div>
		</section>
	)
}

export default Categories

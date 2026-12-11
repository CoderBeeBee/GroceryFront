import ReviewsCarousel from './ReviewsCarousel/ReviewsCarousel'
import styles from './Reviews.module.scss'
import clsx from 'clsx'
import { Suspense } from 'react'
import ReviewsSkeleton from './ReviewsSkeleton/ReviewsSkeleton'
import { getTranslations } from 'next-intl/server'
import getReviews from '@/src/api/getReviews'

const Reviews = async () => {
	const t = await getTranslations('Reviews')
	const reviewsPromise = getReviews()
	
	return (
		<div className={clsx('row', styles.reviewsWrapper)}>
			<h3 className={styles.reviewsName}>{t('Title')}</h3>

			<Suspense fallback={<ReviewsSkeleton />}>
				<ReviewsCarousel reviewsPromise={reviewsPromise} />
			</Suspense>
		</div>
	)
}

export default Reviews

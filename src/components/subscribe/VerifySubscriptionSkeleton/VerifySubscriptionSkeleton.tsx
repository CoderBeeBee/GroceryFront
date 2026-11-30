import styles from './VerifySubscriptionSkeleton.module.scss'

const VerifySubscriptionSkeleton = () => {
	return (
		<section className={styles.newsletterSkeleton} aria-busy="true" aria-label="Weryfikacja subskrypcji...">
			<div className={styles.newsletterSkeletonContent}>
				
				<div className={`${styles.newsletterSkeletonIcon}`} />

				
				<div className={`${styles.skeleton} ${styles.newsletterSkeletonBadge}`} />

				
				<div className={`${styles.skeleton} ${styles.newsletterSkeletonTitle}`} />

				
				<div className={styles.newsletterSkeletonDescriptionWrapper}>
					<div className={`${styles.skeleton} ${styles.newsletterSkeletonTextLine}`} />
					<div className={`${styles.skeleton} ${styles.newsletterSkeletonTextLineShort}`} />
				</div>

				<div className={styles.divider} />

				
				<div className={`${styles.skeleton} ${styles.newsletterSkeletonSubtitle}`} />

				
				<div className={styles.newsletterSkeletonBenefits}>
					{Array.from({length:3}).map((_,index) => (
						<div key={index} className={styles.newsletterSkeletonBenefit}>
							<div className={`${styles.skeleton} ${styles.newsletterSkeletonEmoji}`} />
							<div className={`${styles.skeleton} ${styles.newsletterSkeletonBenefitText}`} />
						</div>
					))}
				</div>

				
				<div className={`${styles.skeleton} ${styles.newsletterSkeletonButton}`} />

				
				<div className={`${styles.skeleton} ${styles.newsletterSkkeletonAcknowledgments}`} />
			</div>
		</section>
	)
}

export default VerifySubscriptionSkeleton

import { useTranslations } from 'next-intl'
import styles from './VerifySubTemplate.module.scss'

import Button from '../../../../components/Button/Button'
import { CheckSVG } from '@/src/assets/icons/DashboardIcons'
import { ReactNode } from 'react'
import clsx from 'clsx'

import { CloseSVG2 } from '@/src/assets/icons/GeneralIcons'
import { subscriptionDataType } from '../../types/subscriptionData.type'

type VerifySubscriptionTypes = {
	children?: ReactNode
	data: subscriptionDataType
	translation: string
	type: 'success' | 'error'
}

const VerifySubTemplate = ({ children, data, translation, type }: VerifySubscriptionTypes) => {
	const t = useTranslations(translation)

	const refractor: Record<string, (styles: Record<string, string>) => ReactNode> = {
		CheckSVG: styles => <CheckSVG className={styles.templateSVG} />,
		CloseSVG: styles => <CloseSVG2 className={styles.templateSVG} />,
	}
	const Icon = refractor[data.icon](styles)
	return (
		<section className={styles.verifySubscriptionTemplate}>
			<div className={styles.verifySubscriptionTemplateContent}>
				<div
					className={clsx(styles.verifySubscriptionTemplateIcon, {
						[styles.verifySubscriptionTemplateIconError]: type === 'error',
					})}>
					{Icon}
				</div>

				<span
					className={clsx(styles.verifySubscriptionTemplateBadge, {
						[styles.newsletterErrorBadge]: type === 'error',
					})}>
					{t(data.badge)}
				</span>

				<h1
					className={clsx(styles.verifySubscriptionTemplateTitle, {
						[styles.verifySubscriptionTemplateTitleError]: type === 'error',
					})}>
					{t(data.title)}
				</h1>

				<p className={styles.verifySubscriptionTemplateDescription}>{t(data.description)}</p>

				{children}

				<div className={styles.divider} />

				<h2 className={styles.verifySubscriptionTemplateSubtitle}>{t(data.subtitle)}</h2>

				<div className={styles.verifySubscriptionTemplateBenefits}>
					{data.benefits &&
						data.benefits.map((item, index) => {
							return (
								<div key={`${item} - ${index}`} className={styles.verifySubscriptionTemplateBenefit}>
									<span>{item.icon}</span>
									<p className={styles.verifySubscriptionTemplateBenefitText}>{t(item.benefitText)}</p>
								</div>
							)
						})}
				</div>

				<Button href="/" size="lg" ariaLabel={t(data.explore)} className={styles.verifySubscriptionTemplateButton}>
					{t(data.explore)}
				</Button>

				<p className={styles.verifySubscriptionTemplateAcknowledgments}>{t(data.acknowledgments)} 🌿</p>
			</div>
		</section>
	)
}

export default VerifySubTemplate

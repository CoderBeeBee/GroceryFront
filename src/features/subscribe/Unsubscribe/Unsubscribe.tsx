'use client'

import { useRemoveSubscriberMutation } from '@/src/api/RTKQuery/subscribeApi'
import { SubmitEvent, useEffect, useState } from 'react'
import styles from './Unsubscribe.module.scss'
import Button from '@/src/components/ui/Button/Button'
import { Link } from '@/src/lib/i18n/navigation'
import { CheckSVG } from '@/src/assets/icons/DashboardIcons'
import clsx from 'clsx'
import { unsubscribesReasons } from '../data/unsubscribeReasons'
import { FetchBaseQueryError } from '@reduxjs/toolkit/query'
import APIResponseMessage from '@/src/components/ui/Form/ApiResponseMessage/ApiResponseMessage'
import { useTranslations } from 'next-intl'

const Unsubscribe = ({ email, token }: { email: string; token: string }) => {
	const t = useTranslations('Unsubscribe')
	const [selectedReason, setSelectedReason] = useState('')

	const [errorMessage, setErrorMessage] = useState('')
	const [onUnsubscribe, { isSuccess, isLoading }] = useRemoveSubscriberMutation()

	const handleSubmit = async (e: SubmitEvent) => {
		e.preventDefault()

		try {
			await onUnsubscribe({ email, token }).unwrap()
		} catch (error) {
			let message = 'An unexpected error has occured'
			if (typeof error === 'object' && error !== null) {
				const fetchError = error as FetchBaseQueryError
				const data = fetchError.data

				if (data && typeof data === 'object' && 'message' in data) {
					message = String(data.message)
				}
			}
			setErrorMessage(message)
		}
	}

	useEffect(() => {
		if (!errorMessage) return

		const timeout = setTimeout(() => {
			setErrorMessage('')
		}, 5000)

		return () => clearTimeout(timeout)
	}, [errorMessage])

	return (
		<div className={styles.unsubscribeWrapper}>
			<div className={styles.unsubscribeCard}>
				<div className={styles.unsubscribeHeader}>
					{!isSuccess ? (
						<>
							<h1 className={styles.unsubscribeTitle}>{t('unsubscribeTitle')}</h1>
							<p className={styles.unsubscribeSubtitle}>{t('unsubscribeSubtitle')}</p>
						</>
					) : (
						<>
							<div className={styles.unsubscribeSuccessIcon} role="img" aria-label="Potwierdzenie">
								<CheckSVG className={styles.unsubscribeSVG} />
							</div>
							<h1 className={styles.unsubscribeTitle}>{t('unsubscribeTitleSuccess')}</h1>
							<p className={styles.unsubscribeSubtitle}>
								{t.rich('unsubscribeSubtitleSuccess', {
									email,
									strong: chunks => <strong>{chunks}</strong>,
								})}
							</p>
						</>
					)}
				</div>

				{!isSuccess ? (
					<>
						<div className={styles.unsubscribeEmailPill}>
							{t('unsubscribeEmailPill')}: <strong>{email}</strong>
						</div>
						<form onSubmit={handleSubmit}>
							<div className={styles.unsubscribeReasonsGroup}>
								<span className={styles.unsubscribeReasonsTitle}>{t('unsubscribeReasonsTitle')}:</span>
								{unsubscribesReasons.map(reason => (
									<label
										key={reason.id}
										className={clsx(styles.unsubscribeReasonsCard, {
											[styles.unsubscribeReasonsCardSelected]: selectedReason === reason.id,
										})}>
										<input
											type="radio"
											name="reason"
											value={reason.id}
											checked={selectedReason === reason.id}
											onChange={e => setSelectedReason(e.target.value)}
											disabled={isLoading}
											className={styles.unsubscribeReasonsCardInput}
										/>
										{t(reason.label)}
									</label>
								))}
							</div>

							{!isSuccess && errorMessage && (
								<APIResponseMessage messageType="error" className={styles.unsubscribeErrorBox}>
									{t(errorMessage)}
								</APIResponseMessage>
							)}

							<div className={styles.unsubscribeBtnGroup}>
								<Button type="submit" icon={null} ariaLabel={t('Confirm unsubscribe')} disabled={isLoading}>
									{isLoading ? t('Proccesing') : t('Confirm unsubscribe')}
								</Button>
								<Button href="/" size="sm" ariaLabel={t('Back to shop')}>
									{t('Back to the store')}
								</Button>
							</div>
						</form>
					</>
				) : (
					<div className={styles.unsubscribeBtnGroup}>
						<Button href="/" ariaLabel={t('Go to the store')}>
							{t('Go to the store')}
						</Button>
					</div>
				)}

				<div className={styles.unsubscribeLegalBox}>
					<p>
						<strong>{t('GDPR')}:</strong>
					</p>
					<p>
						Administratorem Twoich danych osobowych jest <strong>CoderBee</strong> z siedzibą w 77 Coder Way, 77-777
						Coder,Poland, NIP: 777777777. Wycofanie zgody na otrzymywanie newslettera nie wpływa na zgodność z prawem
						przetwarzania, którego dokonano na jej podstawie przed jej wycofaniem (art. 7 ust. 3 RODO).
					</p>
					<p>
						Po wypisaniu się Twój adres e-mail zostanie usunięty z bazy mailingowej lub przeniesiony na listę
						zablokowaną (tzw. <em>suppression list</em>) wyłącznie w celu zabezpieczenia przed ponownym, przypadkowym
						wysłaniem wiadomości oraz w celu obrony przed ewentualnymi roszczeniami (art. 6 ust. 1 lit. f RODO).
					</p>
					<div className={styles.unsubscribeLegalLinks}>
						<Link href="/privacy-policy" target="_blank" rel="noopener noreferrer">
							{t('Privacy Policy')}
						</Link>
						<Link href="/terms-and-conditions" target="_blank" rel="noopener noreferrer">
							{t('Newsletter Terms and Conditions')}
						</Link>
						<a href={`mailto:coderBee@proton.me`}>{t('Contact the Data Protection Officer')}</a>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Unsubscribe

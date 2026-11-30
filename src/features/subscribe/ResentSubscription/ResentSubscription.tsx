import styles from './ResentSubscription.module.scss'
import { useResentVerificationEmailMutation } from '@/src/api/RTKQuery/subscribeApi'
import Button from '@/src/components/ui/Button/Button'
import useCountdown from '@/src/hooks/useCountdown'
import { redirect } from '@/src/lib/i18n/navigation'
import { FetchBaseQueryError } from '@reduxjs/toolkit/query'
import clsx from 'clsx'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'

type ResentSubscriptionType = { email: string; token: string }

const ResentSubscription = ({ email, token }: ResentSubscriptionType) => {
	const locale = useLocale()
	const t = useTranslations('SubscriptionError')
	const [successMessage, setMessage] = useState<string>('')
	const [errorMessage, setErrorMessage] = useState<string>('')
	const { disabled, countdown, handleCountDown } = useCountdown()
	const [resentEmail] = useResentVerificationEmailMutation()

	const handleResentEmail = async () => {
		try {
			const res = await resentEmail({ email, token }).unwrap()

			if (res && res.message) setMessage(res.message)

			handleCountDown()
		} catch (error) {
			let message = 'An unexpected error has occurred'

			if (typeof error === 'object' && error !== null) {
				const fetchError = error as FetchBaseQueryError
				const data = fetchError.data

				if (data && typeof data === 'object') {
					if ('message' in data) {
						message = String(data.message)
					} else if ('error' in data) {
						message = String(data.error)
					}
				}
			}

			setErrorMessage(message)
		}
	}

	useEffect(() => {
		if (!successMessage && !errorMessage) return

		const timeout = setTimeout(() => {
			setMessage('')

			if (successMessage) {
				redirect({ href: '/', locale })
			}
		}, 30000)

		const timeout2 = setTimeout(() => {
			setErrorMessage('')
		}, 5000)

		return () => {
			clearTimeout(timeout)
			clearTimeout(timeout2)
		}
	}, [successMessage, errorMessage, locale])

	return (
		<>
			<Button
				type="button"
				disabled={disabled}
				ariaLabel={t('Resend')}
				icon={null}
				onClick={handleResentEmail}
				className={clsx(styles.resentSubscriptionButton, { [styles.disabledButton]: disabled })}>
				{disabled ? countdown : t('Resend')}
			</Button>
			{(successMessage || errorMessage) && (
				<p
					className={clsx(styles.response, {
						[styles.responseSuccess]: successMessage,
						[styles.responseError]: errorMessage,
					})}>
					{successMessage ? t(successMessage) : t(errorMessage)}
				</p>
			)}
		</>
	)
}

export default ResentSubscription

'use client'
import useRHF from '@/src/hooks/useRHF'
import styles from './VerifyAccountForm.module.scss'
import { Controller, FormProvider } from 'react-hook-form'
import clsx from 'clsx'
import { useResendCodeMutation, useVerifyAccountMutation } from '@/src/api/RTKQuery/userApi'
import { defaultOtpValues, otpSchema, otpType } from '../../schemas/otpSchema'
import OTPInput from '@/src/components/ui/Form/OTPInput/OTPInput'
import { useSearchParams } from 'next/navigation'
import APIResponseMessage from '@/src/components/ui/Form/ApiResponseMessage/ApiResponseMessage'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { useRouter } from '@/src/lib/i18n/navigation'
import { CheckSVG } from '@/src/assets/icons/DashboardIcons'
import Button from '@/src/components/ui/Button/Button'
import useCountdown from '@/src/hooks/useCountdown'
import { FetchBaseQueryError } from '@reduxjs/toolkit/query'

const VerifyAccountForm = () => {
	const t = useTranslations('VerifyAccount')
	const serachParams = useSearchParams()
	const email = serachParams.get('email')

	const { disabled, countdown, handleCountDown } = useCountdown()
	const [errorMessage, setErrorMessage] = useState<string>('')
	const [successMessage, setSuccessMessage] = useState<string>('')

	const router = useRouter()
	const [verifyAccount, { isSuccess }] = useVerifyAccountMutation()
	const [resendCode] = useResendCodeMutation()
	const { methods, onSubmit } = useRHF<otpType>({
		schema: otpSchema,
		defaultValues: defaultOtpValues,
	})

	const {
		control,
		handleSubmit,
		formState: { isSubmitting, errors },
	} = methods

	const handleSubmitRequest = onSubmit(data => {
		return verifyAccount({ ...data, email }).unwrap()
	})

	const handleResendCode = async () => {
		try {
			const res = await resendCode(email).unwrap()

			if (res && res.message) setSuccessMessage(res.message)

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
		if (isSuccess) {
			const timeout = setTimeout(() => {
				router.replace('/')
			}, 5000)

			return () => clearTimeout(timeout)
		}

		if (errorMessage || successMessage) {
			const timeout = setTimeout(() => {
				if (successMessage) setSuccessMessage('')
				if (errorMessage) setErrorMessage('')
			}, 5000)

			return () => clearTimeout(timeout)
		}
	}, [errorMessage, isSuccess, router, successMessage])

	return (
		<FormProvider {...methods}>
			<div className={styles.verifyAccountWrapper}>
				{isSuccess ? (
					<div className={styles.statusWrapper}>
						<div className={styles.successIcon}>
							<CheckSVG className={styles.successSVG} />
						</div>
						<h2 className={styles.title}>{t('SUCCESS_TITLE')}</h2>
						<p className={styles.description}>{t('SUCCESS_DESCRIPTION')}</p>
					</div>
				) : (
					<>
						<div className={styles.headerWrapper}>
							<h1 className={styles.title}>{t('CONFIRM_TITLE')}</h1>
							<p className={styles.description}>
								{t('CONFIRM_DESCRIPTION')} {email && <strong className={styles.emailHighlight}>{email}</strong>}
							</p>
						</div>
						<form
							aria-busy={isSubmitting}
							onSubmit={handleSubmit(handleSubmitRequest)}
							className={clsx(styles.formWrapper)}>
							<Controller
								control={control}
								name="code"
								render={({ field: { value, onChange } }) => {
									return (
										<OTPInput
											value={value}
											hasError={!!errors.code}
											type="text"
											isSubmitting={isSubmitting}
											length={6}
											onChange={onChange}
											onComplete={() => handleSubmit(handleSubmitRequest)()}
										/>
									)
								}}
							/>
							{errors.root?.message && (
								<APIResponseMessage messageType="error" className={styles.apiResponse}>
									{errors.root?.message && t(errors.root?.message)}
								</APIResponseMessage>
							)}
						</form>

						<div className={styles.footerWrapper}>
							<p className={styles.helperText}>{t('NOT_RECEIVE')} </p>
							<Button
								type="button"
								icon={null}
								ariaLabel={t('RESEND_CODE')}
								onClick={() => handleResendCode()}
								disabled={isSubmitting || disabled}
								className={clsx(styles.resendButton, { [styles.disabled]: disabled })}>
								{disabled ? countdown : t('RESEND_CODE')}
							</Button>

							{(errorMessage || successMessage) && (
								<APIResponseMessage messageType={errorMessage ? 'error' : 'success'} className={styles.apiResponse}>
									{errorMessage ? t(errorMessage) : t(successMessage)}
								</APIResponseMessage>
							)}
						</div>
					</>
				)}
			</div>
		</FormProvider>
	)
}

export default VerifyAccountForm

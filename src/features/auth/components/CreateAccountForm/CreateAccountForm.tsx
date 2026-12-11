'use client'
import styles from './CreateAccountForm.module.scss'
import { FormProvider, useWatch } from 'react-hook-form'
import { createAccountSchema, createAccountType, defaultAccountValues } from '../../schemas/createAccountSchema'
import RHFInput from '@/src/components/ui/Form/RHFInput/RHFInput'
import clsx from 'clsx'
import { Link } from '@/src/lib/i18n/navigation'
import RHFCheckbox from '@/src/components/ui/Form/RHFCheckbox/RHFCheckbox'
import CheckMark from '@/src/components/ui/Form/CheckMark/CheckMark'
import { useLocale, useTranslations } from 'next-intl'
import AuthButton from '@/src/components/ui/Form/AuthButton/AuthButton'
import { useEffect, useState } from 'react'
import APIResponseMessage from '@/src/components/ui/Form/ApiResponseMessage/ApiResponseMessage'

import { useRouter } from 'next/navigation'
import useRHF from '@/src/hooks/useRHF'
import { useCreateAccountMutation } from '@/src/api/RTKQuery/userApi'

const CreateAccountForm = () => {
	const translation = 'CreateAccount'
	const t = useTranslations(translation)
	const [adressEmail,setAdressEmail]=useState<string>('')
	const locale = useLocale()
	const { methods, onSubmit } = useRHF<createAccountType>({
		schema: createAccountSchema,
		defaultValues: defaultAccountValues,
	})

	const [createAccount, { isSuccess }] = useCreateAccountMutation()
	const router = useRouter()

	const {
		control,
		handleSubmit,
		clearErrors,
		formState: { isSubmitting, errors },
	} = methods

	const [firstName, lastName, email, password, repeatPassword, consents] = useWatch({
		control,
		name: ['firstName', 'lastName', 'email', 'password', 'repeatPassword', 'consents'],
	})

	const handleSubmitRequest = onSubmit(data => {
		const data2 = { ...data, locale }
		setAdressEmail(data.email)

		return createAccount(data2).unwrap()
	})

	useEffect(() => {
		if (firstName || lastName || email || password || repeatPassword || consents) {
			clearErrors('root')
		}
	}, [clearErrors, consents, email, firstName, lastName, password, repeatPassword])
	

	useEffect(() => {
		if (isSuccess) {
			const timer = setTimeout(() => {
				router.push(`/verify-account?email=${encodeURIComponent(adressEmail)}`)

				
			}, 100)

			return () => clearTimeout(timer)
		}
	}, [adressEmail, isSuccess, router])

	return (
		<FormProvider {...methods}>
			<div className={styles.createAccountTextGroup}>
				<h1 className={styles.createAccountTitle}>{t('Create an account')}</h1>
				<p className={styles.createAccountText}>
					{t('Already have an account ?')}{' '}
					<Link href="/sign-in" className={styles.createAccountLink}>
						{t('Sign In')}
					</Link>
				</p>
			</div>
			<form
				className={clsx(styles.formWrapper)}
				aria-busy={isSubmitting}
				autoComplete="off"
				onSubmit={handleSubmit(handleSubmitRequest)}>
				<RHFInput<createAccountType>
					type="text"
					name="firstName"
					id="firstName"
					label="First Name"
					placeholder="Enter your name"
					isSubmitting={isSubmitting}
					translation={translation}
				/>
				<RHFInput<createAccountType>
					type="text"
					name="lastName"
					id="lastName"
					label="Last Name"
					placeholder="Enter your last name"
					isSubmitting={isSubmitting}
					translation={translation}
				/>
				<RHFInput<createAccountType>
					type="email"
					name="email"
					id="email"
					label="Email"
					placeholder="Enter your email"
					isSubmitting={isSubmitting}
					translation={translation}
				/>
				<RHFInput<createAccountType>
					type="password"
					name="password"
					id="password"
					label="Password"
					placeholder="Enter your password"
					isSubmitting={isSubmitting}
					translation={translation}
				/>
				<RHFInput<createAccountType>
					type="password"
					name="repeatPassword"
					id="repeatPassword"
					label="Repeat Password"
					placeholder="Repeat password"
					isSubmitting={isSubmitting}
					translation={translation}
				/>
				<div className={styles.checkbox}>
					<RHFCheckbox name="consents" id="consents" isSubmitting={isSubmitting} translation={translation}>
						<>
							<CheckMark isChecked={consents} className={styles.checkMark} />
							<span>
								{t.rich('ACCEPT_TERMS', {
									terms: chunks => <Link href="/terms-and-conditions">{chunks}</Link>,
									privacy: chunks => <Link href="/privacy-policy">{chunks}</Link>,
								})}
							</span>
						</>
					</RHFCheckbox>
				</div>
				{errors.root?.message && (
					<APIResponseMessage messageType="error" className={styles.apiResponse}>
						{errors.root?.message && t(errors.root?.message)}
					</APIResponseMessage>
				)}
				<AuthButton
					isSubmitting={isSubmitting}
					type="submit"
					ariaLabel={isSubmitting ? t('Creating') : t('Create account')}>
					{isSubmitting ? t('Creating') : t('Create account')}
				</AuthButton>
			</form>
		</FormProvider>
	)
}

export default CreateAccountForm

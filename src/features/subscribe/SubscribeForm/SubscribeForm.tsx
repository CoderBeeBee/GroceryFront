'use client'
import styles from './SubscribeForm.module.scss'
import useRHF from '@/src/hooks/useRHF'
import { Controller, FormProvider, useWatch } from 'react-hook-form'
import APIResponseMessage from '@/src/components/ui/Form/ApiResponseMessage/ApiResponseMessage'
import { useLocale, useTranslations } from 'use-intl'
import { useEffect } from 'react'
import Button from '@/src/components/ui/Button/Button'
import { useCreateSubscriberMutation } from '@/src/api/RTKQuery/subscribeApi'
import { defaultSubscribeValues, subscribeSchema, subscribeType } from '../schemas/subscribeSchema'


const SubscribeForm = () => {
	const t = useTranslations('Subscribe')
	const locale = useLocale()
	const [createSubscriber] = useCreateSubscriberMutation()
	const { methods, onSubmit, successMessage } = useRHF<subscribeType>({
		schema: subscribeSchema,
		defaultValues: defaultSubscribeValues,
	})

	const {
		control,
		handleSubmit,
		clearErrors,
		formState: { isSubmitting, errors },
	} = methods

	const [email] = useWatch({ control, name: 'email' })
	
	const handleSubmitRequest = onSubmit(data => createSubscriber({email:data.email,locale}).unwrap())
	
	useEffect(() => {
		if (email) clearErrors('root')

			
	}, [clearErrors, email])

	return (
		<FormProvider {...methods}>
			<div className={styles.subscribeWrapper}>
				<form
					aria-busy={isSubmitting}
					autoComplete="off"
					onSubmit={handleSubmit(handleSubmitRequest)}
					className={styles.subscribeForm}>
					<Controller
						control={control}
						name="email"
						render={({ field: { onChange, value }, fieldState: { error } }) => {
							return (
								<input
									type="email"
									id="email"
									value={value}
									onChange={e => {
										const value = e.target.value
										onChange(value)
									}}
									placeholder={t('Placeholder')}
									className={styles.subscribeInput}
									readOnly={isSubmitting}
									aria-invalid={!!error}
									aria-describedby={error ? `email-error` : undefined}
								/>
							)
						}}
					/>
					<Button size="xs" ariaLabel={t('Subscribe')} className={styles.subscribeButton}>
						{t('Subscribe')}
					</Button>
				</form>
				{errors.email && (
					<span id={`${email}-error`} className={styles.subscribeFormError}>
						{errors.email.message && t(errors.email.message)}
					</span>
				)}
				{(errors.root?.message || successMessage) && (
					<APIResponseMessage messageType={successMessage ? 'success' : 'error'} className={styles.apiResponse}>
						{errors.root?.message ? t(errors.root?.message) : t(successMessage)}
					</APIResponseMessage>
				)}
			</div>
		</FormProvider>
	)
}

export default SubscribeForm

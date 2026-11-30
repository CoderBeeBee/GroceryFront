import { zodResolver } from '@hookform/resolvers/zod'
import { FetchBaseQueryError } from '@reduxjs/toolkit/query'
import { useEffect, useState } from 'react'
import { DefaultValues, FieldValues, SubmitHandler, useForm } from 'react-hook-form'
import z from 'zod'

type UseRHFProps<T extends FieldValues> = {
	schema: z.ZodType<T, T>
	defaultValues: DefaultValues<T>
}

const useRHF = <T extends FieldValues>({ schema, defaultValues }: UseRHFProps<T>) => {
	const [successMessage, setSuccessMessage] = useState<string>('')

	const methods = useForm<T>({
		mode: 'onSubmit',
		reValidateMode: 'onChange',
		resolver: zodResolver(schema),
		defaultValues,
	})

	const {
		reset,
		setError,
		clearErrors,
		formState: { errors },
	} = methods

	const onSubmit =
		(fn: (data: T) => Promise<{ message: string }>): SubmitHandler<T> =>
		async data => {
			try {
				const res = await fn(data)

				if (res) {
					setSuccessMessage(res.message)
					reset()
				}
			} catch (error) {
				const message = await getErrorMessage(error)

				setError('root', { message })
			}
		}

	const onSubmitHandler =
		(fn: (data: T) => Promise<unknown>): SubmitHandler<T> =>
		async data => {
			try {
				await fn(data)
			} catch (error) {
				const message = await getErrorMessage(error)

				setError('root', { message })
			}
		}
	const getErrorMessage = async (error: unknown) => {
		let message = 'An unexpected error has occured'

		if (typeof error === 'object' && error !== null) {
			const fetchError = error as FetchBaseQueryError
			const data = fetchError.data
			
			if (data && typeof data === 'object') {
				if ('message' in data) {
					message = String(data.message)
				} else if ('error' in data) {
					message = String(data.error)
				} else {
					message = 'An unexpected error has occurred'
				}
			}
		}

		return message
	}

	useEffect(() => {
		if (!successMessage) return

		const timeout = setTimeout(() => {
			setSuccessMessage('')
		}, 5000)

		return () => clearTimeout(timeout)
	}, [successMessage])

	useEffect(() => {
		if (!errors.root) return

		const timeout = setTimeout(() => {
			clearErrors('root')
			reset()
		}, 5000)

		return () => clearTimeout(timeout)
	}, [clearErrors, errors.root, reset])

	return {
		methods,
		successMessage,
		onSubmit,
		getErrorMessage,
		onSubmitHandler,
	}
}

export default useRHF

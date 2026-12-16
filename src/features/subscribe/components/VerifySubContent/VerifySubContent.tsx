'use client'
import { useVerifySubscriberMutation } from '@/src/api/RTKQuery/subscribeApi'
import { FetchBaseQueryError } from '@reduxjs/toolkit/query'
import { useEffect, useState } from 'react'
import VerifySubSkeleton from '@/src/features/subscribe/components/VerifySubSkeleton/VerifySubSkeleton'
import VerifySubTemplate from '@/src/features/subscribe/components/VerifySubTemplate/VerifySubTemplate'
import { subscriptionErrorData } from '../../data/subscriptionErrorData'
import ResentSubscription from '../ResentSubscription/ResentSubscription'
import { subscriptionVerifiedData } from '../../data/subscriptionVerifyData'
import { subscriptionSuccessData } from '../../data/subscriptionSuccessData'

const VerifySubContent = ({ email, token }: { email: string; token: string }) => {
	const [status, setStatus] = useState<number | string | undefined>()

	const [verifySubscriber, { isSuccess, isLoading, isUninitialized, error }] = useVerifySubscriberMutation()

	useEffect(() => {
		const verify = async () => {
			try {
				await verifySubscriber({ email, token }).unwrap()
			} catch (error) {
				let message

				if (typeof error === 'object' && error !== null) {
					const fetchError = error as FetchBaseQueryError
					const data = fetchError.data

					if (data && typeof data === 'object' && 'status' in data) {
						message = Number(data.status)
					}
				}

				setStatus(message)
			}
		}

		verify()
	}, [email, token, verifySubscriber])
	
	if (isLoading || isUninitialized) {
		return <VerifySubSkeleton />
	}

	if ((status === 404 || status === 429) && error) {
		return (
			<VerifySubTemplate data={subscriptionErrorData} type="error" translation="SubscriptionError">
				<ResentSubscription email={email} token={token} />
			</VerifySubTemplate>
		)
	}

	if (status === 409 && error) {
		return (
			<VerifySubTemplate data={subscriptionVerifiedData} type="success" translation="SubscriptionVerified" />
		)
	}

	if (isSuccess) {
		return (
			<VerifySubTemplate data={subscriptionSuccessData} type="success" translation="SubscriptionSuccess" />
		)
	}

	return null
}

export default VerifySubContent

'use client'
import { useVerifySubscriberMutation } from '@/src/api/RTKQuery/subscribeApi'
import { FetchBaseQueryError } from '@reduxjs/toolkit/query'
import { useEffect, useState } from 'react'
import ResentSubscription from '../ResentSubscription/ResentSubscription'
import { subscriptionSuccessData } from '../data/subscriptionSuccessData'
import { subscriptionVerifiedData } from '../data/subscriptionVerifyData'
import { subscriptionErrorData } from '../data/subscriptionErrorData'
import VerifySubscriptionSkeleton from '@/src/components/subscribe/VerifySubscriptionSkeleton/VerifySubscriptionSkeleton'
import VerifySubscriptionTemplate from '@/src/components/subscribe/VerifySubscriptionTemplate/VerifySubscriptionTemplate'

const VerifySubscription = ({ email, token }: { email: string; token: string }) => {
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
	console.log(status)
	if (isLoading || isUninitialized) {
		return <VerifySubscriptionSkeleton />
	}

	if ((status === 404 || status === 429) && error) {
		return (
			<VerifySubscriptionTemplate data={subscriptionErrorData} type="error" translation="SubscriptionError">
				<ResentSubscription email={email} token={token} />
			</VerifySubscriptionTemplate>
		)
	}

	if (status === 409 && error) {
		return (
			<VerifySubscriptionTemplate data={subscriptionVerifiedData} type="success" translation="SubscriptionVerified" />
		)
	}

	if (isSuccess) {
		return (
			<VerifySubscriptionTemplate data={subscriptionSuccessData} type="success" translation="SubscriptionSuccess" />
		)
	}

	return null
}

export default VerifySubscription

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
const BASE_URL = process.env.NEXT_PUBLIC_API_URL
const SUBSCRIBE_URL = process.env.NEXT_PUBLIC_SUBSCRIBE_URL

type SubscribeType = {
	email: string
	token: string
	locale?: string
}
type SubscribeMessageType = {
	message: string
}
type EmailType = Pick<SubscribeType, 'email' | 'locale'>

export const subscribeApi = createApi({
	reducerPath: 'subscribe',
	baseQuery: fetchBaseQuery({ baseUrl: `${BASE_URL}` }),
	endpoints: builder => ({
		createSubscriber: builder.mutation<SubscribeMessageType, EmailType>({
			query: ({ email, locale }) => ({
				url: `${SUBSCRIBE_URL}/create-subscriber`,
				method: 'POST',
				headers: { 'Content-type': 'application/json' },
				body: { email, locale },
			}),
		}),
		verifySubscriber: builder.mutation<SubscribeMessageType, SubscribeType>({
			query: ({ email, token }) => ({
				url: `${SUBSCRIBE_URL}/verify-subscription`,
				method: 'POST',
				headers: { 'Content-type': 'application/json' },
				body: { email, token },
			}),
		}),
		resentVerificationEmail: builder.mutation<SubscribeMessageType, SubscribeType>({
			query: ({ email, token }) => ({
				url: `${SUBSCRIBE_URL}/resent-email`,
				method: 'POST',
				headers: { 'Content-type': 'application/json' },
				body: { email, token },
			}),
		}),
		removeSubscriber: builder.mutation<SubscribeMessageType, SubscribeType>({
			query: ({ email, token }) => ({
				url: `${SUBSCRIBE_URL}/unsubscribe`,
				method: 'DELETE',
				headers: { 'Content-type': 'application/json' },
				body: { email, token },
			}),
		}),
	}),
})

export const {
	useCreateSubscriberMutation,
	useVerifySubscriberMutation,
	useResentVerificationEmailMutation,
	useRemoveSubscriberMutation,
} = subscribeApi

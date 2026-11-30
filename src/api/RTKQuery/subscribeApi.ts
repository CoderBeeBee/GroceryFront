import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
const BASE_URL = process.env.NEXT_PUBLIC_API_URL
const SUBSCRIBE_URL = process.env.NEXT_PUBLIC_SUBSCRIBE_URL

type SubscribeType = {
	email: string
	token: string
}
type SubscribeMessageType = {
	message: string
}
type EmailType = Pick<SubscribeType, 'email'>


export const subscribeApi = createApi({
	reducerPath: 'subscribe',
	baseQuery: fetchBaseQuery({ baseUrl: `${BASE_URL}` }),
	endpoints: builder => ({
		saveSubscriber: builder.mutation<SubscribeMessageType, EmailType>({
			query: email => ({
				url: `${SUBSCRIBE_URL}/save-subscriber`,
				method: 'POST',
				headers: { 'Content-type': 'application/json' },
				body: email,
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
			query: ({email, token }) => ({
				url: `${SUBSCRIBE_URL}/unsubscribe`,
				method: 'DELETE',
				headers: { 'Content-type': 'application/json' },
				body: {email, token },
			}),
		}),
	}),
})

export const {
	useSaveSubscriberMutation,
	useVerifySubscriberMutation,
	useResentVerificationEmailMutation,
	useRemoveSubscriberMutation,
} = subscribeApi

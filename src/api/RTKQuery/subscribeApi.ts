
import { baseApi } from './baseApi'
const SUBSCRIBE_URL = process.env.NEXT_PUBLIC_SUBSCRIBE_URL

type SubscribeType = {
	email: string
	token: string
	locale?: string
}
type ResponseMessageType = {
	message: string
}
type EmailType = Pick<SubscribeType, 'email' | 'locale'>

export const subscribeApi = baseApi.injectEndpoints({
	endpoints: builder => ({
		createSubscriber: builder.mutation<ResponseMessageType, EmailType>({
			query: ({ email, locale }) => ({
				url: `${SUBSCRIBE_URL}/create-subscriber`,
				method: 'POST',

				body: { email, locale },
			}),
		}),
		verifySubscriber: builder.mutation<ResponseMessageType, SubscribeType>({
			query: ({ email, token }) => ({
				url: `${SUBSCRIBE_URL}/verify-subscription`,
				method: 'POST',

				body: { email, token },
			}),
		}),
		resentVerificationEmail: builder.mutation<ResponseMessageType, SubscribeType>({
			query: ({ email, token }) => ({
				url: `${SUBSCRIBE_URL}/resent-email`,
				method: 'POST',

				body: { email, token },
			}),
		}),
		removeSubscriber: builder.mutation<ResponseMessageType, SubscribeType>({
			query: ({ email, token }) => ({
				url: `${SUBSCRIBE_URL}/unsubscribe`,
				method: 'DELETE',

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

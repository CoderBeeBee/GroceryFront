import { createAccountRequest } from '@/src/features/auth/schemas/createAccountSchema'
import { messageResponseType } from '@/src/types/globalTypes'
import { baseApi } from './baseApi'
import { setSignIn, setSignOut } from '@/src/store/useAuthStore'

const USER_URL = process.env.NEXT_PUBLIC_USER_URL

export const userApi = baseApi.injectEndpoints({
	endpoints: builder => ({
		createAccount: builder.mutation<messageResponseType, createAccountRequest>({
			query: data => ({
				url: `${USER_URL}/createUser`,
				method: 'POST',
				body: data,
			}),
			invalidatesTags: ['User'],
		}),
		signIn: builder.mutation({
			query: data => ({
				url: `${USER_URL}/signIn`,
				method: 'POST',
				body: data,
			}),
			invalidatesTags: ['User'], // Warto dodać, żeby po zalogowaniu odświeżyły się dane użytkownika
			async onQueryStarted(_arg, {queryFulfilled}) {

				try {
					const {data}= await queryFulfilled
					
					setSignIn(data)
				} catch  {
					
				}

			},
		}),
		signOut: builder.mutation({
			query: () => ({
				url: `${USER_URL}/signOut`,
				method: 'POST',
			}),
			invalidatesTags: ['User'], // Czyści cache danych użytkownika po wylogowaniu
			async onQueryStarted(_arg, {queryFulfilled}) {

				try {
					await queryFulfilled
					setSignOut()
					
				} catch  {
					
				}

			},
		}),
		verifyAccount: builder.mutation({
			query: data => ({
				url: `${USER_URL}/verify-account`,
				method: 'POST',
				body: data,
			}),
		}),
		resendCode: builder.mutation<messageResponseType,string|null>({
			query: (email: string) => ({
				url: `${USER_URL}/resend-code`,
				method: 'POST',
				body: { email },
			}),
		}),
	}),
})

export const {
	useCreateAccountMutation,
	useSignInMutation,
	useSignOutMutation,
	useVerifyAccountMutation,
	useResendCodeMutation,
} = userApi

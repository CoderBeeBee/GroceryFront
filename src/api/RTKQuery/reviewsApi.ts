import { reviewsType } from '@/src/features/main/types/reviews.type'
import { baseApi } from './baseApi'
import { revalidateReviews } from '@/src/features/Reviews/action/revalidateReviews'

const REVIEWS_URL = process.env.NEXT_PUBLIC_REVIEWS_URL

export const reviewsApi = baseApi.injectEndpoints({
	endpoints: builder => ({
		getReviews: builder.query<reviewsType[], void>({
			query: () => `${REVIEWS_URL}/get-reviews`,
			providesTags: ['Review'],
		}),
		addReview: builder.mutation({
			query: data => ({
				url: `${REVIEWS_URL}/add-review`,
				method: 'POST',
				body: data,
			}),
			invalidatesTags: ['Review'], // Odświeży ewentualne hooki RTK Query
			async onQueryStarted(arg, { queryFulfilled }) {
				try {
					await queryFulfilled // Czekamy, aż backend zapisze opinię
					await revalidateReviews() // Wygaszamy cache serwera Next.js i odświeżamy widok!
				} catch {
					// Jeśli dodawanie opinii się nie powiodło, nie robimy nic
				}
			},
		}),
	}),
})

export const { useGetReviewsQuery } = reviewsApi

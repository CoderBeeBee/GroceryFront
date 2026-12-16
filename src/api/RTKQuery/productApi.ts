import { searchDataTypes } from '@/src/features/navigation/types/menu.types'
import { baseApi } from './baseApi'

const PRODUCT_URL = process.env.NEXT_PUBLIC_PRODUCT_URL

export const productApi = baseApi.injectEndpoints({
	endpoints: builder => ({
		createProduct: builder.mutation({
			query: body => ({
				url: `${PRODUCT_URL}/create-product`,
				method: 'POST',
				headers: { 'Content-type': 'application/json' },
				body: { body },
			}),
		}),
		searchProduct: builder.query<searchDataTypes[], string>({
			query: query => `${PRODUCT_URL}/search/?query=${query}`,
		}),
	}),
})

export const { useCreateProductMutation, useLazySearchProductQuery } = productApi

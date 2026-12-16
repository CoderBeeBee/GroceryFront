import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL

export const baseApi = createApi({
    reducerPath:'api',
    baseQuery:fetchBaseQuery({baseUrl:BASE_URL, credentials:'include'}),
    tagTypes:['User','Product','Review','Subscription'],
    endpoints:()=>({})
})


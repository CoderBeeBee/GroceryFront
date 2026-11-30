import z from 'zod'

export const subscribeSchema = z.object({
	email: z.email().trim().min(6, { error: 'emailTooShort' }).max(254, { error: 'emailTooLong' }),
})

export type subscribeType = z.infer<typeof subscribeSchema>

export const defaultSubscribeValues= {
    email:''
}
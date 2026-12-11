import z from 'zod'

export const subscribeSchema = z.object({
	email: z.email().trim().min(6, { error: 'EMAIL_TO_SHORT' }).max(254, { error: 'EMAIL_TO_LONG' }),
})

export type subscribeType = z.infer<typeof subscribeSchema>

export const defaultSubscribeValues= {
    email:''
}
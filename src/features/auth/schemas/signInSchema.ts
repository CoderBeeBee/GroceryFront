import z from 'zod'

export const signInSchema = z
    .object({
        email: z.email().trim().min(6, { error: 'EMAIL_TO_SHORT' }).max(254, { error: 'EMAIL_TO_LONG' }),
        password: z.string().trim().min(8, { error: 'PASSWORD_TO_SHORT' }).max(32, { error: 'PASSWORD_TO_LONG' }),
       
    })
    

export type signInType = z.infer<typeof signInSchema>

export const defaultSignInValues = {
   
    email: '',
    password: '',
    
}

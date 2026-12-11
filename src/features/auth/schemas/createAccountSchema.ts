import z from 'zod'

export const createAccountSchema = z
	.object({
		email: z.email({error:'INVALID_EMAIL'}).trim().min(6, { error: 'EMAIL_TO_SHORT' }).max(254, { error: 'EMAIL_TO_LONG' }),
		password: z.string().trim().min(8, { error: 'PASSWORD_TO_SHORT' }).max(128, { error: 'PASSWORD_TO_LONG' }).regex(/[A-Z]/,{error:'INCLUDE_CAPITAL_LETTER'}).regex(/[0-9]/,{error:'INCLUDE_NUMBER'}),
		repeatPassword: z.string().trim(),
		firstName: z.string().trim().min(1, { error: 'FIRST_NAME_TO_SHORT' }).max(100, { error: 'FIRST_NAME_TO_LONG' }),
		lastName: z.string().trim().min(1, { error: 'LAST_NAME_TO_SHORT' }).max(100, { error: 'LAST_NAME_TO_LONG' }),
		consents: z.boolean().refine(v => v === true, { error: 'CONSENTS' }),
	})
	.refine(data => data.password === data.repeatPassword, {
		error: 'REPEAT_PASSWORD',
		path: ['repeatPassword'],
	})
	// .transform(({repeatPassword,...data})=> data)

export type createAccountType = z.infer<typeof createAccountSchema>

export type createAccountRequest = Omit<createAccountType,'repeatPassword'>
// export type CreateAccountFormType = z.input<typeof createAccountSchema>
// export type CreateAccountType = z.output<typeof createAccountSchema>
export const defaultAccountValues = {
	firstName: '',
	lastName: '',
	email: '',
	password: '',
	repeatPassword: '',
	consents: false,
}

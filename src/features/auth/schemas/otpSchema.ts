import z from 'zod'



export const otpSchema = z.object({
	code: z
    .string()
    .length(6, 'Kod musi składać się z 6 cyfr')
    .regex(/^\d{6}$/, 'Kod może zawierać tylko cyfry'),
})

export type otpType = z.infer<typeof otpSchema>

export const defaultOtpValues = {
	code: '',
	
}

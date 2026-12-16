import Authorization from '@/src/features/auth/components/AuthLayout/AuthLayout'

import SignInForm from '@/src/features/auth/components/SignInForm/SignInForm'

const page = async () => {
	return (
		<Authorization>
			<SignInForm />
		</Authorization>
	)
}

export default page

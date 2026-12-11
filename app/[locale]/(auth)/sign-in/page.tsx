import Authorization from '@/src/components/auth/Authorization/Authorization'

import SignInForm from '@/src/features/auth/components/SignInForm/SignInForm'

const page = async () => {
	return (
		<Authorization>
			<SignInForm />
		</Authorization>
	)
}

export default page

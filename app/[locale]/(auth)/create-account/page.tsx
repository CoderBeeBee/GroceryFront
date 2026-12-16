import Authorization from '@/src/features/auth/components/AuthLayout/AuthLayout'

import CreateForm from '@/src/features/auth/components/CreateForm/CreateForm'

const page = () => {
	return (
		<Authorization>
			<CreateForm />
		</Authorization>
	)
}

export default page

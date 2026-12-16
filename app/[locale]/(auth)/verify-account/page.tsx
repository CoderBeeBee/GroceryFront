import Authorization from '@/src/features/auth/components/AuthLayout/AuthLayout'
import VerifyForm from '@/src/features/auth/components/VerifyForm/VerifyForm'
import { Suspense } from 'react'

const page = () => {
	return (
		<Authorization>
			<Suspense fallback={<div>Loading...</div>}>
				<VerifyForm />
			</Suspense>
		</Authorization>
	)
}

export default page

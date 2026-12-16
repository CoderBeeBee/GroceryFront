import Unsubscribe from '@/src/features/subscribe/components/Unsubscribe/Unsubscribe';
import SubscriptionLayout from '@/src/features/subscribe/components/VerifySubLayout/VerifySubLayout'

import { redirect } from '@/src/lib/i18n/navigation'
import { getLocale } from 'next-intl/server'

const page = async ({ searchParams }: { searchParams: Promise<{ email: string; token: string }> }) => {
	const { email, token } = await searchParams
	const locale = await getLocale()

	if (!token || !email) {
		redirect({ href: '/', locale })
		return
	}

	return (
		<SubscriptionLayout>
			<Unsubscribe email={email} token={token} />
		</SubscriptionLayout>
	)
}

export default page

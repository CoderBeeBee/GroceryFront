import SubscriptionLayout from '@/src/components/subscribe/SubscriptionLayout'
import { globalMetaData } from '@/src/config/metadata/metadata'
import VerifySubscription from '@/src/features/subscribe/VerifySubscription/VerifySubscription'
import { redirect } from '@/src/lib/i18n/navigation'
import { getLocale } from 'next-intl/server'

export const metadata = globalMetaData
const page = async ({ searchParams }: { searchParams: Promise<{email:string, token: string }> }) => {
	const params = await searchParams
	const { email,token } = params
	const locale = await getLocale()

	if (!token || !email) {
		redirect({ href: '/', locale })
		return
	}
	return (
		<SubscriptionLayout>
			<VerifySubscription email={email} token={token} />
		</SubscriptionLayout>
	)
}

export default page

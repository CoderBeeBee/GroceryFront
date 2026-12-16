import { globalMetaData } from '@/src/config/metadata/metadata'
import { redirect } from '@/src/lib/i18n/navigation'
import { getLocale } from 'next-intl/server'
import VerifySubContent from '@/src/features/subscribe/components/VerifySubContent/VerifySubContent'
import VerifySubLayout from '@/src/features/subscribe/components/VerifySubLayout/VerifySubLayout'

export const metadata = globalMetaData
const page = async ({ searchParams }: { searchParams: Promise<{ email: string; token: string }> }) => {
	const params = await searchParams
	const { email, token } = params
	const locale = await getLocale()

	if (!token || !email) {
		redirect({ href: '/', locale })
		return
	}
	return (
		<VerifySubLayout>
			<VerifySubContent email={email} token={token} />
		</VerifySubLayout>
	)
}

export default page

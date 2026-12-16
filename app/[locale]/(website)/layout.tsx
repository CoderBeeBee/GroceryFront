import {  getSiteName } from '@/src/api/getSettings'
import { globalMetaData } from '@/src/config/metadata/metadata'
import Footer from '@/src/features/footer/Footer'
import Navigation from '@/src/features/navigation/components/Navigation/Navigation'

export const metadata = globalMetaData

const layout = async ({ children }: LayoutProps<'/[locale]'>) => {
	const  name  = await getSiteName()
	
	return (
		<>
			<Navigation brandName={name}/>
			{children}

			<Footer />
		</>
	)
}

export default layout

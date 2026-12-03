import {  getSiteName } from '@/src/api/getSettings'
import Footer from '@/src/components/website/Footer/Footer'
import Navigation from '@/src/components/website/Navigation/Navigation'
import { globalMetaData } from '@/src/config/metadata/metadata'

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

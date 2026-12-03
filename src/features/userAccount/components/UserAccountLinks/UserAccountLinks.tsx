import userAccountLinksData from './userAccountLinksData'
import { useTranslations } from 'next-intl'
import ActionLink from '../../../navigation/components/ActionLink/ActionLink'
import SignOutButton from '@/src/components/ui/SignOutButton/SignOutButton'
import { useIsMobile } from '@/src/hooks/useMediaQuery'

type UserAccountLinksProps = {
	styles: Record<string, string>
}

const UserAccountLinks = ({ styles }: UserAccountLinksProps) => {
	const t = useTranslations('UserAccount')
	const  isMobile  = useIsMobile()
	return (
		<div className={`${styles.accountLinksWrapper}`}>
			{isMobile && <p className={`${styles.accountLinksTitle}`}>{t('User Account')}</p>}
			<div className={`${styles.accountLinks}`}>
				{userAccountLinksData.map((link, index: number) => {
					return (
						<ActionLink key={link.titleKey + index} styles={styles} href={link.href} translation="UserAccount">
							{link.titleKey}
						</ActionLink>
					)
				})}
				<SignOutButton styles={styles} />
			</div>
		</div>
	)
}

export default UserAccountLinks

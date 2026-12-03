import CreateAccountForm from '@/src/features/auth/components/CreateAccountForm/CreateAccountForm'
import styles from './CreateAccount.module.scss'
import Providers from '@/src/features/Providers/Providers'
import SocialLinks from '../../ui/SocialLinks/SocialLinks'
import Logo from '../../ui/Logo/Logo'
import { Link } from '@/src/lib/i18n/navigation'

import { getTranslations } from 'next-intl/server'
import { getSiteName } from '@/src/api/getSettings'

const CreateAccount = async () => {
	const t = await getTranslations('CreateAccount')
	const name = await getSiteName()
	return (
		<div className={`${styles.createAccountWrapper}`}>
			<div className={styles.authBackground}></div>
			<div className={styles.createAccountFormWrapper}>
				<div className={styles.logoWrapper}>
					<Logo brandName={name}/>
				</div>
				<div className={styles.createAccountTextGroup}>
					<h1 className={styles.createAccountTitle}>{t('Create an account')}</h1>
					<p className={styles.createAccountText}>
						{t('Already have an account ?')} <Link href="/sign-in" className={styles.createAccountLink}>{t('Sign In')}</Link>
					</p>
				</div>
				<Providers>
					<CreateAccountForm />
				</Providers>
				<SocialLinks />
			</div>
		</div>
	)
}

export default CreateAccount

import SignInForm from '@/src/features/auth/components/SignInForm/SignInForm'
import styles from './SignIn.module.scss'
import Providers from '@/src/features/Providers/Providers'
import SocialLinks from '../../ui/SocialLinks/SocialLinks'
import Logo from '../../ui/Logo/Logo'
import { Link } from '@/src/lib/i18n/navigation'
import { getTranslations } from 'next-intl/server'
import { getSiteName } from '@/src/api/getSettings'
const SignIn = async () => {
	const translation = 'SignIn'
	const t = await getTranslations(translation)
	const name = await getSiteName()
	return (
		<div className={`${styles.signInWrapper}`}>
			<div className={styles.authBackground}></div>

			<div className={styles.signInFormWrapper}>
				<div className={styles.logoWrapper}>
					<Logo brandName={name} />
				</div>
				<div className={styles.signInTextGroup}>
					<h1 className={styles.signInTittle}>{t('Sign In')}</h1>
					<p className={styles.signInText}>
						{t(`Don't have an account?`)} <Link href="/create-account">{t('Sign Up')}</Link>
					</p>
				</div>
				<Providers>
					<SignInForm />
				</Providers>
				<SocialLinks />
			</div>
		</div>
	)
}

export default SignIn

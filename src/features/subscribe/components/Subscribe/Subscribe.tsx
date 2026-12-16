import clsx from 'clsx'
import styles from './Subscribe.module.scss'
import { getTranslations } from 'next-intl/server'
import { EnvelopeSVG } from '@/src/assets/icons/GeneralIcons'
import Providers from '../../../../Providers/Providers'
import SubscribeForm from '../SubscribeForm/SubscribeForm'

const Subscribe = async () => {
	const t = await getTranslations('Subscribe')
	return (
		<div className={clsx('row', styles.subscribeSection)}>
			<div className={styles.subscribeTextGroup}>
				<div className={styles.envelopeBox}>
					<EnvelopeSVG className={styles.envelopeSVG} />
				</div>
				<div className={styles.subscribeText}>
					<h3 className={styles.subscribeTitle}>{t('Title')}</h3>
					<p className={styles.subscribeDescription}>{t('Description')}</p>
				</div>
			</div>
			<Providers>
				<SubscribeForm />
			</Providers>
		</div>
	)
}

export default Subscribe

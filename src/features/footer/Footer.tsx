
import styles from './Footer.module.scss'

import { dataMenu, shopMenu } from '@/src/features/navigation/data/dataMenu'
import { Link, NavigationHref } from '@/src/lib/i18n/navigation'
import clsx from 'clsx'

import { getLocale, getTranslations } from 'next-intl/server'
import { getSettings, getSiteName } from '@/src/api/getSettings'
import Logo from '@/src/components/Logo/Logo'
import SocialLinks from '@/src/components/SocialLinks/SocialLinks'

const Footer = async () => {
	const t = await getTranslations('Footer')
	const locale = await getLocale()
	const name = await getSiteName()
	const { description, company, contact } = await getSettings()

	const year = new Date().getFullYear()
	return (
		<div className={styles.footerContainer}>
			<div className={clsx('row', styles.footerWrapper)}>
				<div className={clsx(styles.footerBrand)}>
					<Logo brandName={name} />
					<p className={styles.footerInfo}>{description[locale]}</p>
					<SocialLinks />
				</div>

				<div className={clsx(styles.footerBox, styles.quickLinks)}>
					<div className={styles.footerBoxContent}>
						<h3 className={styles.footerTitle}>{t('Links')}</h3>
						{dataMenu &&
							dataMenu.map((item, index) => {
								return (
									<Link key={index} href={item.href} className={styles.footerLink}>
										{' '}
										{t(item.titleKey)}
									</Link>
								)
							})}
					</div>
				</div>
				<div className={clsx(styles.footerBox, styles.footerCategories)}>
					<div className={styles.footerBoxContent}>
						<h3 className={styles.footerTitle}>{t('Categories')}</h3>
						{shopMenu &&
							shopMenu.categories.map((item, index) => {
								let finalHref = ''
								if (item.href.includes('[category]')) {
									finalHref = item.href.replace('[category]', item.slug)
								}
								return (
									<Link key={index} href={finalHref as NavigationHref} className={styles.footerLink}>
										{t(item.titleKey)}
									</Link>
								)
							})}
					</div>
				</div>
				<div className={clsx(styles.footerBox, styles.customerCare)}>
					<div className={styles.footerBoxContent}>
						<h3 className={styles.footerTitle}>{t('Customer')}</h3>

						<Link href={'/'} className={styles.footerLink}>
							{t('My account')}
						</Link>
						<Link href={'/'} className={styles.footerLink}>
							{t('Track Order')}
						</Link>
						<Link href={'/'} className={styles.footerLink}>
							{t('Return & Refunds')}
						</Link>
						<Link href={'/'} className={styles.footerLink}>
							{t('Shipping Policy')}
						</Link>
						<Link href={'/'} className={styles.footerLink}>
							{t('FAQs')}
						</Link>
						<Link href={'/'} className={styles.footerLink}>
							{t('Terms & Conditions')}
						</Link>
					</div>
				</div>
				<div className={clsx(styles.footerBox, styles.contactUs)}>
					<div className={styles.footerBoxContent}>
						<h3 className={styles.footerTitle}>{t('Contact us')}</h3>
						<div>
							<span>{contact.phone}</span>
						</div>
						<div>
							<span>{contact.email}</span>
						</div>
						<div>
							<span>
								{company.buildingNumber} {company.street}, {company.postalCode}, {company.country}
							</span>
						</div>
						<div>
							<span>Mon - Fri : 8:00 - 16:00</span>
						</div>
					</div>
				</div>
				<div className={clsx(styles.footerBox, styles.weAccept)}>
					<div className={styles.footerBoxContent}>
						<h3 className={styles.footerTitle}>{t('We accept')}</h3>
						<div>
							<span>BLIK</span>
						</div>
						<div>
							<span>PAYPAL</span>
						</div>
					</div>
				</div>
			</div>
			<div> &copy; {year} CoderBee. All rights reserved.</div>
		</div>
	)
}

export default Footer

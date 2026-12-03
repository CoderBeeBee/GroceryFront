import { FacebookSVG, InstagramSVG, TwitterSVG, YouTubeSVG } from '@/src/assets/icons/SocialIcons'
import styles from './SocialLinks.module.scss'
import {  ReactNode } from 'react'
import { getSettings } from '@/src/api/getSettings'
import { getTranslations } from 'next-intl/server'

interface SocialLinksProps {
	className?: string
}

const refractorSocialIcon: Record<string, () => ReactNode> = {
	youtube: () => <YouTubeSVG />,
	instagram: () => <InstagramSVG />,
	tiktok: () => <TwitterSVG />,
	facebook: () => <FacebookSVG />,
}

const SocialLinks = async ({ className }: SocialLinksProps) => {
	const t = await getTranslations('Social')
	const { socialMedia } = await getSettings()
	const socialLinks: Record<string, string> = socialMedia ? socialMedia : {}
	
	return (
		<div className={styles.socialWrapper}>
			<p className={styles.followUs}>{t('Follow')}:</p>
			<div className={styles.linksWrapper}>
				{Object.entries(socialLinks).map(([key, url]) => {
					const Icon = refractorSocialIcon[key]()
					return (
						<a
							key={key}
							href={url}
							className={`${styles.socialLink} ${className ? className : ''}`}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={key}>
							{Icon}
						</a>
					)
				})}
			</div>
		</div>
	)
}

export default SocialLinks

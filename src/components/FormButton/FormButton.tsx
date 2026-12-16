import { ReactNode } from 'react'
import styles from './FormButton.module.scss'
import clsx from 'clsx'
import AnimatedDots from '../ui/AnimatedDots/AnimatedDots'

interface FormButtonProps {
	children: ReactNode
	type: 'submit' | 'button'
	isSubmitting?: boolean
	handleResetFields?: () => void
	handleResend?: () => void
	onClick?: () => void

	ariaLabel?: string
}

const FormButton = ({
	children,
	isSubmitting,
	onClick,
	handleResetFields,
	handleResend,
	ariaLabel,

	type,
}: FormButtonProps) => {
	return (
		<button
			type={type}
			disabled={isSubmitting}
			onClick={() => {
				onClick?.()
				handleResetFields?.()
				handleResend?.()
			}}
			aria-label={ariaLabel}
			className={clsx(styles.formButton)}>
			{children}
			{isSubmitting && <AnimatedDots />}
		</button>
	)
}

export default FormButton

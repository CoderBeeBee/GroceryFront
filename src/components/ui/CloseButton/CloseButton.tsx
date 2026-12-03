import { CloseSVG } from "@/src/assets/icons/GeneralIcons"
import styles from './CloseButton.module.scss'
import clsx from "clsx"

interface HandleCloseProps {
	
	handleClose: () => void
	ariaLabel?: string
	className?:string
}

const CloseButton = ({ handleClose, ariaLabel,className }: HandleCloseProps) => {
	return (
		<button type="button" aria-label={ariaLabel} className={clsx(styles.close,className)} onClick={() => handleClose()}>
			<CloseSVG className={styles.closeSVG} />
		</button>
	)
}

export default CloseButton

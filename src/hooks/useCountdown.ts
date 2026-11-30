import { useState } from 'react'

const useCountdown = () => {
	const [disabled, setDisabled] = useState<boolean>(false)
	const [countdown, setCountdown] = useState<number>(0)

	const handleCountDown = () => {
		setDisabled(true)
		setCountdown(60)

		const interval = setInterval(() => {
			setCountdown(prev => {
				if (prev <= 1) {
					clearInterval(interval)
					setDisabled(false)

					return 0
				}

				return prev - 1
			})
		}, 1000)
	}

	return {
		disabled,
		countdown,
		handleCountDown,
	}
}

export default useCountdown

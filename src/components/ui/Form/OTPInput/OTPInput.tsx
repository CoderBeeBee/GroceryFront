import clsx from 'clsx'
import styles from './OTPInput.module.scss'
import { ChangeEvent, ClipboardEvent, KeyboardEvent, useRef } from 'react'

type RHFOTPType = {
	value: string
	type: string
	isSubmitting: boolean
	length?: number
	hasError?: boolean
	onComplete?: (code: string) => void
	onChange: (value: string) => void
}

const OTPInput = ({ value, length = 6,hasError, isSubmitting, onComplete, onChange }: RHFOTPType) => {
	const inputsRef = useRef<Array<HTMLInputElement | null>>([])

	// Zamieniamy string np. "12" na tablicę ['1', '2', '', '', '', '']
	const digits = Array.from({ length }, (_, index) => value[index] || '')

	const updateValue = (newDigits: string[]) => {
		const newCode = newDigits.join('').slice(0, length)
		onChange(newCode)

		if (newCode.length === length && onComplete) {
			onComplete(newCode)
		}
	}

	// Obsługa wpisywania pojedynczej cyfry
	const handleChange = (index: number, e: ChangeEvent<HTMLInputElement>) => {
		const digit = e.target.value.replace(/\D/g, '').slice(-1)
		const nextDigits = [...digits]
		nextDigits[index] = digit
		updateValue(nextDigits)

		// Automatyczny przeskok do kolejnego okienka
		if (digit && index < length - 1) {
			inputsRef.current[index + 1]?.focus()
		}
	}

	// Obsługa klawisza Backspace i strzałek lewo/prawo
	const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Backspace') {
			if (digits[index]) {
				// Jeśli pole ma cyfrę, wyczyść ją
				const nextDigits = [...digits]
				nextDigits[index] = ''
				updateValue(nextDigits)
			} else if (index > 0) {
				// Jeśli pole jest puste, cofnij się do poprzedniego i je wyczyść
				const nextDigits = [...digits]
				nextDigits[index - 1] = ''
				updateValue(nextDigits)
				inputsRef.current[index - 1]?.focus()
			}
		} else if (e.key === 'ArrowLeft' && index > 0) {
			inputsRef.current[index - 1]?.focus()
		} else if (e.key === 'ArrowRight' && index < length - 1) {
			inputsRef.current[index + 1]?.focus()
		}
	}

	// Obsługa wklejania całego kodu ze schowka (Ctrl+V / Cmd+V)
	const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
		e.preventDefault()
		const pastedDigits = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length)

		if (!pastedDigits) return

		const nextDigits = Array.from({ length }, (_, i) => pastedDigits[i] || '')
		updateValue(nextDigits)

		// Ustawienie fokusu na ostatnim uzupełnionym polu
		const nextFocusIndex = Math.min(pastedDigits.length, length - 1)
		inputsRef.current[nextFocusIndex]?.focus()
	}

	return (
		<div className={clsx(styles.otpInputWrapper)}>
			{digits.map((digit, index) => (
				<input
					key={index}
					ref={el => {
						inputsRef.current[index] = el
					}}
					type="text"
					inputMode="numeric"
					autoComplete={index === 0 ? 'one-time-code' : 'off'}
					maxLength={1}
					placeholder="_"
					disabled={isSubmitting}
					value={digit}
					onChange={e => handleChange(index, e)}
					onKeyDown={e => handleKeyDown(index, e)}
					onPaste={handlePaste}
					onFocus={e => e.target.select()}
					className={clsx(styles.inputOTP,{[styles.inputError]:hasError})}
				/>
			))}
		</div>
	)
}

export default OTPInput

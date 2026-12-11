import palette from '@/constants/labelColors.json'

export function getRandomColorHex(): string {
	return palette.random[Math.floor(Math.random() * palette.random.length)]
}

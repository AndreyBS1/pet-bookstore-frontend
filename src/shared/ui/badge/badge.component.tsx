import { Utils } from '@/shared/lib'
import { Ui } from '@/shared/types'
import { clsx } from 'clsx'

const ColorClassNames = {
  default: '',
  primary: 'bg-reddish-brown-600 text-grayish-orange-25',
  secondary: 'bg-warm-orange-200 text-grayish-orange-800',
  destructive: 'bg-moderate-red-600 text-white',
  outline: 'text-grayish-orange-800',
} as const

type Color = keyof typeof ColorClassNames

type Variant = Ui.UiVariant<[['color', Color]]>
type SplittedVariant = [Color]

type Props = React.ComponentProps<'span'> & {
  variant?: Variant
}

export const Badge = (props: Props) => {
  const { variant = 'color:default', className, ...restProps } = props

  const [color] = Utils.splitVariant(variant) as SplittedVariant

  return (
    <span
      className={clsx(
        'rounded-md px-2 py-0.5 text-center text-xs font-medium',
        ColorClassNames[color],
        className,
      )}
      {...restProps}
    />
  )
}

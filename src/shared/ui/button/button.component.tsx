import { Utils } from '@/shared/lib'
import type { Ui } from '@/shared/types'
import clsx from 'clsx'

const ColorClassNames = {
  default: '',
  primary:
    'bg-reddish-brown-600 text-grayish-orange-25 hover:bg-reddish-brown-600/90 focus-visible:ring-burnt-orange-300/50',
  destructive:
    'bg-moderate-red-600 text-white hover:bg-moderate-red-600/90 focus-visible:ring-moderate-red-600/20',
  outline:
    'bg-shady-orange-50 text-grayish-orange-800 hover:bg-burnt-orange-100 focus-visible:ring-burnt-orange-300/50',
  secondary:
    'bg-warm-orange-200 text-grayish-orange-800 hover:bg-warm-orange-200/80 focus-visible:ring-burnt-orange-300/50',
  ghost:
    'hover:bg-burnt-orange-100 text-grayish-orange-800 bg-transparent focus-visible:ring-burnt-orange-300/50',
} as const

type Color = keyof typeof ColorClassNames

const SizeClassNames = {
  default: '',
  sm: 'px-3 has-[>svg]:px-2.5',
  md: 'px-4 py-2 has-[>svg]:px-3',
  lg: 'px-6 py-2 has-[>svg]:px-4',
  icon: 'size-9',
} as const

type Size = keyof typeof SizeClassNames

type Variant = Ui.UiVariant<[['color', Color], ['size', Size]]>
type SplittedVariant = [Color, Size | undefined]

type Props = React.ComponentPropsWithRef<'button'> & {
  variant?: Variant
}

export const Button = (props: Props) => {
  const { variant = 'color:default', className, ...restProps } = props

  const [color, size = 'default'] = Utils.splitVariant(variant) as SplittedVariant

  return (
    <button
      className={clsx(
        'disabled:cursor-not-allowed disabled:opacity-50',
        ColorClassNames[color],
        SizeClassNames[size],
        color !== 'default' && 'rounded-md text-center font-medium transition-colors focus-visible:ring-1',
        size !== 'icon' && 'inline-flex items-center justify-center',
        className,
      )}
      {...restProps}
    />
  )
}

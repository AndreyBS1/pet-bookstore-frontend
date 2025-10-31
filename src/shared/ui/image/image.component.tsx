import clsx from 'clsx'

const Sources = {
  default: undefined,
} as const

export type SourceName = keyof typeof Sources

type Props = React.ComponentPropsWithRef<'img'> & {
  srcName?: SourceName
}

export const Image = (props: Props) => {
  const { srcName = 'default', src, alt, className, ...restProps } = props

  return (
    <img
      src={src ?? Sources[srcName]}
      alt={alt ?? srcName}
      className={clsx('object-cover object-center', className)}
      {...restProps}
    />
  )
}

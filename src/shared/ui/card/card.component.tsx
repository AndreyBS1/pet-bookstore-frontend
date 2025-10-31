import clsx from 'clsx'

type Props = React.ComponentProps<'div'>

export const CardContainer = (props: Props) => {
  const { className, ...restProps } = props
  return (
    <div
      data-slot="card"
      className={clsx(
        'bg-grayish-orange-25 text-grayish-orange-800 flex flex-col gap-6 rounded-xl border',
        className,
      )}
      {...restProps}
    />
  )
}

export const CardHeader = (props: Props) => {
  const { className, ...restProps } = props
  return (
    <div
      data-slot="card-header"
      className={clsx(
        '@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6',
        className,
      )}
      {...restProps}
    />
  )
}

export const CardTitle = (props: Props) => {
  const { className, ...restProps } = props
  return <h4 data-slot="card-title" className={clsx('leading-none', className)} {...restProps} />
}

export const CardDescription = (props: Props) => {
  const { className, ...restProps } = props
  return <p data-slot="card-description" className={clsx('text-wafer-500', className)} {...restProps} />
}

export const CardAction = (props: Props) => {
  const { className, ...restProps } = props
  return (
    <div
      data-slot="card-action"
      className={clsx('col-start-2 row-span-2 row-start-1 self-start justify-self-end', className)}
      {...restProps}
    />
  )
}

export const CardContent = (props: Props) => {
  const { className, ...restProps } = props
  return <div data-slot="card-content" className={clsx('px-6 last:pb-6', className)} {...restProps} />
}

export const CardFooter = (props: Props) => {
  const { className, ...restProps } = props
  return (
    <div
      data-slot="card-footer"
      className={clsx('flex items-center px-6 pb-6 [.border-t]:pt-6', className)}
      {...restProps}
    />
  )
}

import clsx from 'clsx'

export const Input = (props: React.ComponentProps<'input'>) => {
  const { className, ...restProps } = props

  return (
    <input
      data-slot="input"
      className={clsx(
        'file:text-grayish-orange-800 placeholder:text-wafer-500 selection:bg-reddish-brown-600 selection:text-grayish-orange-25 dark:bg-input/30 border-input bg-warm-orange-50 flex h-9 w-full min-w-0 rounded-md border px-3 py-1 text-base transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
        'focus-visible:border-burnt-orange-300 focus-visible:ring-burnt-orange-300/50 focus-visible:ring-[3px]',
        'aria-invalid:ring-moderate-red-600/20 dark:aria-invalid:ring-moderate-red-600/40 aria-invalid:border-moderate-red-600',
        className,
      )}
      {...restProps}
    />
  )
}

import { type LucideProps } from 'lucide-react'
import { Suspense, lazy } from 'react'

const Icons = {
  'chevron-right': lazy(() => import('lucide-react').then((mod) => ({ default: mod.ChevronRight }))),
  'book-open': lazy(() => import('lucide-react').then((mod) => ({ default: mod.BookOpen }))),
  user: lazy(() => import('lucide-react').then((mod) => ({ default: mod.User }))),
  'shopping-bag': lazy(() => import('lucide-react').then((mod) => ({ default: mod.ShoppingBag }))),
  library: lazy(() => import('lucide-react').then((mod) => ({ default: mod.Library }))),
  link: lazy(() => import('lucide-react').then((mod) => ({ default: mod.Link }))),
} as const

export type IconName = keyof typeof Icons

type IconProps = LucideProps & {
  name: IconName
}

export function Icon(props: IconProps) {
  const { name, ...restProps } = props

  const Icon = Icons[name]

  return Icon ? (
    <Suspense fallback={null}>
      <Icon {...restProps} />
    </Suspense>
  ) : null
}

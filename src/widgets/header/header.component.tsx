import { SharedUi } from '@/shared'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type Props = {
  cartCount: number
  onCartClick: () => void
}

export const Header = (props: Props) => {
  const { cartCount, onCartClick } = props

  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <header className="bg-grayish-orange-25 sticky top-0 z-50 border-b">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group shrink-0">
            <div className="flex items-center gap-2">
              <div className="bg-reddish-brown-600 flex h-9 w-9 items-center justify-center rounded-lg transition-transform group-hover:scale-105">
                <SharedUi.Icon name="book-open" className="text-grayish-orange-25 h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="leading-none font-semibold tracking-tight">Bookstore</span>
                <span className="text-wafer-500 text-xs leading-none">Curated Reads</span>
              </div>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-1">
            <Link href="/">
              <SharedUi.Button variant={isActive('/') ? 'color:secondary' : 'color:ghost'}>
                Home
              </SharedUi.Button>
            </Link>
            <Link href="/catalog">
              <SharedUi.Button variant={isActive('/catalog') ? 'color:secondary' : 'color:ghost'}>
                Catalog
              </SharedUi.Button>
            </Link>
            <Link href="/my-books">
              <SharedUi.Button variant={isActive('/my-books') ? 'color:secondary' : 'color:ghost'}>
                My Books
              </SharedUi.Button>
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <SharedUi.Button variant="color:ghost size:icon" onClick={onCartClick} className="relative">
              <SharedUi.Icon name="shopping-bag" className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="bg-reddish-brown-600 text-grayish-orange-25 absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full text-xs">
                  {cartCount}
                </span>
              )}
            </SharedUi.Button>
            <Link href="/profile">
              <SharedUi.Button
                variant={isActive('/profile') ? 'color:secondary size:icon' : 'color:ghost size:icon'}
              >
                <SharedUi.Icon name="user" className="h-5 w-5" />
              </SharedUi.Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

import { SharedUi } from '@/shared'
import Link from 'next/link'
import { Item } from '../../types'
import { ItemCard } from '../item-card'

type Props = {
  title: string
  books: Item[]
  onViewItemDetails?: (book: Item) => void
  onAddItemToCart?: (book: Item) => void
}

export const BookSection = (props: Props) => {
  const { title, books, onViewItemDetails, onAddItemToCart } = props

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2>{title}</h2>
        <Link href="/catalog">
          <SharedUi.Button variant="color:ghost" className="gap-1">
            View All
            <SharedUi.Icon name="chevron-right" className="h-4 w-4" />
          </SharedUi.Button>
        </Link>
      </div>

      <div className="-mx-4 overflow-x-auto px-4 pb-4">
        <div className="flex min-w-min gap-6">
          {books.map((book) => (
            <div key={book.id} className="w-60 shrink-0">
              <ItemCard
                item={book}
                onViewDetailsClick={onViewItemDetails}
                onAddToCartClick={onAddItemToCart}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

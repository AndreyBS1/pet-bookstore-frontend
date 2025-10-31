import { SharedUi } from '@/shared'
import { Item } from '../../types'

type Props = {
  item: Item
  onViewDetailsClick?: (item: Item) => void
  onAddToCartClick?: (item: Item) => void
}

export const BookItemCard = (props: Props) => {
  const { item, onViewDetailsClick, onAddToCartClick } = props

  return (
    <SharedUi.Card.Container className="group cursor-pointer overflow-hidden transition-shadow hover:shadow-lg">
      <div onClick={() => onViewDetailsClick?.(item)}>
        <div className="bg-grayish-orange-100 aspect-3/4 overflow-hidden">
          <SharedUi.Image
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <SharedUi.Card.Content className="p-4">
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-2">
              <h3 className="line-clamp-1">{item.title}</h3>
              <SharedUi.Badge
                variant={item.condition === 'new' ? 'color:primary' : 'color:secondary'}
                className="shrink-0"
              >
                {item.condition}
              </SharedUi.Badge>
            </div>
            <p className="text-wafer-500">{item.author}</p>
            <div className="flex items-center justify-between pt-2">
              <span>${item.price.toFixed(2)}</span>
              <SharedUi.Button
                variant="color:primary size:sm"
                onClick={(e) => {
                  e.stopPropagation()
                  onAddToCartClick?.(item)
                }}
              >
                Add to Cart
              </SharedUi.Button>
            </div>
          </div>
        </SharedUi.Card.Content>
      </div>
    </SharedUi.Card.Container>
  )
}

import { Link } from 'react-router'
import { buttonVariants } from '@/components/ui/button-variants'
import { usePageTitle } from '@/lib/usePageTitle'

export function NotFoundPage() {
  usePageTitle('Page not found')

  return (
    <div className="grid justify-items-start gap-4">
      <h1 className="text-2xl">We could not find that page</h1>
      <p>The link may be old, or the product is no longer for sale.</p>
      <Link to="/" className={buttonVariants()}>
        See all products
      </Link>
    </div>
  )
}

import { useEffect } from 'react'
import { NavLink, Outlet, useLocation, useNavigationType } from 'react-router'

export function Layout() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()

  // Start new pages at the top. Going back keeps the buyer's place.
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [pathname, navigationType])

  return (
    <>
      <header className="border-b">
        <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
          <div>
            <p className="font-serif text-2xl font-bold text-primary">Mato &amp; Dhago</p>
            <p className="text-muted-foreground">Small handmade gifts</p>
          </div>
          {/* One menu: a bottom bar on phones and tablets, a top menu on desktop. */}
          <nav
            aria-label="Main"
            className="fixed inset-x-0 bottom-0 z-10 border-t bg-card pb-[env(safe-area-inset-bottom)] lg:static lg:border-0 lg:bg-transparent lg:pb-0"
          >
            <NavLink
              to="/"
              className="flex min-h-14 items-center justify-center px-6 font-semibold text-primary -outline-offset-2 aria-[current=page]:bg-muted lg:min-h-11 lg:rounded-md"
            >
              Shop
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl p-4 pb-24 lg:pb-8">
        <Outlet />
      </main>
    </>
  )
}

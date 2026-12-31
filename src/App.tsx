import { BrowserRouter, Route, Routes } from 'react-router'
import { CatalogLoader } from './features/catalog/CatalogLoader'
import { CatalogPage } from './features/catalog/CatalogPage'
import { CreditsPage } from './features/catalog/CreditsPage'
import { ProductPage } from './features/catalog/ProductPage'
import { Layout } from './Layout'
import { NotFoundPage } from './NotFoundPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route element={<CatalogLoader />}>
            <Route index element={<CatalogPage />} />
            <Route path="products/:slug" element={<ProductPage />} />
          </Route>
          <Route path="credits" element={<CreditsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

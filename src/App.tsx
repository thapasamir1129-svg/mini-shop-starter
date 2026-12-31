import { BrowserRouter, Route, Routes } from 'react-router'
import { CatalogPage } from './features/catalog/CatalogPage'
import { CreditsPage } from './features/catalog/CreditsPage'
import { ProductPage } from './features/catalog/ProductPage'
import { products } from './features/catalog/products'
import { Layout } from './Layout'
import { NotFoundPage } from './NotFoundPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<CatalogPage products={products} />} />
          <Route path="products/:id" element={<ProductPage products={products} />} />
          <Route path="credits" element={<CreditsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

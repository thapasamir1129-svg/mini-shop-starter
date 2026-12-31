import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { activeVariants, products, totalStock, type Product } from '../src/features/catalog/products.ts'

const variant = (id: string, stock: number, active = true) => ({
  id, label: id, stock, active, photo: { src: '', alt: '' },
})
const sample: Product = {
  id: 'sample', name: 'Sample', description: '', pricePaisa: 100, active: true,
  variants: [variant('a', 2), variant('b', 0), variant('hidden', 9, false)],
}

test('hidden choices are not shown and do not count as stock', () => {
  assert.deepEqual(activeVariants(sample).map((item) => item.id), ['a', 'b'])
  assert.equal(totalStock(sample), 2)
})

test('the shop has the agreed products and prices in paisa', () => {
  assert.deepEqual(
    products.map((product) => [product.id, product.pricePaisa]),
    [['dhaka-tote-bag', 85000], ['felt-coasters', 45000], ['lokta-notebook', 35000]],
  )
})

test('every variant ID is different, so the cart can use it', () => {
  const ids = products.flatMap((product) => product.variants.map((item) => item.id))
  assert.equal(new Set(ids).size, ids.length)
})

test('prices and stock are safe whole numbers', () => {
  for (const product of products) {
    assert.ok(Number.isInteger(product.pricePaisa) && product.pricePaisa > 0, product.id)
    for (const item of product.variants) assert.ok(Number.isInteger(item.stock) && item.stock >= 0, item.id)
  }
})

test('a product with several choices names what the buyer is choosing', () => {
  for (const product of products) {
    if (activeVariants(product).length > 1) assert.ok(product.choiceName, product.id)
  }
})

test('every photo exists and has a description', () => {
  for (const { photo, id } of products.flatMap((product) => product.variants)) {
    assert.ok(existsSync(new URL(`../public${photo.src}`, import.meta.url)), id)
    assert.ok(photo.alt.trim(), id)
  }
})

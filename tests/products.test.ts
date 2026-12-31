import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { totalStock, type Product } from '../src/features/catalog/products.ts'

const photoExists = (path: string) => existsSync(new URL(`../public${path}`, import.meta.url))

test('stock is added up across every choice', () => {
  const sample: Product = {
    id: '1', slug: 'sample', name: 'Sample', description: '', pricePaisa: 100,
    variants: [{ id: 'a', label: 'A', stock: 2 }, { id: 'b', label: 'B', stock: 0 }, { id: 'c', label: 'C', stock: 3 }],
  }
  assert.equal(totalStock(sample), 5)
  assert.equal(totalStock({ ...sample, variants: [] }), 0)
})

// supabase/seed.sql holds the demo products that go into Supabase.
const seed = readFileSync(new URL('../supabase/seed.sql', import.meta.url), 'utf8')
const seedProducts = [...seed.matchAll(/\('([\w-]+)', '[^']+', '[^']+', (\d+), (?:null|'(\w+)'), \d+\)/g)].map(
  ([, slug, price, choiceName]) => ({ slug, price: Number(price), choiceName }),
)
const seedChoices = [...seed.matchAll(/\('([\w-]+)', '(\w+)', (\d+), '([^']+)', '([^']+)', \d+\)/g)].map(
  ([, slug, label, stock, path, alt]) => ({ slug, label, stock: Number(stock), path, alt }),
)

test('the seed has the agreed products and prices in paisa', () => {
  assert.deepEqual(
    seedProducts.map(({ slug, price }) => [slug, price]),
    [['dhaka-tote-bag', 85000], ['felt-coasters', 45000], ['lokta-notebook', 35000]],
  )
})

test('the seed has the agreed choices and demo stock', () => {
  assert.deepEqual(
    seedChoices.map(({ slug, label, stock }) => [slug, label, stock]),
    [
      ['dhaka-tote-bag', 'Orange', 5], ['dhaka-tote-bag', 'Red', 0], ['felt-coasters', 'Standard', 8],
      ['lokta-notebook', 'Plain', 6], ['lokta-notebook', 'Printed', 2],
    ],
  )
})

test('a seed product with several choices names what the buyer is choosing', () => {
  for (const { slug, choiceName } of seedProducts) {
    if (seedChoices.filter((choice) => choice.slug === slug).length > 1) assert.ok(choiceName, slug)
  }
})

test('every seed photo exists and has a description', () => {
  for (const { label, path, alt } of seedChoices) {
    assert.ok(photoExists(path), label)
    assert.ok(alt.trim(), label)
  }
})

// These two ask the real Supabase project. They are skipped without .env.local.
const url = process.env.VITE_SUPABASE_URL
const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY
const skip = url && key ? false : 'add the two VITE_SUPABASE values to .env.local'
const ask = (path: string, init: RequestInit = {}) =>
  fetch(`${url}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: key ?? '', 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(10_000),
  })

test('Supabase returns products with safe prices, stock and photos', { skip }, async () => {
  const response = await ask('products?select=slug,price_paisa,choice_name,product_variants(id,stock,image_path)')
  assert.equal(response.status, 200)
  const products = await response.json()
  assert.ok(products.length > 0)
  for (const product of products) {
    assert.ok(Number.isInteger(product.price_paisa) && product.price_paisa > 0, product.slug)
    assert.ok(product.product_variants.length > 0, product.slug)
    if (product.product_variants.length > 1) assert.ok(product.choice_name, product.slug)
    for (const choice of product.product_variants) {
      assert.ok(Number.isInteger(choice.stock) && choice.stock >= 0, product.slug)
      if (choice.image_path) assert.ok(photoExists(choice.image_path), choice.image_path)
    }
  }
})

test('Supabase refuses writes with the publishable key', { skip }, async () => {
  // Nothing can change even if a rule is wrong: no row has this ID, and a price of 0 is not allowed.
  const noRow = 'id=eq.00000000-0000-0000-0000-000000000000'
  const attempts = await Promise.all([
    ask('products', { method: 'POST', body: JSON.stringify({ slug: 'x', name: 'x', description: 'x', price_paisa: 0 }) }),
    ask(`products?${noRow}`, { method: 'PATCH', body: JSON.stringify({ price_paisa: 1 }) }),
    ask(`products?${noRow}`, { method: 'DELETE' }),
    ask(`product_variants?${noRow}`, { method: 'PATCH', body: JSON.stringify({ stock: 1 }) }),
    ask(`product_variants?${noRow}`, { method: 'DELETE' }),
  ])
  for (const response of attempts) assert.equal((await response.json()).code, '42501') // permission denied
})

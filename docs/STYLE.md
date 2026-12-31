# Shop style

Mato & Dhago should feel like a small handmade shop: warm cream paper, deep red accents and clear product photos.
Check both themes after each change.

## Look and feel

- Let the product photos do the work. Keep backgrounds plain and cards simple.
- Use deep red for main buttons, links and the selected choice only.
- Show prices in bold body text, at least 18px, as NPR 850.00.
- Use the lokta-paper look only on the gift note preview, made with colour tokens and a border.
- Error text is burnt orange, not red, so it never looks like a button. Always add words or an icon.
- TODO - Choose a logo or use the shop name in the heading font.

## Colour tokens

A token gives a colour a job.
Define these CSS variables once in src/index.css.
Use :root for light mode and .dark for dark mode.

| Job | shadcn variable | Light | Dark | Tailwind class |
| --- | --- | --- | --- | --- |
| Page | --background | #FBF5E9 | #1E1512 | bg-background |
| Surface | --card | #FFFDF8 | #2B1F1A | bg-card |
| Text | --foreground | #2B1D16 | #FBF5E9 | text-foreground |
| Primary | --primary | #8E1F2B | #F2A0A0 | bg-primary |
| Button label | --primary-foreground | #FFFFFF | #3B0A10 | text-primary-foreground |
| Muted fill | --muted | #F1E7D5 | #3D2E27 | bg-muted |
| Muted text | --muted-foreground | #5F4B3F | #DCCBB8 | text-muted-foreground |
| Border | --border | #8A7462 | #A08C7B | border-border |
| Success text | --success | #2F5D34 | #9BD6A0 | text-success |
| Error text | --destructive | #A33A00 | #FFB38A | text-destructive |

These text colours were calculated at 4.5 to 1 or better on the page, card and muted fills in both themes.
Recheck them on real screens.

Match --card-foreground to --foreground and --ring to --primary.
Keep shadcn's Tailwind mappings and add any missing roles.
For Tailwind 4, map each variable in `@theme inline` like this.

```css
@theme inline {
  --color-success: var(--success);
  --color-card: var(--card);
}
```

## Type and layout

- Headings use --font-serif (Georgia, serif) and body uses --font-sans (system-ui, sans-serif).
- Nepali text in a gift note uses the phone's own Devanagari font. Check it on a real phone.
- Start body text at 16px and headings at 24px.
- Use 4px for tiny gaps and multiples of 8px for larger spaces.
- Use gap-1, gap-2, gap-4, gap-6 and gap-8 for 4, 8, 16, 24 and 32px.
- Set --radius to 12px for rounded-lg cards and use rounded-md controls.
- Use shadow-sm on cards and shadow-lg on floating panels.

## Do

- Design at 360-412px first with one column and bottom navigation.
- At 768px (tablet), try two columns.
- At 1024px (desktop), move navigation to the top and try three columns.
- Keep tap targets at least 44 by 44px.
- Label inputs, describe product images and show a visible keyboard focus ring.
- Check contrast in both themes (4.5 to 1 for body text, 3 to 1 for large text).

## Don't

- Don't use raw colour codes or palette classes in components.
- Don't rely on colour alone to explain stock, errors or a selected colour or cover.
- Don't hide actions behind hover or force sideways scrolling.

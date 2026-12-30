# Shop style

TODO - Choose your colours and font pair.
Start with these defaults and check both themes after each change.

## Colour tokens

A token gives a colour a job.
Define these CSS variables once in src/index.css.
Use :root for light mode and .dark for dark mode.

| Job | shadcn variable | Light | Dark | Tailwind class |
| --- | --- | --- | --- | --- |
| Page | --background | #F8FAFC | #0F172A | bg-background |
| Surface | --card | #FFFFFF | #1E293B | bg-card |
| Text | --foreground | #0F172A | #F8FAFC | text-foreground |
| Primary | --primary | #115E59 | #5EEAD4 | bg-primary |
| Button label | --primary-foreground | #FFFFFF | #042F2E | text-primary-foreground |
| Muted fill | --muted | #F1F5F9 | #334155 | bg-muted |
| Muted text | --muted-foreground | #475569 | #CBD5E1 | text-muted-foreground |
| Border | --border | #64748B | #94A3B8 | border-border |
| Success text | --success | #166534 | #86EFAC | text-success |
| Error text | --destructive | #991B1B | #FCA5A5 | text-destructive |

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
- Don't rely on colour alone to explain stock or errors.
- Don't hide actions behind hover or force sideways scrolling.

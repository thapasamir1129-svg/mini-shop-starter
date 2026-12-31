import { useEffect } from 'react'

const shopName = 'Mato & Dhago'

/** Sets the text on the browser tab. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${shopName}` : shopName
  }, [title])
}

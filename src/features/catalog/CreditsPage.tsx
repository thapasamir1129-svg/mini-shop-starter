import { usePageTitle } from '@/lib/usePageTitle'
import { photoCredits } from './photoCredits'

const linkStyle = 'inline-flex min-h-11 items-center font-semibold text-primary'

export function CreditsPage() {
  usePageTitle('Photo credits')

  return (
    <>
      <h1 className="text-2xl">Photo credits</h1>
      <p className="mt-2">Thank you to these photographers. Each photo was cropped and made smaller.</p>
      <ul className="mt-4 grid gap-4">
        {photoCredits.map((credit) => (
          <li key={credit.source}>
            <p>
              {credit.item}, by {credit.photographer}
            </p>
            <div className="flex flex-wrap gap-x-6">
              <a href={credit.source} className={linkStyle}>
                Original photo<span className="sr-only"> of the {credit.item.toLowerCase()}</span>
              </a>
              <a href={credit.licenseUrl} className={linkStyle}>
                {credit.license}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

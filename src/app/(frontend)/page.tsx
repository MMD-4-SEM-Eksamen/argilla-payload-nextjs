import { headers as getHeaders } from 'next/headers.js'
import Image from 'next/image'
import { getPayload } from 'payload'
import React from 'react'
import { fileURLToPath } from 'url'

import config from '@/payload.config'

export default async function HomePage() {
  const headers = await getHeaders()
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })
  const { user } = await payload.auth({ headers })

  const fileURL = `vscode://file/${fileURLToPath(import.meta.url)}`

  return (
    <div className="mx-auto flex h-screen max-w-5xl flex-col items-center justify-between overflow-hidden p-11">
      <div className="flex grow flex-col items-center justify-center">
        <picture>
          <source srcSet="https://raw.githubusercontent.com/payloadcms/payload/main/packages/ui/src/assets/payload-favicon.svg" />
          <Image
            alt="Payload Logo"
            height={65}
            src="https://raw.githubusercontent.com/payloadcms/payload/main/packages/ui/src/assets/payload-favicon.svg"
            width={65}
          />
        </picture>
        {!user && <h1 className="text-center">Welcome to your new project.</h1>}
        {user && <h1 className="text-center">Welcome back, {user.email}</h1>}
        <div className="flex items-center gap-3 [&>a]:rounded [&>a]:px-2 [&>a]:py-1 [&>a]:no-underline">
          <a
            className="border border-black bg-white text-black"
            href={payloadConfig.routes.admin}
            rel="noopener noreferrer"
            target="_blank"
          >
            Go to admin panel
          </a>
          <a
            className="border border-white bg-black text-white"
            href="https://payloadcms.com/docs"
            rel="noopener noreferrer"
            target="_blank"
          >
            Documentation
          </a>
        </div>
      </div>
      <div className="flex items-center gap-2 [&>p]:m-0">
        <p>Update this page by editing</p>
        <a className="rounded bg-gray-700 px-2 no-underline" href={fileURL}>
          <code>app/(frontend)/page.tsx</code>
        </a>
      </div>
    </div>
  )
}

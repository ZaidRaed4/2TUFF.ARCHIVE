import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

// Link previews need full image addresses. Change this if the site moves to its own domain.
export const site = (process.env.SITE_URL || 'https://2tuff-archive.2tuffstudio.workers.dev').replace(/\/+$/, '')

async function liveChanges() {
  try {
    const response = await fetch(`${site}/api/stock`, { signal: AbortSignal.timeout(5000) })
    return await response.json()
  } catch {
    console.warn('link preview: could not reach the live store, using items.js as it is')
    return {}
  }
}

function escape(text) {
  return text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function setMeta(html, name, value) {
  const tag = new RegExp(`(<meta (?:name|property)="${name}" content=")[^"]*(")`)
  if (!tag.test(html)) throw new Error(`link preview: index.html has no ${name} tag`)
  return html.replace(tag, (_, start, end) => start + escape(value) + end)
}

function itemPage(html, item) {
  const status = item.soldOn ? 'Sold' : item.onHold ? 'On hold' : `${item.price} JD`
  const about = [
    [item.platform, item.region].filter(Boolean).join(', '),
    item.includes,
    item.condition && `Condition: ${item.condition}`,
    item.conditionNote,
  ].filter(Boolean)
  const description = `${about.join('. ')}.`

  let page = html.replace(/\s*<meta property="og:image:(?:width|height)"[^>]*>/g, '')
  page = setMeta(page, 'description', `${item.title}. ${description}`)
  page = setMeta(page, 'og:title', `${item.title} | ${status}`)
  page = setMeta(page, 'og:description', description)
  if (item.cover) {
    page = setMeta(page, 'og:image', site + item.cover)
    page = setMeta(page, 'twitter:card', 'summary')
  }
  return page
}

// Chat apps don't run the site's code, so each item gets its own copy of index.html with its own preview.
export default function linkPreview() {
  let config

  return {
    name: 'link-preview',
    configResolved: (resolved) => {
      config = resolved
    },
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replaceAll('%SITE%', site),
    },
    writeBundle: async () => {
      const outDir = resolve(config.root, config.build.outDir)
      const { ITEMS, applyChanges, itemPath } = await import(pathToFileURL(resolve(config.root, 'src/data/items.js')).href)
      applyChanges(await liveChanges())
      const html = await readFile(resolve(outDir, 'index.html'), 'utf8')
      await Promise.all(
        ITEMS.filter((item) => !item.hidden).map(async (item) => {
          const file = resolve(outDir, `.${itemPath(item)}.html`)
          await mkdir(dirname(file), { recursive: true })
          await writeFile(file, itemPage(html, item))
        }),
      )
    },
  }
}

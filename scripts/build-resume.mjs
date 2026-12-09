// Renders resume/resume.{en,pt}.html to the PDFs in public/ with headless Chrome.
// Set CHROME_BIN when Chrome is not on the PATH as google-chrome.
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const chrome = process.env.CHROME_BIN ?? 'google-chrome'
const targets = [
  ['resume/resume.en.html', 'public/Andrey-Lopes-Resume.pdf'],
  ['resume/resume.pt.html', 'public/Andrey-Lopes-Curriculo.pdf'],
]

for (const [source, output] of targets) {
  execFileSync(
    chrome,
    ['--headless=new', '--no-sandbox', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${root}${output}`, `file://${root}${source}`],
    { stdio: 'ignore' },
  )
  console.log(`build-resume: ${output}`)
}

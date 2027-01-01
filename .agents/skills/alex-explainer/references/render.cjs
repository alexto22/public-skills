// Render a trusted local copy of the landscape template. No network needed.
const {chromium} = require('playwright')
const {pathToFileURL} = require('node:url')
const fs = require('node:fs')
const [input, output] = process.argv.slice(2)
if (!input || !output || !output.endsWith('.png') || fs.existsSync(output))
  throw Error('Supply an HTML file and a new .png output path')
async function render() {
  const browser = await chromium.launch(fs.existsSync(chromium.executablePath()) ? {} : {channel:'chrome'})
  try {
    const page = await browser.newPage({viewport:{width:2000,height:800},deviceScaleFactor:2,offline:true,javaScriptEnabled:false})
    await page.goto(pathToFileURL(input).href)
    const size = await page.evaluate(async () => {
      await document.fonts.ready
      return {width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight}
    })
    if (size.width > 2000 || size.height >= size.width) throw Error('Check horizontal overflow or split this layout across pages')
    await page.screenshot({path:output,fullPage:true})
  } finally { await browser.close() }
}
render().catch(error => {console.error(error);process.exitCode=1})

import fs from 'node:fs/promises';
const site = JSON.parse(await fs.readFile(new URL('../manual/en/site.json', import.meta.url), 'utf8'));
for (const url of [site.pdfUrl, site.workshopUrl]) {
  if (url.startsWith('../assets/')) {
    const local = new URL(url.slice(3), new URL('../', import.meta.url));
    const bytes = await fs.readFile(local);
    if (bytes.subarray(0, 5).toString() !== '%PDF-') throw Error('Local download did not contain a PDF signature');
    console.log(`PASS bundled PDF: ${url}`);
    continue;
  }
  const response = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(30000) });
  if (!response.ok) {
    if (url === site.workshopUrl && response.status === 404) {
      console.warn(`UNVERIFIED: Workshop listing returned 404 anonymously. Check its visibility or confirm it while signed in: ${url}`);
      continue;
    }
    throw Error(`Link returned ${response.status}: ${url}`);
  }
  if (url === site.pdfUrl) {
    const download = await fetch(url, { headers: { Range: 'bytes=0-4' }, signal: AbortSignal.timeout(30000) });
    if (!download.ok) throw Error(`PDF download returned ${download.status}`);
    const reader = download.body.getReader();
    const { value } = await reader.read();
    await reader.cancel();
    if (new TextDecoder().decode(value?.slice(0, 5)) !== '%PDF-') throw Error('Download did not contain a PDF signature');
  }
  console.log(`PASS ${response.status}: ${url}`);
}

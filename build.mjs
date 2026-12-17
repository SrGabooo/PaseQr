import {copyFileSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs'
mkdirSync('dist', {recursive: true})
for(const file of ["index.html", "LICENSE", "dashboard.js", "dashboard.css", "store.js", "checkin.js", "generador.html", "qrcode.js", "THIRD_PARTY_NOTICES.md"]) copyFileSync(file,'dist/'+file)

// Versión visible: identificador corto del commit desplegado (Vercel lo expone al compilar).
const version = (process.env.VERCEL_GIT_COMMIT_SHA || process.env.GITHUB_SHA || 'local').slice(0, 7)
const page = readFileSync('dist/index.html', 'utf8').replace('__VERSION__', version)
writeFileSync('dist/index.html', page)

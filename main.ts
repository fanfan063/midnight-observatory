import { cpSync, mkdirSync, writeFileSync } from 'node:fs'
import { buildDossier, DossierError } from './vendor/makefun-game.ts'

const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output'
mkdirSync(output, { recursive: true })
for (const folder of ['game', 'screenshots']) {
  cpSync(new URL(folder, import.meta.url), output + '/' + folder, { recursive: true })
}
try {
  const dossier = buildDossier(output, {
    text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993, game_max_bytes: 50331648, game_path_max_bytes: 1000
  })
  writeFileSync(output + '/dossier.json', dossier)
} catch (error) {
  if (!(error instanceof DossierError)) throw error
  console.error(error.message)
  process.exitCode = 1
}

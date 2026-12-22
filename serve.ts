import { createServer } from 'node:http'
import { readFile, realpathSync } from 'node:fs'

const root = realpathSync(new URL('./game/', import.meta.url))
const types = {html:'text/html', css:'text/css', js:'text/javascript', jpg:'image/jpeg', png:'image/png'}
createServer((req,res)=>{
  function missing(){ res.writeHead(404).end() }
  try {
    const path = decodeURIComponent(req.url.split('?')[0])
    const file = realpathSync(root + (path === '/' ? '/index.html' : path))
    if (!file.startsWith(root+'/')) return missing()
    readFile(file,(err,data)=>{
      if(err) return missing()
      res.setHeader('Content-Type',types[file.split('.').pop()] || 'application/octet-stream')
      res.end(data)
    })
  } catch { missing() }
}).listen(8080,'127.0.0.1')

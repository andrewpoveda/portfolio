import fs from 'node:fs'
import {marked} from 'marked'

const {intro,work} = JSON.parse(fs.readFileSync('profile.json'))
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const number = n => String(n).padStart(2,'0')
const posts = fs.readdirSync('writing').filter(f=>f.endsWith('.md')&&!f.startsWith('_')).sort().reverse().map(file=>{
  const match = /^(\d{4}-\d\d-\d\d)-([a-z0-9-]+)\.md$/.exec(file)
  const [heading,...lines] = fs.readFileSync('writing/'+file,'utf8').trim().split(/\r?\n/)
  if(!match || !heading.startsWith('# ')) throw Error('Check filename and # title in '+file)
  const date = new Date(match[1]).toLocaleDateString('en-US',{dateStyle:'medium',timeZone:'UTC'})
  const body = lines.join('\n').trim()
  const preview = body.split('\n')[0].replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/[*_`#]/g,'')
  return {date,title:escape(heading.slice(2)),body:marked(body),url:'/writing/'+file.slice(0,-3)+'/',preview:escape(preview.length>90?preview.slice(0,87)+'…':preview)}
})

fs.rmSync('dist',{recursive:true,force:true})
function page(path,title,content){
  fs.mkdirSync('dist'+path,{recursive:true})
  fs.writeFileSync('dist'+path+'index.html',`<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · Andrew Poveda</title><link rel="stylesheet" href="/style.css">
<body><nav><a href="/" aria-label="Andrew Poveda home"><svg width="48" height="36" viewBox="0 0 48 36" fill="none" stroke="currentColor" stroke-width="5"><path d="M3 26L15 4H19L22 25M8 18H23M24 35L31 6H37C50 6 45 21 36 21H28"/></svg></a>
<a href="/#work">work [${number(work.length)}]</a><a href="/writing/">writing [${number(posts.length)}]</a><a href="https://github.com/andrewpoveda">github ↗</a></nav>
<main>${content}</main><footer><a href="/">© andrew poveda</a><a href="#">back to top ↑</a></footer></body></html>`)
}
function rows(items){
  return items.map(({title,url,detail,preview,date},i)=>`<a class="row" href="${escape(url)}"><small>${number(i+1)}</small><div>${title}<span>${preview??escape(detail)}</span></div><small>${date??''} ${date?'→':'↗'}</small></a>`).join('')
}
const archive = rows(posts)||'<p class="empty">first entry in progress<span aria-hidden="true"> ▮</span></p>'
page('/','Home',`<h1>andrew poveda</h1><p class="intro">${escape(intro)}</p>
<section><h2><a href="/writing/">writing ↗</a></h2>${archive}</section>
<section id="work"><h2>selected work</h2>${rows(work.map(w=>({...w,title:escape(w.title)})))}</section>`)
page('/writing/','Writing',`<h1>writing</h1><p class="intro">a brain dump by andrew poveda.</p><section>${archive}</section>`)
for(const p of posts) page(p.url,p.title,`<article><small><a href="/writing/">← writing</a> &nbsp; / &nbsp; ${p.date}</small><h1>${p.title}</h1>${p.body}</article>`)
fs.copyFileSync('style.css','dist/style.css')

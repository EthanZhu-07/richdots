const endpoint='https://richdots-private.richdots-studio-07.workers.dev'
let previewTicket=''
try{previewTicket=sessionStorage.getItem('rd-preview')||''}catch{}
function setPreview(ticket){
 previewTicket=ticket
 try{if(ticket)sessionStorage.setItem('rd-preview',ticket);else sessionStorage.removeItem('rd-preview')}catch{}
}
async function connectPreview(){
 modal('私人解析服务','<p>只用于联网获取标题与封面。浏览和保存收藏无需密码。</p><form id="connect"><input type="password" aria-label="解析服务密码" autocomplete="current-password" required placeholder="原专属密码" style="font-size:16px"><button class="primary">连接并补全</button></form>')
 const form=$('#connect')
 form.onsubmit=async event=>{
  event.preventDefault()
  const button=form.querySelector('button'),error=form.nextElementSibling
  button.disabled=true;error.textContent='正在连接…'
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000)
  try{
   const body=new URLSearchParams({password:form.querySelector('input').value})
   const response=await fetch(endpoint+'/unlock',{method:'POST',body,credentials:'omit',cache:'no-store',signal:controller.signal})
   if(!response.ok){error.textContent=response.status===401?'服务密码不正确':'服务暂不可用，请稍后重试';return}
   const ticket=(await response.text()).match(/^\/\* RichDots \*\/\n\{const previewTicket="([a-zA-Z0-9_.-]+)";/)?.[1]
   if(!ticket)throw Error()
   if(!d.open||!form.isConnected)return
   setPreview(ticket);form.reset();d.close();attempted.clear();reasons.clear();enrich();toast('已连接，正在补全')
  }catch{error.textContent='未能连接解析服务，本机收藏仍可使用'}
  finally{clearTimeout(timeout);button.disabled=false}
 }
}
const seal=id=>'<svg class="seal" role="img" aria-label="RichDots 珍藏" viewBox="0 0 100 100"><polygon points="98.0,50.0 93.6,55.7 96.4,62.4 90.7,66.8 91.6,74.0 84.9,76.8 83.9,83.9 76.8,84.9 74.0,91.6 66.8,90.7 62.4,96.4 55.7,93.6 50.0,98.0 44.3,93.6 37.6,96.4 33.2,90.7 26.0,91.6 23.2,84.9 16.1,83.9 15.1,76.8 8.4,74.0 9.3,66.8 3.6,62.4 6.4,55.7 2.0,50.0 6.4,44.3 3.6,37.6 9.3,33.2 8.4,26.0 15.1,23.2 16.1,16.1 23.2,15.1 26.0,8.4 33.2,9.3 37.6,3.6 44.3,6.4 50.0,2.0 55.7,6.4 62.4,3.6 66.8,9.3 74.0,8.4 76.8,15.1 83.9,16.1 84.9,23.2 91.6,26.0 90.7,33.2 96.4,37.6 93.6,44.3" fill="#ddff51" stroke="#241845" stroke-width="2.2" stroke-linejoin="round"/><circle cx="50" cy="50" r="39.5" fill="none" stroke="#241845" stroke-width="1.6"/><g fill="#241845" text-anchor="middle"><defs><path id="topMARK" d="M22 54 A28 28 0 0 1 78 54"/></defs><text font-family="Arial" font-weight="900" font-size="12" letter-spacing="1.7"><textPath href="#topMARK" startOffset="50%">RICHDOTS</textPath></text><path d="M50 29L55 41 69 41 58 50 62 63 50 55 38 63 42 50 31 41 45 41Z"/><circle cx="20" cy="52" r="2.6"/><circle cx="80" cy="52" r="2.6"/><text x="50" y="79" font-size="17" font-weight="900">珍藏</text></g></svg>'.replaceAll('MARK',id);
const $=s=>document.querySelector(s),m=$('main'),d=$('dialog')
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const services={'channels.weixin.qq.com':'视频号','iesdouyin.com':'抖音','xhslink.com':'小红书','xhslink.cn':'小红书','xiaohongshu.com':'小红书','douyin.com':'抖音','weread.qq.com':'微信读书','mp.weixin.qq.com':'微信公众号','weixin.qq.com':'微信','xiaoyuzhoufm.com':'小宇宙','b23.tv':'哔哩哔哩','bilibili.com':'哔哩哔哩','youtu.be':'YouTube','youtube.com':'YouTube','zhihu.com':'知乎','podcasts.apple.com':'播客'}
const topics={体育:'运动 足球 体育 篮球 球场 球员 训练',科技:'AI 人工智能 模型 科技 Agent 编程 GPT',产品:'产品 设计 用户 交互',美学:'艺术 美学 建筑 审美 摄影',成长:'成长 学习 认知 习惯 教育',人文:'哲学 历史 社会 文学 读书',心理:'心理 情绪 关系 注意力',商业:'商业 经济 营销 广告 品牌'}
const hues=['#bc4639','#5142b5','#347467','#9c557c','#a85824','#396688']
const urlOf=s=>{let u=new URL(s);if(!['https:','http:'].includes(u.protocol)||u.username||u.password)throw Error('请粘贴有效的网页链接');return u.href}
function source(url){if(/^https?:\/\/weixin\.qq\.com\/sph\//.test(url))return '视频号';let h=new URL(url).hostname.replace(/^www\./,'');return services[Object.keys(services).find(x=>h===x||h.endsWith('.'+x))]||h}
function parse(s){
 const match=s.match(/https?:\/\/[^\s<>"“”【】。，！、]+/i)
 if(!match)throw Error('没有找到链接，请粘贴完整分享内容')
 const url=urlOf(match[0].replace(/[),.！!？；）】]+$/,'')),a=s.slice(0,match.index).replace(/^.*?复制打开抖音[，,]?/,'').replace(/\s*(点击链接|复制本条|复制后|打开小红书|分享自).*$/s,'').trim()
 let title=a.match(/【(.+?)】/)?.[1]||a.split('\n')[0].replace(/^\d+\s+/,'').trim()
 return {url,title:title.slice(0,140)||source(url)+' · 待补全' }
}
const attempted=new Set(),waiting=new Map(),reasons=new Map()
let busy=false,wakeup
function placeholder(x){return x.title.startsWith(source(x.url)+' · ')||/^(微信|抖音|小红书|小宇宙|视频号|微信公众号) · (待补全|[a-zA-Z0-9_-]{8,})$/.test(x.title)}

async function enrich(force){
 if(busy||!previewTicket)return
 busy=true
 clearTimeout(wakeup)
 try{
 for(;;){
 const x=items.find(y=>!attempted.has(y.url)&&(y===force||!y.img||placeholder(y)||!y.checkedBrowser)&&Object.values(services).includes(source(y.url)))
 if(!x)break
 attempted.add(x.url);waiting.delete(x.url);reasons.delete(x.url)
 try{
 let u=new URL(x.url);u.hash='';u.protocol='https:'
 if(u.hostname.endsWith('xiaoyuzhoufm.com')){u.search='';u.hostname='www.xiaoyuzhoufm.com';u.pathname=u.pathname.replace(/\/$/,'')}
 let r=await fetch('https://richdots-private.richdots-studio-07.workers.dev/links',{method:'POST',body:JSON.stringify({ticket:previewTicket,url:u.href,retry:x===force}),signal:AbortSignal.timeout(23000),referrerPolicy:'no-referrer'})
 if(r.status===401){setPreview('');reasons.set(x.url,'私人解析服务已断开');break}
 let a=await r.json(),updated={...x}

 if(a.pending){waiting.set(x.url,Date.now()+15000);reasons.set(x.url,'等待 Mac 读取公开页面');continue}
 const messages={robots:'来源限制自动读取',app:'需要在原应用内查看',blocked:'平台拒绝访问',network:'读取失败',host:'暂不支持此地址',missing:'未取得完整标题与封面'}
 if(a.reason)reasons.set(x.url,messages[a.reason]||'未能读取')
 if(a.title&&(x.autoTitle!==false&&(placeholder(x)||x.autoTitle||(!x.img&&source(x.url)==="抖音"))))updated.title=a.title
 if(a.img&&!x.img)try{updated.img=/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(a.img)?a.img:await photo(await (await fetch(a.img)).blob())}catch{reasons.set(x.url,'手机无法解码封面')}
 const live=items.find(y=>y.id===x.id&&y.url===x.url)
 if(!live||live.title!==x.title||live.img!==x.img)continue
 if(d.open&&$('#note')){waiting.set(x.url,Date.now()+15000);continue}
 const delta={title:updated.title,img:updated.img,checkedBrowser:true}
 let saved=false
 await transact((rows,store)=>{const prev=rows.find(y=>y.id===x.id);if(prev&&prev.url===x.url&&prev.title===x.title&&prev.img===x.img){store.put({...prev,...delta});saved=true}})
 if(saved)Object.assign(live,delta)
 if(!d.open&&saved)render()
 }catch{reasons.set(x.url,'读取失败，请重试')}
 }
 }finally{busy=false;if(waiting.size)wakeup=setTimeout(resume,16000)}
}
function resume(){
 if(document.hidden||busy)return
 for(const [url,t] of waiting)if(t<=Date.now()){attempted.delete(url);waiting.delete(url)}
 enrich()
}
document.addEventListener('visibilitychange',resume)
function tags(x){return [...new Set([...x.tags,...Object.keys(topics).filter(k=>topics[k].split(' ').some(w=>(x.title+x.note).toLowerCase().includes(w.toLowerCase())))])]}
let db,items=[],view='grid',last='grid',fav=false,pos=0,focus=0,topic='',timer
function transact(cb){
 return new Promise((ok,no)=>{let tr=db.transaction('dots','readwrite'),store=tr.objectStore('dots'),q=store.getAll()
 q.onsuccess=()=>{try{cb(q.result,store)}catch(e){tr.abort();no(e)}}
 tr.oncomplete=()=>ok();tr.onabort=()=>no(Error('保存失败，请检查浏览器存储空间'))})
}
async function load(){items=await new Promise((ok,no)=>{let q=db.transaction('dots').objectStore('dots').getAll();q.onsuccess=()=>ok(q.result.reverse());q.onerror=no});render();enrich()}
let openDB=indexedDB.open('RichDots-v1',1)
openDB.onupgradeneeded=()=>openDB.result.createObjectStore('dots',{keyPath:'id',autoIncrement:true}).createIndex('url','url',{unique:true})
openDB.onsuccess=()=>{db=openDB.result;load()}
openDB.onerror=()=>{m.textContent='浏览器无法使用本地存储，请在普通浏览窗口打开。'}
function toast(t){let o=$('output');o.textContent=t;o.className='active';clearTimeout(timer);timer=setTimeout(()=>o.className='',2400)}
function modal(title,content){d.innerHTML='<div class=row><h2>'+title+'</h2><button data-a="close" aria-label="关闭">×</button></div>'+content+'<p role=alert class=red></p>';if(!d.open)d.showModal();d.scrollTop=0}
const btn=(a,t,id='',cls='')=>'<button class="'+cls+'" data-a="'+a+'" data-id="'+id+'">'+t+'</button>'
const num=x=>'NO. '+String(x.id).padStart(4,'0')
const link=(x,html)=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(x.url)+'">'+html+'</a>'
function cover(x,front=true){
 return '<div class=pic style="--bg:'+hues[(x.id-1)%6]+(x.img?';background-image:url('+x.img+')':'')+'">'+(x.img?'':'<div class=rings></div><strong>'+esc(source(x.url).slice(0,9))+'</strong>')+(front&&x.star?seal(x.id):'')+'</div>'
}
function render(){
 document.body.className=view
 let count=items.filter(x=>x.star).length, list=items.filter(x=>!fav||x.star)
 const empty='<div class=empty><img src="brand.svg" alt=""><h2>收藏第一颗点</h2><p>把喜欢的文章、视频或播客分享链接粘贴进来。<br>想再看时，点卡片就能回到原平台。</p>'+btn('add','＋ 粘贴链接','','primary')+'<p>收藏保存在本机，连接私人解析服务后可读取公开标题和封面。</p></div>'
 if(view==='map')return atlas()
 if(!items.length){m.innerHTML=empty;return}
 pos=(pos%list.length+list.length)%list.length||0
 let bar='<div class=bar>'+btn('all','全部 '+items.length,'',fav?'':'selected')+btn('star','★ 珍藏 '+count,'',fav?'selected':'')+btn(view==='deck'?'grid':'deck',view==='deck'?'网格视图 ⊞':'叠卡视图 ⇄')+'</div>'
 if(!list.length){m.innerHTML=bar+'<div class=empty>点卡片下方的 •••，把特别喜欢的内容设为珍藏。</div>';return}
 if(view==='grid'){
 m.innerHTML=bar+'<section>'+list.map(x=>'<article class="'+(x.star?'special':'')+'">'+link(x,cover(x).replace(/<\/div>$/,'<small>'+num(x)+'</small></div>')+'<h3>'+esc(placeholder(x)?source(x.url)+' · 待补全':x.title)+'</h3>')+'<div class=row><span>'+esc(source(x.url))+'</span>'+btn('edit','•••',x.id)+'</div></article>').join('')+'</section>'
 }else{
 let x=list[pos]
 m.innerHTML=bar+'<h1>My Dots</h1><div class=stack>'+[1,2].filter(i=>i<list.length).map(i=>'<div class="card back '+(i===2?'right':'')+'">'+cover(list[(pos+i)%list.length],false)+'</div>').join('')+'<div class="card front '+(x.star?'special':'')+'">'+link(x,cover(x)+'<h3>'+esc(placeholder(x)?source(x.url)+' · 待补全':x.title)+'</h3>')+'<div class=row><span>'+esc(source(x.url))+'</span><small>'+num(x)+'</small>'+btn('edit','•••',x.id)+'</div></div></div><div class=pager>'+btn('prev','←')+'<small>'+(pos+1)+' / '+list.length+'</small>'+btn('next','→')+'</div>'
 }}
function atlas(){
 let all=[...new Set(items.flatMap(tags))]
 if(!all.includes(topic))topic=''
 let list=items.filter(x=>!topic||tags(x).includes(topic))
 if(!list.length){m.innerHTML='<h1>知识星图</h1><div class=empty>收藏后，每张卡会在这里变成一个点。<br>有相同主题的点会连起来。</div>';return}
 focus=(focus%list.length+list.length)%list.length
 let x=list[focus],ts=tags(x),related=list.filter(y=>y!==x&&tags(y).some(t=>ts.includes(t)))
 let nodes=[...new Set([...related,...list.filter(y=>y!==x)])].slice(0,12)
 let lines='',dots=''
 nodes.forEach((y,j)=>{
 let angle=2*Math.PI*(j%6)/Math.min(6,j<6?nodes.length:nodes.length-6)+(j<6?0:.52),r=nodes.length<=6?34:j<6?22:39
 let a=50+r*Math.cos(angle),b=50+r*Math.sin(angle)
 if(related.includes(y))lines+='<line x1="50%" y1="50%" x2="'+a+'%" y2="'+b+'%" stroke="#9ceace" opacity=".6"/>'
 dots+='<button aria-label="'+esc(y.title)+'" data-a="node" data-id="'+y.id+'" style="left:'+a+'%;top:'+b+'%;--color:'+(y.star?'#dcff54':related.includes(y)?'#a1f0cd':'#ad9ce0')+'"><i></i><span>'+esc(y.title.slice(0,5))+'</span></button>'
 })
 m.innerHTML='<div class=row><h1>知识星图</h1><select aria-label="主题"><option value="">全部主题</option>'+all.map(k=>'<option '+(topic===k?'selected':'')+'>'+esc(k)+'</option>').join('')+'</select></div><small>'+list.length+' 个点 · 同主题连线 · 黄绿为珍藏</small><div class=sky><svg>'+lines+'</svg>'+dots+'<button class=focus style="left:50%;top:50%;--color:'+(x.star?'#dcff54':'#a1f0cd')+'"><i></i></button></div><div class=detail>'+link(x,'<h3>'+esc(x.title)+' ↗</h3>')+'<p>'+esc(ts.join(' · ')||'编辑卡片添加主题')+' · '+related.length+' 条关联</p><div class=row>'+btn('prev','←')+btn('edit','编辑卡片',x.id)+btn('next','→')+'</div></div>'
 $('select').onchange=e=>{topic=e.target.value;focus=0;render()}
 for(let b of m.querySelectorAll('[data-a=node]'))b.onclick=()=>{focus=list.findIndex(y=>y.id==b.dataset.id);render()}
}
function valid(x){
 let url=urlOf(x.url)
 return {url,title:String(x.title||source(url)).slice(0,300),note:String(x.note||'').slice(0,8000),tags:Array.isArray(x.tags)?x.tags.map(String).filter(Boolean).slice(0,30):[],date:Number(x.date)||Date.now(),star:!!x.star,img:typeof x.img==='string'&&/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(x.img)?x.img:''}
}
async function finish(t){d.close();await load();toast(t)}
async function add(s){
 let x=valid(parse(s));x.autoTitle=true
 await transact((rows,store)=>{if(rows.some(y=>x.url===y.url))throw Error('这条链接已经收藏了');store.add(x)})
 pos=focus=0;fav=false;view=last='grid';scrollTo(0,0);await finish(previewTicket?'已保存链接，正在读取标题和封面':'已保存，可在右上角连接私人解析服务')
}
function edit(x){
 modal(num(x),(reasons.has(x.url)?'<p>'+esc(reasons.get(x.url))+'</p>':'')+btn('retry','重新获取原始标题与封面',x.id,'action')+'<p>'+esc(source(x.url))+' · '+new Date(x.date).toLocaleDateString()+'</p>'+btn('toggle',x.star?'★ 取消珍藏':'☆ 设为珍藏',x.id,'action')+'<label>标题<input id=title maxlength=300></label><label>我的感想<textarea id=note maxlength=8000 rows=3></textarea></label><label>主题（空格分隔）<input id=tags></label><label>封面（可选）<input type=file id=photo accept="image/*"></label>'+btn('save','保存修改',x.id,'primary')+'<div class=row>'+link(x,'打开原文 ↗')+btn('remove','删除',x.id,'red')+'</div>')
 $('#title').value=x.title;$('#note').value=x.note;$('#tags').value=x.tags.join(' ')
}
async function photo(file){
 let im
 try{im=await createImageBitmap(file)}catch{const src=URL.createObjectURL(file);try{im=new Image();im.src=src;await im.decode()}finally{URL.revokeObjectURL(src)}}
 const s=Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=600
 c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,600,600);im.close?.()
 return c.toDataURL('image/jpeg',.84)
}
async function action(a,id){
 let x=items.find(y=>y.id===+id)
 if(a==='connect')return connectPreview()
 if(a==='disconnect'){setPreview('');d.close();return toast('已断开解析服务')}
 if(a==='close')return d.close()
 if(a==='add'){
 modal('粘贴收藏','<textarea id=paste rows=4 placeholder="在这里粘贴链接或整段分享文案"></textarea>'+btn('submit','收藏','','primary')+'<p>粘贴即保存，连接私人解析服务后可读取公开标题和封面。点卡片下方的 ••• 可改标题、换封面或设为珍藏。</p>')
 $('#paste').onpaste=e=>{let s=e.clipboardData.getData('text/plain');if(s){e.preventDefault();$('#paste').value=s;run('submit')}};return}
 if(a==='submit')return add($('#paste').value)
 if(a==='search'){
 modal('搜索收藏','<input type=search placeholder="标题、来源、主题或感想"><div class=links></div>')
 let q=$('dialog input');q.oninput=()=>$('.links').innerHTML=items.filter(y=>[y.title,y.note,y.url,source(y.url),...tags(y)].join(' ').toLowerCase().includes(q.value.trim().toLowerCase())).map(y=>link(y,esc(y.title)+' ↗<small>'+esc(source(y.url))+'</small>')).join('')||'暂无匹配';q.oninput();return}
 if(a==='edit')return edit(x)
 if(a==='retry'){if(!previewTicket)return connectPreview();if(busy)return toast('正在读取，请稍后重试');attempted.delete(x.url);d.close();await enrich(x);render();toast(reasons.get(x.url)||'已读取卡片');return}
 if(a==='toggle'||a==='save'){
 let updated={...x}
 if(a==='toggle')updated.star=!x.star
 else {updated.autoTitle=false;updated.title=$('#title').value.trim()||x.title;updated.note=$('#note').value;updated.tags=$('#tags').value.split(/[，,\s]+/).filter(Boolean).slice(0,30)
 let file=$('#photo').files[0];if(file)updated.img=await photo(file)}
 await transact((rows,store)=>store.put(updated));return finish(a==='save'?'修改已保存':updated.star?'★ 已珍藏':'已移回普通收藏')}
 if(a==='remove'){if(confirm('确定从收藏馆删除这条收藏？')){await transact((rows,store)=>store.delete(x.id));return finish('已删除')}return}
 if(a==='settings'){
 let year=new Date().getFullYear(),ys=items.filter(y=>new Date(y.date).getFullYear()===year)
 modal('我的收藏馆','<h3>'+year+' 年度快照</h3><p>今年入藏 '+ys.length+' 件，珍藏 '+ys.filter(y=>y.star).length+' 件，来自 '+new Set(ys.map(y=>source(y.url))).size+' 个平台。</p><p>仅保存在此浏览器。清除网站数据、切换浏览器或更换设备后，需从备份恢复。请妥善保管包含链接、感想与封面的备份。</p>'+(previewTicket?btn('disconnect','断开私人解析服务','','action'):btn('connect','连接私人解析服务','','action'))+btn('export','导出全部收藏','','primary')+'<label class=action>导入备份（相同链接跳过）<input type=file accept=".json" hidden></label><p>星图按标题、感想关键词及自填主题匹配。最多展示当前点周围的 12 件收藏。</p>')
 $('dialog input').onchange=()=>run('import');return}
 if(a==='export'){
 const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([JSON.stringify({richdots:1,items})],{type:'application/json'}));l.download='RichDots-'+Date.now()+'.json';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),60000);return}
 if(a==='import'){
 const data=JSON.parse(await $('dialog input').files[0].text());if(data.richdots!==1||!Array.isArray(data.items))throw Error('请选择 RichDots 备份文件')
 let n=0;await transact((rows,store)=>{let urls=new Set(rows.map(y=>y.url));for(let old of data.items.reverse()){let y=valid(old);if(!urls.has(y.url)){store.add(y);urls.add(y.url);n++}}})
 fav=false;return finish('已导入 '+n+' 件收藏')}
 if(a==='next'||a==='prev'){let step=a==='next'?1:-1;if(view==='map')focus+=step;else pos+=step}
 else{if(a==='star'||a==='all'){fav=a==='star';pos=0}
 if(a==='map')view='map';if(a==='home')view=last;if(a==='deck'||a==='grid')view=last=a;scrollTo(0,0)}
 render()
}
async function run(a,id){try{await action(a,id)}catch(e){let t=e.message||'操作失败，请重试';if(d.open)$('[role=alert]').textContent=t;else toast(t)}}
document.addEventListener('click',e=>{let b=e.target.closest('button[data-a]');if(b&&b.dataset.a!=='node')run(b.dataset.a,b.dataset.id)})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});document.addEventListener('paste',e=>{if(!d.open) add(e.clipboardData.getData('text/plain')).catch(e=>toast(e.message))})
let start;m.ontouchstart=e=>start=e.touches[0];m.ontouchend=e=>{let f=e.changedTouches[0],dx=f.clientX-start.clientX;if(view==='deck'&&Math.abs(dx)>55&&Math.abs(dx)>Math.abs(f.clientY-start.clientY))run(dx<0?'next':'prev')}

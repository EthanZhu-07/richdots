const endpoint='https://richdots-private.richdots-studio-07.workers.dev'
const login=document.querySelector('#unlock')
login.onsubmit=async e=>{
 e.preventDefault()
 const button=login.querySelector('button'),msg=login.querySelector('p')
 button.disabled=true;msg.textContent='正在验证…'
 try{
 const res=await fetch(endpoint+'/unlock',{method:'POST',body:new URLSearchParams(new FormData(login)),cache:'no-store',credentials:'omit'})
 if(!res.ok)throw Error(res.status===401?'密码不正确':res.status===429?'请稍后重试':'验证服务暂不可用')
 const code=await res.text()
 if(!code.startsWith('/* RichDots */'))throw Error('加载失败')
 login.reset()
 const script=document.createElement('script')
 script.textContent=code
 login.remove();document.body.className='grid'
 document.body.append(script);script.remove()
 }catch(err){msg.textContent=err.message;button.disabled=false}
}

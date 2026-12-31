'use strict';
const data={EMEET:['EMEET là gì và phù hợp với ai?','EMEET có những tính năng nào?','Cho tôi xem lịch Demo EMEET'],SnetUni:['SnetUni là gì và dành cho đơn vị nào?','SnetUni hỗ trợ những nhu cầu nào?','Cho tôi xem lịch Demo SnetUni'],Kenhweb:['Kenhweb là gì?','Kenhweb phù hợp với nhu cầu nào?','Cho tôi xem lịch Demo Kenhweb']};
const $=id=>document.getElementById(id), panel=$('chat'), launcher=$('launcher'), select=$('product');
let opened=false;function openChat(product){if(product){select.value=product;renderQuestions()}panel.hidden=false;launcher.setAttribute('aria-expanded','true');if(!opened){if(location.protocol==='file:'){$('bot').hidden=true;$('fileFallback').hidden=false}else{$('bot').src='https://udify.app/chatbot/NeJgDxmTe1q3iITq'}opened=true}}function closeChat(){panel.hidden=true;launcher.setAttribute('aria-expanded','false');launcher.focus()}
function renderQuestions(){const root=$('questions');root.replaceChildren();for(const q of data[select.value]){const b=document.createElement('button');b.type='button';b.textContent=q;b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(q);$('status').textContent='Đã sao chép: '+q+' — Dán vào chatbot và bấm gửi.'}catch{$('status').textContent='Không thể sao chép tự động. Hãy chọn và sao chép câu hỏi: '+q}});root.append(b)}$('status').textContent='Chọn câu hỏi để sao chép, sau đó dán vào chatbot và gửi.'}
for(const [name,desc] of Object.entries({EMEET:'Tìm hiểu giải pháp EMEET',SnetUni:'Tìm hiểu giải pháp SnetUni',Kenhweb:'Tìm hiểu giải pháp Kenhweb'})){const b=document.createElement('button');b.className='card';const title=document.createElement('strong'), detail=document.createElement('span');title.textContent=name;detail.textContent=desc+' →';b.append(title,detail);b.onclick=()=>openChat(name);$('cards').append(b)}select.addEventListener('change',renderQuestions);launcher.onclick=()=>panel.hidden?openChat():closeChat();$('start').onclick=()=>openChat();$('minimize').onclick=closeChat;document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)closeChat()});renderQuestions();



// Follow the visible area when the software keyboard resizes the viewport.
function fitChat() {
  const view = window.visualViewport;
  const height = view ? view.height : window.innerHeight;
  panel.style.setProperty('--chat-height', height + 'px');
  panel.style.setProperty('--chat-top', (view ? view.offsetTop : 0) + 'px');
  panel.classList.toggle('compact', height < 450);
}
window.visualViewport?.addEventListener('resize', fitChat);
window.visualViewport?.addEventListener('scroll', fitChat);
window.addEventListener('resize', fitChat);
fitChat();

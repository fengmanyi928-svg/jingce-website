'use strict';
const products = [
 {id:'platform',name:'精密孔槽平台',category:'platform',image:'precision-platform',summary:'精密基准面与复杂孔槽结构',description:'面向设备定位、测量与安装需求，提供精密平台的孔槽加工、研磨及精度检测。',points:['平台尺寸及厚度','孔槽位置、结构与镶件要求','平面度及安装基准要求']},
 {id:'base',name:'组合式设备底座',category:'structure',image:'assembled-base',summary:'底座、横梁及配套结构组合',description:'依据设备结构及装配关系，提供组合式花岗岩基础件的制造、安装面加工与配套交付。',points:['整体结构与装配图纸','安装面及基准关系','镶件接口与配套交付内容']},
 {id:'gantry',name:'精密龙门结构件',category:'structure',image:'granite-gantry',summary:'立柱、横梁与平台配套加工',description:'用于高端装备的花岗岩龙门结构形式，可按图匹配横梁、立柱与平台的加工及装配要求。',points:['龙门尺寸及结构形式','导轨安装面及几何关系','孔系与连接接口要求']},
 {id:'custom',name:'复杂非标异形结构件',category:'custom',image:'custom-components',summary:'多精度面、复杂孔槽及镶件接口',description:'围绕非标设备设计，提供复杂轮廓、孔槽、多面结构及组合式基础件的定制制造。',points:['产品图纸与应用设备','关键几何精度及检测要求','镶件、装配与防护包装要求']}
];
const grid=document.getElementById('product-grid');
products.forEach(product=>{
 const button=document.createElement('button');button.type='button';button.className='product-card';button.dataset.category=product.category;button.dataset.product=product.id;button.setAttribute('aria-label',`查看${product.name}详情`);
 button.innerHTML=`<div class="product-image"><img src="assets/${product.image}.jpg" alt="${product.name}实物展示" loading="lazy"></div><div class="product-info"><div><h3>${product.name}</h3><p>${product.summary}</p></div><span class="detail-label">产品详情</span></div>`;
 button.addEventListener('click',()=>openProduct(product));grid.append(button);
});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('[data-filter]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
 document.querySelectorAll('.product-card').forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter;});
}));
const dialog=document.getElementById('product-dialog');let previousFocus;
function openProduct(product){
 previousFocus=document.activeElement;
 document.getElementById('dialog-title').textContent=product.name;
 document.getElementById('dialog-description').textContent=product.description;
 const image=document.getElementById('dialog-image');image.src=`assets/${product.image}.jpg`;image.alt=product.name;
 const list=document.getElementById('dialog-points');list.replaceChildren();product.points.forEach(point=>{const item=document.createElement('li');item.textContent=point;list.append(item);});
 document.getElementById('dialog-inquiry').dataset.product=product.name;
 dialog.showModal();document.body.style.overflow='hidden';
}
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{const r=dialog.getBoundingClientRect();if(event.target===dialog&&(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom))dialog.close();});
dialog.addEventListener('close',()=>{document.body.style.overflow='';previousFocus?.focus();});
document.getElementById('dialog-inquiry').addEventListener('click',event=>{
 const product=event.currentTarget.dataset.product;dialog.close();
 const select=document.getElementById('inquiry-product');select.value=product==='精密孔槽平台'?'精密平台':product==='组合式设备底座'?'设备底座':product==='精密龙门结构件'?'组合式龙门结构件':'非标异形结构件';
});
const nav=document.getElementById('navigation');const menu=document.querySelector('.menu-toggle');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'收起导航':'展开导航');nav.classList.toggle('open',open);});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','展开导航');}));
document.addEventListener('keydown',event=>{if(event.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','展开导航');}});
let toastTimer;function toast(message){const el=document.getElementById('toast');el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),4000);}
async function copyText(text){try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(text);else{const el=document.createElement('textarea');el.value=text;el.style.position='fixed';el.style.opacity='0';document.body.append(el);el.select();const ok=document.execCommand('copy');el.remove();if(!ok)throw Error();}return true;}catch{return false;}}
document.getElementById('copy-email').addEventListener('click',async()=>toast(await copyText('info@jingcejingmi.com.cn')?'邮箱已复制':'请长按或选中邮箱复制'));
const form=document.getElementById('inquiry-form');
function inquiry(){const data=new FormData(form);return `安徽精测项目询价\n\n产品类型：${data.get('product')}\n称呼或公司：${String(data.get('name')||'未填写').trim()}\n\n项目需求：\n${String(data.get('message')||'').trim()}\n\n可在此邮件中补充图纸及附件。`;}
form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;const product=new FormData(form).get('product');window.location.href=`mailto:info@jingcejingmi.com.cn?subject=${encodeURIComponent('项目询价｜'+product)}&body=${encodeURIComponent(inquiry())}`;toast('正在打开邮件应用；也可以复制询价内容后发送。');});
document.getElementById('copy-inquiry').addEventListener('click',async()=>{if(!form.reportValidity())return;toast(await copyText(inquiry())?'询价内容已复制，请发送至官网邮箱':'复制未成功，请通过邮件应用发送。');});
document.getElementById('year').textContent=new Date().getFullYear();

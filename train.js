// 首頁和作品頁共用：季節風景、小火車
// 像素風景：天空的第一色接上一段底色，地面接下一段底色
const S={
 winter:{sky:['#1d2452','#2c3470','#4a4791','#7d5fa5','#c5809f'],far:'#8f7fb5',cap:'#fff',mid:'#5a5f99',near:'#dfe6f7',ground:'#fff',leaf:['#2f4a6b','#3b5a7c'],top:'#fff',star:1,home:1},
 autumn:{sky:['#fff','#ffeccb','#ffd596','#ffb765'],far:'#e39a5c',mid:'#cd7338',near:'#b9511f',ground:'#a63f1d',leaf:['#e2572b','#f0922f','#c9341f'],sun:'#fff4d6'},
 summer:{sky:['#a63f1d','#d4693a','#f0a35c','#ffd98a'],far:'#6fae7c',mid:'#3f8f5d',near:'#25754b',ground:'#17603f',leaf:['#2f9a55','#1f8148','#57b65c'],sun:'#fff0b8'},
 spring:{sky:['#17603f','#3d8f77','#83c4b6','#cdeae0'],far:'#a5cfae',mid:'#d8dca6',near:'#f6c3c9',ground:'#ffd0d9',leaf:['#ff9fb8','#ffb9ca','#f47f9f'],sun:'#fff'},
 past:{sky:['#ffd0d9','#f39aa0','#b8627f','#6d3f6d'],far:'#5b3a68',mid:'#46305a',near:'#382850',ground:'#2b2140',leaf:['#241a38','#1f1631'],home:1}};
function paint(cv,s,h,W,base){
 const c=cv.getContext('2d');cv.width=W;cv.height=h;
 let seed=s.sky[0].length+h*7+s.ground.charCodeAt(2)*31;const R=()=>(seed=seed*16807%2147483647)/2147483647;
 const r=(x,y,w,q,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(q))};
 const B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],n=s.sky.length-1,rgb=s.sky.map(v=>{const a=v.length<5?[...v.slice(1)].map(q=>q+q):v.slice(1).match(/../g);return a.map(q=>parseInt(q,16))});
 const im=c.createImageData(W,h);
 for(let y=0;y<h;y++){const t=Math.max(0,(y-(s.star?h*.3:2))/(base-(s.star?h*.3:2)))*n;for(let x=0;x<W;x++){const k=Math.min(n,Math.floor(t)+(t%1>(B[y%4*4+x%4]+.5)/16?1:0)),p=(y*W+x)*4;im.data.set([...rgb[k],255],p)}}
 c.putImageData(im,0,0);
 if(s.star)for(let i=0;i<W*h/900;i++)r(R()*W,R()*base*.7,1,1,R()>.7?'#fff':'#aeb4e6');
 if(s.sun){const X=W*.74,Y=base*.5;for(let y=-9;y<=9;y++){const w=Math.floor(Math.sqrt(90-y*y));r(X-w,Y+y,w*2,1,s.sun)}}
 const ridge=(y0,a,f,col,cap)=>{const p=R()*9;for(let x=0;x<W;x++){const v=Math.abs(Math.sin(x*f+p))*.6+Math.abs(Math.sin(x*f*2.3+p*2))*.3+Math.sin(x*f*7)*.06,y=y0-v*a;r(x,y,1,h,col);if(cap&&v>.5)r(x,y,1,(v-.5)*a*.55+(x*7%3),cap)}};
 ridge(base-6,base*.34,.021,s.far,s.cap);ridge(base-4,base*.17,.034,s.mid);ridge(base-1,base*.07,.05,s.near);
 const tree=(x,y,z)=>{const l=s.leaf[Math.floor(R()*s.leaf.length)];r(x-1,y-4,2,5,'#4b2f2a');
  if(s.star){for(let i=0;i<z;i++){const w=1+(i%4)+Math.floor(i/3);r(x-w,y-4-z+i,w*2,1,i%4<1?s.top:l)}}
  else for(let i=-z/2;i<z/2;i++){const w=Math.sqrt(z*z/4-i*i)*1.1;r(x-w,y-4-z/2+i,w*2,1,l);r(x-w*.6,y-4-z/2+i,w*.5,i<0?1:0,'#ffffff40')}};
 const home=(x,y)=>{r(x,y-9,16,9,'#6b4a55');for(let i=0;i<6;i++)r(x-2+i,y-15+(5-i)+0,20-i*2,1,s.top||'#8a4b4b');for(let i=0;i<6;i++)r(x-2+(5-i),y-15+i,10+i*2,1,s.top||'#8a4b4b');r(x+2,y-6,4,3,'#ffd36b');r(x+10,y-6,4,3,'#ffd36b')};
 for(let x=6;x<W;x+=8+R()*22)if(s.home&&R()>.72){home(x,base+1);x+=14}else tree(x,base+1+R()*2,8+Math.floor(R()*8));
 r(0,base+1,W,h,s.ground);
 return r}
function track(r,W,y){r(0,y,W,1,'#4a5270');for(let x=0;x<W;x+=5)r(x,y+1,3,2,'#8b6448');r(0,y+3,W,1,'#4a5270')}
function drawTrain(t,n,p){const L=40,TW=n*L+14;t.width=TW;t.height=17;t.style.width=TW*p+'px';
 const c=t.getContext('2d'),q=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
 for(let i=0;i<n;i++){const x=i*L;q(x,2,L-1,12,'#fff');q(x,1,L-1,1,'#c8d2e2');q(x,10,L-1,2,'#ff7a2f');for(let k=0;k<5;k++)q(x+4+k*7,4,4,4,k==2?'#ffd36b':'#26305c');q(x+6,14,6,2,'#26305c');q(x+27,14,6,2,'#26305c');q(x+L-1,5,1,8,'#26305c')}
 for(let i=0;i<13;i++)q(n*L-1,2+i*.92|0,3+i,1,i>8&&i<11?'#ff7a2f':'#fff');q(n*L+1,5,5,3,'#26305c');q(n*L+9,12,3,1,'#ffcf4a');
}
{
 // 作品頁的開頭
 const top=document.querySelector('.top');
 if(top){
  const sky=document.createElement('canvas'),t=document.createElement('canvas');sky.className='sky';t.className='train';sky.ariaHidden=t.ariaHidden='true';top.prepend(sky,t);
  const s=S[document.body.classList[0]]||S.winter;
  const go=()=>{const p=innerWidth<700?3:4,W=Math.ceil(top.clientWidth/p),H=Math.ceil(top.clientHeight/p),base=H-14;
   track(paint(sky,s,H,W,base),W,base+9);drawTrain(t,W>250?3:2,p);t.style.bottom=(H-base-10)*p+'px';t.style.left=Math.round(W*.05)*p+'px'};
  go();let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;go()}});
 }
}

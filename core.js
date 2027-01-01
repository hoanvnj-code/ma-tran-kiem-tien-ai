const mid=a=>(a[0]+a[1])/2;
const need=m=>{const n=Math.ceil(100/m.don[1]-1e-9);return {n,h:m.ndh||Math.round(100/m.don[1]*m.don[2])}};
/* Năm đầu: tiền tăng đều từ 0 ở tháng có đồng đầu tiên tới mức thu tháng 12, chia cho 520 giờ (10 giờ x 52 tuần) */
const perHour=m=>mid(m.thu)*Math.max(0,12-mid(m.dau))/2/520*1000;
function score(m,p){
  const pr=p.uu/100,money=Math.min(1,mid(m.thu)/25),speed=1-Math.min(1,mid(m.dau)/12),pas=m.td/75;
  const wm=.55-.3*pr;let s=wm*money+(.95-wm)*((1-pr)*speed+pr*pas)+.05,why=[];
  for(const k of['day','khach','code'])if(m.can.includes(k)&&p[k]){s+=k==='khach'?.14:.1;why.push({day:'dùng nghề dạy',khach:'có sẵn người để hỏi',code:'làm được phần kỹ thuật'}[k])}
  if(m.can.includes('code')&&!p.code){s-=.15;why.push('cần hiểu kỹ thuật')}
  if(m.can.includes('hinh')&&p.ngai){s-=.2;why.push('phải đứng trước người khác')}
  if(m.von[0]>p.von){s-=.3;why.push('vượt vốn')}
  if(m.dau[0]>p.thang){s-=.25;why.push('có tiền chậm hơn bạn cần')}
  return {s:Math.round(Math.max(0,Math.min(1,s))*100),why};
}
const mixSum=u=>{let t=0,h=0,p=0;for(const k in u){const m=M.find(x=>x.id===k),n=u[k]||0;if(!m)continue;t+=n*m.don[1];h+=n*m.don[2];p+=n*m.don[1]*(m.tdm??m.td)/100}return {t,h,p}};
/* Bài toán 10 đồng: ng người, lg triệu/người, cat % việc AI làm thay, th số tháng tiết kiệm lấy làm giá, phi % tiết kiệm thu hằng tháng */
const calc=c=>{const t=c.ng*c.lg,b=t*c.cat/100,gia=b*c.th,phi=b*c.phi/100,giu=b-phi;return {t,b,gia,phi,giu,con:10*(t-b+phi)/t,hv:giu>0?gia/giu:Infinity,nam:gia+phi*12}};
/* Freelance: gia USD/việc, tr % thư trúng, tc USD/thư, g giờ làm mỗi việc, n việc/tháng, cu triệu công cụ trả thêm/tháng. Phí sàn 10%, 10 phút mỗi thư, 1 USD = 26.000đ */
const fcalc=c=>{const t=100/c.tr,U=.026,dt=c.n*c.gia*U,cp=c.n*t*c.tc*U,ps=dt*.1,bo=cp+ps+c.cu,lai=dt-bo,h=c.n*(t/6+c.g);return {thu:c.n*t,dt,cp,ps,bo,lai,h,gio:lai/h*1000,lan:dt/bo,viec:(dt-cp-ps)/c.n}};
const expSum=x=>{const g=k=>x.log.reduce((a,l)=>a+(+l[k]||0),0),h=g('gio'),c=g('chi'),i=g('thu');return {h,c,i,lai:i-c,moi:h?(i-c)/h*1000:null}};
if(typeof module!=='undefined')Object.assign(module.exports,{mid,need,perHour,score,mixSum,calc,fcalc,expSum});

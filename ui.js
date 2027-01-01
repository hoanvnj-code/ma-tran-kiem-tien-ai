const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='ma-tran-kiem-tien.v1',P0={uu:30,von:10,thang:6,day:false,khach:false,code:true,ngai:false},C0={ng:2,lg:9.5,cat:60,th:3,phi:25},F0={gia:150,tr:5,tc:2.4,g:3,n:2,cu:0},T0={gia:500,lam:50,quen:50,n:3,ql:6};
const nf=(n,d=0)=>Number(n).toLocaleString('vi-VN',{maximumFractionDigits:d}),rg=(a,u='')=>(a[0]===a[1]?nf(a[0],1):nf(a[0],1)+'–'+nf(a[1],1))+u;
const day=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,dv=s=>s.split('-').reverse().slice(0,2).map(Number).join('/');
const plus=(s,n)=>{const[y,m,d]=s.split('-').map(Number);return day(new Date(y,m-1,d+n))},uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5);
let D={p:{...P0},u:{...MIX[0].u},gt:10,x:[],c:{...C0},f:{...F0},t:{...T0}},ok=true;
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o)D={...D,...o,p:{...P0,...o.p},c:{...C0,...o.c},f:{...F0,...o.f},t:{...T0,...o.t}}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D));ok=true}catch(e){ok=false}};
const gm=id=>M.find(m=>m.id===id);
const SO=M.filter(m=>!m.an).length;let tab='matran',sort='hop',fil='',open=null,tmr,ask='';
const TAB=[['matran','Ma trận'],['catphi','Cắt chi phí'],['free','Freelance'],['cau','Cầu nối việc'],['duong','100 triệu'],['thu','Thử nghiệm'],['dautu','Đầu tư']];
const src=(k,t)=>`<a href="${S[k][1]}" target="_blank" rel="noopener noreferrer">${t||E(S[k][0])}</a>`;

/* ---------- Ma trận ---------- */
const LAB={phongban:['Dạy AI cho phòng ban',1],thuengoai:['Đào tạo thuê ngoài',1],elearning:['Bài giảng e-learning',1],tudong:['Giải pháp cắt chi phí',1],andanh:['Video AI ẩn danh',1],giaotrinh:['Cấp phép giáo trình',0,-12],khoa:['Khóa quay sẵn',0,-12],youtube:['YouTube',0,-12],congdong:['Cộng đồng',0,-12],anh:['Ảnh kho',0,-12]};
function scatter(){
  const el=$('#sc');if(!el)return;const w=el.clientWidth||600,n=w<520,h=n?330:400,L=34,R=14,T=16,B=44,X=v=>L+v/80*(w-L-R),Y=v=>T+(1-v/30)*(h-T-B);
  const skip=n?['lop','andanh','congdong','anh']:[];
  el.setAttribute('viewBox',`0 0 ${w} ${h}`);el.setAttribute('height',h);
  el.innerHTML=[0,10,20,30].map(v=>`<line x1="${L}" x2="${w-R}" y1="${Y(v)}" y2="${Y(v)}" class="gr"/><text x="${L-8}" y="${Y(v)+4}" text-anchor="end">${v}</text>`).join('')
   +[0,25,50,75].map(v=>`<text x="${X(v)}" y="${h-B+20}" text-anchor="middle">${v}%</text>`).join('')
   +`<text x="${w-R}" y="${h-6}" text-anchor="end" class="ax">Nghỉ một tháng, còn lại bao nhiêu phần tiền →</text>`
   +`<text x="${w-R}" y="${T+(n?18:20)}" text-anchor="end" class="up">↑ 100 triệu còn cao hơn khung này 3 lần</text>`
   +M.filter(m=>!m.an).sort((a,b)=>mid(b.thu)-mid(a.thu)).map(m=>{const x=X(m.td),y=Y(mid(m.thu)),l=LAB[m.id];
     return `<g class="pt g-${m.g} ${fil&&fil!==m.g?'off':''}" data-k="open" data-id="${m.id}" tabindex="0" role="button" aria-label="${E(m.t)}: khoảng ${rg(m.thu)} triệu mỗi tháng, tự chạy ${m.td}%"><circle cx="${x}" cy="${y}" r="17" class="hit"/><circle cx="${x}" cy="${y}" r="7"/>${l&&!skip.includes(m.id)?(l[1]?`<text x="${x+12}" y="${y+5}" class="lb">${l[0]}</text>`:`<text x="${Math.min(x,w-R-52)}" y="${y+l[2]}" text-anchor="middle" class="lb">${l[0]}</text>`):`<text x="${m.td>45?x-12:x+12}" y="${y+5}" text-anchor="${m.td>45?'end':'start'}" class="lb hv">${E(m.t)}</text>`}</g>`}).join('');
}
const SORT={hop:['Hợp với bạn',(a,b)=>b.q.s-a.q.s],gio:['Tiền mỗi giờ năm đầu',(a,b)=>perHour(b)-perHour(a)],thu:['Thu mỗi tháng',(a,b)=>mid(b.thu)-mid(a.thu)],dau:['Có tiền sớm',(a,b)=>mid(a.dau)-mid(b.dau)],von:['Ít vốn',(a,b)=>mid(a.von)-mid(b.von)],td:['Tự chạy nhiều',(a,b)=>b.td-a.td],h:['Ít giờ để giữ 100 triệu',(a,b)=>need(a).h-need(b).h]};
const ranked=()=>M.filter(m=>!m.an&&(!fil||m.g===fil)).map(m=>({...m,q:score(m,D.p)})).sort((a,b)=>SORT[sort][1](a,b)||b.q.s-a.q.s);
const chip=(k,t,on,a='')=>`<button class="ch" data-k="${k}" aria-pressed="${!!on}" ${a}>${t}</button>`;
function rows(){return ranked().map((m,i)=>{const d=need(m);return `<tr data-k="open" data-id="${m.id}">
 <td class="nm"><button class="ln"><i class="dt g-${m.g}"></i>${E(m.t)}</button><small>${BC[m.bc][0]}</small></td>
 <td data-l="Hợp với bạn"><b class="sc ${i<3&&sort==='hop'?'top':''}">${m.q.s}</b></td>
 <td data-l="Vốn đầu">${rg(m.von)} <small>triệu</small></td>
 <td data-l="Đồng đầu tiên">${rg(m.dau)} <small>tháng</small></td>
 <td data-l="Thu mỗi tháng"><div class="rb"><span><i class="g-${m.g}" style="left:${m.thu[0]/40*100}%;width:${Math.max(2,(m.thu[1]-m.thu[0])/40*100)}%"></i></span><b>${rg(m.thu)} <small>triệu</small></b></div></td>
 <td data-l="Mỗi giờ năm đầu">${nf(Math.round(perHour(m)))} <small>nghìn</small></td>
 <td data-l="Tự chạy">${m.td}%</td>
 <td data-l="Để giữ 100 triệu">${nf(d.h)} <small>giờ/tháng</small></td></tr>`}).join('')}
function vMatran(){const p=D.p;return `
<section class="band sky"><div class="wr hero"><div><h1>Chưa cách nào vừa có tiền ngay, vừa tự chạy</h1>
 <p class="big">${SO} cách kiếm tiền có dùng AI, so theo cùng 10 giờ mỗi tuần. Cách mau có tiền thì phải tự tay làm. Cách tự chạy thì đa số người làm chỉ thu vài triệu mỗi tháng.</p>
 <p class="big"><b>100 triệu thụ động ngay năm đầu: khó xảy ra.</b> Con đường thực tế là cắt chi phí cho một doanh nghiệp, lấy phí tháng, rồi bán lại giải pháp đó cho nơi cùng ngành.</p>
 <p><button class="bt" data-k="tab" data-id="catphi">Tính thử cho một khách</button></p></div>
 <figure><figcaption><b>Thu mỗi tháng quanh tháng 12 (triệu đồng)</b><span class="lg">${Object.entries(NHOM).map(([k,t])=>`<span><i class="dt g-${k}"></i>${t}</span>`).join('')}</span></figcaption><svg id="sc" role="group" aria-label="Biểu đồ thu nhập và mức tự chạy của ${SO} cách"></svg></figure></div></section>
<section class="band facts"><div class="wr f4">${FACT.map(f=>`<div><b>${f[0]}</b><p>${f[1]} ${src(f[2],'Nguồn')}</p></div>`).join('')}</div></section>
<section class="band"><div class="wr"><h2>Cách nào hợp với bạn?</h2>
 <div class="ct"><label>Bạn cần gì hơn? <input type="range" id="uu" min="0" max="100" step="10" value="${p.uu}" data-p="uu"><span class="ends"><span>Mau có tiền</span><span>Tự chạy</span></span></label>
 <label>Vốn bỏ ra được <b id="o-von">${p.von} triệu</b><input type="range" id="von" min="0" max="50" step="1" value="${p.von}" data-p="von"></label>
 <label>Cần có tiền trong <b id="o-thang">${p.thang} tháng</b><input type="range" id="thang" min="1" max="18" step="1" value="${p.thang}" data-p="thang"></label>
 <div class="chs" role="group" aria-label="Điều bạn đang có">${[['day','Có nghề để dạy, tư vấn'],['khach','Từng có khách công ty'],['code','Dựng được app với AI'],['ngai','Ngại lên hình, đứng lớp']].map(([k,t])=>chip('tog',t,p[k],`data-id="${k}"`)).join('')}</div></div>
 <div class="tb"><div class="chs" role="group" aria-label="Lọc nhóm">${chip('fil','Tất cả',!fil,'data-id=""')}${Object.entries(NHOM).map(([k,t])=>chip('fil',t,fil===k,`data-id="${k}"`)).join('')}</div><label class="so">Xếp theo <select id="sort">${Object.entries(SORT).map(([k,v])=>`<option value="${k}" ${k===sort?'selected':''}>${v[0]}</option>`).join('')}</select></label></div>
 <div class="tw"><table><thead><tr><th>Cách</th><th>Hợp với bạn</th><th>Vốn đầu</th><th>Đồng đầu tiên</th><th>Thu mỗi tháng</th><th>Mỗi giờ năm đầu</th><th>Tự chạy</th><th>Để giữ 100 triệu</th></tr></thead><tbody id="tb">${rows()}</tbody></table></div>
 <details><summary>Các con số này tính thế nào</summary><ul>
 <li><b>Thu mỗi tháng:</b> ước tính quanh tháng thứ 12, khi làm 10 giờ mỗi tuần, chưa trừ chi phí và thuế. Bấm vào từng cách để xem phép tính và nguồn.</li>
 <li><b>Ba mức tin cậy:</b> ${Object.values(BC).map(b=>`<b>${b[0]}</b> (${b[1].toLowerCase()})`).join(', ')}.</li>
 <li><b>Mỗi giờ năm đầu:</b> giả định tiền tăng đều từ tháng có đồng đầu tiên tới tháng 12, chia cho 520 giờ.</li>
 <li><b>Tự chạy:</b> nghỉ hẳn một tháng thì còn khoảng bao nhiêu phần tiền. Đây là ước tính, chưa có nghiên cứu nào đo.</li>
 <li><b>Hợp với bạn:</b> app chấm từ lựa chọn của bạn: thu nhập, tốc độ, mức tự chạy, rồi cộng hoặc trừ theo nghề, khách, vốn.</li>
 <li><b>Thuế:</b> từ 01/01/2027, cá nhân kinh doanh có doanh thu từ 1 tỷ mỗi năm trở xuống không phải nộp thuế thu nhập cá nhân (${src('tax1','VnEconomy')}). 100 triệu mỗi tháng là 1,2 tỷ mỗi năm, tức là vượt ngưỡng. Người làm dịch vụ đã đăng ký kinh doanh chịu 5% thuế giá trị gia tăng và 2% thuế thu nhập (${src('tax2','CafeF')}). Hãy hỏi kế toán trước khi đăng ký.</li>
 <li><b>Tỷ giá:</b> 1 USD tính 26.000 đồng. Số liệu đọc ngày ${NGAY}.</li></ul></details></div></section>`}

/* ---------- Cắt chi phí ---------- */
const tr=n=>nf(n,n<10?1:0);
function kq(){const c=D.c,k=calc(c),v=k.gia<20?['Khách này nhỏ quá',`Giá hợp lý chỉ khoảng ${tr(k.gia)} triệu, không đủ trả khoảng 45 giờ làm.`]:k.hv>6?['Khó chốt',`Khách mất ${nf(k.hv,1)} tháng mới lấy lại tiền. Hãy giảm giá hoặc tìm việc tốn hơn.`]:['Đáng chào',`Khách lấy lại tiền sau ${nf(k.hv,1)} tháng, rồi mỗi tháng còn lời ${tr(k.giu)} triệu.`];
 return `<p class="dong">10 đồng còn <b>${nf(k.con,1)}</b> đồng</p>
 <div class="st tall" role="img" aria-label="Trong 10 đồng: ${nf(10*(k.t-k.b)/k.t,1)} đồng vẫn trả lương, ${nf(10*k.phi/k.t,1)} đồng phí của bạn, ${nf(10*k.giu/k.t,1)} đồng khách giữ lại"><i class="c-l" style="width:${(k.t-k.b)/k.t*100}%"></i><i class="c-p" style="width:${k.phi/k.t*100}%"></i><i class="c-g" style="width:${k.giu/k.t*100}%"></i></div>
 <p class="lg"><span><i class="dt c-l"></i>Vẫn trả lương ${tr(k.t-k.b)} triệu</span><span><i class="dt c-p"></i>Phí tháng của bạn ${tr(k.phi)} triệu</span><span><i class="dt c-g"></i>Khách giữ lại ${tr(k.giu)} triệu</span></p>
 <div class="k3 sl"><div><b>${tr(k.gia)}</b><p>triệu phí làm ban đầu</p></div><div><b>${tr(k.phi)}</b><p>triệu phí mỗi tháng</p></div><div><b>${tr(k.nam)}</b><p>triệu bạn thu trong 12 tháng</p></div></div>
 <p class="vd"><b>${v[0]}.</b> ${v[1]}</p>`}
const CR=[['ng','Số người làm việc này',1,15,1,v=>v+' người'],['lg','Chi cho mỗi người',5,30,.5,v=>nf(v,1)+' triệu/tháng'],['cat','Phần việc AI làm thay được',10,95,5,v=>v+'%'],['th','Phí làm ban đầu bằng',1,6,.5,v=>nf(v,1)+' tháng tiết kiệm'],['phi','Phí tháng của bạn',0,50,5,v=>v+'% tiết kiệm']];
function vCatphi(){return `<section class="band sky"><div class="wr"><h1>Khách đang tốn 10 đồng, mình làm còn mấy đồng?</h1><p class="big">Doanh nghiệp không trả tiền để học AI. Họ trả khi thấy một khoản chi bớt đi. Nhập số của một khách để biết có đáng chào không, và chào giá bao nhiêu.</p>
 <div class="pn cal"><div>${CR.map(r=>`<label>${r[1]} <b id="o-${r[0]}">${r[5](D.c[r[0]])}</b><input type="range" id="c-${r[0]}" data-c="${r[0]}" min="${r[2]}" max="${r[3]}" step="${r[4]}" value="${D.c[r[0]]}"></label>`).join('')}</div><div id="kq" aria-live="polite">${kq()}</div></div>
 <p class="sm2">Lương nhóm nhập liệu trung bình 9,5 triệu (${src('luong','JobsGO')}), chưa gồm bảo hiểm công ty đóng. Mức giá 3 tháng tiết kiệm và phí 25% là gợi ý ban đầu, chưa có khảo sát ở Việt Nam.</p></div></section>
 <section class="band"><div class="wr"><h2>Người khác đã làm còn mấy đồng</h2><div class="cas">${CA.map(c=>`<div><div><b>${c[0]}</b><p>${c[1]}. ${src(c[3],'Nguồn')}</p></div><div class="cb"><i style="width:${c[2]*10}%"></i></div><b class="cn">${nf(c[2],1)} đồng</b></div>`).join('')}</div>
 <p>Mức còn 2–3 đồng chỉ thấy ở việc nhập liệu và trả lời lặp lại. Hai ca kế toán chỉ bớt được một phần. Ba trong bốn ca do chính bên bán kể, chưa ai kiểm chứng, nên hãy tự đo trước khi hứa với khách.</p>
 <h2>Nên chào việc nào</h2><div class="tl">${VIEC.map(v=>`<div><div><b>${v[0]}</b><p>${v[2]}</p></div><div class="sm">Dấu hiệu: ${v[1]}</div><b class="wn">${v[3]}</b></div>`).join('')}</div><p class="sm">Giá phần mềm có sẵn: ${src('mimo')}, ${src('softviet')}.</p>
 <h2>Ba điều giữ cho đúng số</h2><ol class="ch3"><li><b>Tìm nơi có từ hai người làm cùng một việc</b><p>Ít hơn thì tiền bớt được không đủ trả công bạn.</p></li><li><b>Đo một tuần trước khi hứa</b><p>Bao nhiêu đơn, mấy phút mỗi đơn, sai bao nhiêu. Có số đó thì khách tự thấy.</p></li><li><b>Hỏi khách sẽ làm gì với giờ dư</b><p>Tiền chỉ bớt thật khi họ khỏi tuyển thêm, hoặc chuyển người sang việc khác.</p></li></ol>
 <p>Khảo sát 1.509 tổ chức ở Việt Nam: 55,9% chưa định dùng AI, và 62,4% người trả lời về rào cản công nghệ nói vướng tiền đầu tư (${src('vinf','Công Thương')}). Vì vậy câu mở lời nên là số tiền bớt được, không phải chữ AI.</p>
 <p><button class="bt" data-k="open" data-id="tudong">Xem cách thử trong 30 ngày</button></p></div></section>`}

/* ---------- Đường tới 100 triệu ---------- */
function vDuong(){const a=mixSum(D.u),co=D.gt*4.33,hh=Math.round(a.h),thieu=hh>co+.5,act=MIX.find(x=>{const k=Object.keys(x.u),u=Object.keys(D.u).filter(i=>D.u[i]);return k.length===u.length&&k.every(i=>D.u[i]===x.u[i])});
 return `<section class="band sky"><div class="wr"><h1>Ghép nguồn thu tới 100 triệu</h1><p class="big">Đổi số lượng từng nguồn để thấy cần bán bao nhiêu và mất bao nhiêu giờ.</p>
 <div class="chs">${MIX.map(x=>chip('mix',x.t,act===x,`data-id="${x.id}"`)).join('')}</div>
 <div class="pn"><div class="k3"><div><b class="nu">${nf(a.t,1)}</b><p>triệu mỗi tháng${a.t>=99.5?'':`, còn thiếu ${nf(100-a.t,1)}`}</p></div><div class="${thieu?'bad':''}"><b class="nu">${nf(hh)}</b><p>giờ mỗi tháng${thieu?`, nhiều hơn quỹ giờ ${nf(hh-co)} giờ`:', vừa quỹ giờ của bạn'}</p></div><div><b class="nu">${nf(a.p,1)}</b><p>triệu vẫn vào nếu nghỉ một tháng</p></div></div>
 <div class="st" role="img" aria-label="${nf(a.t,1)} trên 100 triệu">${Object.keys(D.u).filter(k=>D.u[k]).sort((x,y)=>D.u[y]*gm(y).don[1]-D.u[x]*gm(x).don[1]).map(k=>{const m=gm(k),v=D.u[k]*m.don[1];return `<i class="g-${m.g}" title="${E(m.t)}: ${nf(v,1)} triệu" style="width:${v/Math.max(100,a.t)*100}%"></i>`}).join('')}</div>
 <p class="ends"><span>0</span><span>${nf(Math.max(100,a.t))} triệu</span></p>
 <label class="gt">Quỹ giờ của bạn: <b>${D.gt} giờ mỗi tuần</b><input type="range" id="gt" min="3" max="50" value="${D.gt}"></label></div></div></section>
 <section class="band"><div class="wr"><h2>${act?E(act.d):'Tổ hợp của bạn'}</h2><div class="ml">${M.filter(m=>D.u[m.id]!=null).map(m=>{const n=D.u[m.id];return `<div class="mr"><div><button class="ln" data-k="open" data-id="${m.id}"><i class="dt g-${m.g}"></i>${E(m.t)}</button><small>${nf(m.don[1],3)} triệu mỗi ${E(m.don[0].replace(' mỗi tháng',''))}, khoảng ${nf(m.don[2],2)} giờ</small></div><div class="sp"><button data-k="un" data-id="${m.id}" data-n="-1" aria-label="Bớt ${E(m.t)}">−</button><input inputmode="numeric" id="u-${m.id}" data-u="${m.id}" value="${n}" aria-label="Số ${E(m.don[0])}"><button data-k="un" data-id="${m.id}" data-n="1" aria-label="Thêm ${E(m.t)}">+</button></div><b class="mo">${nf(n*m.don[1],1)} triệu</b><button class="tx" data-k="urm" data-id="${m.id}">Bỏ</button></div>`}).join('')||'<p>Chưa có nguồn nào. Chọn một nguồn bên dưới.</p>'}</div>
 <label class="so">Thêm nguồn <select id="uadd"><option value="">Chọn cách</option>${M.filter(m=>D.u[m.id]==null).map(m=>`<option value="${m.id}">${E(m.t)}</option>`).join('')}</select></label>
 <h2>Đi theo ba chặng</h2><ol class="ch3"><li><b>Cắt chi phí cho một khách</b><p>Một việc, một doanh nghiệp, có số trước và sau. Mục tiêu đầu tiên là một khách trả tiền, chưa phải 100 triệu.</p></li><li><b>Bán lại cho cùng ngành</b><p>Lần thứ ba làm cùng một giải pháp thì đã có giá cố định và phí tháng. Đây là phần tiền tự vào đầu tiên.</p></li><li><b>Để kênh kéo khách</b><p>Video kể số trước và sau của khách thật. Nhật Anh AI cũng đi đường này: video và khóa miễn phí kéo người xem về dịch vụ làm riêng cho doanh nghiệp (${src('nhatanh','nguồn')}).</p></li></ol></div></section>`}

/* ---------- Thử nghiệm ---------- */
const QD={dang:'Đang thử',giu:'Giữ',doi:'Đổi cách',bo:'Bỏ'};
function vThu(){const top=ranked().slice(0,3),today=day(),mx=Math.max(1,...D.x.map(x=>Math.abs(expSum(x).moi||0)));
 return `<section class="band sky"><div class="wr"><h1>Thử từng cách, có mức dừng từ đầu</h1><p class="big">Mỗi lần thử có số giờ, số tiền và kết quả cần đạt. Hết hạn thì nhìn số mà quyết.</p><p class="pv">Những gì bạn ghi ở đây chỉ nằm trong trình duyệt này. Người khác mở link không thấy, máy khác và điện thoại cũng không thấy.</p>${ok?'':'<p class="pv"><b>Trình duyệt này không cho lưu. Hãy mở bằng cửa sổ thường.</b></p>'}</div></section>
 <section class="band"><div class="wr">
 ${D.x.length?`${D.x.filter(x=>expSum(x).h).length>1?`<h2>Còn lại sau chi phí, tính trên mỗi giờ</h2><div class="cmp">${D.x.filter(x=>expSum(x).h).sort((a,b)=>expSum(b).moi-expSum(a).moi).map(x=>{const s=expSum(x);return `<div><span>${E(gm(x.m)?.t||'')}</span><div><i class="${s.moi<0?'neg':''}" style="width:${Math.max(1,Math.abs(s.moi)/mx*100)}%"></i></div><b>${nf(s.moi)} nghìn</b></div>`}).join('')}</div>`:''}
 <h2>Đang theo dõi</h2><div class="xs">${D.x.map(x=>{const m=gm(x.m);if(!m)return '';const s=expSum(x),t=m.thu30,end=plus(x.tu,t[0]),over=x.qd==='dang'&&today>end;return `<article class="xc"><div class="xh"><h3><i class="dt g-${m.g}"></i>${E(m.t)}</h3><select data-qd="${x.id}" id="qd-${x.id}" aria-label="Quyết định">${Object.entries(QD).map(([k,v])=>`<option value="${k}" ${x.qd===k?'selected':''}>${v}</option>`).join('')}</select></div>
 <p class="sm">Từ ${dv(x.tu)} tới ${dv(end)}${over?' <b class="or">Đã hết hạn, đến lúc quyết</b>':''}</p>
 <div class="k3 sl"><div><b>${nf(s.h,1)}/${t[1]}</b><p>giờ</p></div><div><b>${nf(s.c,2)}/${t[2]}</b><p>triệu đã chi</p></div><div><b>${nf(s.i,2)}</b><p>triệu thu về</p></div></div>
 <div class="pg"><i style="width:${Math.min(100,s.h/t[1]*100)}%"></i></div>
 <p><b>Tiếp tục khi:</b> ${E(t[4])}</p><p><b>Dừng khi:</b> ${E(t[5])}</p>
 <form class="lf" data-f="${x.id}"><input type="date" name="d" id="d-${x.id}" value="${today}" aria-label="Ngày" required><input name="gio" id="g-${x.id}" inputmode="decimal" placeholder="Giờ" aria-label="Số giờ"><input name="chi" id="c-${x.id}" inputmode="decimal" placeholder="Chi (triệu)" aria-label="Chi, triệu đồng"><input name="thu" id="t-${x.id}" inputmode="decimal" placeholder="Thu (triệu)" aria-label="Thu, triệu đồng"><input name="ghi" id="n-${x.id}" placeholder="Kết quả hôm nay" aria-label="Kết quả" class="wd"><button class="bt">Ghi</button></form>
 ${x.log.length?`<details><summary>${x.log.length} lần ghi</summary>${x.log.map((l,i)=>`<div class="lg1"><span>${dv(l.d)}: ${nf(l.gio,1)} giờ, chi ${nf(l.chi,2)}, thu ${nf(l.thu,2)}${l.ghi?'. '+E(l.ghi):''}</span><button class="tx" data-k="ldel" data-id="${x.id}" data-n="${i}">Xóa</button></div>`).join('')}</details>`:''}
 <p><button class="tx" data-k="xcopy" data-id="${x.id}">Chép kết quả để gửi Claude</button> <button class="tx" data-k="xdel" data-id="${x.id}">${ask===x.id?'Bấm lần nữa để xóa':'Xóa'}</button></p></article>`}).join('')}</div>`:''}
 <h2>${D.x.length?'Thử thêm một cách':'Ba cách hợp nhất với lựa chọn của bạn'}</h2><p>Thứ tự lấy từ phần “Cách nào hợp với bạn” ở tab Ma trận.</p>
 <div class="xs">${(D.x.length?ranked().filter(m=>!D.x.some(x=>x.m===m.id)).slice(0,3):top).map(m=>`<article class="xc"><h3><i class="dt g-${m.g}"></i>${E(m.t)}</h3>${plan(m)}<p><button class="bt" data-k="start" data-id="${m.id}">Bắt đầu thử</button> <button class="tx" data-k="open" data-id="${m.id}">Xem chi tiết</button></p></article>`).join('')}</div>
 <p class="bk"><button class="tx" data-k="bak">Tải bản sao lưu</button> <label class="tx">Nạp bản sao lưu<input type="file" id="bin" accept=".json" hidden></label></p></div></section>`}
const plan=m=>{const t=m.thu30;return `<p class="sm">${t[0]} ngày, khoảng ${t[1]} giờ, chi tối đa ${nf(t[2],1)} triệu</p><p><b>Làm:</b> ${E(t[3])}</p><p><b>Tiếp tục khi:</b> ${E(t[4])}</p><p><b>Dừng khi:</b> ${E(t[5])}</p>`};

function fq(){const k=fcalc(D.f),am=k.lai<=0,v=am?['Đang lỗ','Giá việc không đủ trả phí gửi thư chào và công cụ.']:k.gio<80?['Chưa đáng công',`Mỗi giờ chỉ còn ${nf(k.gio)} nghìn.`]:['Có lãi',`Mỗi giờ của bạn còn ${nf(Math.round(k.gio))} nghìn. ${D.f.cu?`Công cụ trả thêm hoàn lại sau ${nf(Math.ceil(D.f.cu/Math.max(.001,k.viec)))} việc.`:`Nếu muốn trả thêm công cụ, mỗi việc trúng gánh được tối đa ${nf(k.viec,1)} triệu.`}`];
 return `<p class="dong">Bỏ 1 đồng, thu <b>${nf(k.lan,1)}</b> đồng</p>
 <div class="k3 sl"><div><b>${nf(k.dt,1)}</b><p>triệu khách trả mỗi tháng</p></div><div><b>${nf(k.bo,1)}</b><p>triệu chi ra: thư chào ${nf(k.cp,1)}, phí sàn ${nf(k.ps,1)}${D.f.cu?`, công cụ ${nf(D.f.cu,1)}`:''}</p></div><div class="${am?'bad':''}"><b>${nf(k.lai,1)}</b><p>triệu còn lại</p></div></div>
 <p>Cần gửi khoảng <b>${nf(Math.round(k.thu))} thư chào</b> và làm <b>${nf(Math.round(k.h))} giờ</b> mỗi tháng.</p><p class="vd"><b>${v[0]}.</b> ${v[1]}</p>`}
const FR=[['gia','Giá một việc',25,1000,25,v=>nf(v)+' USD'],['tr','Tỷ lệ thư chào trúng',1,20,1,v=>v+'%'],['tc','Phí gửi mỗi thư',0,6,.3,v=>nf(v,1)+' USD'],['g','Giờ kiểm tra, trao đổi mỗi việc',1,20,1,v=>v+' giờ'],['n','Số việc trúng mỗi tháng',1,20,1,v=>v+' việc'],['cu','Công cụ trả thêm mỗi tháng',0,6,.1,v=>nf(v,1)+' triệu']];
function vFree(){return `<section class="band sky"><div class="wr"><h1>Nhận việc freelance: bỏ 1 đồng thu mấy đồng?</h1><p class="big">AI soạn thư chào và làm sản phẩm. Bạn gửi thư, kiểm tra và nói chuyện với khách. Khoản tốn nhất là những thư không trúng.</p>
 <div class="pn cal"><div>${FR.map(r=>`<label>${r[1]} <b id="of-${r[0]}">${r[5](D.f[r[0]])}</b><input type="range" id="f-${r[0]}" data-fr="${r[0]}" min="${r[2]}" max="${r[3]}" step="${r[4]}" value="${D.f[r[0]]}"></label>`).join('')}</div><div id="fq" aria-live="polite">${fq()}</div></div>
 <p class="sm2">Mức giữa 150 USD (${src('upwa','Upwatcher')}), 3–7% thư trúng (${src('giga','GigRadar')}), khoảng 2,4 USD mỗi thư (${src('conn','SnipeWork')}). Phí sàn tính 10%, mỗi thư 10 phút, giờ kiểm tra là ước tính.</p></div></section>
 <section class="band"><div class="wr"><h2>Loại việc nào đáng nhận</h2><div class="tl">${JOB.map(j=>`<div><div><b>${j[0]}</b><p>${j[1]}</p></div><div class="sm">${j[2].map(k=>src(k)).join(', ')}</div><b class="wn">${j[3]}</b></div>`).join('')}</div>
 <h2>Việc từ xa của nước ngoài</h2><p>Ngoài Upwork, đây là những việc đang đăng trên các trang tuyển từ xa.</p><div class="tl">${XA.map(j=>`<div><div><b>${j[0]}</b><p>${j[1]}</p></div><div class="sm">Bỏ ra: ${j[2]}. ${j[3].map(k=>src(k)).join(', ')}</div><b class="wn">${j[4]}</b></div>`).join('')}</div>
 <h2>Ba điều cần biết trước</h2><ol class="ch3"><li><b>AI chưa làm trọn được</b><p>AI mạnh nhất đạt 52,9% trong 240 việc thật, khi đề bài rõ và không cần họp với khách (${src('rli','BenchLeader')}). Phần còn lại cần người sửa.</p></li><li><b>Đừng cho AI tự bấm trên Upwork</b><p>Upwork cấm công cụ tự động chưa được duyệt, có thể khóa tài khoản (${src('upbot','quy định')}). Bạn chép tin việc cho AI, rồi tự gửi thư.</p></li><li><b>Việc bắt đóng tiền trước là lừa đảo</b><p>Khách thật không bắt đặt cọc, nạp tiền hay mua gói để nhận việc. Chỉ làm khi sàn đã giữ tiền của khách.</p></li></ol>
 <p><button class="bt" data-k="open" data-id="freelance">Xem cách thử trong 30 ngày</button></p></div></section>`}
const TP=[['nho','Việc nhỏ 50 USD',{gia:50,quen:0}],['vua','Việc vừa 150 USD',{gia:150,quen:30}],['lon','Việc lớn 500 USD',{gia:500,quen:50}]];
function tq(){const k=tcalc(D.t),am=k.mot<=0,w=v=>Math.max(0,v)/Math.max(k.g,k.lam+k.san+k.thu)*100;
 return `<p class="dong">Khách trả ${nf(D.t.gia)} USD, bạn ${am?'lỗ':'còn'} <b>${nf(Math.abs(k.mot),1)}</b> triệu</p>
 <div class="st tall" role="img" aria-label="Người làm ${nf(k.lam,1)} triệu, phí sàn ${nf(k.san,1)}, thư chào ${nf(k.thu,1)}, bạn ${nf(k.mot,1)}"><i class="c-l" style="width:${w(k.lam)}%"></i><i class="c-x" style="width:${w(k.san+k.thu)}%"></i><i class="c-p" style="width:${w(k.mot)}%"></i></div>
 <p class="lg"><span><i class="dt c-l"></i>Người làm ${nf(k.lam,1)} triệu</span><span><i class="dt c-x"></i>Phí sàn và thư chào ${nf(k.san+k.thu,1)} triệu</span><span><i class="dt c-p"></i>Bạn ${nf(k.mot,1)} triệu</span></p>
 <div class="k3 sl"><div><b>${nf(k.cong,1)}</b><p>triệu trả cho nhóm mỗi tháng</p></div><div class="${k.con<0?'bad':''}"><b>${nf(k.con,1)}</b><p>triệu bạn còn, với ${D.t.n} việc</p></div><div class="${am?'bad':''}"><b>${am?'Không tới':nf(k.can)}</b><p>${am?'vì mỗi việc đang lỗ':'việc mỗi tháng để có 100 triệu'}</p></div></div>
 <p class="vd"><b>${am?'Đừng nhận.':k.can>60?'Chỉ để tập.':'Đáng làm.'}</b> ${am?'Tiền gửi thư chào và tiền công đã hơn tiền khách trả.':`Mỗi việc trả được khoảng ${nf(Math.round(k.gio))} giờ công ở mức 100.000đ. Tới 100 triệu thì mất khoảng ${nf(Math.round(k.hcan))} giờ mỗi tháng, ${k.hcan>160?'nên phải có trưởng nhóm làm thay':'bằng một công việc'}.`}</p>`}
const TR=[['gia','Khách trả mỗi việc',25,1500,25,v=>nf(v)+' USD'],['lam','Trả cho người làm',30,80,5,v=>v+'% giá việc'],['quen','Việc đến từ khách quen',0,100,10,v=>v+'%'],['n','Số việc mỗi tháng',1,40,1,v=>v+' việc'],['ql','Giờ bạn lo cho mỗi việc',1,20,1,v=>v+' giờ']];
function vCau(){return `<section class="band sky"><div class="wr"><h1>Mang việc nước ngoài về cho người Việt</h1><p class="big">Bạn nhận việc, thu tiền và chịu trách nhiệm. AI làm nháp và dịch. Người mất việc, người chăm con nhỏ làm phần của họ bằng tiếng Việt, vào giờ họ chọn.</p>
 <div class="chs">${TP.map(p=>chip('tp',p[1],D.t.gia===p[2].gia&&D.t.quen===p[2].quen,`data-id="${p[0]}"`)).join('')}</div>
 <div class="pn cal"><div>${TR.map(r=>`<label>${r[1]} <b id="ot-${r[0]}">${r[5](D.t[r[0]])}</b><input type="range" id="t-${r[0]}" data-tr="${r[0]}" min="${r[2]}" max="${r[3]}" step="${r[4]}" value="${D.t[r[0]]}"></label>`).join('')}</div><div id="tq" aria-live="polite">${tq()}</div></div>
 <p class="sm2">Mỗi việc mới tính 20 thư chào, mỗi thư 2,4 USD (${src('giga','GigRadar')}, ${src('conn','SnipeWork')}). Sàn tính 10%, tài khoản nhóm 20 USD mỗi tháng (${src('upag','nguồn')}). Phần trả người làm, khách quen và giờ là giả định. Chưa trừ thuế và phí chuyển tiền.</p></div></section>
 <section class="band"><div class="wr"><h2>Việc nào chia được cho nhóm</h2><div class="tl">${DV.map(j=>`<div><div><b>${j[0]}</b><p>${j[1]}</p></div><div class="sm">${j[2].map(k=>src(k)).join(', ')}</div><b class="wn">${j[3]}</b></div>`).join('')}</div>
 <h2>Vì sao cần người làm cầu nối</h2><div class="f4">
 <div><b>2.000 người</b><p>được nghiên cứu: chỉ đào tạo và cố vấn thì việc và tiền trên mạng không tăng rõ. Báo cáo khuyên dùng mô hình trung gian. ${src('wb','Nguồn')}</p></div>
 <div><b>1,9 triệu</b><p>lao động Việt Nam chưa được dùng hết trong quý III/2026. ${src('nso3','Nguồn')}</p></div>
 <div><b>47,5%</b><p>phụ nữ không đi làm nói vì việc riêng hoặc gia đình, nam là 18,9%. Số năm 2018. ${src('ilo','Nguồn')}</p></div>
 <div><b>7,23 triệu</b><p>thu nhập trung bình mỗi tháng của lao động nữ năm 2025. ${src('nsonu','Nguồn')}</p></div></div>
 <p>Mất việc vì AI chưa hiện rõ trong số chung ở Việt Nam: thất nghiệp quý III/2026 là 2,22%, bằng năm trước. 29 ngân hàng giảm hơn 3.700 người trong 9 tháng, do tái cấu trúc và công nghệ (${src('nganh','CafeBiz')}). Khi kể chuyện này, hãy dùng người thật thay vì nói có làn sóng.</p>
 <h2>Ai đã làm giống vậy</h2><div class="tl"><div><div><b>EqualReach, Anh</b><p>Nhận việc của công ty Anh, Mỹ rồi giao cho nhóm người tị nạn. Năm 2024 có 106 người có việc, các nhóm nhận hơn 75.000 USD. Có tài trợ trước, đầu 2025 có nhà đầu tư góp vốn.</p></div><div class="sm">${src('equal')}, ${src('equal2')}</div><b class="wn">Giống ý tưởng này nhất</b></div>
 <div><div><b>Na'amal</b><p>26 người học nhận hơn 20.000 USD trong nửa đầu 2024, khoảng 770 USD mỗi người.</p></div><div class="sm">${src('naamal')}</div><b class="wn">Làm nhỏ vẫn có kết quả</b></div>
 <div><div><b>Digital Divide Data, Campuchia và Lào</b><p>Khoảng 1.045 người, thu 10,3 triệu USD, lãi trước thuế và khấu hao khoảng 5%.</p></div><div class="sm">${src('ddd')}</div><b class="wn">Lớn được, lãi mỏng</b></div></div>
 <h2>Luật chơi</h2><ol class="ch3"><li><b>Xin khách đồng ý trước</b><p>Upwork cho giao lại việc khi khách đã biết và đồng ý. Không được cho mượn tài khoản (${src('upsub','quy định')}).</p></li><li><b>Trả người làm trước khi tính lãi</b><p>Không thu phí của người đang cần việc. Nói rõ tiền công trước khi họ bắt tay vào làm.</p></li><li><b>Nhận việc về khác với giới thiệu việc làm</b><p>Giới thiệu người cho công ty khác tuyển có quy định riêng, và từ 01/07/2026 tới 28/02/2027 phải báo Sở Nội vụ trước 5 ngày làm việc (${src('gtvl','nguồn')}). Nếu mở thành sàn, hãy hỏi luật sư.</p></li></ol>
 <h2>Gọi vốn khi nào</h2><p>Các quỹ dưới đây đều cần kết quả thật, không chỉ ý tưởng. Từ người đầu tiên, hãy ghi bốn số: bao nhiêu người có việc, đã trả họ bao nhiêu, mỗi giờ họ nhận bao nhiêu, mấy khách quay lại.</p>
 <div class="tl">${VON.map(j=>`<div><div><b>${j[0]}</b><p>${j[1]}</p></div><div class="sm">${j[2].map(k=>src(k)).join(', ')}</div><b class="wn">${j[3]}</b></div>`).join('')}</div>
 <p>Đăng ký doanh nghiệp xã hội thì phải dùng ít nhất 51% lãi sau thuế mỗi năm cho mục tiêu xã hội (${src('dnxh','nguồn')}). Nếu muốn lấy lãi về sống, công ty thường vẫn gọi được vốn: EqualReach cũng đăng ký là công ty.</p>
 <h2>Thư chào mẫu</h2><p>Thay phần trong ngoặc vuông bằng thông tin thật. Chỉ gửi khi đã có bài mẫu để dẫn link.</p>${THU.map((t,i)=>`<details class="thu"><summary>${t[0]}</summary><p>${t[2]}</p><pre>${E(t[1])}</pre><p><button class="tx" data-k="tcopy" data-id="${i}">Chép thư</button></p></details>`).join('')}
 <p><button class="bt" data-k="open" data-id="cau">Xem cách thử trong 30 ngày</button></p></div></section>`}
function vDauTu(){return `<section class="band sky"><div class="wr"><h1>Chỉ mua khi đã có lý do</h1><p class="big">Phần lớn cách đáng thử trước chỉ cần dưới 5 triệu. Thứ tốn nhất là giờ của bạn.</p></div></section>
 <section class="band"><div class="wr">${TOOL.map(g=>`<h2>${g[0]}</h2><div class="tl">${g[1].map(r=>`<div><div><b>${r[0]}</b><p>${r[1]}</p></div><div class="sm">${r[2]?'Dùng cho: '+r[2]:''}</div><b class="wn">${r[3]}</b></div>`).join('')}</div>`).join('')}
 <h2>Luật cần để ý</h2><ul><li><b>Nội dung AI:</b> video mô phỏng người thật hoặc dựng lại sự kiện có thật phải gắn nhãn, từ 01/05/2026 (${src('nhan','Luật Long Phan')}).</li><li><b>YouTube:</b> video làm hàng loạt theo khuôn không được kiếm tiền (${src('slop','TechCrunch')}).</li><li><b>Đang đi làm:</b> đọc hợp đồng lao động về làm thêm và quyền sở hữu tài liệu trước khi bán.</li></ul>
 <h2>Tất cả nguồn</h2><ul class="nl">${Object.keys(S).map(k=>`<li>${src(k)} <small>${S[k][2]}</small></li>`).join('')}</ul></div></section>`}

function detail(m){const d=need(m),q=score(m,D.p);return `<h2 id="dh"><i class="dt g-${m.g}"></i>${E(m.t)}</h2><p>${E(m.mo)}</p>
 <div class="k3 sl"><div><b>${rg(m.thu)}</b><p>triệu mỗi tháng, quanh tháng 12</p></div><div><b>${rg(m.dau)}</b><p>tháng tới đồng đầu tiên</p></div><div><b>${m.td}%</b><p>còn lại khi nghỉ một tháng</p></div></div>
 <h3>Muốn 100 triệu mỗi tháng thì cần</h3><p class="need"><b>${m.nd?m.nd:m.id==='affiliate'?'6.200 đơn':m.id==='blog'?'3,3 triệu lượt đọc':nf(d.n)+' '+E(m.don[0].replace(' mỗi tháng',''))}</b> mỗi tháng, khoảng <b>${nf(d.h)} giờ</b>. Tính ${nf(m.don[1],3)} triệu mỗi ${E(m.don[0].replace(' mỗi tháng',''))}.</p>
 <h3>Con số từ đâu</h3><p>${E(m.vi)}</p><p class="sm">${BC[m.bc][0]}. ${BC[m.bc][1]}. Vốn đầu ${rg(m.von)} triệu, giờ cho mỗi đơn vị là ước tính.</p>
 <h3>Được gì, vướng gì</h3><p><b>Được:</b> ${E(m.duoc)}</p><p><b>Vướng:</b> ${E(m.hong)}</p><p><b>Lớn lên bằng:</b> ${E(m.len)}</p>
 <h3>Thử nhỏ trước</h3>${plan(m)}
 <p><button class="bt" data-k="start" data-id="${m.id}">Bắt đầu thử</button> <button class="tx" data-k="uput" data-id="${m.id}">Ghép vào đường tới 100 triệu</button></p>
 <p class="sm">Hợp với bạn: ${q.s}/100${q.why.length?' ('+q.why.join(', ')+')':''}.</p>
 <h3>Nguồn</h3><ul class="nl">${m.ng.map(k=>`<li>${src(k)} <small>${S[k][2]}</small></li>`).join('')}</ul>`}

/* ---------- Khung ---------- */
function render(top){const V={matran:vMatran,catphi:vCatphi,free:vFree,cau:vCau,duong:vDuong,thu:vThu,dautu:vDauTu};$('#app').innerHTML=V[tab]();$$('nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.id===tab?'page':'false'));if(tab==='matran')scatter();if(top)scrollTo(0,0)}
function go(t){if(!TAB.some(x=>x[0]===t))t='matran';tab=t;ask='';if(location.hash.slice(1)!==t)history.replaceState(null,'','#'+t);render(true)}
const dlg=$('#dl');function show(id){open=id;$('#db').innerHTML=detail(gm(id));if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function toast(t){const e=$('#to');e.textContent=t;e.hidden=false;clearTimeout(tmr);tmr=setTimeout(()=>{e.hidden=true},3500)}
const num=v=>{const n=parseFloat(String(v||'').replace(/\s/g,'').replace(',','.'));return Number.isFinite(n)&&n>=0?n:0};
const txt=x=>{const m=gm(x.m),s=expSum(x);return `Kết quả thử: ${m.t} (từ ${dv(x.tu)}, ${QD[x.qd].toLowerCase()})\n${nf(s.h,1)} giờ, chi ${nf(s.c,2)} triệu, thu ${nf(s.i,2)} triệu${s.moi!=null?`, còn lại ${nf(s.moi)} nghìn mỗi giờ`:''}\nTiếp tục khi: ${m.thu30[4]}\nDừng khi: ${m.thu30[5]}\n${x.log.map(l=>`- ${dv(l.d)}: ${nf(l.gio,1)} giờ, chi ${nf(l.chi,2)}, thu ${nf(l.thu,2)}${l.ghi?', '+l.ghi:''}`).join('\n')}`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b||e.target.closest('a'))return;const k=b.dataset.k,id=b.dataset.id,x=D.x.find(x=>x.id===id);
 if(k==='tab')go(id);else if(k==='open')show(id);else if(k==='close')dlg.close();
 else if(k==='tog'){D.p[id]=!D.p[id];sort='hop';save();keep()}
 else if(k==='tcopy')navigator.clipboard?.writeText(THU[id][1]).then(()=>toast('Đã chép thư'),()=>toast('Chưa chép được, hãy bôi đen rồi chép'));
 else if(k==='tp'){Object.assign(D.t,TP.find(p=>p[0]===id)[2]);save();keep()}
 else if(k==='fil'){fil=id;keep()}
 else if(k==='mix'){D.u={...MIX.find(m=>m.id===id).u};save();keep()}
 else if(k==='un'){D.u[id]=Math.max(0,(D.u[id]||0)+ +b.dataset.n);save();keep()}
 else if(k==='urm'){delete D.u[id];save();keep()}
 else if(k==='uput'){if(D.u[id]==null)D.u[id]=1;save();dlg.close();go('duong')}
 else if(k==='start'){if(D.x.some(x=>x.m===id&&x.qd==='dang'))toast('Cách này đang được thử rồi');else{D.x.unshift({id:uid(),m:id,tu:day(),qd:'dang',log:[]});save();toast('Đã thêm vào Thử nghiệm')}if(dlg.open)dlg.close();go('thu')}
 else if(k==='xdel'){if(ask!==id){ask=id;keep()}else{D.x=D.x.filter(x=>x.id!==id);ask='';save();keep()}}
 else if(k==='ldel'){x.log.splice(+b.dataset.n,1);save();keep()}
 else if(k==='xcopy'){const t=txt(x);(navigator.clipboard?.writeText(t)||Promise.reject()).then(()=>toast('Đã chép. Dán vào khung chat với Claude.')).catch(()=>{$('#db').innerHTML=`<h2>Chép đoạn này</h2><textarea rows="12" id="cp" aria-label="Kết quả">${E(t)}</textarea>`;dlg.showModal();$('#cp').select()})}
 else if(k==='bak'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:'application/json'}));a.download=`thu-nghiem-${day()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
});
/* Vẽ lại mà giữ chỗ đang đứng */
function keep(){const y=scrollY,a=document.activeElement,i=a?.id,s=a?.dataset?.k?`[data-k="${a.dataset.k}"][data-id="${a.dataset.id??''}"]${a.dataset.n!=null?`[data-n="${a.dataset.n}"]`:''}`:'';render();scrollTo(0,y);(i&&document.getElementById(i)||s&&$('#app '+s))?.focus?.({preventScroll:true})}
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('g.pt')){e.preventDefault();show(e.target.dataset.id)}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.p){D.p[t.dataset.p]=+t.value;sort='hop';const s=$('#sort');if(s)s.value='hop';save();if(t.id==='von')$('#o-von').textContent=t.value+' triệu';if(t.id==='thang')$('#o-thang').textContent=t.value+' tháng';$('#tb').innerHTML=rows()}
 else if(t.dataset.c){D.c[t.dataset.c]=+t.value;save();$('#o-'+t.dataset.c).textContent=CR.find(r=>r[0]===t.dataset.c)[5](+t.value);$('#kq').innerHTML=kq()}
 else if(t.dataset.tr){D.t[t.dataset.tr]=+t.value;save();$('#ot-'+t.dataset.tr).textContent=TR.find(r=>r[0]===t.dataset.tr)[5](+t.value);$('#tq').innerHTML=tq();$$('[data-k=tp]').forEach(b=>{const p=TP.find(p=>p[0]===b.dataset.id)[2];b.setAttribute('aria-pressed',D.t.gia===p.gia&&D.t.quen===p.quen)})}
 else if(t.dataset.fr){D.f[t.dataset.fr]=+t.value;save();$('#of-'+t.dataset.fr).textContent=FR.find(r=>r[0]===t.dataset.fr)[5](+t.value);$('#fq').innerHTML=fq()}
 else if(t.id==='gt'){D.gt=+t.value;save();keep()}});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='sort'){sort=t.value;$('#tb').innerHTML=rows()}
 else if(t.dataset.u){D.u[t.dataset.u]=Math.min(1e6,Math.round(num(t.value)));save();keep()}
 else if(t.id==='uadd'&&t.value){D.u[t.value]=1;save();keep()}
 else if(t.dataset.qd){D.x.find(x=>x.id===t.dataset.qd).qd=t.value;save();keep()}
 else if(t.id==='bin'&&t.files[0])t.files[0].text().then(s=>{const o=JSON.parse(s);if(!Array.isArray(o.x)||typeof o.p!=='object')throw 0;const C=n=>num(n);D={p:{...P0},gt:C(o.gt)||10,u:{},x:[],c:{...C0}};for(const k in C0)if(typeof o.c?.[k]==='number')D.c[k]=o.c[k];D.f={...F0};for(const k in F0)if(typeof o.f?.[k]==='number')D.f[k]=o.f[k];D.t={...T0};for(const k in T0)if(typeof o.t?.[k]==='number')D.t[k]=o.t[k];for(const k in P0)if(typeof o.p[k]===typeof P0[k])D.p[k]=o.p[k];for(const k in o.u||{})if(gm(k))D.u[k]=Math.round(C(o.u[k]));
  D.x=o.x.filter(x=>gm(x.m)&&/^\d{4}-\d\d-\d\d$/.test(x.tu)).map(x=>({id:uid(),m:x.m,tu:x.tu,qd:QD[x.qd]?x.qd:'dang',log:(Array.isArray(x.log)?x.log:[]).filter(l=>/^\d{4}-\d\d-\d\d$/.test(l.d)).map(l=>({d:l.d,gio:C(l.gio),chi:C(l.chi),thu:C(l.thu),ghi:String(l.ghi||'').slice(0,300)}))}));save();render();toast('Đã nạp bản sao lưu')}).catch(()=>toast('File này không đúng bản sao lưu'))});
document.addEventListener('submit',e=>{const f=e.target;if(!f.dataset.f)return;e.preventDefault();const x=D.x.find(x=>x.id===f.dataset.f),v=n=>f.elements[n].value;if(!num(v('gio'))&&!num(v('chi'))&&!num(v('thu'))&&!v('ghi').trim())return toast('Nhập ít nhất một ô');x.log.unshift({d:v('d'),gio:num(v('gio')),chi:num(v('chi')),thu:num(v('thu')),ghi:v('ghi').trim().slice(0,300)});save();keep();toast('Đã ghi')});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h!==tab)go(h)});
let lw=0;if('ResizeObserver' in window)new ResizeObserver(()=>{const w=document.body.clientWidth;if(w!==lw){lw=w;if(tab==='matran')scatter()}}).observe(document.body);
$('nav').innerHTML=TAB.map(([k,t])=>`<button data-k="tab" data-id="${k}">${t}</button>`).join('');
go(location.hash.slice(1)||'matran');

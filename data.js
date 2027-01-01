/* Dữ liệu ma trận. Mọi số tiền tính bằng triệu đồng. 1 USD = 26.000 đồng (Vietcombank 01/01/2027: mua 25.790, bán 26.200). */
const NGAY='02/01/2027';
const NHOM={sm:'Bán nghề và công sức',nd:'Làm kênh nội dung',sp:'Bán sản phẩm số'};
const BC={a:['Có số người thật','Nguồn đo thu nhập thật của người đang làm'],b:['Tính từ giá bán','Giá có nguồn, số lượng bán là ước tính'],c:['Ước tính nhiều','Ít số liệu, chủ yếu suy luận']};
const S={
goup:['GoUp AiWork, bảng giá đào tạo AI và số hóa','https://goupaiwork.com/bang-gia','đọc 02/01/2027'],
vina:['Vinalink, chi phí đào tạo AI tại doanh nghiệp','https://vinalink.vn/cam-nang-ai/dao-tao-ai-chuyen-doi-so.html','24/08/2026, không nêu đơn vị khảo sát'],
free:['Freemind, bảng giá đào tạo và phòng đào tạo thuê ngoài','https://freemind.edubit.vn/blog/bang-gia-dich-vu-Freemind','giá đăng từ 2022'],
navi:['Navigos, Talent Guide 2027, 556 doanh nghiệp','https://www.tinnhanhchungkhoan.vn/thi-truong-lao-dong-2027-doanh-nghiep-khat-nhan-luc-chat-luong-cao-post404096.html','30/12/2026'],
cyber:['CyberSoft, lớp AI văn phòng 4 buổi','https://cybersoft.edu.vn/ung-dung-ai-trong-cong-viec-va-van-phong-4-buoi/','lớp 01/2027'],
amy:['Amy Porterfield, tỷ lệ mua sau buổi học thử','https://dcavault.amyporterfield.com/article/1677-is-there-a-good-rule-of-thumb-for-the-number-or-percent-of-webinar-registrants-who-will-convert-into-course-buyers','đọc 02/01/2027'],
kaja:['Kajabi, thu nhập người bán khóa học','https://kajabi.com/blog/how-much-do-online-course-creators-make','05/08/2026, nơi bán công cụ'],
skool:['InsightRaider, 17.862 cộng đồng Skool','https://insightraider.com/en/data/skool-statistics-2026','28/11/2026'],
creat:['CreatorIQ, 5.095 nhà sáng tạo','https://thewrap.com/media-platforms/tv/creators-annual-salary-2026-study','11/08/2026'],
tube:['TubeMind, tiền quảng cáo YouTube ở Việt Nam','https://tubemind.io/youtube-rpm-in-vietnam','11/11/2026, số mô hình'],
niche:['NicheLens, 1.000 lượt xem được bao nhiêu','https://nichelens.net/bai-viet/youtube-tra-bao-nhieu-tien-1000-view','23/10/2026, số ước tính'],
ypp:['YouTube, điều kiện kiếm tiền mới từ 01/02/2027','https://blog.youtube/news-and-events/youtube-partner-program-updates-2027-new-opportunities-earn/','2026'],
slop:['TechCrunch, YouTube siết video AI làm hàng loạt','https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/','20/07/2026'],
algrow:['Vinalink Academy dẫn Algrow, 100 kênh mất kiếm tiền','https://vinalink.edu.vn/thu-vien-kien-thuc/youtube-tat-kiem-tien-hang-loat.html','08/12/2026'],
bumx:['BumX, giá thuê kênh TikTok review','https://bumx.vn/news/gia-thue-kenh-tiktok-review/','16/10/2026'],
aff1:['TikCom, hoa hồng TikTok Shop','https://aff.net.vn/huong-dan/hoa-hong-tiktok-shop-affiliate','23/10/2026'],
aff2:['Thương Gia, sàng lọc người làm affiliate','https://thuonggiaonline.vn/tiep-thi-lien-ket-va-cuoc-sang-loc-hieu-qua-giua-cac-nha-sang-tao-noi-dung-post574090.html','04/11/2026'],
aff3:['Nguyễn Hữu Thi, thu nhập affiliate','https://huuthi.com/kiem-bao-nhieu-tien-affiliate-marketing/','07/05/2026, kinh nghiệm tác giả'],
dengi:['Dengi, giá video đào tạo bằng AI','https://dengi.com.vn/dich-vu-lam-video-bang-ai','23/08/2026'],
m1988:['1988 Media, chi phí video AI','https://1988media.vn/chi-phi-san-xuat-video-ai-thuc-te/','đọc 02/01/2027'],
edes:['E-Design, chi phí bài giảng e-learning','https://www.e-design.com.vn/post/chi-phi-thiet-ke-bai-giang-e-learning','21/02/2025'],
l3:['Layer3Labs, mở dịch vụ tự động hóa có đáng không','https://www.layer3labs.io/guides/is-an-ai-automation-agency-worth-it','02/09/2026'],
phuc:['Phúc An Digital, giá marketing thuê ngoài','https://phucandigital.com/dich-vu/marketing-tong-the','2026'],
mrr:['TechStartups, 10.150 sản phẩm có doanh thu xác thực','https://techstartups.com/2026/09/28/what-percentage-of-indie-hacker-products-make-100k-in-arr/','28/09/2026'],
notion:['InsightRaider, mẫu Notion trên Gumroad','https://insightraider.com/en/answers/how-much-can-you-make-selling-notion-templates-on-gumroad','23/09/2026'],
etsy:['ListifyAI, doanh số Etsy theo báo cáo tài chính','https://www.listifyai.net/blog/how-much-do-etsy-sellers-make-2026','đến 30/09/2026'],
etsyvn:['Etsy, các nước dùng được Etsy Payments','https://help.etsy.com/hc/articles/115015710408','đọc 02/01/2027'],
kdp:['Written Word Media, 1.908 tác giả tự xuất bản','https://www.writtenwordmedia.com/2026-indie-author-survey/','07/12/2026'],
kdp2:['The Decoder, sách AI trên Amazon','https://the-decoder.com/ai-generated-books-are-flooding-amazon-and-tanking-sales-for-human-authors/','15/08/2026'],
stock:['Microstock Life, khảo sát hơn 160 người bán ảnh','https://microstocklife.beehiiv.com/p/much-money-people-earning-ai','26/03/2024'],
stock2:['Brutally Honest Microstock, số liệu 2019–2026','https://brutallyhonestmicrostock.com/2026/06/15/microstock-hamster-wheel-more-files-fewer-sales-lower-real-returns-data-analysis-from-2019-2026/','15/06/2026'],
deezer:['The Next Web dẫn Deezer, nhạc AI','https://thenextweb.com/news/deezer-half-uploads-ai-generated-streaming-fraud','22/07/2026'],
ytm:['TechRound, YouTube không chia tiền thuê bao cho nhạc AI','https://techround.co.uk/artificial-intelligence/ai-music-has-a-money-problem-and-youtube-is-drawing-the-line/','07/12/2026'],
label:['AI Gig Jobs, tiền công việc AI tiếng Việt','https://www.aigigjobs.com/blog/vietnamese-ai-jobs-salary-guide','15/03/2026, không nêu cách tính'],
blog:['Quản Trị Mạng dẫn Chartbeat, lượng đọc từ Google','https://quantrimang.com/ai-overviews-bop-nghet-publisher-nho-214085','30/03/2026'],
bank:['CafeF, lãi suất 12 tháng ngày 31/12/2026','https://cafef.vn/ngay-31-12-gui-duoi-100-trieu-dong-12-thang-tai-agribank-bidv-vietcombank-vietinbank-mb-vpbank-techcombank-sacombank-shb-hdbank-acb-nhan-duoc-bao-nhieu-tien-lai-188261231143842348.chn','31/12/2026'],
tax1:['VnEconomy, ba ngưỡng thuế từ 2027','https://vneconomy.vn/ba-nguong-tinh-thue-doanh-thu-tu-nam-2027-voi-ho-kinh-doanh-thuong-mai-dien-tu.htm','2026'],
tax2:['CafeF, KOL và cá nhân làm dịch vụ nộp thuế','https://cafef.vn/kol-koc-nop-thue-ra-sao-co-phai-dang-ky-kinh-doanh-188260728154243395.chn','28/07/2026'],
nhan:['Luật Long Phan, gắn nhãn nội dung AI','https://luatlongphan.vn/gan-nhan-noi-dung-ai','2026'],
kho:['AI Ops, ca kho vận 40 người','https://aiops.vn/case-study-logistics-inventory-automation-ai/','02/02/2026, bên bán tự kể'],
shop:['AI Ops, ca shop thời trang 25 người','https://aiops.vn/case-study-ecommerce-automation-cskh-ai/','31/01/2026, bên bán tự kể'],
mona:['MONA, ca kế toán chuỗi 22 chi nhánh','https://mona.media/ung-dung-ai-cho-phong-ke-toan/','05/08/2026, bên bán tự kể'],
easy:['Người Quan Sát, AI trong bán lẻ, ca Easymart','https://nguoiquansat.vn/chuyen-gia-tiet-lo-cach-ai-giup-nha-ban-le-giam-toi-25-quy-luong-333164.html','13/12/2026'],
ocd:['OCD, chi phí triển khai AI cho doanh nghiệp nhỏ','https://ocd.vn/chi-phi-trien-khai-ai-agent-cho-doanh-nghiep-nho/','24/04/2026, số ước tính'],
mimo:['MIMO, giá chatbot AI theo tháng','https://mimo.com.vn/chi-phi-trien-khai-chatbot-ai-doanh-nghiep-nho-2026/','04/05/2026, nơi bán chatbot'],
luong:['JobsGO, lương nhóm nhập liệu, 363 mẫu','https://jobsgo.vn/luong-nganh-nhap-lieu-luu-tru.html','đọc 02/01/2027'],
vinf:['Công Thương, khảo sát 1.509 tổ chức về AI','https://congthuong.vn/gan-56-doanh-nghiep-viet-chua-co-y-dinh-ung-dung-ai-483807.html','04/12/2026'],
mit:['Fortune dẫn MIT NANDA, AI ở doanh nghiệp','https://finance.yahoo.com/news/mit-report-95-generative-ai-105412686.html','18/08/2025'],
nhatanh:['Nhật Anh AI, các dịch vụ đang bán','https://nhatanh.ai/','đọc 02/01/2027, không công khai giá'],
softviet:['Soft Việt, giá phần mềm xưởng in, bao bì','https://softviet.vn/bang-gia-phan-mem-in-an.html','bảng giá 2026'],
rli:['BenchLeader, 240 việc freelance thật giao cho AI','https://www.benchleader.com/benchmarks/rli','01/01/2027'],
upwa:['Upwatcher, việc tự động hóa AI trên Upwork','https://www.upwatcher.io/market/ai-automation/','05/2026, 3.324 tin'],
n8n:['FLConsole, việc n8n trên Upwork','https://flconsole.com/research/n8n-jobs-upwork','11/2026, 379 tin'],
uphire:['UpHunt, tỷ lệ tuyển trên Upwork','https://uphunt.io/blog/upwork-hourly-vs-fixed-price-jobs-2026','09/2026, 4.583 tin'],
upwri:['UpHunt, việc viết trên Upwork','https://uphunt.io/blog/did-ai-kill-upwork-writing-jobs-2026-data','07/07/2026'],
giga:['GigRadar, tỷ lệ trúng của thư chào','https://wf.gigradar.io/blog/win-rate-calculator','12/2026, nơi bán công cụ'],
conn:['SnipeWork, phí gửi thư chào Upwork','https://snipework.com/blog/upwork-connects-cost-2026','12/04/2026'],
upbot:['Upwork, quy định về công cụ tự động','https://support.upwork.com/hc/en-us/articles/43342677368467-Use-bots-and-other-automation-properly','đọc 02/01/2027'],
upde:['Upwex, việc nhập liệu trên Upwork','https://upwex.io/blog/upwork-data-entry-jobs/','26/11/2026'],
flc:['Freelancer.com, việc dữ liệu đang mở','https://www.vn.freelancer.com/jobs/data-visualization/','đọc 02/01/2027'],
vlgoi:['vLance, gói Google Sheets','https://www.vlance.vn/goi-dich-vu/lap-trinh-google-apps-script-google-sheets','đọc 02/01/2027'],
vlfee:['vLance, phí đảm bảo giao dịch','https://www.vlance.vn/page/quy-trinh-thuc-hien-chuc-nang-dam-bao-giao-dich-tren-vlance','đọc 02/01/2027'],
zalo:['Jason, giá Zalo OA và chatbot','https://jason.vn/kien-thuc/chatbot-zalo-ai','19/11/2026'],
aitr:['AITrainers.jobs, việc dạy AI tiếng Việt','https://aitrainers.jobs/ai-training-jobs/language/vietnamese','31/12/2026, 54 tin'],
idjob:['DailyRemote, việc thiết kế khóa học từ xa','https://dailyremote.com/remote-instructional-designer-jobs','đọc 02/01/2027, xem được 30 trong 64 tin'],
vnjob:['DailyRemote, việc từ xa nhận người ở Việt Nam','https://dailyremote.com/remote-jobs-in-vietnam','01/01/2027'],
vavn:['VirtualAssistantVA, giá trợ lý thương mại điện tử Việt Nam','https://virtualassistantva.com/ecommerce-support-virtual-assistant-vietnam-rates','đọc 02/01/2027, nơi bán dịch vụ'],
varate:['FreelanceDesk, giá trợ lý từ xa theo vùng','https://freelancedesk.online/blog/virtual-assistant-rate-report-2026','04/05/2026'],
ilo:['Tia Sáng, vì sao phụ nữ không đi làm','https://tiasang.com.vn/thi-truong-lao-dong-viet-nam-ty-le-nu-cao-hon-trung-binh-toan-cau-va-khu-vuc-4970418.html','27/08/2022, số liệu 2018'],
nso3:['Cục Thống kê, lao động việc làm quý III/2026','https://www.nso.gov.vn/tin-tuc-thong-ke/2026/10/thong-cao-bao-chi-ve-tinh-hinh-lao-dong-viec-lam-quy-iii-va-9-thang-nam-2026/','10/2026'],
nsonu:['Cục Thống kê, thu nhập lao động nữ 2025','https://www.nso.gov.vn/tin-tuc-khac/2026/12/thuc-day-binh-dang-gioi-va-nang-cao-nang-luc-quyen-nang-kinh-te-cho-phu-nu/','12/2026'],
nganh:['CafeBiz, nhân sự 29 ngân hàng','https://cafebiz.vn/hon-3700-nhan-vien-ngan-hang-mat-viec-vi-ai-176261225180223856.chn','25/12/2026'],
page:['Việc Làm Tốt, lương trực page','https://www.vieclamtot.com/tags/nhan-vien-truc-page','01/01/2027'],
page2:['TopCV, việc trực page','https://www.topcv.vn/tim-viec-lam-nhan-vien-truc-page-tai-nha','13/12/2026'],
aicx:['AskSpot, AI trả lời khách thay người','https://askspot.io/blog/outsource-customer-support/','17/12/2026, nơi bán AI'],
ddd:['Digital Divide Data, báo cáo 2025','https://www.digitaldividedata.com/wp-content/uploads/2026/01/DDD-IR-2025.pdf','01/2026'],
upsub:['Upwork, quy định giao lại việc','https://support.upwork.com/hc/en-us/articles/9127142196243-How-to-represent-yourself-authentically','đọc 02/01/2027'],
upag:['GigRadar, tài khoản nhóm trên Upwork','https://gigradar.io/blog/upwork-agency-account','đọc 02/01/2027, nơi bán công cụ'],
nmap:['Vibeworker, 100 nhóm việc trên Upwork','https://tryvibeworker.com/blog/upwork-niche-map-2026','10/2026, 26.544 tin'],
wb:['Ngân hàng Thế giới, thử nghiệm với 2.000 người','https://documents1.worldbank.org/curated/en/099726005282610376/pdf/IDU-9271c5ab-9746-4264-9475-87d7541347d1.pdf','05/2026'],
equal:['EqualReach, báo cáo 2024','https://cdn.prod.website-files.com/671406c0488d93817310fb60/69af9ad200fb5a013a32c7b5_EqualReach%202024%20Impact%20Report.pdf','số liệu 2024'],
equal2:['Alliance, phỏng vấn người lập EqualReach','https://www.alliancemagazine.org/interview/giselle-gonzales-equalreach/','đọc 02/01/2027'],
naamal:['Jobtech Alliance, mô hình Na\'amal','https://jobtechalliance.com/wp-content/uploads/2025/04/Digital-Employment-Pipelines-for-Refugees-2025.pdf','04/2025'],
solve:['SabApplier, giải MIT Solve 2027','https://sabapplier.com/fundingAlerts/mit-solve-2027-global-economic-prosperity-challenge','đọc 02/01/2027'],
solve2:['Yahoo Finance, giải MIT Solve 2026','https://finance.yahoo.com/technology/articles/mit-solve-awards-1-million-213000477.html','22/09/2026'],
avpn:['VIR, AI Opportunity Fund giai đoạn ba','https://vir.com.vn/avpn-expands-artificial-intelligence-training-across-asia-pacific-region-164902.html','11/2026'],
aiedu:['AI Education, chương trình ở Việt Nam','https://ai.nanglucso.vn/','đọc 02/01/2027'],
acumen:['Youth Works Hub, Acumen Đông Nam Á 2027','https://youthworkshub.org/34676','đọc 02/01/2027'],
finta:['Finta, nhà đầu tư tác động ở châu Á','https://finta.ai/blog/impact-investors-asia','03/12/2026'],
touch:['Nora, hồ sơ Touchstone Partners','https://www.noranow.in/blog/investor-profile-touchstone-partners','đọc 02/01/2027'],
dnxh:['Luật Hoàng Sa, doanh nghiệp xã hội nhận tài trợ','https://luathoangsa.vn/doanh-nghiep-xa-hoi-duoc-tiep-nhan-tai-tro-nuoc-ngoai-nd88200.html','không ghi ngày'],
gtvl:['Luật Dân Việt, mở dịch vụ giới thiệu việc làm','https://luatdanviet.com.vn/dieu-kien-thanh-lap-cong-ty-gioi-thieu-viec-lam/','đọc 02/01/2027']
};
/* von: vốn đầu; dau: số tháng tới đồng đầu tiên; thu: thu mỗi tháng quanh tháng 12 khi làm 10 giờ/tuần;
   td: nghỉ hẳn một tháng thì còn khoảng mấy % tiền; don: [đơn vị, giá, giờ cho mỗi đơn vị, số đơn vị ghi thêm] */
const M=[
{id:'phongban',t:'Dạy AI cho một phòng ban',g:'sm',bc:'b',mo:'Công ty trả tiền để một phòng học dùng AI ngay trên việc của họ.',von:[0,5],dau:[2,6],thu:[0,20],td:0,can:['day','khach','hinh'],don:['ngày dạy',20,20],
 vi:'0 tới 1 ngày dạy mỗi tháng, giá 20 triệu/ngày. Giá niêm yết: 18 triệu cho 2 ngày (GoUp), 27–45 triệu cho 1 ngày không tùy chỉnh (Vinalink).',
 duoc:'51,8% doanh nghiệp được Navigos hỏi chưa tổ chức đào tạo AI. Con số này chưa nói họ sẽ trả tiền.',hong:'Ai cũng hỏi được AI để có lộ trình học riêng, nên lớp dạy công cụ khó bán. Nghỉ dạy là hết tiền.',len:'Dạy kèm một giải pháp đã cắt được chi phí, không bán riêng lớp.',
 thu30:[30,25,1,'Soạn một buổi 3 giờ cho đúng một phòng ban. Nhắn 15 người quen ở công ty, hẹn nói chuyện với 5 người.','1 công ty trả từ 10 triệu, hoặc 3 công ty xin báo giá.','Nói chuyện đủ 5 người mà không ai xin báo giá: đổi vấn đề chào bán, thử thêm một lần.'],ng:['goup','vina','free','navi']},
{id:'thuengoai',t:'Phòng đào tạo thuê ngoài theo tháng',g:'sm',bc:'b',mo:'Làm đào tạo hoặc cố vấn AI cho một công ty, thu phí đều mỗi tháng.',von:[0,5],dau:[3,6],thu:[10,35],td:0,can:['day','khach'],don:['khách mỗi tháng',25,28],
 vi:'Nửa khách tới 1,5 khách, giá 25 triệu/tháng. Giá niêm yết tìm được: 49 triệu/tháng (Freemind, đăng từ 2022). Ở đây lấy thấp hơn vì bán một mình.',
 duoc:'Tiền đều hơn dạy từng buổi.',hong:'Mỗi khách ăn gần 30 giờ mỗi tháng, 4 khách là kín một công việc toàn thời gian.',len:'Quy trình dùng lại được giữa các khách.',
 thu30:[60,35,1,'Chào gói 4 tuần cho một chuỗi: người mới làm đúng việc trong tuần đầu.','1 khách trả gói thử và muốn nói chuyện gói tháng.','Chào 8 nơi mà không nơi nào nhận gói thử.'],ng:['free','goup','navi']},
{id:'lop',t:'Lớp AI trực tuyến có người dạy',g:'sm',bc:'b',mo:'Mở lớp buổi tối cho người đi làm, 3 đến 4 buổi.',von:[3,15],dau:[2,4],thu:[0,10],td:5,can:['day','hinh'],don:['học viên',2,1.5],
 vi:'0 tới 5 học viên mỗi tháng, giá 2 triệu. Lớp 4 buổi cùng loại đang bán 1.999.000đ (CyberSoft).',
 duoc:'Thử nhanh, biết ngay người học muốn gì.',hong:'Rất đông người dạy, và người học tự hỏi AI được. Cứ 100 người đăng ký học thử thì khoảng 3–5 người mua.',len:'Ghi hình lại thành khóa quay sẵn.',
 thu30:[45,30,3,'Một buổi học thử miễn phí 90 phút, rồi mở lớp 4 buổi cho nhóm nhỏ.','10 người trả tiền từ 1 triệu.','Dưới 50 người đăng ký học thử, hoặc dưới 3 người mua.'],ng:['cyber','amy']},
{id:'elearning',t:'Làm bài giảng e-learning cho công ty',g:'sm',bc:'b',mo:'Biến tài liệu đào tạo của công ty thành bài học số, AI lo phần dựng.',von:[2,10],dau:[2,4],thu:[5,25],td:0,can:['day','khach'],don:['bài giảng',15,20],
 vi:'1 bài mỗi 3 tháng tới gần 2 bài mỗi tháng, giá 15 triệu. Giá niêm yết: 5–15 triệu bài cơ bản, 15–50 triệu bài có tương tác (E-Design).',
 duoc:'Người có nghề đào tạo hiểu nội dung hơn thợ dựng.',hong:'AI làm giá giảm dần, khách có thể tự làm.',len:'Bộ mẫu bài giảng bán lại nhiều nơi.',
 thu30:[45,30,2,'Làm mẫu 1 bài 5 phút từ quy trình giả. Gửi 10 người làm nhân sự.','1 đơn từ 8 triệu.','10 người xem mẫu mà không ai hỏi giá.'],ng:['edes']},
{id:'tudong',t:'Giải pháp AI cắt chi phí một việc',g:'sm',bc:'b',mo:'Tìm một việc tay đang tốn nhiều người, dùng AI làm thay phần lớn, thu phí làm ban đầu và phí giữ hằng tháng.',von:[2,10],dau:[2,5],thu:[5,30],td:30,tdm:0,can:['code','khach'],don:['dự án mới',35,45],nd:'2 dự án mới và 10 khách trả phí tháng',ndh:120,
 vi:'1 tới 6 dự án trong năm, giá 35 triệu, cộng 1 tới 4 khách giữ phí 3 triệu/tháng. Giá đang thấy: 30–60 triệu cho tự động hóa nội bộ (OCD), 35 và 45 triệu ở hai ca thật (AI Ops), 380 triệu cho một chuỗi 22 chi nhánh (MONA). Năm đầu thường có 3–6 hợp đồng (Layer3Labs, Mỹ).',
 duoc:'Khách trả từ tiền họ bớt được, nên không phải thuyết phục vì sao cần AI. Theo MIT, việc hậu cần nội bộ là nơi AI sinh lời rõ nhất, và mua ngoài thành công khoảng 67%, gấp ba tự làm.',hong:'Phải đo được số trước và sau. Hỏng là mình phải sửa. Việc quá phổ biến thì khách mua phần mềm vài triệu mỗi năm.',len:'Một giải pháp bán lại cho cùng ngành, mỗi lần làm nhanh hơn và thêm một phí tháng.',
 thu30:[30,30,1,'Tìm 8 doanh nghiệp có từ 2 người làm cùng một việc tay. Hỏi mấy người, mấy giờ, lương bao nhiêu, rồi đưa bảng tính tiết kiệm. Dựng bản chạy thử bằng dữ liệu giả cho nơi tốn nhất.','1 nơi đặt cọc từ 10 triệu, hoặc 3 nơi đưa số thật và xin báo giá.','Hỏi đủ 8 nơi mà không nơi nào đưa số, hoặc nơi nào cũng bớt được dưới 10 triệu mỗi tháng: đổi ngành hoặc đổi việc.'],ng:['kho','shop','mona','ocd','l3','mit','nhatanh']},
{id:'phithang',an:true,t:'Phí giữ giải pháp hằng tháng',g:'sp',bc:'c',mo:'Khách đã dùng giải pháp trả phí đều để nó chạy tốt: sửa lỗi, chỉnh câu lệnh, báo cáo số tiết kiệm.',von:[0,2],dau:[3,6],thu:[3,12],td:70,can:['code','khach'],don:['khách mỗi tháng',3,3],
 vi:'Phần tiền này đã nằm trong cách “Giải pháp AI cắt chi phí một việc”. Tính 3 triệu/tháng, bằng khoảng một phần tư số khách bớt được khi hai người nhập liệu còn làm 40% việc.',
 duoc:'Tiền vào đều mà không phải bán lại từ đầu.',hong:'Khách bỏ khi không còn thấy số tiết kiệm.',len:'Báo cáo một trang mỗi tháng: bớt được bao nhiêu tiền.',
 thu30:[30,10,0,'Gửi khách đầu tiên một trang số trước và sau.','Khách trả phí tháng thứ hai.','Khách tự chạy được mà không cần mình.'],ng:['ocd','mimo','luong']},
{id:'freelance',t:'Nhận việc freelance, AI làm phần lớn',g:'sm',bc:'b',mo:'Chọn việc đang rao trên Upwork, vLance. AI soạn thư chào và làm sản phẩm, người kiểm tra và nói chuyện với khách.',von:[1,3],dau:[1,3],thu:[1,12],td:0,can:['code'],don:['việc',2.3,6.3],
 vi:'Nửa việc tới 5 việc mỗi tháng. Một việc tự động hóa ở mức giữa trả 150 USD (Upwatcher). Trừ 15 USD phí sàn và khoảng 48 USD gửi 20 thư chào để trúng 1, còn 87 USD, tức khoảng 2,3 triệu cho hơn 6 giờ.',
 duoc:'Không cần có khách sẵn. AI mạnh nhất hiện làm đạt 52,9% trong 240 việc freelance thật, khi đề bài viết rõ.',hong:'Gần nửa số việc AI làm chưa đạt, nên phải kiểm kỹ. Rất đông người chào: trung bình chỉ 3–7% thư trúng. Muốn 100 triệu phải trúng 44 việc mỗi tháng.',len:'Khách hài lòng thì chào tiếp giải pháp và phí tháng, không quay lại giành việc lẻ.',
 thu30:[30,15,1.3,'Chọn đúng một loại việc tự động hóa, làm 2 mẫu. Gửi 20 thư chào cho tin mới đăng, khách đã xác minh, giá từ 150 USD.','Trúng 1 việc từ 150 USD, hoặc 3 khách nhắn lại.','Gửi đủ 20 thư mà không ai nhắn lại: đổi loại việc, hoặc dừng.'],ng:['upwa','n8n','giga','conn','uphire','rli','upbot']},
{id:'videothue',t:'Làm video AI theo đơn',g:'sm',bc:'b',mo:'Dựng video giới thiệu, hướng dẫn, đào tạo cho công ty.',von:[2,10],dau:[1,2],thu:[3,12],td:0,can:[],don:['video 3–5 phút',3,5],
 vi:'1 tới 4 video mỗi tháng, giá 3 triệu. Giá niêm yết: 3,5 triệu cho video đào tạo 3–5 phút (Dengi), 3–10 triệu (1988 Media).',
 duoc:'Có tiền nhanh, không cần đông người theo dõi.',hong:'34 video mỗi tháng mới tới 100 triệu. Giá đang bị kéo xuống.',len:'Gói tháng cho khách quen.',
 thu30:[30,20,2,'Làm 2 video mẫu cho một ngành, chào 20 nơi.','2 đơn trả tiền.','Chào 20 nơi không có đơn nào.'],ng:['dengi','m1988']},
{id:'quanly',t:'Quản lý kênh cho doanh nghiệp',g:'sm',bc:'b',mo:'Lên bài, làm video ngắn mỗi tháng cho một cửa hàng hoặc công ty.',von:[1,5],dau:[1,3],thu:[6,13],td:0,can:[],don:['khách mỗi tháng',12,30],
 vi:'Nửa khách tới 1 khách, giá 12 triệu/tháng. Gói 25 bài và 8 video đang niêm yết 12–15 triệu/tháng (Phúc An Digital).',
 duoc:'Tiền đều theo tháng.',hong:'Khoảng 9 khách mới tới 100 triệu, một người làm không nổi.',len:'Thuê cộng tác viên, mình giữ khách.',
 thu30:[30,25,1,'Chào gói thử 2 tuần cho 10 nơi quen.','1 khách ký tháng đầu.','10 nơi không ai thử.'],ng:['phuc']},
{id:'thietke',t:'Thiết kế khóa học cho công ty nước ngoài',g:'sm',bc:'c',mo:'Nhận hợp đồng theo giờ từ nơi tuyển từ xa. Bạn phỏng vấn và chốt nội dung, AI soạn kịch bản, câu hỏi, bản dịch.',von:[0,3],dau:[2,6],thu:[0,15],td:0,can:['day'],don:['giờ tính tiền',0.5,1.3],
 vi:'0 tới 30 giờ tính tiền mỗi tháng, giả định 20 USD/giờ. Một tin làm tự do cho người ở Mỹ trả 80–90 USD/giờ. Hai tin nhận người khắp nơi lại không ghi giá, nên mức 20 USD là đoán thấp.',
 duoc:'Dùng đúng nghề đào tạo, và AI làm nhanh phần tốn giờ nhất.',hong:'Trong 30 tin xem được chỉ 2 tin nhận người khắp nơi, không tin nào ghi riêng Việt Nam. Cần tiếng Anh để họp và bài mẫu tiếng Anh.',len:'Khách quen giao cả bộ khóa học, rồi chia việc cho nhóm của mình.',
 thu30:[30,25,0.5,'Làm 2 bài mẫu tiếng Anh, mỗi bài 5 phút. Gửi 15 hồ sơ cho tin ghi nhận người khắp nơi.','1 nơi mời làm bài thử có trả tiền, hoặc 2 nơi hẹn phỏng vấn.','Gửi đủ 15 hồ sơ mà không nơi nào trả lời.'],ng:['idjob','vnjob']},
{id:'cau',t:'Cầu nối việc nước ngoài cho nhóm người Việt',g:'sm',bc:'c',mo:'Bạn nhận việc và thu tiền từ khách nước ngoài, chia việc cho người Việt làm cùng AI, kiểm lại rồi giao cho khách.',von:[1,8],dau:[2,5],thu:[0,14],td:20,can:['day','khach'],don:['việc 500 USD',4.6,7.7],
 vi:'0 tới 3 việc 500 USD mỗi tháng. Mỗi việc trả nhóm 50%, sàn giữ 10%, thư chào tốn trung bình 24 USD khi nửa số việc đến từ khách quen. Bạn còn 176 USD, khoảng 4,6 triệu.',
 duoc:'Người làm không cần giỏi tiếng Anh hay tự tìm khách. Nghiên cứu của Ngân hàng Thế giới khuyên dùng mô hình trung gian thay vì chỉ đào tạo.',hong:'Việc nhỏ cho khách mới là lỗ. Bạn chịu trách nhiệm khi nhóm làm sai, và phải xin khách đồng ý trước khi giao lại việc. Chưa thụ động cho tới khi có người quản lý thay.',len:'Giữ khách quen, đào tạo một trưởng nhóm, rồi dùng số liệu thật để xin tài trợ.',
 thu30:[30,25,1.3,'Gửi 20 thư chào cho một loại việc từ 300 USD, nói rõ có nhóm cùng làm. Có việc thì chia cho 3 người, trả họ một nửa giá việc.','Trúng 1 việc, giao đúng hạn, khách nhận và người làm được trả tiền.','Gửi đủ 20 thư mà không ai nhắn lại: đổi loại việc, hoặc dừng.'],ng:['upsub','upag','upwa','n8n','giga','conn','wb','equal']},
{id:'dulieu',t:'Chấm và viết dữ liệu cho AI',g:'sm',bc:'c',mo:'Nhận việc trên các nền tảng dạy AI tiếng Việt, trả theo giờ.',von:[0,1],dau:[0.5,2],thu:[2,8],td:0,can:[],don:['giờ làm',0.2,1],
 vi:'43 giờ mỗi tháng, khoảng 8 USD/giờ, không phải lúc nào cũng có việc. Tin ghi rõ nhận người ở Việt Nam trả từ 4 tới 20 USD/giờ, còn mức giữa của mọi tin là 25 USD.',
 duoc:'Không cần vốn, không cần khách.',hong:'Cần 500 giờ mỗi tháng mới đủ 100 triệu, tức là không thể.',len:'Không có đường lên.',
 thu30:[30,15,0,'Đăng ký 2 nền tảng, làm bài kiểm tra.','Từ 150.000đ mỗi giờ, việc đều 2 tuần.','Không được nhận, hoặc dưới 100.000đ mỗi giờ.'],ng:['aitr','label']},
{id:'youtube',t:'YouTube, tiền quảng cáo',g:'nd',bc:'b',mo:'Kênh có người thật hướng dẫn, thu tiền quảng cáo từ lượt xem.',von:[3,15],dau:[9,18],thu:[0,4],td:40,can:['hinh'],don:['triệu lượt xem',15.6,12],
 vi:'0 tới 250.000 lượt xem mỗi tháng, khoảng 0,6 USD cho 1.000 lượt (giáo dục, TubeMind). Nhiều kênh chưa bật được kiếm tiền trong năm đầu.',
 duoc:'Video cũ vẫn có người xem. Kênh kéo khách cho mọi cách khác.',hong:'Từ 01/02/2027 kênh mới cần 8.000 giờ xem, gấp đôi trước đây. Muốn 100 triệu cần hơn 6 triệu lượt xem mỗi tháng.',len:'Dùng kênh để bán lớp, giáo trình, không sống bằng quảng cáo.',
 thu30:[90,80,3,'12 video cùng một chủ đề, mỗi video một lời mời để lại liên hệ.','Có 50 người để lại liên hệ, hoặc 1 khách đến từ kênh.','Sau 12 video, video nào cũng dưới 300 lượt xem.'],ng:['tube','niche','ypp','creat']},
{id:'booking',t:'Nhận tài trợ, booking',g:'nd',bc:'b',mo:'Nhãn hàng trả tiền để xuất hiện trong video.',von:[3,15],dau:[6,12],thu:[0,8],td:5,can:['hinh'],don:['video tài trợ',3.5,6],
 vi:'0 tới 2 video mỗi tháng. Giá ở Việt Nam: 0,3–1,5 triệu dưới 10.000 người theo dõi, 1,5–6 triệu từ 10.000 tới 100.000 (BumX).',
 duoc:'Trả cao hơn tiền quảng cáo nhiều lần.',hong:'Phải có kênh trước. 29 video tài trợ mỗi tháng mới tới 100 triệu.',len:'Hợp đồng theo quý với ít nhãn hàng hơn.',
 thu30:[90,60,2,'Xây kênh tới 5.000 người theo dõi đúng một nhóm khách.','1 nhãn hàng trả tiền.','Sau 30 video vẫn dưới 1.000 người theo dõi.'],ng:['bumx','creat']},
{id:'affiliate',t:'Gắn link bán hàng, affiliate',g:'nd',bc:'b',mo:'Làm video giới thiệu sản phẩm, ăn hoa hồng mỗi đơn.',von:[2,10],dau:[1,4],thu:[0.5,6],td:20,can:['hinh'],don:['100 đơn',1.6,1.7],
 vi:'30 tới 370 đơn mỗi tháng. Đơn 200.000đ, hoa hồng trung bình 8,1% (TikCom).',
 duoc:'Vào nghề dễ, cần 1.000 người theo dõi.',hong:'86% người làm là kênh nhỏ nhưng chỉ tạo 31% doanh số. Cần khoảng 6.200 đơn mỗi tháng mới tới 100 triệu.',len:'Chọn sản phẩm giá cao, hoa hồng cao.',
 thu30:[45,35,3,'30 video cho một nhóm sản phẩm.','Từ 50 đơn giao thành công.','Dưới 10 đơn sau 30 video.'],ng:['aff1','aff2','aff3']},
{id:'andanh',t:'Kênh video AI không lộ mặt',g:'nd',bc:'b',mo:'Video kể chuyện, lịch sử do AI dựng hàng loạt, nhắm khán giả nước ngoài.',von:[5,30],dau:[6,12],thu:[0,10],td:35,can:[],don:['triệu lượt xem',52,30],
 vi:'0 tới 190.000 lượt xem mỗi tháng, giả định 2 USD cho 1.000 lượt của khán giả nước ngoài.',
 duoc:'Không cần lên hình, làm được nhiều kênh.',hong:'Rủi ro cao nhất bảng: 100 kênh tiếng Anh bị tắt kiếm tiền chỉ trong tuần 23–30/11/2026.',len:'Chỉ nên làm khi có góc nhìn riêng trong từng video.',
 thu30:[60,50,5,'8 video có nghiên cứu riêng, không dùng khuôn.','1 video vượt 10.000 lượt xem.','YouTube báo nội dung không xác thực, hoặc mọi video dưới 500 lượt.'],ng:['algrow','slop','ypp','nhan']},
{id:'blog',t:'Blog và web thông tin',g:'nd',bc:'b',mo:'Viết bài bằng AI, thu quảng cáo và link bán hàng.',von:[1,5],dau:[4,10],thu:[0,2],td:50,can:[],don:['1.000 lượt đọc',0.03,0.02],
 vi:'0 tới 65.000 lượt đọc mỗi tháng, giả định hơn 1 USD cho 1.000 lượt.',
 duoc:'Rẻ, bài cũ vẫn còn đó.',hong:'Web nhỏ mất tới 60% lượng đọc từ Google trong hai năm.',len:'Dùng làm nơi chứng minh chuyên môn.',
 thu30:[90,40,1,'15 bài trả lời câu hỏi thật của một nhóm khách.','Có người liên hệ hỏi dịch vụ.','Sau 90 ngày dưới 500 lượt đọc mỗi tháng.'],ng:['blog']},
{id:'nhac',t:'Nhạc làm bằng AI',g:'nd',bc:'c',mo:'Tạo nhạc bằng AI rồi phát hành trên các nền tảng nghe nhạc.',von:[1,5],dau:[3,8],thu:[0,1],td:50,can:[],don:['triệu lượt nghe',60,25],
 vi:'Không tìm thấy số liệu thu nhập điển hình. Ước chừng dưới 15.000 lượt nghe mỗi tháng.',
 duoc:'Làm nhanh, hợp làm nhạc nền cho kênh của mình.',hong:'YouTube không chia tiền thuê bao cho nhạc hoàn toàn bằng AI từ 12/2026. Trên Deezer, nhạc AI chỉ chiếm 1–3% lượt nghe.',len:'Không nên tính là nguồn thu.',
 thu30:[30,10,1,'Chỉ làm nhạc nền cho kênh của mình.','Kênh dùng được nhạc.','Không thử riêng để kiếm tiền.'],ng:['ytm','deezer']},
{id:'giaotrinh',t:'Cấp phép giáo trình',g:'sp',bc:'c',mo:'Trung tâm, công ty trả phí mỗi năm để dùng bộ bài dạy, slide, bài tập của mình.',von:[1,10],dau:[4,9],thu:[0,12],td:70,can:['day','khach'],don:['gói đang chạy',1.5,0.7],
 vi:'0 tới 8 gói, giả định 18 triệu mỗi gói mỗi năm. GoUp cũng cấp phép bộ học liệu AI theo năm học nhưng không công khai giá.',
 duoc:'Gần nghề đào tạo nhất trong các cách tự chạy, và bán cho công ty chứ không bán lẻ.',hong:'Phải có bài dạy đã chạy tốt trước. Cần khoảng 67 gói cho 100 triệu mỗi tháng.',len:'Thêm phần cập nhật hằng quý để khách gia hạn.',
 thu30:[60,30,1,'Đóng gói một bài đã dạy thành bộ dùng ngay, chào 10 trung tâm và phòng đào tạo.','1 nơi trả tiền dùng thử.','10 nơi xem mà không nơi nào hỏi giá.'],ng:['goup']},
{id:'khoa',t:'Khóa học quay sẵn',g:'sp',bc:'a',mo:'Quay một lần, bán nhiều lần.',von:[3,20],dau:[3,9],thu:[0,6],td:60,can:['day','hinh'],don:['suất bán',0.5,0.2],
 vi:'0 tới 12 suất mỗi tháng, giá 500.000đ. Người chỉ bán một món trên Kajabi có tổng thu từ trước tới nay ở mức giữa là 180 USD.',
 duoc:'Một trong ít cách thật sự bán được lúc mình nghỉ.',hong:'1% người bán đứng đầu giữ 44,3% tiền. Không có người theo dõi thì khó bán.',len:'Bán kèm lớp, mẫu, giáo trình.',
 thu30:[45,35,3,'Bán trước một khóa ngắn, chỉ quay khi đã có người mua.','20 người đặt trước.','Dưới 5 người đặt trước.'],ng:['kaja']},
{id:'congdong',t:'Cộng đồng trả phí',g:'sp',bc:'c',mo:'Nhóm kín thu phí hằng tháng, có bài mới và giờ hỏi đáp.',von:[1,5],dau:[4,9],thu:[0,8],td:20,can:['day','hinh'],don:['thành viên',0.3,0.15],
 vi:'0 tới 27 thành viên, giả định 300.000đ mỗi tháng. Giá giữa của nhóm trả phí trên Skool là 29 USD, không có số thu nhập.',
 duoc:'Tiền lặp lại mỗi tháng.',hong:'Nhóm im vài tuần là người ta rời đi.',len:'Cần kênh kéo người mới đều.',
 thu30:[60,30,1,'Mở nhóm cho học viên cũ, giá sáng lập.','20 thành viên trả phí tháng thứ hai.','Hơn một nửa rời sau tháng đầu.'],ng:['skool']},
{id:'webapp',t:'Web app nhỏ, thu phí tháng',g:'sp',bc:'a',mo:'Dùng AI viết một công cụ giải đúng một việc, thu phí người dùng.',von:[3,20],dau:[4,12],thu:[0,4],td:65,can:['code'],don:['khách trả phí',0.2,0.12],
 vi:'Hơn một nửa sản phẩm không có đồng nào trong 30 ngày. Sản phẩm có thu: mức giữa 169 USD mỗi tháng.',
 duoc:'Chi phí chạy thấp, tiền lặp lại.',hong:'1% sản phẩm đứng đầu chiếm 76,1% doanh thu. Nhóm vượt 5.000 USD có tuổi giữa là 18 tháng.',len:'Làm công cụ đi kèm dịch vụ mình đang bán.',
 thu30:[60,40,2,'Một trang giới thiệu và bản dùng thử cho một việc hẹp.','5 người trả tiền trước.','Nói chuyện 15 người mà không ai trả.'],ng:['mrr']},
{id:'mau',t:'Bộ mẫu, file dùng ngay',g:'sp',bc:'a',mo:'Bán mẫu Excel, Notion, slide, bộ câu lệnh.',von:[0,3],dau:[1,4],thu:[0,2],td:70,can:[],don:['lượt mua',0.15,0.05],
 vi:'0 tới 13 lượt mua mỗi tháng, giá 150.000đ. Mẫu Notion ở mức giữa thu khoảng 520 USD trong cả vòng đời.',
 duoc:'Rẻ và nhanh nhất trong nhóm tự chạy.',hong:'AI làm mẫu miễn phí, nên mẫu chung khó bán.',len:'Dùng làm quà kéo khách cho dịch vụ.',
 thu30:[30,15,0.5,'1 bộ mẫu cho đúng một nghề, đăng ở 3 nơi.','20 lượt mua.','Dưới 3 lượt mua.'],ng:['notion']},
{id:'etsy',t:'In theo yêu cầu, bán Etsy',g:'sp',bc:'a',mo:'AI vẽ mẫu, nhà in giao hàng, bán cho khách nước ngoài.',von:[2,15],dau:[1,5],thu:[0,3],td:50,can:[],don:['đơn hàng',0.12,0.08],
 vi:'Doanh số trung bình khoảng 157 USD mỗi shop mỗi tháng, chưa trừ phí và tiền hàng. Ở đây giả định lãi 120.000đ mỗi đơn.',
 duoc:'Việt Nam nằm trong danh sách Etsy Payments.',hong:'Cạnh tranh đông, dễ dính bản quyền hình.',len:'Một chủ đề hẹp, nhiều mẫu.',
 thu30:[60,35,4,'40 mẫu cho một nhóm người mua.','10 đơn.','Không có đơn nào sau 40 mẫu.'],ng:['etsy','etsyvn']},
{id:'sach',t:'Sách tự xuất bản trên Amazon',g:'sp',bc:'a',mo:'Viết sách tiếng Anh có AI hỗ trợ, in theo đơn.',von:[2,15],dau:[2,6],thu:[0,2],td:65,can:[],don:['cuốn bán',0.065,0.03],
 vi:'Tác giả làm nghiêm túc năm đầu ở mức giữa: 50 USD mỗi tháng. Sau 10 năm: khoảng 2.000 USD.',
 duoc:'Sách cũ vẫn bán.',hong:'Người đạt 100.000 USD mỗi năm có khoảng 51 cuốn. Sách AI đang tràn vào, doanh thu mỗi cuốn giảm.',len:'Viết một bộ nhiều cuốn.',
 thu30:[90,50,3,'1 cuốn ngắn giải một việc rất hẹp.','100 cuốn bán ra.','Dưới 10 cuốn sau 60 ngày.'],ng:['kdp','kdp2']},
{id:'anh',t:'Ảnh và video kho, stock',g:'sp',bc:'a',mo:'Tải ảnh, video AI lên kho, ăn tiền mỗi lượt tải.',von:[1,5],dau:[2,5],thu:[0,2],td:75,can:[],don:['lượt tải',0.02,0.012],
 vi:'63,3% người được hỏi thu 1–100 USD mỗi tháng, 14,3% chưa có đồng nào.',
 duoc:'Gần như tự chạy sau khi tải lên.',hong:'Khoảng 5.000 lượt tải mỗi tháng mới tới 100 triệu. Số lượt bán đang giảm.',len:'Không có đường lên rõ.',
 thu30:[60,25,1,'150 ảnh cho một chủ đề còn thiếu.','30 lượt tải.','Dưới 5 lượt tải.'],ng:['stock','stock2']}
];
/* Ghép nguồn thu: số đơn vị mỗi tháng */
const MIX=[
{id:'nhanh',t:'Bán giải pháp',d:'Làm cho doanh nghiệp, rồi giữ phí tháng. Có tiền sớm nhất trong ba đường.',u:{tudong:2,phithang:10}},
{id:'nua',t:'Gần một nửa tự chạy',d:'Bớt dự án mới, giữ nhiều khách phí tháng, bán kèm sản phẩm số.',u:{tudong:1,phithang:15,giaotrinh:7,khoa:10,mau:30}},
{id:'tudong',t:'Gần như tự chạy',d:'Sống bằng phí tháng và sản phẩm số. Rất ít người bán được chừng này.',u:{phithang:20,giaotrinh:10,webapp:100,mau:34}},
{id:'caunoi',t:'Cầu nối việc',d:'Mang việc nước ngoài về cho nhóm người Việt. Giờ vượt sức một người, nên cần một trưởng nhóm.',u:{cau:22}}
];
/* Các ca đã kể số: trước đây tốn 10 đồng thì còn mấy đồng */
const JOB=[
['Tự động hóa, nối AI vào công việc','Mức giữa 150 USD mỗi việc, khoảng 680 tin mỗi tuần.',['upwa'],'Nên thử'],
['Nối phần mềm bằng n8n','Mức giữa 100 USD, nửa số tin nằm trong khoảng 20–475 USD.',['n8n'],'Chỉ nhận từ 150 USD'],
['Bảng Excel, dashboard','Giá chào trung bình 184–514 USD, nhưng mỗi tin có 79–123 người chào.',['flc'],'Khi đã có mẫu đẹp'],
['Google Sheets ở Việt Nam','Một gói 5 triệu đang rao mà chưa có đánh giá nào. Cả vLance chỉ có 36 tin đang mở lúc xem. Phí sàn 15%.',['vlgoi','vlfee'],'Ít việc'],
['Nhập liệu','Khoảng 13 USD mỗi giờ, thuộc nhóm đông người chào nhất.',['upde'],'Bỏ qua'],
['Viết bài','Số tin giảm 54% từ 01/2025 tới 06/2026, mức giữa 100 USD.',['upwri'],'Bỏ qua']];
/* Việc từ xa của nước ngoài: việc, mô tả, nguồn, bạn bỏ ra gì, kết luận */
const XA=[
['Thiết kế khóa học','Bạn làm phần hỏi chuyên gia và chốt nội dung. AI soạn kịch bản, câu hỏi, bản dịch. Chỉ 2 trong 30 tin xem được nhận người khắp nơi.','Khoảng 20 giờ làm 2 bài mẫu tiếng Anh',['idjob'],'Hợp người làm đào tạo'],
['Chấm AI tiếng Việt','Tin ghi rõ nhận người ở Việt Nam trả từ 4 tới 20 USD mỗi giờ. Mức giữa của mọi tin là 25 USD. Bạn phải tự làm, không giao cho AI.','Vài giờ làm bài kiểm tra, 0 đồng',['aitr'],'Có tiền mau, không lớn lên được'],
['Trợ lý vận hành cho shop nước ngoài','Người mới 4–7 USD mỗi giờ, người giỏi 12–18 USD. Biết nối phần mềm thì cao hơn khoảng 50–100%.','Tiếng Anh viết tốt, trực theo giờ của khách',['vavn','varate'],'Hợp để giao cho nhóm'],
['Việc bán hàng ăn hoa hồng','Tin hứa “thu nhập không trần” mà không ghi lương cứng. Danh sách việc toàn cầu có nhiều tin kiểu này.','Giờ của bạn, không chắc có tiền',['vnjob'],'Bỏ qua']];
/* Việc chia được cho nhóm: việc, mô tả, nguồn, kết luận */
const DV=[
['Bộ tài liệu đào tạo từ quy trình của khách','Chia thành kịch bản, slide, câu hỏi, lồng tiếng. AI làm nháp, mỗi người kiểm một phần. Một tin cho người ở Mỹ trả 80–90 USD mỗi giờ.',['idjob'],'Nên thử trước'],
['Tự động hóa, có người kiểm mỗi ngày','Một phần tư số tin n8n trả trên 475 USD. Sau khi dựng xong, khách cần người kiểm kết quả đều đặn.',['n8n','upwa'],'Nên thử trước'],
['Đăng và dọn sản phẩm cho shop','Mức giữa 25 USD cho Etsy, eBay và 60 USD cho Amazon. Làm từng việc lẻ thì lỗ.',['nmap'],'Chỉ nhận theo tháng'],
['Nghiên cứu thị trường, tìm công ty','Mức giữa 80 USD, 38% tin nhận người mới.',['nmap'],'Cho người mới tập'],
['Nhập liệu, phiên âm','Mức giữa 40 và 20 USD, thấp hơn tiền gửi thư chào để trúng một việc.',['nmap'],'Bỏ qua'],
['Trực tin nhắn cho shop','Ở Việt Nam bán thời gian trả 25.000–30.000đ mỗi giờ, phải ngồi đúng ca. Bên bán AI nói 77% cuộc chat đã không cần người.',['page','page2','aicx'],'Không nên dạy dài']];
/* Nguồn vốn: nơi, họ cho gì và đòi gì, nguồn, khi nào */
const VON=[
['MIT Solve','Giải 10.000 USD, có thêm giải 100.000 USD về việc làm. Thường không xét ý tưởng chưa chạy thử. Đợt 2027 đã đóng ngày 02/11/2026.',['solve','solve2'],'Khi có 10 người được trả công'],
['Quỹ AI Opportunity Fund','Google.org đã cam kết 35 triệu USD cho châu Á. Tiền đi qua đối tác ở từng nước, ở Việt Nam là AI Education. Chưa thấy cách nộp đơn công khai.',['avpn','aiedu'],'Hỏi làm đơn vị đào tạo'],
['Acumen Đông Nam Á','Chương trình cho người dẫn dắt, nhận người Việt. Đòi làm toàn thời gian ở tổ chức đã chạy tốt. Đợt này đóng ngày 06/12/2026.',['acumen'],'Khi làm toàn thời gian'],
['Beneficial Returns','Cho doanh nghiệp xã hội vay 50.000–500.000 USD, xét dòng tiền trả nợ. Cần hỏi lại có nhận Việt Nam không.',['finta'],'Khi đã có dòng tiền đều'],
['Touchstone Partners','Góp 200.000 tới 1 triệu USD vào công ty công nghệ ở Việt Nam.',['touch'],'Khi đã thành nền tảng']];
/* Thư chào mẫu */
const THU=[
['Tài liệu đào tạo',`Hi [name],

You need [topic] turned into training your team will actually finish. I build workplace training, and I would start by asking your expert five questions before writing anything.

Here is a 5-minute sample I made on a similar topic: [link].

I lead a small team in Vietnam. With your approval, teammates help with slides, quizzes and editing. I check every piece and stay your only contact.

I can send the first module by [date] so you can judge it before we continue. Which part do new people get wrong most often today?

[your name]`,'Hứa một bài mẫu trước, xin phép cho nhóm cùng làm, và kết bằng một câu hỏi.'],
['Tự động hóa',`Hi [name],

From your post, the slow part seems to be [manual step]. I would automate that one step first, test it on 20 of your real cases, and show you where it gets things wrong.

Here is a short demo of a similar flow: [link].

AI does the first pass. With your approval, a teammate of mine reviews the uncertain cases, and I am responsible for the result.

I can have a working test by [date]. About how many of these do you handle each week?

[your name]`,'Chỉ nhận một bước, thử trên 20 trường hợp thật, nói rõ có người kiểm.']];
const CA=[
['Nhập kho, kho vận 40 người','2 người còn nửa người, chưa tính phí giữ',2.5,'kho'],
['Nhận đơn, trả lời khách, shop 25 người','35 triệu còn 10 triệu mỗi tháng, chưa tính phí giữ',2.9,'shop'],
['Nhập liệu kế toán, chuỗi siêu thị Easymart','5 người còn khoảng một nửa, tự làm trong 4 quý',5,'easy'],
['Kế toán, chuỗi 22 chi nhánh','118 triệu còn 90 triệu mỗi tháng, đã tính phí giữ 10 triệu nhưng chưa tính 380 triệu làm ban đầu',7.6,'mona']];
const VIEC=[
['Gõ đơn từ Zalo, mail vào phần mềm','Hai người trở lên gõ lại cùng một thứ.','Việc lặp lại nhiều nhất, dễ đo nhất.','Nên hỏi trước'],
['Đọc hóa đơn, đối chiếu tiền','Cuối tháng kế toán mất nhiều ngày để khớp sổ.','Một hóa đơn từ 4 phút còn 25 giây ở ca của MONA. Sai là mất tiền, nên vẫn cần người duyệt.','Nên hỏi trước'],
['Trả lời câu hỏi lặp lại, nhận đơn','Có người trực tin nhắn buổi tối.','Chatbot làm sẵn chỉ 1–3 triệu mỗi tháng, nên khó bán giá cao.','Chỉ khi cần nối với kho, đơn'],
['Làm báo giá, lệnh sản xuất','Chủ hoặc một người giỏi phải tự tính.','Phần mềm theo ngành bắt đầu từ 2 triệu mỗi năm.','Chỉ khi cách tính rất riêng']];
const TOOL=[
['Trợ lý AI của bạn',[
 ['Đọc được Sheet thử nghiệm','Mỗi tuần tự tính giờ, chi, thu và nói nên giữ hay bỏ.','mọi cách','Nên có ngay'],
 ['Nối mail và lịch','Soạn thư chào, nhắc gọi lại, đặt hẹn. Bạn bấm gửi.','bán cho công ty','Nên có ngay'],
 ['Một bộ hướng dẫn soạn đề xuất','Cho thông tin khách, ra bảng tính tiết kiệm và báo giá nháp theo đúng mẫu của bạn.','giải pháp, e-learning','Khi có khách đầu tiên'],
 ['Việc chạy theo lịch','Nhắc tổng kết thử nghiệm mỗi Chủ nhật, báo thử nghiệm sắp hết hạn.','mọi cách','Khi có 2 thử nghiệm trở lên']]],
['Công cụ ngoài',[
 ['Micro cài áo','Người xem bỏ qua hình kém, không bỏ qua tiếng kém.','YouTube, khóa quay sẵn','Khi bắt đầu quay'],
 ['Giọng đọc tiếng Việt','Lồng tiếng bài giảng, video đào tạo.','e-learning, video theo đơn','Khi có đơn đầu tiên'],
 ['Zalo OA gói Tăng trưởng','2,5 triệu mỗi năm, có chatbot và API (giá 06/2026).','giải pháp nhận đơn','Khi có khách đặt cọc'],
 ['Tên miền và chỗ đặt web','Khoảng 800.000đ và 1,2 triệu mỗi năm (GoUp).','lớp, khóa, web app','Sau khi có 10 người mua'],
 ['Nơi nhận tiền tự động','Mã QR có nội dung chuyển khoản, tự mở quyền học.','khóa, mẫu, cộng đồng','Khi bán trên 20 lượt mỗi tháng']]],
['Chưa nên chi',[
 ['Khóa học kiếm tiền bằng AI','Nhiều nguồn khoe thu nhập cũng là nơi bán khóa. Hãy thử trước.','','Bỏ qua'],
 ['Quảng cáo trả tiền','Chỉ tăng thứ đã bán được. Chưa có người mua thì quảng cáo làm lỗ nhanh hơn.','','Đợi có 10 người mua']]]
];
const FACT=[
['67%','nhà sáng tạo được hỏi kiếm dưới 10.000 USD mỗi năm','creat'],
['50,9%','sản phẩm web nhỏ không có đồng nào trong 30 ngày gần nhất','mrr'],
['18 tháng','tuổi giữa của sản phẩm web vượt 5.000 USD mỗi tháng','mrr'],
['17,6 tỷ','là số tiền phải gửi tiết kiệm ở mức 6,8% để có 100 triệu mỗi tháng','bank']];
if(typeof module!=='undefined')module.exports={M,S,MIX,NHOM,BC,CA,VIEC,JOB,XA,DV,VON,THU};

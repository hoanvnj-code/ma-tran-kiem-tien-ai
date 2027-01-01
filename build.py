import base64,hashlib
r=lambda p:open(p,encoding='utf-8').read()
css=r('fonts.css')+r('style.css')
cut=lambda s:s.split("if(typeof module")[0]
js='\n{\n'+cut(r('data.js'))+cut(r('core.js'))+r('ui.js')+'}\n'
sha=base64.b64encode(hashlib.sha256(js.encode()).digest()).decode()
csp=f"default-src 'none'; script-src 'sha256-{sha}'; style-src 'unsafe-inline'; font-src data:; img-src data:; base-uri 'none'; form-action 'none'"
h=f'''<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="{csp}"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><meta name="robots" content="noindex"><title>Ma trận kiếm tiền với AI</title>
<meta name="description" content="So sánh 25 cách kiếm tiền có dùng AI theo vốn, giờ, thu nhập và mức tự chạy, kèm nguồn.">
<style>{css}</style></head><body><nav aria-label="Các phần"></nav><main id="app"></main>
<dialog id="dl" aria-label="Chi tiết"><div class="dh"><button class="tx" data-k="close">Đóng</button></div><div id="db"></div></dialog><div id="to" role="status" hidden></div>
<script>{js}</script></body></html>'''
open('index.html','w',encoding='utf-8').write(h);print(len(h.encode()))

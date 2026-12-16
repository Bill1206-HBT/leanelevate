# Build LeanElevate (Lean Portal V3): same content as V2, light green theme + new shell.
import re
src=open('build.py',encoding='utf-8').read()

def recolor(css):
    def rgba(m):
        r,g,b,a=int(m.group(1)),int(m.group(2)),int(m.group(3)),float(m.group(4))
        if (r,g,b) in [(12,17,12),(14,21,14),(18,27,18)]: return 'rgba(255,255,255,%.2f)'%min(.97,.6+.4*a)
        if (r,g,b)==(206,219,199): return 'rgba(16,44,37,%.3f)'%(a*.8)
        if (r,g,b)==(145,237,81): return 'rgba(7,139,100,%.3f)'%a
        return m.group(0)
    css=re.sub(r'rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([\d.]+)\s*\)',rgba,css)
    M={'#91ed51':'#078B64','#f2c14e':'#C98A0B','#ff8a73':'#D64B37','#ffb0a3':'#C0392B','#0c110c':'#FFFFFF','#f1f5ee':'#18332C','#ecf3e6':'#18332C',
       '#a9b8a2':'#55716A','#cedbc7':'#34514A','#24331f':'#EAF6F0','#111910':'#F5FAF7','#c6e3b8':'#2E5A4C','#0b1620':'#FFFFFF','#101810':'#FFFFFF','#121b12':'#FFFFFF','#1d3a17':'#E3F4EC'}
    return re.sub(r'#[0-9a-fA-F]{6}\b',lambda m:M.get(m.group(0).lower(),m.group(0)),css)

# 1) recolor the original portal CSS (style blocks only)
src=src.replace("s=open('portal_orig.html',encoding='utf-8').read()",
"s=open('portal_orig.html',encoding='utf-8').read()\nimport re as _re\nfrom build_v3_lib import recolor\ns=_re.sub(r'<style>([\\s\\S]*?)</style>',lambda m:'<style>'+recolor(m.group(1))+'</style>',s)")
# 2) games CSS untouched; hub/footer/auth CSS recolored; then the V3 theme on top
src=src.replace("+open('gx.css',encoding='utf-8').read()+open('au.css',encoding='utf-8').read()\n","+recolor(open('gx.css',encoding='utf-8').read()+open('au.css',encoding='utf-8').read())+open('v4.css',encoding='utf-8').read()+open('lightfix.css',encoding='utf-8').read()+open('gw.css',encoding='utf-8').read()\n")
assert "open('v4.css'" in src
# 3) V3 JS
src=src.replace("+'\\n'+open('au.js',encoding='utf-8').read();","+'\\n'+open('au.js',encoding='utf-8').read()+'\\n'+open('v3.js',encoding='utf-8').read()+'\\n'+open('v4.js',encoding='utf-8').read()+'\\n'+open('v4content.js',encoding='utf-8').read()+'\\n'+open('pf3d.js',encoding='utf-8').read()+'\\n'+open('lb3d.js',encoding='utf-8').read()+open('sm3d.js',encoding='utf-8').read()+'\\n'+open('gw.js',encoding='utf-8').read();")
assert "open('v3.js'" in src
# 4) extra replacements (shell)
extra=r'''('document.title=U("brand");','document.title="LeanElevate";'),
('var NV=[["n1","home","dash"],["n2","grid","mods"],','var NV=[["n1","home","nav_home"],["n2","grid","nav_learn"],'),
('family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500','family=Inter:wght@400;500;600;700&family=Public+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500'),
'''
src=src.replace("('/* ---- Glossary review'",extra+"('/* ---- Glossary review'",1)
# logo spans -> LeanElevate mark (applied after reps)
src=src.replace("open('index.html','w',encoding='utf-8').write(s);print('built')",
"""for a in ['<span class="logo">\\'+ic("loop",20)+\\'</span>','<span class="logo">\\'+ic("loop",22)+\\'</span>']:
    n=s.count(a)
    assert n>=1,a
    s=s.replace(a,'<span class="logo">\\'+LELOGO+\\'</span>')
assert s.count("renderDashboard();dashGames()")==2
s=s.replace("renderDashboard();dashGames()","renderDashboard();dashGames();v4Dash()")
open('index_v4.html','w',encoding='utf-8').write(s);print('built v4')""")
open('_build_v4_run.py','w',encoding='utf-8').write(src)
open('build_v3_lib.py','w',encoding='utf-8').write('import re\n'+__import__('inspect').getsource(recolor))
exec(compile(src,'_build_v4_run.py','exec'))
exec(open('v4post.py',encoding='utf-8').read())

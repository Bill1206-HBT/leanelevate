# Build hosted (Supabase-ready) versions: V2 -> lp-supabase/site, V3 -> lp-supabase/site-v3
import os,shutil,sys
def build(src_file,out_dir):
    src=open(src_file,encoding='utf-8').read();tag='</head>';assert src.count(tag)==1
    out=src.replace(tag,'<script src="config.js"></script>\n<script src="vendor/supabase.min.js"></script>\n'+tag)
    os.makedirs(out_dir+'/vendor',exist_ok=True)
    open(out_dir+'/index.html','w',encoding='utf-8').write(out)
    base='/home/claude/lp-supabase/site'
    if out_dir!=base:
        for f in ['config.js','vendor/supabase.min.js','vendor/supabase-LICENSE.txt']:shutil.copy(base+'/'+f,out_dir+'/'+f)
build('/home/claude/portal-5s/index.html','/home/claude/lp-supabase/site')
if os.path.exists('/home/claude/portal-5s/index_v3.html'):build('/home/claude/portal-5s/index_v3.html','/home/claude/lp-supabase/site-v3')
print('hosted builds ok')

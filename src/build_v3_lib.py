import re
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

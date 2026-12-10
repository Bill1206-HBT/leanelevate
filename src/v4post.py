# V4 only: recolour game consoles from black/lime to the LeanElevate deep-green / mint palette
MAP=[("#91ED51","#5FE3A9"),("#91ed51","#5FE3A9"),("145,237,81","95,227,169"),("#5c9a33","#2E9C6E"),
("#0C110C","#072A20"),("12,17,12","7,42,32"),("18,27,18","8,40,31"),("24,36,24","13,62,48"),
("#1F3020","#17614B"),("#121A12","#0E3B2E"),("#0E150E","#0A2F25"),
("206,219,199","200,232,219"),("#A9B8A2","#A7CDBE"),("#CEDBC7","#D2E9DF"),("#F1F5EE","#F3FBF7"),("#24331f","#14533F"),("#111910","#082A21"),("#14202B","#0B3328")]
s=open('index_v4.html',encoding='utf-8').read()
for a,b in MAP: s=s.replace(a,b)
open('index_v4.html','w',encoding='utf-8').write(s);print('v4 games recoloured')

# favicon: LeanElevate logo (inline so it also works in previews)
import base64 as _b64
_svg=open('../favicon.svg',encoding='utf-8').read()
_tag='<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,'+_b64.b64encode(_svg.encode()).decode()+'">\n<link rel="alternate icon" type="image/png" href="favicon-32.png">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">\n<meta name="theme-color" content="#0E3B2E">\n'
s2=open('index_v4.html',encoding='utf-8').read()
if 'rel="icon"' not in s2:
    s2=s2.replace('</head>',_tag+'</head>',1);open('index_v4.html','w',encoding='utf-8').write(s2)

# V4 only: recolour game consoles from black/lime to the LeanElevate deep-green / mint palette
MAP=[("#91ED51","#5FE3A9"),("#91ed51","#5FE3A9"),("145,237,81","95,227,169"),("#5c9a33","#2E9C6E"),
("#0C110C","#072A20"),("12,17,12","7,42,32"),("18,27,18","8,40,31"),("24,36,24","13,62,48"),
("#1F3020","#17614B"),("#121A12","#0E3B2E"),("#0E150E","#0A2F25"),
("206,219,199","200,232,219"),("#A9B8A2","#A7CDBE"),("#CEDBC7","#D2E9DF"),("#F1F5EE","#F3FBF7"),("#24331f","#14533F"),("#111910","#082A21"),("#14202B","#0B3328")]
s=open('index_v4.html',encoding='utf-8').read()
for a,b in MAP: s=s.replace(a,b)
open('index_v4.html','w',encoding='utf-8').write(s);print('v4 games recoloured')

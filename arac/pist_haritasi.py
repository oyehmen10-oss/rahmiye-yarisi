# Pist önerisi haritası (kuzey yukarı). Süleymaniye ölçüldü; Tabiat ve İzmit çizgisi uzunluklardan yerleştirildi, yaklaşıktır.
import math
from PIL import Image, ImageDraw, ImageFont
S=[(15.2,-82),(11.75,-68.26),(6.42,-48.74),(4.45,-38.85),(3.2,-28.93),(1.45,-19),(-.45,-9.03),(-2.16,1.11),(-4.13,10.76),(-9.73,31.4),(-12.7,57.8),(-6.5,70.5),(.14,79.66),(11.8,100),(24,105.4),(35.7,105.7),(66.2,102.9),(95.9,108.5),(117.2,109.4),(145,135.1),(162.8,160.8),(185,195.8),(212.6,238),(239.3,286)]
def cr(P,n=12):
    Q=[P[0]]+P+[P[-1]]; o=[]
    for i in range(1,len(Q)-2):
        a,b,c,d=Q[i-1:i+3]
        for k in range(n):
            t=k/n; o.append(tuple(.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3) for j in (0,1)))
    return o+[P[-1]]
sul=cr(S); P=(406,196); A=(20.8,-89.9); tab=[S[-1],(325,240),P]; izm=[P,A]
L=lambda q:sum(math.dist(a,b) for a,b in zip(q,q[1:]))
print(round(L(sul)),round(L(tab)),round(L(izm)),round(L(sul)+L(tab)+L(izm)))
K=2; W,H=1500,1300; ol=2.75; ox,oy=260,330
im=Image.new('RGB',(W*K,H*K),'#e9ece2'); d=ImageDraw.Draw(im); p=lambda q:((q[0]*ol+ox)*K,(q[1]*ol+oy)*K)
f=lambda b,k=0:ImageFont.truetype('C:/Windows/Fonts/'+('segoeuib.ttf' if k else 'segoeui.ttf'),b*K)
def yol(q,w,r):
    d.line([p(a) for a in q],fill=r,width=w*K,joint='curve')
    for a in q: x,y=p(a); d.ellipse([x-w*K/2,y-w*K/2,x+w*K/2,y+w*K/2],fill=r)
u=((P[0]-A[0])/L(izm),(P[1]-A[1])/L(izm)); uz=[(A[0]-u[0]*95,A[1]-u[1]*95),(P[0]+u[0]*60,P[1]+u[1]*60)]
yol(uz,26,'#c9ccc4'); yol(sul,17,'#c9ccc4'); yol(tab,17,'#c9ccc4')
tur=sul+tab[1:]+izm[1:]+[sul[0]]; yol(tur,7,'#c0392b')
def ok(q,t):
    n=L(q)*t; s=0
    for a,b in zip(q,q[1:]):
        m=math.dist(a,b)
        if s+m>=n: break
        s+=m
    k=(n-s)/m; x,y=p((a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k)); e=math.atan2(b[1]-a[1],b[0]-a[0]); r=15*K
    d.polygon([(x+r*math.cos(e+g),y+r*math.sin(e+g)) for g in (0,2.5,-2.5)],fill='#7d1f15')
for q,t in ((sul,.30),(sul,.55),(sul,.85),(tab,.55),(izm,.28),(izm,.72)): ok(q,t)
m=(P[0]-u[0]*237,P[1]-u[1]*237); n=(-u[1],u[0]); 
for i in range(8):
    for j in range(2):
        c=[(m[0]+n[0]*(i-4)*1.6+u[0]*j*1.6+n[0]*g*1.6+u[0]*h*1.6, m[1]+n[1]*(i-4)*1.6+u[1]*j*1.6+n[1]*g*1.6+u[1]*h*1.6) for g,h in ((0,0),(1,0),(1,1),(0,1))]; d.polygon([p(q) for q in c],fill='#222' if (i+j)%2 else '#fff')
def yaz(q,t,b=24,k=0,r='#2c302a',an='lm',dx=0,dy=0): x,y=p(q); d.text((x+dx*K,y+dy*K),t,font=f(b,k),fill=r,anchor=an)
yaz(m,'Başlangıç / bitiş',26,1,dx=26,dy=-34)
for q,t,r in (((13.6,-46),'6','#8b8f88'),((9,-12),'7','#8f3047'),((-18,5),'10','#3f6bb5')):
    x,y=p(q); d.rounded_rectangle([x-17*K,y-15*K,x+17*K,y+15*K],5*K,fill=r); d.text((x,y),t,font=f(19,1),fill='#fff',anchor='mm')
yaz((30,-12),'Şimdi modellenen evler',22,0,dx=0)
yaz((-14,132),'Süleymaniye Caddesi',28,1,dy=22); yaz((-14,132),f'{round(L(sul),-1):.0f} m, dar, kilit taşı',22,dy=54)
yaz((318,262),'Tabiat Sokak',28,1,dx=22,dy=10); yaz((318,262),f'{round(L(tab),-1):.0f} m',22,dx=22,dy=42)
yaz((300,105),'İzmit Caddesi',28,1,dx=22,dy=-42); yaz((300,105),f'{round(L(izm),-1):.0f} m, geniş, asfalt',22,dx=22,dy=-10)
d.text((60*K,H*K-110*K),f'Bir tur yaklaşık {(L(sul)+L(tab)+L(izm))/1000:.1f} km'.replace('.',','),font=f(40,1),fill='#2c302a',anchor='lm')
d.text((60*K,H*K-62*K),'Kuzey yukarıda. İzmit Caddesi ve Tabiat Sokak’ın yeri yaklaşık.',font=f(20),fill='#5b6058',anchor='lm')
d.line([(60*K,(H-170)*K),((60+100*ol)*K,(H-170)*K)],fill='#2c302a',width=3*K); d.text(((60+100*ol+12)*K,(H-170)*K),'100 m',font=f(20),fill='#2c302a',anchor='lm')
im.resize((W,H),Image.LANCZOS).save('ekran/8-pist-onerisi.png')

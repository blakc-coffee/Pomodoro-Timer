from PIL import Image
U='/root/.claude/uploads/418cf535-6b62-51b5-a6a7-998e0eb23b49/'
s=1179/923
C={
'interior':('2c1232eb',0,655,923,1340),
'facade':('4fcabd9d',12,540,453,985),
'wings':('4fcabd9d',12,1070,453,1680),
'mojito':('4fcabd9d',470,640,910,1245),
'cocktail-prawns':('fb700c77',470,1105,910,1600),
'mural':('0be8f812',12,536,453,815),
'crest-room':('0be8f812',470,815,910,1365),
'brick-room':('0be8f812',80,898,453,1210),
'tiles':('0be8f812',560,536,910,792),
'pizza-jalapeno':('ba9a51e0',22,625,448,1110),
'burger-barnyard':('ba9a51e0',473,625,898,1110),
'brownie':('ba9a51e0',22,1215,448,1700),
'chicken-steak':('ba9a51e0',473,1215,898,1660),
'pizza-bbq':('cf2da695',473,595,898,1080),
'calamari':('cf2da695',22,1188,448,1675),
'mac-cheese':('cf2da695',473,1188,898,1675),
'chicken-parm':('e1b74e29',22,845,448,1330),
'crumb-prawns':('e1b74e29',473,912,898,1330),
'garlic-bread':('e1b74e29',22,1435,448,1915),
'garlic-prawns':('e1b74e29',473,1435,898,1915),
'fish-chips':('b41b984a',22,950,448,1380),
'burger-shroom':('b41b984a',473,950,898,1380),
'irish-coffee':('b41b984a',22,505,448,790),
}
for k,(f,x0,y0,x1,y1) in C.items():
    im=Image.open(U+f+'-image.png').convert('RGB').crop(tuple(round(v*s) for v in (x0,y0,x1,y1)))
    im.save(f'img/{k}.jpg',quality=82)
# contact sheet
ims=[Image.open(f'img/{k}.jpg') for k in C]
W=6;th=220
sheet=Image.new('RGB',(W*th,((len(ims)+W-1)//W)*th),'white')
for i,im in enumerate(ims):
    im=im.copy();im.thumbnail((th,th));sheet.paste(im,((i%W)*th,(i//W)*th))
sheet.save('/tmp/claude-0/-home-user-Pomodoro-Timer/418cf535-6b62-51b5-a6a7-998e0eb23b49/scratchpad/sheet.png')

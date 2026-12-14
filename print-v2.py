from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as pm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import ImageReader
from pathlib import Path
import qrcode
root=Path(__file__).parent/'v2'
for key,face in [('R','Regular'),('B','Bold')]:
    pm.registerFont(TTFont(key,str(root/'archive/fonts'/('Lato-'+face+'.ttf'))))
url='https://bgraham14072.github.io/screen-use-academic-outcomes/'
qr=ImageReader(qrcode.make(url).convert('RGB'))
ink='#142f43';teal='#08695e';slate='#354e60'
def label(x,y,t,size=12,col=ink,font='R'):
    c.setFont(font,size);c.setFillColor(col);c.drawString(x,792-y,t)
def block(x,y,w,h,col):
    c.setFillColor(col);c.roundRect(x,792-y-h,w,h,7,fill=1,stroke=0)
def paragraph(x,y,t,width,size=12):
    line=''
    for word in t.split():
        if pm.stringWidth(line+' '+word,'R',size)>width:
            label(x,y,line,size,slate);line='';y+=size+4
        line=(line+' '+word).strip()
    label(x,y,line,size,slate)
def start(file,title,tag,sub):
    global c
    c=Canvas(str(root/(file+'.pdf')),pagesize=(612,792))
    c.setTitle(title);c.setAuthor("Perplexity Computer")
    label(38,41,'SCREEN USE & ACADEMIC OUTCOMES     /     '+tag,10,teal,'B')
    label(38,84,title,26,ink,'B');paragraph(38,112,sub,532,12)
def finish():
    c.setStrokeColor('#bbd8d0');c.line(38,99,574,99)
    c.drawImage(qr,491,10,84,84)
    label(38,722,'Explore the public research dashboard',13,teal,'B')
    label(38,745,url,11,ink)
    c.linkURL(url,(38,34,578,94),relative=0)
    c.showPage();c.save()
start('board','Should we adopt, renew or stop?','SCHOOL BOARD GUIDE','Choose one program and the alternative it would replace. Follow the green path down. When a condition is not met, follow the branch on the right.')
def arrow(x,y,x2,y2):
    c.setLineWidth(1.4);c.setStrokeColor(teal);c.line(x,792-y,x2,792-y2)
    for sign in [-1,1]:
        c.line(x2,792-y2,x2+(-5 if x2!=x else 4*sign),792-y2+(5 if y2!=y else 4*sign))
for i,(question,detail,head,body) in enumerate([
('Is it safe and accessible?','Verify privacy, security, accessibility and required supports.','NO OR UNKNOWN: HOLD','Do not proceed until the district verifies safeguards. Preserve accommodations.'),
('Is the lesson stronger?','Name the learning goal, the added value and the teacher’s role.','NO: MODIFY OR DECLINE','Redesign the lesson. Decline the tool if it adds nothing to the alternative.'),
('Can we sustain it?','Check annual cost, staffing, training, reach and a review date.','NO: MODIFY THE PLAN','Adjust scope and resources before a commitment. Assign a review owner.'),
('Does evidence support it?','Check independent research, local work and differences among learners.','UNCERTAIN: LIMITED PILOT','If approved, compare with current teaching. If results are unfavorable, stop or switch.')]):
    y=155+i*111
    block(38,y,238,85,'#edf7f4');block(317,y,257,85,'#fff3df')
    label(50,y+22,question,13,ink,'B');paragraph(50,y+42,detail,210,11.5)
    label(329,y+21,head,11,'#824310','B');paragraph(329,y+40,body,230,11.2)
    arrow(278,y+43,313,y+43);arrow(155,y+86,155,y+108);label(164,y+100,'YES',9,teal,'B')
block(38,600,536,73,teal);label(53,624,'ADOPT OR CONTINUE WITH MONITORING',12,'#ffffff','B')
label(53,644,'Confirm approvals and a review date. Check learning, access and cost again.',12,'#ffffff')
label(53,661,'This discussion guide does not replace legal, procurement or student support reviews.',10.5,'#ffffff')
finish()
start('family','Five questions for your child’s teacher','FAMILY GUIDE','Choose one recent assignment. Start with what your child remembers, then ask how the activity supports learning. You do not need to ask every question at once.')
for i,(q,t) in enumerate([
('What should my child learn?','Ask for an example your child could explain, draw or demonstrate after the screen is closed.'),
('Why use technology for this activity?','What can a child practice, hear or see with this tool that would be harder with a book or a conversation?'),
('How will an adult help?','Who checks answers, corrects mistakes and notices when my child is frustrated or ready for a challenge?'),
('What if my child cannot access the activity?','Ask about home internet, language support, accessible formats and offline options. Keep agreed accommodations in place.'),
('How will we know when to change course?','Ask when the teacher will review progress. What will change if the activity is not helping or is replacing something important?')]):
    y=159+i*83
    block(38,y,37,37,'#e1f4ef');label(50,y+25,str(i+1),16,teal,'B')
    label(90,y+16,q,15,ink,'B');paragraph(90,y+36,t,478,12)
block(38,588,536,81,'#edf7f4')
label(53,614,'A conversation starter at home',14,teal,'B')
paragraph(53,637,'“Show me something you learned. What helped you figure it out? What would you like to try on your own next time?”',503)
finish()

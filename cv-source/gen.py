import html, re, sys, json
sys.path.insert(0, '.')
from cvdata import DATA, LINKS

def md(s):
    s = html.escape(s, quote=False)
    s = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', lambda m: f'<a href="{LINKS.get(m.group(2), m.group(2))}">{m.group(1)}</a>', s)
    s = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
    return s

def link(text, key):
    return f'<a href="{LINKS[key]}">{md(text)}</a>' if key else md(text)

CSS = open('cv.css', encoding='utf-8').read()

def page(lang, d):
    jobs = ''.join(f'''
      <section class="job">
        <div class="title">{link(j['title'], j.get('titleLink'))}</div>
        <div class="org"><span>{md(j['org'])}</span><span class="date">|{j['date']}|</span></div>
        <ul>{''.join(f'<li>{md(b)}</li>' for b in j['bullets'])}</ul>
      </section>''' for j in d['jobs'])
    civic = ''.join(f'''
      <section class="job civic">
        <div class="org"><span class="title">{link(c['title'], c.get('titleLink'))}</span><span class="date">|{c['date']}|</span></div>
        <div class="org2">{md(c['org'])}</div>
        <ul>{''.join(f'<li>{md(b)}</li>' for b in c['bullets'])}</ul>
      </section>''' for c in d['civic'])
    edu = ''.join(f'''
      <section class="edu">
        <div class="deg">{link(e['degree'], e['link'])}</div>
        <div class="uni">{md(e['uni'])}</div>
        <div class="when">{e['date']}</div>
        <ul>{''.join(f'<li>{md(b)}</li>' for b in e['bullets'])}</ul>
      </section>''' for e in d['edu'])
    rows = ['r_ux', 'r_uxr', 'r_data', 'r_code', 'r_pm']
    skills = ''.join(f'<li><span>{md(s)}</span><img class="row" src="img/{r}.png" alt=""></li>' for s, r in zip(d['skills'], rows))
    flags = ''.join(f'<div class="flag"><img src="img/flag{i}.png" alt=""><span>{l}</span></div>' for i, l in enumerate(d['langs']))
    return f'''<!DOCTYPE html>
<html lang="{lang}"><head><meta charset="utf-8"><title>Eleonora Zodo – CV</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=block" rel="stylesheet">
<style>{CSS}</style></head><body>
<img class="header" src="img/header.png" alt="Eleonora Zodo">
<div class="divider"></div>
<aside class="left">
  <div class="contact">
    <div><img src="img/ic_mail.png" alt=""><a href="mailto:eleonora.zodo@gmail.com">eleonora.zodo@gmail.com</a></div>
    <div><img src="img/ic_in.png" alt=""><a class="u" href="{LINKS['linkedin']}">Eleonora Zodo | LinkedIn</a></div>
    <div><img src="img/ic_link.png" alt=""><a class="u" href="{LINKS['portfolio']}">Portfolio</a></div>
  </div>
  <h2>{d['h']['edu']}</h2>{edu}
  <h2 class="skills-h">{d['h']['skills']}</h2>
  <ul class="skills">{skills}<li class="poly"><span>{md(d['skills'][5])}</span><div class="flags">{flags}</div></li></ul>
  <p class="gdpr">{md(d['gdpr'])}</p>
</aside>
<main class="right">
  <h2>{d['h']['bio']}</h2>
  <p class="bio">{md(d['bio'])}</p>
  <h2>{d['h']['work']}</h2>{jobs}
  <h2 class="civic-h">{d['h']['civic']}</h2>{civic}
</main>
<script>
(function(){{var r=document.querySelector('.right'),s=1,lim=842*96/72-14;
function fit(){{while(r.getBoundingClientRect().bottom>lim&&s>0.8){{s-=0.01;document.documentElement.style.setProperty('--s',s.toFixed(2));}}}}
if(document.fonts&&document.fonts.ready){{document.fonts.ready.then(fit);}}else{{fit();}}}})();
</script>
</body></html>'''

for lang in (sys.argv[1:] or DATA.keys()):
    open(f'cv_{lang}.html', 'w', encoding='utf-8').write(page(lang, DATA[lang]))
    print('wrote', lang)

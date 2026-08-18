from __future__ import annotations
import json, subprocess
from datetime import date
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle, KeepTogether

ROOT=Path(__file__).resolve().parents[1]
NODE=Path(r"C:\Users\test\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe")
code="""Promise.all([import('./data/cards.ts'),import('./data/projects.ts')]).then(([c,p])=>console.log(JSON.stringify({cards:c.cards,projects:p.projects})))"""
raw=subprocess.check_output([str(NODE),'--experimental-strip-types','--input-type=module','-e',code],cwd=ROOT,text=True,encoding='utf-8')
data=json.loads(raw); cards=data['cards']; projects=data['projects']
families={'opportunity':'Opportunités','setback':'Imprévus','asset':'Atouts'}

sections=[
("A. Présentation du jeu", "PROJECT est un jeu de société numérique compétitif sur la vie d'une société de production audiovisuelle. Une partie couvre 12 ou 24 mois. Les participants se disputent un projet visible en mode Découverte ou trois en mode Standard, utilisent leur réseau, saisissent des opportunités et perturbent la concurrence. Le jeu accepte 2 à 24 participants techniques, humains et bots confondus. Chacun peut réaliser jusqu'à deux actions par mois."),
("B. Objectif", "À la fin du dernier mois choisi (12 ou 24), le studio ayant généré le chiffre d'affaires (CA) le plus élevé gagne. Le nombre de contrats remportés est une statistique secondaire. En cas d'égalité de CA, le plus grand nombre de contrats départage les joueurs ; si l'égalité persiste, les joueurs concernés sont ex aequo."),
("C. Structure d'une partie", "Une partie comporte 12 ou 24 mois. Un mois est un tour complet de table. Chaque participant actif peut effectuer jusqu'à deux actions consécutives, puis termine son tour. Ces actions ne sont pas obligatoires : il peut passer immédiatement ou après une seule action. Le mois suivant commence uniquement lorsque tous les participants ont joué ou passé. La partie se termine après le tour du dernier participant du dernier mois choisi."),
("D. Déroulé détaillé d'un tour", "Chaque joueur peut effectuer jusqu'à 2 actions par mois. Il peut décider de terminer son tour avant d'avoir utilisé toutes ses actions afin de conserver ses cartes pour les mois suivants. Une carte jouée est résolue entièrement ; les cartes non jouées restent en main. Le bouton Passer mon tour termine immédiatement le tour mensuel du joueur après une confirmation légère. Restriction centrale : un joueur ne peut pas jouer deux Opportunités de progression sur le même projet au cours du même mois. Il peut progresser sur deux projets différents, combiner progression, Imprévu et Atout, ou passer."),
("Exemple à trois joueurs", "JANVIER : Lucas joue une action puis passe ; Emma joue deux actions ; Hugo passe directement. Le mois ne change pas après Lucas ni Emma. Lorsque Hugo termine, tout le monde a achevé janvier et FÉVRIER commence."),
("E. Familles de cartes", "Mandats/Projets : objectifs communs visibles qui versent du CA. Opportunités : cartes positives jouées sur un projet, généralement +1 à +5. Imprévus : interaction négative ciblée, limitée et non bloquante, généralement -1 à -5. Atouts : outils rares de protection, pioche, copie, renouvellement ou optimisation. Toutes les cartes jouées consomment une action."),
("F. Projets", "Le mode Découverte présente un projet actif et une IA accessible. Le mode Standard présente trois projets actifs et davantage de choix stratégiques. Chaque joueur conserve sa progression propre sur chacun. Lorsqu'un joueur atteint ou dépasse l'objectif, il remporte immédiatement le CA, le projet est remplacé et les progressions liées à l'ancien projet sont retirées. Au dernier mois, les projets inachevés ne rapportent rien. Les objectifs sont répartis entre petits (4-5), moyens (7-8) et gros mandats (10-12)."),
("G. Score et victoire", "Le classement est trié d'abord par CA décroissant, puis par nombre de projets remportés. Ce même ordre est utilisé à l'écran de résultat. Le classement saisonnier en ligne est distinct : il agrège les résultats classés enregistrés dans Supabase."),
("H. Bots", "Les bots occupent les mêmes sièges que les humains, disposent des mêmes mains et respectent la limite de zéro à deux actions par mois. Après chaque action, l'IA réévalue le plateau et peut jouer de nouveau ou passer. Si aucune action légale ou raisonnable n'est disponible, elle passe automatiquement. Elle ne progresse jamais deux fois sur le même projet pendant un mois. Chaque bot reçoit à la création de la partie un vrai prénom humain aléatoire, normalement unique dans la partie, qu'il conserve jusqu'aux résultats."),
("I. Multijoueur", "Les salons privés utilisent Supabase pour l'authentification, les membres, l'état de partie versionné, le temps réel et le classement. L'hôte peut ajouter des bots et retirer un participant inactif afin d'éviter un blocage de rotation. La capacité applicative est centralisée dans config/game.ts (24 actuellement) et la contrainte de base correspondante est documentée dans la migration SQL."),
("J. Interface", "L'accueil privilégie l'identité du jeu et place le classement global compact à droite. Le lobby gère humains et bots. Le plateau affiche un ou trois projets selon le mode, avec barres de progression par joueur. Lorsqu'un participant joue, la carte réelle apparaît sans chevauchement avec auteur, conséquence en langage naturel et phrase éditoriale propre à la carte ; la cible est surlignée. Les effets persistants restent visibles dans une zone Effets actifs avec leur cible et leur durée. Une durée en mois ne diminue qu'après le tour complet de tous les participants. L'historique conserve activation, conséquence et expiration."),
("K. Direction artistique", "La direction artistique associe bleu nuit, menthe, corail et or, avec une illustration éditoriale chaleureuse et légèrement géométrique. Chaque carte possède une scène propre, sans texte intégré : personnages, matériel et situation doivent rendre le contexte compréhensible avant lecture. Les futures illustrations doivent conserver cadrage 3:2, lumière cinématographique, grain discret et lisibilité en petite taille."),
("L. PROJECT - Règles en 2 minutes", "Révélez un projet en Découverte ou trois en Standard. Chaque mois, chaque participant peut jouer jusqu'à deux cartes ou passer afin de conserver sa main. Une Opportunité fait avancer votre studio ; un Imprévu ralentit un rival ; un Atout protège ou optimise. Deux Opportunités du même mois doivent viser deux projets différents. Atteignez l'objectif d'un projet pour encaisser son CA et le remplacer. Le mois avance après le tour de tous les participants. À la fin des 12 ou 24 mois choisis, le plus grand CA gagne."),
("M. Historique des décisions actées", "La victoire à 10 contrats est abandonnée. Une partie dure 12 ou 24 mois. Un mois correspond au tour complet de tous les participants actifs. Chaque joueur dispose de zéro à deux actions par mois et peut passer pour conserver ses cartes. La victoire dépend du CA. Le mode Découverte utilise un projet ; le Standard en utilise trois. Les bots peuvent passer et portent des prénoms humains aléatoires. La capacité joueurs/bots est élevée et centralisée. Le catalogue officiel comprend 110 cartes uniques et chaque carte possède une illustration contextualisée."),
("N. Points de playtest", "À surveiller : durée réelle au-delà de 8 participants ; fréquence des Atouts de pioche ; avantage du premier joueur ; valeur relative des projets 10-12 ; impact des Imprévus dans les grandes tables ; efficacité des trois personnalités de bots. Ces points ne changent pas les règles officielles et nécessitent des sessions mesurées."),
]

def strategic(c):
 if c['type']=='opportunity': return 'Accélération de projet et arbitrage entre les trois mandats.'
 if c['type']=='setback': return 'Interaction ciblée et ralentissement mesuré d’un concurrent.'
 effects={'shield':'Protection préventive','draw2':'Renouvellement et qualité de main','copy':'Exploitation du dernier succès','crisis':'Renouvellement collectif','replay':'Flexibilité dans la séquence de deux actions','cancel':'Contre défensif'}
 return effects.get(c.get('effect'),'Avantage tactique')

md=["# PROJECT - Règles & Game Design - Version 1.0",f"\n**Date de référence : {date.today().strftime('%d/%m/%Y')}**\n","Document officiel décrivant l'état implémenté du prototype web.\n"]
for title,body in sections: md += [f"## {title}",body,""]
md += ["## Catalogue officiel des cartes","| Famille | Nombre |","|---|---:|","| Mandats / Projets | 30 |","| Opportunités | 30 |","| Imprévus | 30 |","| Atouts | 20 |","| **TOTAL** | **110** |",""]
md += ["### Mandats / Projets"]
for p in projects: md += [f"#### {p['id'].upper()} - {p['title']}",f"- Objectif : {p['target']} | CA : {p['value']:,} €".replace(',', ' '),f"- Description : {p['flavor']}",f"- Rôle stratégique : {'contrat rapide' if p['target']<=5 else 'engagement intermédiaire' if p['target']<=8 else 'pari majeur à forte valeur'}.",f"- Illustration : scène éditoriale représentant {p['title'].lower()}.",""]
for key,label in families.items():
 md += [f"### {label}"]
 for c in [x for x in cards if x['type']==key]:
  val=f" | Valeur : {c['value']:+d}" if c.get('value') is not None else ''
  md += [f"#### {c['id'].upper()} - {c['title']}",f"- Effet exact : {c['description']}{val}",f"- Rôle stratégique : {strategic(c)}.",f"- Illustration : {c['illustration']['scene']}.",""]
(ROOT/'docs').mkdir(exist_ok=True); (ROOT/'docs/PROJECT-Regles-et-Game-Design-v1.md').write_text('\n'.join(md),encoding='utf-8')

NAVY=colors.HexColor('#0B1422'); MINT=colors.HexColor('#63E6BE'); CORAL=colors.HexColor('#FF6B5E'); GOLD=colors.HexColor('#FFC857'); PAPER=colors.HexColor('#F4F0E7')
styles=getSampleStyleSheet(); styles.add(ParagraphStyle(name='Cover',parent=styles['Title'],fontName='Helvetica-Bold',fontSize=30,leading=34,textColor=PAPER,alignment=TA_CENTER,spaceAfter=12)); styles.add(ParagraphStyle(name='H1x',parent=styles['Heading1'],fontName='Helvetica-Bold',fontSize=18,leading=22,textColor=NAVY,spaceBefore=10,spaceAfter=8)); styles.add(ParagraphStyle(name='H2x',parent=styles['Heading2'],fontName='Helvetica-Bold',fontSize=12,leading=15,textColor=CORAL,spaceBefore=7,spaceAfter=4)); styles.add(ParagraphStyle(name='Bodyx',parent=styles['BodyText'],fontName='Helvetica',fontSize=9,leading=13,textColor=colors.HexColor('#263244'),spaceAfter=6)); styles.add(ParagraphStyle(name='Smallx',parent=styles['BodyText'],fontSize=7.3,leading=9.5,textColor=colors.HexColor('#263244')))
out=ROOT/'output/pdf/PROJECT-Regles-et-Game-Design-v1.pdf'; out.parent.mkdir(parents=True,exist_ok=True)
def footer(canvas,doc):
 canvas.saveState(); canvas.setFillColor(NAVY); canvas.rect(0,0,A4[0],11*mm,fill=1,stroke=0); canvas.setFillColor(PAPER); canvas.setFont('Helvetica',7); canvas.drawString(18*mm,4.2*mm,'PROJECT - Référence officielle v1.0'); canvas.drawRightString(A4[0]-18*mm,4.2*mm,str(doc.page)); canvas.restoreState()
doc=SimpleDocTemplate(str(out),pagesize=A4,rightMargin=17*mm,leftMargin=17*mm,topMargin=16*mm,bottomMargin=17*mm,title='PROJECT - Règles & Game Design v1.0',author='PROJECT')
story=[Table([[Paragraph('PROJECT',styles['Cover'])],[Paragraph('RÈGLES & GAME DESIGN',ParagraphStyle(name='Sub',parent=styles['Cover'],fontSize=16,textColor=MINT))],[Paragraph('VERSION 1.0 · 17 AOÛT 2026',ParagraphStyle(name='Date',parent=styles['BodyText'],alignment=TA_CENTER,textColor=GOLD,fontSize=10))]],colWidths=[176*mm],rowHeights=[65*mm,18*mm,25*mm],style=TableStyle([('BACKGROUND',(0,0),(-1,-1),NAVY),('VALIGN',(0,0),(-1,-1),'MIDDLE')])),Spacer(1,20*mm),Paragraph("12 ou 24 mois. Jusqu'à deux actions. Jouez ou conservez vos cartes. Le plus grand chiffre d’affaires gagne.",ParagraphStyle(name='Claim',parent=styles['Heading2'],alignment=TA_CENTER,textColor=NAVY,fontSize=16,leading=21)),PageBreak()]
for title,body in sections: story += [Paragraph(title,styles['H1x']),Paragraph(body,styles['Bodyx'])]
story += [PageBreak(),Paragraph('Catalogue officiel des cartes',styles['H1x']),Paragraph('Le catalogue de base contient 110 cartes uniques. La défausse n’est recyclée qu’en cas de besoin dans les très grandes parties.',styles['Bodyx'])]
summary=Table([['Famille','Nombre'],['Mandats / Projets','30'],['Opportunités','30'],['Imprévus','30'],['Atouts','20'],['TOTAL','110']],colWidths=[120*mm,35*mm],style=TableStyle([('BACKGROUND',(0,0),(-1,0),NAVY),('TEXTCOLOR',(0,0),(-1,0),PAPER),('BACKGROUND',(0,-1),(-1,-1),MINT),('FONTNAME',(0,0),(-1,-1),'Helvetica-Bold'),('GRID',(0,0),(-1,-1),.4,colors.HexColor('#CBD2DA')),('ALIGN',(1,1),(-1,-1),'RIGHT'),('PADDING',(0,0),(-1,-1),6)])); story += [summary,Spacer(1,6*mm),Paragraph('Mandats / Projets',styles['H1x'])]
for p in projects:
 txt=f"<b>{p['id'].upper()} · {p['title']}</b><br/>Objectif {p['target']} · CA {p['value']:,} €<br/>{p['flavor']}<br/><i>Rôle : {'contrat rapide' if p['target']<=5 else 'engagement intermédiaire' if p['target']<=8 else 'pari majeur à forte valeur'} · Illustration : scène de {p['title'].lower()}.</i>".replace(',', ' ')
 story.append(KeepTogether([Paragraph(txt,styles['Smallx']),Spacer(1,2.5*mm)]))
for key,label in families.items():
 story += [PageBreak(),Paragraph(label,styles['H1x'])]
 for c in [x for x in cards if x['type']==key]:
  val=f" · Valeur {c['value']:+d}" if c.get('value') is not None else ''
  txt=f"<b>{c['id'].upper()} · {c['title']}</b><br/>{c['description']}{val}<br/><i>Rôle : {strategic(c)} · Illustration : {c['illustration']['scene']}.</i>"
  story.append(KeepTogether([Paragraph(txt,styles['Smallx']),Spacer(1,2.5*mm)]))
doc.build(story,onFirstPage=footer,onLaterPages=footer)
print(out)

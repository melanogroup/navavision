// NAVA Quick Book data · source: EVENTS_MASTER_2027 › Catalogue (read 15 Dec 2026)
// One entry per theme. Order of tabs = order of Houses.
const QB=[
{k:'belonging',n:'Belonging',h:'Freedom',c:'#27A793',l:'Feeling loved and accepted as you are'},
{k:'meaning',n:'Meaning',h:'Wisdom',c:'#09693B',l:'The sense that what we do and feel actually matters.'},
{k:'why',n:'Why',h:'Groove',c:'#BA4195',l:'The values and experience that point us in a direction.'},
{k:'purpose',n:'Purpose',h:'Plenty',c:'#7A3F9A',l:'The reason why something exists or is done.'},
{k:'trust',n:'Trust',h:'Wonder',c:'#544EAF',l:'Being willing to be open, believing it won’t be used against you.'},
{k:'love',n:'Love',h:'Truth',c:'#9B3352',l:'Choosing to stay present and care for someone else’s wellbeing.'},
{k:'vision',n:'Vision',h:'Grace',c:'#BF5425',l:'A picture of the future that shapes what we do today.'},
{k:'sovereignty',n:'Sovereignty',h:'Reverence',c:'#000000',l:'The right to make your own choices, free from others’ expectations.'}
];
// Series: [family, where, when, length, price, url base, tile prefix]
const SERIES={
 dis:['Disruptions','Online','Wednesdays','2 hours','US$69','/events/online/disruptions/'],
 thr:['Thresholds','Online','Wednesdays','2 hours','US$69','/events/online/thresholds/'],
 rit:['Rites','Online','Wednesdays','2 hours','US$69','/events/online/rites/'],
 rec:['Reckonings','Dancing Zen · Adelaide','Saturdays','3 hours','A$89','/events/in-person/reckonings/'],
 cat:['Catalysts','Dancing Zen · Adelaide','Sundays','3 hours','A$89','/events/in-person/catalysts/'],
 anc:['Anchors','Dancing Zen · Adelaide','Friday or Saturday evenings','3 hours','A$89','/events/in-person/anchors/']
};
// Per theme (same index as QB): [title, line, slug] for each series
const EV={
 dis:[['Belonging','The Loneliness Paradox','belonging'],['Meaning','The Success Paradox','meaning'],['Why','The Liberation Paradox','why'],['Purpose','The Security Paradox','purpose'],['Trust','The Control Paradox','trust'],['Love','The Intimacy Paradox','love'],['Vision','The Transformation Paradox','vision'],['Sovereignty','The Pleasure Paradox','sovereignty']],
 thr:[['The Shape of You','Relationships','the-shape-of-you'],['Close to You','Ambition','close-to-you'],['It’s Time for Liberation','Creativity','its-time-for-liberation'],['Price Tag','Money','price-tag'],['A Matter of Trust','Identity','a-matter-of-trust'],['Love is in the Care','Intimacy','love-is-in-the-care'],['Chain Reaction','Legacy','chain-reaction'],['Sensual Revolution','Pleasure','sensual-revolution']],
 rit:[['Rites of Freedom','Separation & loneliness','rites-of-freedom'],['Rites of Wisdom','Endings & feeling lost','rites-of-wisdom'],['Rites of Groove','Burnout & exhaustion','rites-of-groove'],['Rites of Plenty','Money & care pressure','rites-of-plenty'],['Rites of Wonder','Betrayal & anxiety','rites-of-wonder'],['Rites of Truth','Breakups & heartbreak','rites-of-truth'],['Rites of Grace','Grief & loss','rites-of-grace'],['Rites of Reverence','Shame & guilt','rites-of-reverence']],
 rec:[['It’s a Family Affair','I wish I had let myself be happy','its-a-family-affair'],['Like a Phoenix','I wish I had the courage to express my feelings','like-a-phoenix'],['Higher Ground','I wish I had stayed in touch with friends','higher-ground'],['Money Makes the World Fall Down','I wish I hadn’t worked so hard','money-makes-the-world-fall-down'],['Who Runs the World','I wish I had listened to my instincts','who-runs-the-world'],['Outta Love','I wish I had made peace with myself','outta-love'],['La Vie Bohème','I wish I had been my true self','la-vie-boheme'],['A Woman’s Worth','I wish I had chosen for myself','a-womans-worth']],
 cat:[['Let Love In','Relationships','let-love-in'],['Working 9 to Life','Ambition','working-9-to-life'],['Internal Flame','Creativity','internal-flame'],['Empire State of Kind','Money','empire-state-of-kind'],['We Are Family','Identity','we-are-family'],['Free Your Mind','Intimacy','free-your-mind'],['I’ve Had the Time of My Life','Legacy','ive-had-the-time-of-my-life'],['About Damn Time','Pleasure','about-damn-time']],
 anc:[['Walking Alone Together','Loneliness','walking-alone-together'],['Terms of Discernment','Ambition','terms-of-discernment'],['All That Was Jazz','Dance industry','all-that-was-jazz'],['Hocus Focus','Direction','hocus-focus'],['Body Language','Body image','body-language'],['Tainted Love','Ancestors','tainted-love'],['Born to Be Wild','Ageing','born-to-be-wild'],['Joy. Actually','Intergenerational vision','joy-actually']]
};
// Tour per theme (Work With Me topic mapping, 15 Dec). 5th item = By Invitation (Love: no tour; Vision of Love, COM-06).
const TOUR=[
 ['Bright Lights, Lonely City','Los Angeles · Sydney','/tour/bright-lights-lonely-city-sydney','tour/transforming-loneliness.webp','','Between loneliness and belonging is where the wise live.'],
 ['A State of Divergency','Los Angeles · Sydney · Adelaide','/events/tour/a-state-of-divergency','tour/diverging-minds.webp','','Great minds think unalike.'],
 ['AI, TikTok & All That Jazz','Los Angeles · Sydney','/events/tour/ai-tiktok-and-all-that-jazz','tour/consuming-creativity.webp','','Dance like everyone’s watching.'],
 ['The Only Way Is to Look Up','Los Angeles','/events/tour/the-only-way-is-to-look-up','tour/human-flourishing.webp','','Are you lost, or have you found yourself going in someone else’s direction?'],
 ['Have Your Cake and Eat It Too','Los Angeles · Sydney · Adelaide','/events/tour/have-your-cake-and-eat-it-too','tour/bodily-bodies.webp','','Who profits when the whole world is taught to distrust its own body?'],
 ['Vision of Love','Your event, your team, your offsite','/work-with-me/revolutions/vision-of-love','tour/loving-ancestors.webp','By Invitation','How much of what we call love is a set of rules we never agreed to?'],
 ['Artificial Irrelevance','Los Angeles · Sydney','/events/tour/artificial-irrelevance','tour/ageing-forward.webp','','Who told us we disappear when we stop being seen?'],
 ['The Art of Giving a ***K','Adelaide','/events/tour/the-art-of-giving-a-k','','','']
];
// 1:1 Visioning per theme (VIS-01..08)
const VIS=[['NAVA Vision','A fresh rhythm for seeing','nava-vision'],['Multi Vision','The capacity for many visions','multi-vision'],['Synchro Vision','Simultaneous visions','synchro-vision'],['Stella Vision','Vision has a bloodline','stella-vision'],['Holo Vision','Recovering vision beyond a single point','holo-vision'],['OMNI Vision','Intergenerational vision','omni-vision'],['Lost Vision','The vision that got away','lost-vision'],['Timeless Vision','A vision that doesn’t expire','timeless-vision']];

export interface Question {
  id:number; topic:string; text:string; type:'mcq'|'short';
  options?:string[]; answer:number|string; altAnswers?:string[];
  svg?:string; tip:string; steps:string[];
}
export interface Subject {
  id:string; name:string; icon:string; color:string; grad:string;
  term:string; description:string; questions:Question[];
}
export const SUBJECTS: Subject[] = [
  { id:'math', name:'Mathematics', icon:'📐', color:'#008751', grad:'linear-gradient(135deg,#005c38,#008751)', term:'3rd Term', description:'Fractions · Money · Multiplication · Measurement · Time · Shapes',
    questions:[
      {id:1,topic:'Fractions',type:'mcq',text:'Which fraction is the GREATEST?',options:['1/4','1/2','1/8','1/6'],answer:1,tip:'Smallest denominator = biggest fraction when numerators are equal.',steps:['All have numerator 1','Smaller bottom = bigger piece','1/2 has only 2 pieces','1/2 > 1/4 > 1/6 > 1/8 ✓']},
      {id:2,topic:'Fractions',type:'mcq',text:'3 out of 8 equal parts are shaded. What fraction is shaded?',options:['3/5','5/8','3/8','8/3'],answer:2,tip:'Fraction = shaded ÷ total. 3 out of 8 = 3/8.',steps:['Shaded = 3','Total = 8','Fraction = 3/8 ✓']},
      {id:3,topic:'Money ₦',type:'mcq',text:'Amaka bought a book for ₦150 and a pen for ₦45. Total?',options:['₦195','₦185','₦200','₦105'],answer:0,tip:'Altogether = ADD. 150 + 45 = 195.',steps:['Book = ₦150','Pen = ₦45','Total = ₦195']},
      {id:4,topic:'Money ₦',type:'mcq',text:'Emeka gave ₦500 for items worth ₦375. Change?',options:['₦135','₦125','₦875','₦225'],answer:1,tip:'Change = Given − Cost. 500 − 375 = 125.',steps:['Given = ₦500','Cost = ₦375','Change = ₦125']},
      {id:5,topic:'Multiplication',type:'mcq',text:'What is 7 × 8?',options:['54','56','63','48'],answer:1,tip:'5,6,7,8 → 56 = 7×8.',steps:['7×8 from times table = 56 ✓']},
      {id:6,topic:'Division',type:'mcq',text:'36 ÷ 4 = ?',options:['8','7','9','6'],answer:2,tip:'4×9=36, so 36÷4=9.',steps:['4×9=36','So 36÷4=9 ✓']},
      {id:7,topic:'Measurement',type:'mcq',text:'How many centimetres in 3 metres?',options:['30 cm','300 cm','3000 cm','3 cm'],answer:1,tip:'1 m = 100 cm. 3×100=300 cm.',steps:['1 m = 100 cm','3 m = 3×100 = 300 cm']},
      {id:8,topic:'Measurement',type:'mcq',text:'A bag of rice weighs 5 kg. How many grams?',options:['50 g','500 g','5000 g','50000 g'],answer:2,tip:'1 kg = 1000 g. 5×1000=5000 g.',steps:['1 kg = 1000 g','5 kg = 5000 g']},
      {id:9,topic:'Time',type:'mcq',text:'Market opens 8:00 a.m., closes 5:00 p.m. Hours open?',options:['8 hrs','9 hrs','10 hrs','7 hrs'],answer:1,tip:'5 pm = 17:00. 17−8 = 9 hours.',steps:['Close = 17:00','17−8 = 9 hours']},
      {id:10,topic:'Shapes',type:'mcq',text:'How many sides does a hexagon have?',options:['5','4','6','8'],answer:2,tip:'"Hex" = 6. Hexagon = 6 sides.',steps:['"Hex" means 6','Hexagon = 6 sides ✓']},
      {id:11,topic:'Perimeter',type:'mcq',text:'Perimeter of a square with side 6 cm?',options:['12 cm','36 cm','18 cm','24 cm'],answer:3,tip:'P = 4 × side = 4×6 = 24 cm.',steps:['4 equal sides = 6 cm','P = 4×6 = 24 cm']},
      {id:12,topic:'Equivalent Fractions',type:'mcq',text:'Which fraction equals 1/2?',options:['2/6','3/6','4/6','1/4'],answer:1,tip:'1/2 × (3/3) = 3/6.',steps:['Multiply top & bottom by 3','3/6 = 1/2 ✓']},
      {id:13,topic:'Place Value',type:'mcq',text:'Value of digit 5 in 3,542?',options:['5','50','500','5000'],answer:2,tip:'5 is in Hundreds. 5×100=500.',steps:['5 is in Hundreds position','5×100 = 500']},
      {id:14,topic:'Fractions',type:'short',text:'Complete: 2/5 = ____ /10',answer:'4',tip:'5→10 means ×2. Top: 2×2=4.',steps:['Bottom: 5×2=10','Top: 2×2=4']},
      {id:15,topic:'Multiplication',type:'short',text:'9 × 6 = ____',answer:'54',tip:'9×6=54.',steps:['9×6 = 54 ✓']},
      {id:16,topic:'Division',type:'short',text:'48 ÷ 6 = ____',answer:'8',tip:'6×8=48.',steps:['6×8=48','48÷6=8 ✓']},
      {id:17,topic:'Fractions',type:'short',text:'½ of 80 = ____',answer:'40',tip:'÷2. 80÷2=40.',steps:['80÷2=40']},
      {id:18,topic:'Perimeter',type:'short',text:'Rectangle length 8 cm, width 5 cm. Perimeter = ____ cm',answer:'26',tip:'P=2×(8+5)=26.',steps:['P=2×(8+5)=2×13=26 cm']},
      {id:19,topic:'Time',type:'short',text:'How many months in a year? ____',answer:'12',steps:['Jan to Dec = 12'],tip:'12 months.'},
      {id:20,topic:'Fractions',type:'short',text:'420 pupils, 210 boys. Fraction that are girls (simplest form)?',answer:'1/2',tip:'Girls=210. 210/420=1/2.',steps:['Girls=420−210=210','210/420=1/2']},
    ]
  },
  { id:'english', name:'English Language', icon:'📖', color:'#2980b9', grad:'linear-gradient(135deg,#1a5276,#2980b9)', term:'3rd Term', description:'Grammar · Vocabulary · Comprehension · Spelling',
    questions:[
      {id:1,topic:'Nouns',type:'mcq',text:'Which word is a NOUN?\n"The tall boy kicked the ball."',options:['tall','kicked','boy','the'],answer:2,tip:'Noun = person/place/thing. "boy" is a person.',steps:['"tall"=adjective','"kicked"=verb','"boy"=NOUN ✓']},
      {id:2,topic:'Verbs',type:'mcq',text:'Find the VERB:\n"Ngozi sings beautifully every morning."',options:['Ngozi','beautifully','morning','sings'],answer:3,tip:'"sings" is the action.',steps:['Ngozi=noun','beautifully=adverb','sings=VERB ✓']},
      {id:3,topic:'Adjectives',type:'mcq',text:'Which word is an ADJECTIVE?\n"The little girl wore a beautiful dress."',options:['wore','girl','beautiful','dress'],answer:2,tip:'"beautiful" describes the dress.',steps:['wore=verb','beautiful=describes dress → ADJECTIVE ✓']},
      {id:4,topic:'Plurals',type:'mcq',text:'Plural of "child"?',options:['childs','childes','children','childer'],answer:2,tip:'Irregular plural: children.',steps:['Irregular noun','child → children ✓']},
      {id:5,topic:'Opposites',type:'mcq',text:'Opposite of "ancient"?',options:['old','big','modern','small'],answer:2,tip:'"ancient"=very old. Opposite="modern".',steps:['ancient=old','Opposite=modern ✓']},
      {id:6,topic:'Pronouns',type:'mcq',text:'"_______ and I went to the market."',options:['Him','Her','He','Them'],answer:2,tip:'Subject pronouns before "and I": he/she/they.',steps:['Need subject pronoun','He and I ✓']},
      {id:7,topic:'Punctuation',type:'mcq',text:'Which sentence is correct?',options:['what is your name.','What is your name?','what is your name?','What is your name.'],answer:1,tip:'Questions: Capital + ?',steps:['Capital letter at start','End with ?','Option B ✓']},
      {id:8,topic:'Synonyms',type:'mcq',text:'Same meaning as "happy"?',options:['sad','angry','joyful','tired'],answer:2,tip:'"joyful"=very happy = synonym.',steps:['joyful=very happy → SYNONYM ✓']},
      {id:9,topic:'Tenses',type:'mcq',text:'Past tense of "run"?',options:['runned','runs','running','ran'],answer:3,tip:'Irregular: run→ran.',steps:['run is irregular','run → ran ✓']},
      {id:10,topic:'Conjunctions',type:'mcq',text:'Which is a CONJUNCTION?\n"Tunde was tired but he kept studying."',options:['tired','Tunde','but','kept'],answer:2,tip:'"but" joins the two clauses.',steps:['"but" joins two parts → CONJUNCTION ✓']},
      {id:11,topic:'Comprehension',type:'mcq',text:'Read: "Bisi woke up early. She brushed her teeth and ate breakfast. Then she walked to school."\n\nWhat did Bisi do FIRST?',options:['Ate breakfast','Walked to school','Woke up early','Brushed teeth'],answer:2,tip:'First mentioned = "woke up early".',steps:['1st: woke up early ✓','2nd: brushed teeth','3rd: walked to school']},
      {id:12,topic:'Spelling',type:'mcq',text:'Correct spelling?',options:['beutiful','beautiful','beutifull','beautifull'],answer:1,tip:'B-E-A-U-T-I-F-U-L.',steps:['beautiful ✓']},
      {id:13,topic:'Tenses',type:'short',text:'The dog ______ in the garden yesterday. (play)',answer:'played',tip:'"Yesterday" = past. play+ed=played.',steps:['Past tense: play+ed=played ✓']},
      {id:14,topic:'Vocabulary',type:'short',text:'Plural of "leaf": ____',answer:'leaves',tip:'-f → -ves: leaves.',steps:['leaf → leaves ✓']},
      {id:15,topic:'Opposites',type:'short',text:'Opposite of "narrow"? ____',answer:'wide',altAnswers:['broad'],tip:'narrow → wide/broad.',steps:['narrow ↔ wide ✓']},
    ]
  },
  { id:'science', name:'Basic Science', icon:'🔬', color:'#8e44ad', grad:'linear-gradient(135deg,#5b2c6f,#8e44ad)', term:'3rd Term', description:'Plants · Animals · Human Body · Matter · Health',
    questions:[
      {id:1,topic:'Plants',type:'mcq',text:'Which part of the plant makes food using sunlight?',options:['Root','Stem','Leaf','Flower'],answer:2,tip:'Leaves make food via PHOTOSYNTHESIS.',steps:['Leaves contain chlorophyll','Captures sunlight','Makes food → Photosynthesis ✓']},
      {id:2,topic:'Plants',type:'mcq',text:'What three things does a plant need to make food?',options:['Soil,water,wind','Sunlight,water,CO₂','Soil,rocks,sunlight','Water,animals,air'],answer:1,tip:'Photosynthesis: Sunlight+Water+CO₂.',steps:['Sunlight=energy','Water=from roots','CO₂=from air ✓']},
      {id:3,topic:'Animals',type:'mcq',text:'Which is a MAMMAL?',options:['Lizard','Eagle','Goat','Frog'],answer:2,tip:'Mammals: warm-blooded, hair, give birth, feed young with milk.',steps:['Goat=mammal ✓']},
      {id:4,topic:'Animals',type:'mcq',text:'Which animal lays EGGS?',options:['Goat','Cow','Hen','Dog'],answer:2,tip:'Hen=bird. Birds lay eggs.',steps:['Hen=bird → lays eggs ✓']},
      {id:5,topic:'Human Body',type:'mcq',text:'Which organ PUMPS blood?',options:['Lungs','Liver','Brain','Heart'],answer:3,tip:'HEART pumps blood ~70×/min.',steps:['Heart = pumps blood ✓']},
      {id:6,topic:'Matter',type:'mcq',text:'State of water at room temperature?',options:['Solid (ice)','Gas (steam)','Liquid','Plasma'],answer:2,tip:'25°C = liquid.',steps:['25°C = liquid ✓']},
      {id:7,topic:'Matter',type:'mcq',text:'At what temperature does water BOIL?',options:['0°C','50°C','75°C','100°C'],answer:3,tip:'Boiling point=100°C.',steps:['100°C = boiling ✓']},
      {id:8,topic:'Health',type:'mcq',text:'How many times daily should you brush your teeth?',options:['Once (morning)','Twice (morning & night)','Once a week','After every meal'],answer:1,tip:'Brush TWICE daily.',steps:['Morning + before bed','Prevents cavities ✓']},
      {id:9,topic:'Environment',type:'mcq',text:'Which action POLLUTES the air?',options:['Planting trees','Riding bicycle','Burning tyres','Using solar energy'],answer:2,tip:'Burning tyres=toxic smoke.',steps:['Burning tyres = POLLUTION ✓']},
      {id:10,topic:'Senses',type:'mcq',text:'Sense organ used for HEARING?',options:['Eyes','Nose','Tongue','Ears'],answer:3,tip:'Ears = hearing.',steps:['Ears = hearing ✓']},
      {id:11,topic:'Animals',type:'short',text:'A lizard is a ____',answer:'reptile',tip:'Reptiles: scaly, cold-blooded.',steps:['Lizard → REPTILE ✓']},
      {id:12,topic:'Plants',type:'short',text:'Green substance in leaves that captures sunlight: ____',answer:'chlorophyll',tip:'Chlorophyll=green pigment.',steps:['Chlorophyll captures light ✓']},
      {id:13,topic:'Health',type:'short',text:'Which food group gives the MOST energy?',answer:'carbohydrates',altAnswers:['carbohydrate'],tip:'Carbohydrates=main energy.',steps:['Carbohydrates = MOST energy ✓']},
      {id:14,topic:'Matter',type:'short',text:'Ice melting is a change from ____ to liquid.',answer:'solid',tip:'Ice = solid.',steps:['Ice = solid → melts ✓']},
      {id:15,topic:'Environment',type:'short',text:'Name ONE way to keep your school clean.',answer:'pick up litter',altAnswers:['use a bin','sweep','do not litter','use dustbin'],tip:'Litter, bins, sweep.',steps:['Pick up litter ✓']},
    ]
  },
  { id:'social', name:'Social Studies', icon:'🌍', color:'#e67e22', grad:'linear-gradient(135deg,#784212,#e67e22)', term:'3rd Term', description:'Nigeria · Community · Civic Education · Family',
    questions:[
      {id:1,topic:'Nigeria',type:'mcq',text:'Capital city of Nigeria?',options:['Lagos','Kano','Abuja','Ibadan'],answer:2,tip:'Abuja (FCT) = capital since 1991.',steps:['Capital = Abuja ✓']},
      {id:2,topic:'Nigerian Flag',type:'mcq',text:'How many COLOURS on the Nigerian flag?',options:['3','2','4','5'],answer:1,tip:'Green|White|Green = 2 colours.',steps:['Only 2 colours: Green & White ✓']},
      {id:3,topic:'Nigeria',type:'mcq',text:'How many STATES in Nigeria?',options:['30','36','42','19'],answer:1,tip:'36 states + 1 FCT.',steps:['36 states + FCT ✓']},
      {id:4,topic:'Occupations',type:'mcq',text:'Person who treats sick people?',options:['Teacher','Doctor','Engineer','Lawyer'],answer:1,tip:'Doctor treats sick people.',steps:['Doctor = treats sick ✓']},
      {id:5,topic:'Community',type:'mcq',text:'Who do we call during a FIRE?',options:['Police','Doctors','Firefighters','Teachers'],answer:2,tip:'Firefighters put out fires.',steps:['Firefighters ✓']},
      {id:6,topic:'Family',type:'mcq',text:'EXTENDED family includes?',options:['Only parents and children','Parents,children,grandparents,uncles,aunts','Only father and mother','Only brothers and sisters'],answer:1,tip:'Extended = nuclear + grandparents + uncles + aunts.',steps:['Extended = nuclear + grandparents + uncles + aunts ✓']},
      {id:7,topic:'Civic Education',type:'mcq',text:'"I pledge to Nigeria my _______"',options:['life and soul','love and loyalty','time and money','heart and mind'],answer:1,tip:'Pledge: "...my country, to be faithful, loyal and honest"',steps:['"love and loyalty" ✓']},
      {id:8,topic:'Nigeria',type:'mcq',text:'Nigeria is called "The ____ of Africa."',options:['Lion','Giant','Heart','Pride'],answer:1,tip:'"Giant of Africa" — most populous (~220m).',steps:['"Giant of Africa" ✓']},
      {id:9,topic:'Civic Duties',type:'short',text:'Name ONE responsibility of a good citizen.',answer:'pay taxes',altAnswers:['obey the law','vote','respect others','keep environment clean','go to school'],tip:'Obey laws, pay taxes, vote.',steps:['E.g. pay taxes ✓']},
      {id:10,topic:'Government',type:'short',text:'Elected head of a Local Government Area: ____',answer:'chairman',altAnswers:['executive chairman'],tip:'Executive Chairman heads each LGA.',steps:['Executive Chairman ✓']},
    ]
  }
];

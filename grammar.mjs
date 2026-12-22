// Local, deliberately conservative English grammar pattern checker.
// Every rule provides a Russian explanation; matching is not semantic analysis.
const baseVerbs = 'work go do make take get give use study learn play read write speak eat drink buy sell pay need want like know think understand live help provide increase decrease reduce improve support facilitate affect depend cost look watch teach try carry have exchange require create develop change'.split(' ');
const irregular = {be:['am','is','are','was','were','been','being'],have:['has','had','having'],do:['does','did','done','doing'],go:['goes','went','gone','going'],make:['made','makes','making'],take:['takes','took','taken','taking'],get:['gets','got','gotten','getting'],give:['gives','gave','given','giving'],write:['writes','wrote','written','writing'],read:['reads','reading'],speak:['speaks','spoke','spoken','speaking'],eat:['eats','ate','eaten','eating'],drink:['drinks','drank','drunk','drinking'],buy:['buys','bought','buying'],sell:['sells','sold','selling'],pay:['pays','paid','paying'],know:['knows','knew','known','knowing'],think:['thinks','thought','thinking'],teach:['teaches','taught','teaching'],run:['runs','ran','running'],come:['comes','came','coming'],see:['sees','saw','seen','seeing'],meet:['meets','met','meeting'],suffer:['suffers','suffered','suffering'],swap:['swaps','swapped','swapping']};
const third = v=>({have:'has',do:'does',go:'goes'}[v] || (/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':/(s|sh|ch|x|z|o)$/.test(v)?v+'es':v+'s'));
const baseByThird = Object.fromEntries(baseVerbs.map(v=>[third(v),v]));
const caps = (from,to)=>/^[A-Z]/.test(from)?to[0].toUpperCase()+to.slice(1):to;
const escRegex = s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const rules = [
 ['agreement','Согласование: to be', 'Форма am/is/are согласуется с подлежащим.', /\b(I|he|she|it|you|we|they)\s+(am|is|are)\b/gi, m=>{const correct={i:'am',he:'is',she:'is',it:'is',you:'are',we:'are',they:'are'}[m[1].toLowerCase()];return m[2].toLowerCase()===correct?null:m[1]+' '+correct}],
 ['past-be','Согласование в прошедшем времени','В Past Simple используются was с I/he/she/it и were с you/we/they. Условные конструкции могут быть исключением.', /(?:^|[.!?]\s+)(I|he|she|it|you|we|they)\s+(was|were)\b/gi, m=>{const want=/^(you|we|they)$/i.test(m[1])?'were':'was';return m[2].toLowerCase()===want?null:m[0].replace(/\b(was|were)$/i,want)}],
 ['third-person','Present Simple: третье лицо','После he, she, it в утвердительном Present Simple глагол обычно получает -s/-es.', /(?:^|[.!?]\s+)(he|she|it)\s+([a-z]+)\b/gi,m=>baseVerbs.includes(m[2].toLowerCase())?m[0].replace(/[a-z]+$/i,third(m[2].toLowerCase())):null],
 ['plural-present','Present Simple: основная форма','После I, you, we, they в Present Simple нужна основная форма глагола без -s.', /(?:^|[.!?]\s+)(I|you|we|they)\s+([a-z]+)\b/gi,m=>baseByThird[m[2].toLowerCase()]?m[0].replace(/[a-z]+$/i,baseByThird[m[2].toLowerCase()]):null],
 ['aux-do','Вспомогательный do/does','В Present Simple с he/she/it используется does, с I/you/we/they — do.', /(?:^|[.!?]\s+)(I|he|she|it|you|we|they)\s+(do|does)(\s+not|n't)\b/gi,m=>{const want=/^(he|she|it)$/i.test(m[1])?'does':'do';return m[2].toLowerCase()===want?null:m[0].replace(/\b(do|does)(?=\s+not|n't)/i,want)}],
 ['aux-base','После вспомогательного глагола','После do/does/did в отрицаниях нужна основная форма смыслового глагола.', /\b(?:do|does|did)(?:\s+not|n't)\s+([a-z]+)\b/gi,m=>{const b=baseByThird[m[1].toLowerCase()]||({went:'go',made:'make',took:'take',saw:'see',wrote:'write',bought:'buy',was:'be',were:'be'}[m[1].toLowerCase()]);return b?m[0].replace(/[a-z]+$/i,b):null}],
 ['modal','Модальные глаголы','После can, could, must, should, may, might, will и would используется основная форма глагола без to и окончания -s.', /\b(can|could|must|should|may|might|will|would)\s+(?:not\s+)?(to\s+[a-z]+|[a-z]+)\b/gi,m=>{const v=m[2].toLowerCase();const b=v.startsWith('to ')?v.slice(3):baseByThird[v];return b?m[0].slice(0,-m[2].length)+b:null}],
 ['have','Have/has','В Present Simple I/you/we/they употребляются с have, а he/she/it — с has.', /(?:^|[.!?]\s+)(I|you|we|they)\s+has\b/gi,m=>m[0].replace(/has$/i,'have')],
 ['article','Артикль a/an','A используется перед согласным звуком, an — перед гласным. Для частых исключений учитывается произношение.', /\b(a|an)\s+([a-z]+)\b/gi,m=>{const w=m[2].toLowerCase();if(/^[A-Z]{2,}$/.test(m[2])||/^(one|once|herb|historic|hotel|ufo|url|euro|ewe)/.test(w))return null;const vowel=/^(hour|honest|honor|honour|heir)/.test(w)||(/^[aeiou]/.test(w)&&! /^(uni(?:t|v|f|q|c)|use|user|usual|utensil|utility|utiliz)/.test(w));const want=vowel?'an':'a';return m[1].toLowerCase()===want?null:caps(m[1],want)+' '+m[2]}],
 ['uncountable','Неисчисляемые существительные','В обычном значении information, advice, furniture, equipment, homework и luggage неисчисляемы.', /\b(a|an)\s+(information|advice|furniture|equipment|homework|luggage)\b/gi,m=>caps(m[1],'some')+' '+m[2]],
 ['uncountable-plural','Неисчисляемые существительные','У этого существительного в обычном значении нет окончания множественного числа -s.', /\b(informations|advices|furnitures|equipments|homeworks|luggages)\b/gi,m=>m[0].slice(0,-1)],
 ['money-be','Согласование с money/liquidity','Money и liquidity в обычном значении неисчисляемы; в единственном числе используется is.', /(?:^|[.!?]\s+)(money|liquidity|information|advice|equipment)\s+are\b/gi,m=>m[0].replace(/are$/i,'is')],
 ['there','There is / there are','Перед одним предметом используется there is, перед множественным числом — there are.', /\bthere\s+are\s+(a|an)\s+[a-z]+\b/gi,m=>m[0].replace(/\bare\b/i,'is')],
 ['double','Повтор слова','Проверьте случайное повторение служебного слова.', /\b(the|a|an|to|in|on|of|and|is|are)\s+\1\b/gi,m=>m[1]],
 ['i-capital','Заглавная I','Местоимение I всегда пишется с заглавной буквы.', /\bi\b/g,m=>'I'],
 ['punct-space','Пробел перед знаком препинания','В английском перед точкой, запятой, вопросительным и восклицательным знаком пробел не ставится.', /[ \t]+([,.!?;:])/g,m=>m[1]],
];
export const grammarRules=rules.map(([id,title,description])=>({id,title,description})).concat([{id:'capital',title:'Заглавная буква',description:'Предложение начинается с заглавной буквы.'},{id:'ending',title:'Конец предложения',description:'Законченное предложение обычно заканчивается точкой, вопросительным или восклицательным знаком.'}]);
export function checkGrammar(input){
 const text=input.trim().replace(/’/g,"'"); const results=[];
 if(!text)return results;
 function push(id,title,description,from,to,index){if(from===to)return;results.push({id,title,description,from,to,index})}
 for(const [id,title,description,re,suggest] of rules){for(const m of text.matchAll(re)){const to=suggest(m);if(to!==null)push(id,title,description,m[0],to,m.index)}}
 for(const m of text.matchAll(/(?:^|[!?]\s+|\.\s+)([a-z])/g)){if(m[1]==='i'&&/^i\b/.test(text.slice(m.index+m[0].length-1)))continue;push('capital','Заглавная буква','Предложение начинается с заглавной буквы.',m[1],m[1].toUpperCase(),m.index+m[0].length-1)}
 if(!/[.!?]["')\]]*$/.test(text))push('ending','Конец предложения','Законченное предложение обычно заканчивается точкой, ! или ?.',text.slice(-1),text.slice(-1)+'.',text.length-1);
 return results.sort((a,b)=>a.index-b.index);
}
function variants(w){
 if(!/^[a-z]+$/.test(w))return [w];
 const y=/[^aeiou]y$/.test(w), e=/e$/.test(w)&&! /ee$/.test(w);
 return [...new Set([w,third(w),y?w.slice(0,-1)+'ied':e?w+'d':w+'ed',e?w.slice(0,-1)+'ing':w+'ing',...(irregular[w]||[])])];
}
export function usesTerm(input,term){
 const normalized=s=>s.toLowerCase().replace(/’/g,"'").trim().replace(/\s+/g,' ');
 const words=normalized(term).replace(/^to\s+/,'').split(' ').filter(Boolean);
 if(!words.length)return true;
 const pattern=words.map(w=>'(?:'+variants(w).map(escRegex).join('|')+')').join('\\s+');
 return new RegExp('(?:^|[^a-z0-9])'+pattern+'(?=$|[^a-z0-9])','i').test(normalized(input));
}

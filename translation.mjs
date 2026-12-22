// Local bilingual phrase bank. Each row has a curated English and Russian
// reference answer, plus optional equivalent whole-sentence variants.
const rows=[
 ['daily','I study English every day.','Я изучаю английский каждый день.',['I learn English every day.'],['Я каждый день учу английский.','Я каждый день изучаю английский.']],
 ['daily','She works in an office.','Она работает в офисе.'],
 ['daily','They live near the station.','Они живут рядом со станцией.',['They live close to the station.'],['Они живут недалеко от станции.']],
 ['daily','I usually get up at seven.','Я обычно встаю в семь.',['I usually get up at seven o’clock.'],['Обычно я встаю в семь.']],
 ['daily','He does not drink coffee.','Он не пьёт кофе.'],
 ['daily','Can you help me?','Ты можешь мне помочь?',['Could you help me?'],['Можешь мне помочь?','Вы можете мне помочь?','Можете мне помочь?']],
 ['daily','We went to the cinema yesterday.','Вчера мы ходили в кино.',['Yesterday we went to the cinema.','We went to the movies yesterday.'],['Мы вчера ходили в кино.','Мы вчера сходили в кино.']],
 ['daily','I forgot my keys at home.','Я забыл ключи дома.',['I left my keys at home.'],['Я забыла ключи дома.','Я оставил ключи дома.','Я оставила ключи дома.']],
 ['daily','She is reading a book now.','Она сейчас читает книгу.',['She is reading a book at the moment.'],['Сейчас она читает книгу.']],
 ['daily','He will call you tomorrow.','Он позвонит тебе завтра.',['He will phone you tomorrow.','Tomorrow he will call you.'],['Он завтра позвонит тебе.','Он позвонит вам завтра.']],
 ['daily','I have never been to London.','Я никогда не был в Лондоне.',['I have never visited London.'],['Я никогда не была в Лондоне.']],
 ['daily','We have already finished our work.','Мы уже закончили свою работу.',['We have already finished our job.'],['Мы уже закончили работу.']],
 ['daily','There is a book on the table.','На столе лежит книга.',['There is a book on the desk.'],['На столе книга.','На столе есть книга.']],
 ['daily','There are two shops near my house.','Рядом с моим домом есть два магазина.',['There are two stores near my house.'],['Возле моего дома два магазина.']],
 ['daily','You should take an umbrella.','Тебе стоит взять зонт.',['You should bring an umbrella.'],['Тебе следует взять зонт.','Вам стоит взять зонт.']],
 ['daily','I would like a cup of tea.','Я хотел бы чашку чая.',['I would like some tea.'],['Я хотела бы чашку чая.','Мне бы чашку чая.']],
 ['daily','How much does this ticket cost?','Сколько стоит этот билет?',['How much is this ticket?']],
 ['daily','The bus arrives at eight.','Автобус прибывает в восемь.',['The bus arrives at eight o’clock.'],['Автобус приезжает в восемь.']],
 ['daily','I am waiting for a friend.','Я жду друга.',['I am waiting for my friend.'],['Я жду своего друга.']],
 ['daily','She speaks English very well.','Она очень хорошо говорит по-английски.',['She speaks English really well.'],['Она отлично говорит по-английски.']],
 ['daily','We need more time.','Нам нужно больше времени.',['We need some more time.']],
 ['daily','I bought a new phone last week.','На прошлой неделе я купил новый телефон.',['Last week I bought a new phone.'],['На прошлой неделе я купила новый телефон.','Я купил новый телефон на прошлой неделе.','Я купила новый телефон на прошлой неделе.']],
 ['daily','If it rains, we will stay at home.','Если пойдёт дождь, мы останемся дома.',['If it rains, we will stay home.'],['Если будет дождь, мы останемся дома.']],
 ['daily','Could you repeat the question?','Не могли бы вы повторить вопрос?',['Could you repeat the question, please?','Can you repeat the question?'],['Можете повторить вопрос?','Ты можешь повторить вопрос?']],
 ['daily','I am looking for my wallet.','Я ищу свой кошелёк.',['I am looking for my purse.'],['Я ищу кошелёк.']],
 ['daily','This room is bigger than that one.','Эта комната больше той.',['This room is larger than that one.'],['Эта комната больше, чем та.']],
 ['daily','The train is faster than the bus.','Поезд быстрее автобуса.'],
 ['daily','I enjoy reading in my free time.','Мне нравится читать в свободное время.',['I like reading in my free time.','I like to read in my free time.'],['Я люблю читать в свободное время.']],
 ['daily','She has lived here for five years.','Она живёт здесь пять лет.',['She has been living here for five years.'],['Она живёт здесь уже пять лет.']],
 ['daily','We are going to visit our friends.','Мы собираемся навестить друзей.',['We are going to visit our friends.'],['Мы собираемся посетить своих друзей.']],
 ['economics','Liquidity is important for financial markets.','Ликвидность важна для финансовых рынков.',['Liquidity is important to financial markets.']],
 ['economics','Cash is a common means of payment.','Наличные деньги — распространённое средство платежа.',['Cash is a common payment method.'],['Наличные являются распространённым средством платежа.','Наличные деньги являются распространённым средством платежа.']],
 ['economics','Currency facilitates trade between countries.','Валюта облегчает торговлю между странами.',['Currency makes trade between countries easier.']],
 ['economics','Barter involves an exchange of goods.','Бартер предполагает обмен товарами.',['Barter involves the exchange of goods.'],['Бартер подразумевает обмен товарами.']],
 ['economics','Commodity money has intrinsic value.','Товарные деньги имеют внутреннюю стоимость.',['Commodity money has inherent value.'],['Товарные деньги обладают внутренней стоимостью.','Товарные деньги имеют внутреннюю ценность.']],
 ['economics','Fiat money is not backed by gold.','Фиатные деньги не обеспечены золотом.',['Fiat currency is not backed by gold.']],
 ['economics','Money serves as a unit of account.','Деньги служат единицей учёта.',['Money acts as a unit of account.'],['Деньги выполняют функцию единицы учёта.']],
 ['economics','Digital money can facilitate payments.','Цифровые деньги могут облегчить платежи.',['Digital money can make payments easier.'],['Цифровые деньги могут упростить платежи.']],
 ['economics','An increase in interest rates can reduce aggregate demand.','Повышение процентных ставок может снизить совокупный спрос.',['A rise in interest rates can reduce aggregate demand.','Higher interest rates can reduce aggregate demand.'],['Рост процентных ставок может снизить совокупный спрос.']],
 ['economics','Aggregate supply depends on production costs.','Совокупное предложение зависит от издержек производства.',['Aggregate supply depends on the cost of production.'],['Совокупное предложение зависит от производственных затрат.']],
 ['economics','National income increased last year.','В прошлом году национальный доход увеличился.',['National income rose last year.','Last year national income increased.'],['Национальный доход вырос в прошлом году.','В прошлом году национальный доход вырос.']],
 ['economics','The company cannot meet demand.','Компания не может удовлетворить спрос.',['The company is unable to meet demand.']],
 ['economics','The bank raised the interest rate.','Банк повысил процентную ставку.',['The bank increased the interest rate.'],['Банк увеличил процентную ставку.']],
 ['economics','Investment can improve transport infrastructure.','Инвестиции могут улучшить транспортную инфраструктуру.',['Investments can improve transport infrastructure.']],
 ['economics','The government supports the transport sector.','Правительство поддерживает транспортную отрасль.',['The government supports the transport industry.'],['Правительство поддерживает транспортный сектор.']],
 ['economics','The railway network needs investment.','Железнодорожная сеть нуждается в инвестициях.',['The railway network requires investment.'],['Железнодорожная сеть требует инвестиций.']],
 ['economics','The cost of transport affects demand.','Стоимость перевозок влияет на спрос.',['Transport costs affect demand.','The cost of transportation affects demand.'],['Транспортные расходы влияют на спрос.','Стоимость транспорта влияет на спрос.']],
 ['economics','Economic growth can create new jobs.','Экономический рост может создавать новые рабочие места.',['Economic growth can generate new jobs.'],['Экономический рост может создать новые рабочие места.']],
 ['economics','The company wants to reduce costs.','Компания хочет снизить затраты.',['The company wants to cut costs.'],['Компания хочет сократить расходы.','Компания хочет снизить издержки.']],
 ['economics','The market suffered a collapse.','Рынок потерпел крах.',['The market collapsed.'],['Рынок пережил обвал.','Рынок рухнул.']],
 ['economics','A guarantee reduces the risk for investors.','Гарантия снижает риск для инвесторов.',['A guarantee reduces investors’ risk.'],['Гарантия уменьшает риск для инвесторов.']],
 ['economics','Every investment has inherent risks.','Каждой инвестиции присущи риски.',['All investments have inherent risks.'],['Любая инвестиция сопряжена с присущими ей рисками.']],
 ['economics','These natural resources are rare.','Эти природные ресурсы редки.'],
 ['economics','People can swap goods without money.','Люди могут обмениваться товарами без денег.',['People can exchange goods without money.']],
 ['economics','Transport demand depends on economic activity.','Спрос на транспорт зависит от экономической активности.',['Demand for transport depends on economic activity.'],['Транспортный спрос зависит от экономической активности.']],
 ['economics','The company exports goods to other countries.','Компания экспортирует товары в другие страны.'],
 ['economics','Inflation reduces purchasing power.','Инфляция снижает покупательную способность.',['Inflation decreases purchasing power.'],['Инфляция уменьшает покупательную способность.']],
 ['economics','The exchange rate changed yesterday.','Вчера изменился обменный курс.',['Yesterday the exchange rate changed.'],['Обменный курс изменился вчера.','Вчера изменился валютный курс.']],
 ['economics','The project requires long-term investment.','Проект требует долгосрочных инвестиций.',['The project needs long-term investment.']],
 ['economics','We need to improve the quality of transport services.','Нам необходимо улучшить качество транспортных услуг.',['We need to improve transport service quality.'],['Нам нужно улучшить качество транспортных услуг.']]
];
export const translationBank=rows.map(([topic,en,ru,enAlt=[],ruAlt=[]],i)=>({id:'phrase-'+(i+1),topic,en,ru,enAlt,ruAlt}));
export function normalizeTranslation(text,lang){
 let s=String(text).normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/ё/g,'е');
 if(lang==='en')s=s.replace(/\bcan't\b/g,'cannot').replace(/\bwon't\b/g,'will not').replace(/n’t\b/g,' not').replace(/n't\b/g,' not').replace(/\bi'm\b/g,'i am').replace(/\b(you|we|they)'re\b/g,'$1 are').replace(/\b(i|you|we|they)'ve\b/g,'$1 have').replace(/\b(i|you|he|she|it|we|they)'ll\b/g,'$1 will').replace(/\b(i|you|he|she|it|we|they)'d like\b/g,'$1 would like').replace(/\b(he|she|it)'s ([a-z]+ing)\b/g,'$1 is $2');
 // Ignore punctuation and typographic variations, not word order or meaning.
 return s.replace(/[‐‑‒–—-]/g,' ').replace(/[^\p{L}\p{N}'\s]/gu,' ').replace(/\s+/g,' ').trim();
}
export function checkTranslation(phrase,dir,input){
 const lang=dir==='ru-en'?'en':'ru', normalized=normalizeTranslation(input,lang);
 const options=[...new Set([phrase[lang],...(phrase[lang+'Alt']||[])])];
 return {lang,matched:!!normalized&&options.some(v=>normalizeTranslation(v,lang)===normalized),options};
}
export function filterTranslations(topic,terms,usesTerm){
 if(topic==='collection')return translationBank.filter(p=>terms.some(t=>usesTerm(p.en,t)));
 return topic==='all'?translationBank:translationBank.filter(p=>p.topic===topic);
}

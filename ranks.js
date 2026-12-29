/* W.O.R.M. · Открытая карта повышений DR9 */
;(() => {
'use strict'
const ranks = [
 {"orgs":["WHESTRA","VEXORA"],"code":"F","name":"Стажёр","title":"Trainee","description":"Сотрудник проходит испытательный период, первичную калибровку Мании и изучает внутренние протоколы корпорации.\nДоступ к опасным контрактам, тяжёлому оружию и закрытым данным ограничен. Все задания выполняются под контролем сотрудников более высокого грейда.\n〖 Корпоративная форма создаётся по утверждённому образцу после зачисления. 〗","prev":"C-U","branch":null,"sync":0,"mut":5,"xp":30,"ek":0,"limitPerOrg":null,"hp":100,"dmg":50,"block":75},
 {"orgs":["WHESTRA","VEXORA"],"code":"F1","name":"Младший корпоративный сотрудник","title":"Junior Associate","description":"Сотрудник успешно завершил первичную аккредитацию, получил постоянный корпоративный идентификатор и право участвовать в стандартных операциях.\nТеперь можно выбрать Security & Field Operations Division или Network Intelligence & Cybersecurity Division.","prev":"F","branch":null,"sync":10,"mut":10,"xp":50,"ek":0,"limitPerOrg":null,"hp":110,"dmg":65,"block":90},
 {"orgs":["WHESTRA","VEXORA"],"code":"D-S","name":"Полевой оперативник","title":"Field Operative","description":"Патрулирует территории, охраняет объекты и нейтрализует угрозы низкого уровня. 〖 Форма создаётся при вступлении в подразделение 〗","prev":"F1","branch":"S","sync":20,"mut":15,"xp":70,"ek":100,"limitPerOrg":null,"hp":140,"dmg":75,"block":105},
 {"orgs":["WHESTRA","VEXORA"],"code":"D1-S","name":"Старший полевой оперативник","title":"Senior Field Operative","description":"Самостоятельно выполняет стандартные контракты и может руководить оперативной парой.","prev":"D-S","branch":"S","sync":30,"mut":20,"xp":110,"ek":150,"limitPerOrg":null,"hp":150,"dmg":85,"block":110},
 {"orgs":["WHESTRA","VEXORA"],"code":"C-S","name":"Специалист корпоративной безопасности","title":"Security Specialist","description":"Задерживает опасные цели и участвует в подавлении вспышек Мании.","prev":"D1-S","branch":"S","sync":50,"mut":35,"xp":140,"ek":200,"limitPerOrg":null,"hp":155,"dmg":90,"block":115},
 {"orgs":["WHESTRA","VEXORA"],"code":"C1-S","name":"Ведущий специалист","title":"Lead Security Specialist","description":"Координирует небольшие группы и контролирует соблюдение корпоративных протоколов.","prev":"C-S","branch":"S","sync":70,"mut":45,"xp":170,"ek":250,"limitPerOrg":null,"hp":160,"dmg":100,"block":120},
 {"orgs":["WHESTRA","VEXORA"],"code":"B-S","name":"Супервайзер оперативной группы","title":"Unit Supervisor","description":"Отвечает за подготовку, дисциплину, экипировку и отчётность оперативников.","prev":"C1-S","branch":"S","sync":90,"mut":60,"xp":200,"ek":350,"limitPerOrg":null,"hp":175,"dmg":105,"block":125},
 {"orgs":["WHESTRA","VEXORA"],"code":"B1-S","name":"Менеджер полевых операций","title":"Operations Manager","description":"Управляет несколькими группами, распределяет ресурсы и контролирует выполнение контрактов.","prev":"B-S","branch":"S","sync":100,"mut":75,"xp":230,"ek":400,"limitPerOrg":null,"hp":185,"dmg":115,"block":130},
 {"orgs":["WHESTRA","VEXORA"],"code":"A-S","name":"Заместитель директора по операциям безопасности","title":"Deputy Director of Security Operations","description":"Планирует крупные операции и координирует несколько объектов.","prev":"B1-S","branch":"S","sync":110,"mut":80,"xp":245,"ek":425,"limitPerOrg":null,"hp":195,"dmg":120,"block":135},
 {"orgs":["WHESTRA","VEXORA"],"code":"A1-S","name":"Директор по операциям безопасности","title":"Director of Security Operations","description":"Руководит безопасностью крупного сектора корпорации.","prev":"A-S","branch":"S","sync":120,"mut":85,"xp":260,"ek":450,"limitPerOrg":null,"hp":205,"dmg":130,"block":140},
 {"orgs":["WHESTRA","VEXORA"],"code":"S-S","name":"Вице-президент по операциям безопасности","title":"Vice President of Security Operations","description":"Определяет стратегию подразделения и утверждает операции высшего риска.","prev":"A1-S","branch":"S","sync":150,"mut":90,"xp":290,"ek":500,"limitPerOrg":null,"hp":215,"dmg":135,"block":145},
 {"orgs":["WHESTRA","VEXORA"],"code":"SS-S","name":"Руководитель корпоративной безопасности","title":"Chief Security Officer","description":"Контролирует весь S-DIV и имеет право выдавать директивы его сотрудникам.","prev":"S-S","branch":"S","sync":190,"mut":100,"xp":400,"ek":900,"limitPerOrg":1,"hp":225,"dmg":145,"block":150},
 {"orgs":["WHESTRA","VEXORA"],"code":"D-N","name":"Сетевой аналитик","title":"Network Analyst","description":"Следит за локальными сетями, выявляет подозрительную активность и устанавливает защитные протоколы. 〖 Форма создаётся при вступлении в подразделение 〗","prev":"F1","branch":"N","sync":10,"mut":20,"xp":70,"ek":200,"limitPerOrg":null,"hp":130,"dmg":70,"block":105},
 {"orgs":["WHESTRA","VEXORA"],"code":"D1-N","name":"Старший сетевой аналитик","title":"Senior Network Analyst","description":"Защищает корпоративную связь и отражает стандартные кибератаки.","prev":"D-N","branch":"N","sync":15,"mut":30,"xp":120,"ek":300,"limitPerOrg":null,"hp":135,"dmg":75,"block":115},
 {"orgs":["WHESTRA","VEXORA"],"code":"C-N","name":"Специалист по кибербезопасности","title":"Cybersecurity Specialist","description":"Проводит цифровые расследования, анализирует нейропорты и ищет источники утечек.","prev":"D1-N","branch":"N","sync":25,"mut":40,"xp":160,"ek":400,"limitPerOrg":null,"hp":145,"dmg":80,"block":120},
 {"orgs":["WHESTRA","VEXORA"],"code":"C1-N","name":"Ведущий специалист","title":"Lead Cybersecurity Specialist","description":"Руководит реагированием на цифровые инциденты и блокирует заражённые участки сети.","prev":"C-N","branch":"N","sync":30,"mut":50,"xp":200,"ek":500,"limitPerOrg":null,"hp":155,"dmg":90,"block":130},
 {"orgs":["WHESTRA","VEXORA"],"code":"B-N","name":"Супервайзер систем","title":"Systems Supervisor","description":"Контролирует серверы, дроны, турели, автоматизированную охрану и нейроинтерфейсы.","prev":"C1-N","branch":"N","sync":35,"mut":55,"xp":220,"ek":550,"limitPerOrg":null,"hp":165,"dmg":95,"block":135},
 {"orgs":["WHESTRA","VEXORA"],"code":"B1-N","name":"Менеджер сетевых операций","title":"Network Operations Manager","description":"Управляет инфраструктурой нескольких объектов и координирует цифровые группы.","prev":"B-N","branch":"N","sync":40,"mut":60,"xp":240,"ek":600,"limitPerOrg":null,"hp":175,"dmg":100,"block":145},
 {"orgs":["WHESTRA","VEXORA"],"code":"A-N","name":"Заместитель директора по кибербезопасности","title":"Deputy Director of Cybersecurity","description":"Разрабатывает архитектуру защиты и руководит расследованиями корпоративного шпионажа.","prev":"B1-N","branch":"N","sync":50,"mut":70,"xp":280,"ek":700,"limitPerOrg":null,"hp":185,"dmg":105,"block":150},
 {"orgs":["WHESTRA","VEXORA"],"code":"A1-N","name":"Директор по кибербезопасности","title":"Director of Cybersecurity","description":"Контролирует информационное поле и координирует сетевые подразделения.","prev":"A-N","branch":"N","sync":60,"mut":80,"xp":320,"ek":800,"limitPerOrg":null,"hp":195,"dmg":110,"block":160},
 {"orgs":["WHESTRA","VEXORA"],"code":"S-N","name":"Вице-президент цифровой разведки","title":"Vice President of Digital Intelligence","description":"Утверждает стратегические кибероперации и политику цифрового контроля.","prev":"A1-N","branch":"N","sync":75,"mut":90,"xp":360,"ek":900,"limitPerOrg":null,"hp":205,"dmg":120,"block":170},
 {"orgs":["WHESTRA","VEXORA"],"code":"SS-N","name":"Руководитель информационных систем","title":"Chief Information Officer","description":"Контролирует весь N-DIV и имеет право выдавать директивы его сотрудникам.","prev":"S-N","branch":"N","sync":100,"mut":100,"xp":460,"ek":1000,"limitPerOrg":1,"hp":215,"dmg":130,"block":180},
 {"orgs":["C.O.R.A."],"code":"F","name":"Шестёрка","title":"Scum","description":"Выполняет самую грязную, опасную и неблагодарную работу сразу для всех трёх ветвей. Сегодня разносит товар по притонам, завтра убирает последствия чужих операций, а послезавтра стоит на шухере, пока старшие разбираются с должником.\nОшибка на этом ранге может стоить жизни — расходный персонал C.O.R.A. никто не жалеет.\n〖 Базовая форма C.O.R.A. создаётся при вступлении в синдикат 〗","prev":"C-U","branch":null,"sync":0,"mut":5,"xp":30,"ek":0,"limitPerOrg":null,"hp":100,"dmg":50,"block":75},
 {"orgs":["C.O.R.A."],"code":"F1","name":"Старшая шестёрка","title":"Scum","description":"Участник заслужил минимальное доверие старших и получил право выбрать Розовую, Белую или Красную ветвь.","prev":"F","branch":null,"sync":10,"mut":10,"xp":50,"ek":0,"limitPerOrg":null,"hp":110,"dmg":65,"block":90},
 {"orgs":["C.O.R.A."],"code":"D-P","name":"Базовый персонал","title":"Doll","description":"Работает в элитных борделях и хостес-заведениях, обслуживает клиентов низшего и среднего уровня, собирает первичную информацию и отрабатывает долги перед синдикатом.\n〖 Форма создаётся при вступлении в ветвь 〗","prev":"F1","branch":"P","sync":10,"mut":20,"xp":70,"ek":250,"limitPerOrg":null,"hp":130,"dmg":75,"block":105},
 {"orgs":["C.O.R.A."],"code":"D1-P","name":"Премиум-эскорт","title":"Doll","description":"Работает с корпоративными менеджерами среднего звена и получает от них конфиденциальные сведения о счетах, контрактах и внутренних делах компаний.","prev":"D-P","branch":"P","sync":20,"mut":20,"xp":90,"ek":400,"limitPerOrg":null,"hp":145,"dmg":80,"block":110},
 {"orgs":["C.O.R.A."],"code":"C-P","name":"Вербовщик","title":"Siren","description":"Ищет новый персонал, выявляет уязвимых людей с долгами и вовлекает их в систему контрактов синдиката.","prev":"D1-P","branch":"P","sync":30,"mut":25,"xp":110,"ek":550,"limitPerOrg":null,"hp":155,"dmg":85,"block":120},
 {"orgs":["C.O.R.A."],"code":"C1-P","name":"Специалист по шантажу","title":"Siren","description":"Работает с крупными клиентами, собирает компромат, координирует скрытое наблюдение и добивается выплат в пользу C.O.R.A.","prev":"C-P","branch":"P","sync":45,"mut":30,"xp":130,"ek":700,"limitPerOrg":null,"hp":165,"dmg":90,"block":125},
 {"orgs":["C.O.R.A."],"code":"B-P","name":"Управляющий","title":"Puppeteer","description":"Контролирует публичные дома и VIP-клубы, отвечает за безопасность, персонал и распределение прибыли.","prev":"C1-P","branch":"P","sync":55,"mut":40,"xp":160,"ek":800,"limitPerOrg":null,"hp":175,"dmg":100,"block":135},
 {"orgs":["C.O.R.A."],"code":"B1-P","name":"Нейропрограммист","title":"Puppeteer","description":"Изменяет поведение непокорного персонала, настраивает нейрочипы и создаёт требуемые модели личности.","prev":"B-P","branch":"P","sync":75,"mut":50,"xp":180,"ek":850,"limitPerOrg":null,"hp":185,"dmg":105,"block":140},
 {"orgs":["C.O.R.A."],"code":"A-P","name":"Оптовый торговец живым товаром","title":"Pleasure-Merchant","description":"Контролирует каналы перевозки людей между городами, договаривается с коррумпированными структурами и распределяет товар между посредниками.","prev":"B1-P","branch":"P","sync":90,"mut":60,"xp":210,"ek":950,"limitPerOrg":null,"hp":205,"dmg":110,"block":145},
 {"orgs":["C.O.R.A."],"code":"A1-P","name":"Теневой инвестор","title":"Pleasure-Merchant","description":"Отмывает прибыль через легальные компании и контролирует заведения, работающие под видом салонов, клубов и спа-комплексов.","prev":"A-P","branch":"P","sync":95,"mut":65,"xp":230,"ek":1050,"limitPerOrg":null,"hp":215,"dmg":120,"block":150},
 {"orgs":["C.O.R.A."],"code":"S-P","name":"Властитель чужого разума","title":"Aphrodite-Alpha","description":"Работает с высшим эшелоном власти и превращает влиятельных людей в управляемых агентов синдиката.","prev":"A1-P","branch":"P","sync":98,"mut":70,"xp":260,"ek":1250,"limitPerOrg":null,"hp":225,"dmg":125,"block":155},
 {"orgs":["C.O.R.A."],"code":"SS-P","name":"Теневой правитель индустрии развлечений","title":"Aphrodite-Alpha","description":"Контролирует глобальные сети шантажа и оказывает давление на корпорации через зависимых чиновников и топ-менеджеров.","prev":"S-P","branch":"P","sync":110,"mut":75,"xp":290,"ek":1450,"limitPerOrg":2,"hp":245,"dmg":135,"block":160},
 {"orgs":["C.O.R.A."],"code":"D-W","name":"Уличный бегунок","title":"Runner","description":"Распространяет товар в трущобах, собирает деньги и первым принимает на себя внимание полиции и конкурирующих группировок.\n〖 Форма создаётся при вступлении в ветвь 〗","prev":"F1","branch":"W","sync":10,"mut":20,"xp":70,"ek":250,"limitPerOrg":null,"hp":130,"dmg":75,"block":110},
 {"orgs":["C.O.R.A."],"code":"D1-W","name":"Оптовый курьер","title":"Runner","description":"Получает крупные партии товара из лабораторий и доставляет их в тайники и распределительные пункты разных секторов.","prev":"D-W","branch":"W","sync":25,"mut":30,"xp":100,"ek":250,"limitPerOrg":null,"hp":140,"dmg":80,"block":125},
 {"orgs":["C.O.R.A."],"code":"C-W","name":"Лаборант","title":"Cook","description":"Следит за реакторами подпольных лабораторий, контролирует качество сырья и отвечает за выпуск готового продукта.","prev":"D1-W","branch":"W","sync":30,"mut":45,"xp":130,"ek":250,"limitPerOrg":null,"hp":145,"dmg":85,"block":140},
 {"orgs":["C.O.R.A."],"code":"C1-W","name":"Главный химик","title":"Cook","description":"Ускоряет производство, синтезирует новые формулы и разрабатывает более дешёвые вещества с усиленным эффектом привыкания.","prev":"C-W","branch":"W","sync":35,"mut":55,"xp":170,"ek":350,"limitPerOrg":null,"hp":150,"dmg":90,"block":150},
 {"orgs":["C.O.R.A."],"code":"B-W","name":"Создатель элитного продукта","title":"Alchemist","description":"Использует мутировавшую кровь или лимфу для получения жидкой Мании — редкого вещества для богатых клиентов.","prev":"C1-W","branch":"W","sync":40,"mut":65,"xp":210,"ek":350,"limitPerOrg":null,"hp":155,"dmg":100,"block":165},
 {"orgs":["C.O.R.A."],"code":"B1-W","name":"Технолог биооружия","title":"Alchemist","description":"Разрабатывает боевые стимуляторы, химические усилители и яды для устранения конкурентов.","prev":"B-W","branch":"W","sync":45,"mut":75,"xp":250,"ek":350,"limitPerOrg":null,"hp":160,"dmg":105,"block":175},
 {"orgs":["C.O.R.A."],"code":"A-W","name":"Владелец распределительного хаба","title":"Cartel-Baron","description":"Контролирует наркоторговлю в нескольких районах, собирает долю с уличных банд и обеспечивает защиту лабораторий.","prev":"B1-W","branch":"W","sync":55,"mut":85,"xp":290,"ek":350,"limitPerOrg":null,"hp":165,"dmg":110,"block":185},
 {"orgs":["C.O.R.A."],"code":"A1-W","name":"Руководитель импорта","title":"Cartel-Baron","description":"Закупает химические компоненты у коррумпированных компаний, организует транзит и устраняет проблемы на границах.","prev":"A-W","branch":"W","sync":65,"mut":90,"xp":330,"ek":400,"limitPerOrg":null,"hp":170,"dmg":120,"block":195},
 {"orgs":["C.O.R.A."],"code":"S-W","name":"Монополист рынка","title":"Plague-Lord","description":"Уничтожает конкурирующие картели, захватывает рынки целых районов и определяет цены на чёрном рынке.","prev":"A1-W","branch":"W","sync":70,"mut":98,"xp":370,"ek":400,"limitPerOrg":null,"hp":180,"dmg":130,"block":210},
 {"orgs":["C.O.R.A."],"code":"SS-W","name":"Хозяин Белой империи","title":"Plague-Lord","description":"Контролирует наркобизнес синдиката, финансирует новые разработки и использует химическую зависимость населения как инструмент давления на мегакорпорации.","prev":"S-W","branch":"W","sync":75,"mut":100,"xp":400,"ek":400,"limitPerOrg":2,"hp":185,"dmg":135,"block":225},
 {"orgs":["C.O.R.A."],"code":"D-R","name":"Утилизатор","title":"Cleaner","description":"Прибывает на место операции, уничтожает тела, улики, записи камер и любые следы участия C.O.R.A.\n〖 Форма создаётся при вступлении в ветвь 〗","prev":"F1","branch":"R","sync":10,"mut":20,"xp":70,"ek":100,"limitPerOrg":null,"hp":130,"dmg":80,"block":110},
 {"orgs":["C.O.R.A."],"code":"D1-R","name":"Мастер инсценировок","title":"Cleaner","description":"Маскирует убийства под несчастные случаи, передозировки, исчезновения или бытовые конфликты.","prev":"D-R","branch":"R","sync":25,"mut":30,"xp":100,"ek":100,"limitPerOrg":null,"hp":135,"dmg":90,"block":125},
 {"orgs":["C.O.R.A."],"code":"C-R","name":"Коллектор","title":"Butcher","description":"Выбивает долги, запугивает нарушителей и обеспечивает силовую защиту объектов синдиката.","prev":"D1-R","branch":"R","sync":40,"mut":35,"xp":140,"ek":250,"limitPerOrg":null,"hp":140,"dmg":105,"block":135},
 {"orgs":["C.O.R.A."],"code":"C1-R","name":"Руководитель группы зачистки","title":"Butcher","description":"Координирует нападения на объекты конкурентов и руководит силовыми операциями Красной ветви.","prev":"C-R","branch":"R","sync":70,"mut":45,"xp":160,"ek":250,"limitPerOrg":null,"hp":145,"dmg":115,"block":145},
 {"orgs":["C.O.R.A."],"code":"B-R","name":"Наёмный убийца","title":"Ghost","description":"Бесшумно устраняет уличных авторитетов и других людей, мешающих деятельности C.O.R.A., не оставляя следов на месте операции.","prev":"C1-R","branch":"R","sync":90,"mut":60,"xp":180,"ek":300,"limitPerOrg":null,"hp":150,"dmg":125,"block":155},
 {"orgs":["C.O.R.A."],"code":"B1-R","name":"Корпоративный охотник","title":"Ghost","description":"Проникает на охраняемые территории и устраняет менеджеров и сотрудников корпораций, представляющих угрозу для синдиката.","prev":"B-R","branch":"R","sync":110,"mut":65,"xp":200,"ek":400,"limitPerOrg":null,"hp":155,"dmg":135,"block":160},
 {"orgs":["C.O.R.A."],"code":"A-R","name":"Элитный киллер","title":"Reaper","description":"Устраняет лидеров преступных организаций, высокопоставленных сотрудников служб безопасности и другие особо сложные цели.","prev":"B1-R","branch":"R","sync":130,"mut":70,"xp":220,"ek":450,"limitPerOrg":null,"hp":160,"dmg":145,"block":165},
 {"orgs":["C.O.R.A."],"code":"A1-R","name":"Координатор контрактов","title":"Reaper","description":"Распределяет заказы между младшими киллерами Красной ветви, проверяет сведения о целях и обеспечивает прикрытие исполнителей.","prev":"A-R","branch":"R","sync":160,"mut":80,"xp":250,"ek":500,"limitPerOrg":null,"hp":165,"dmg":150,"block":170},
 {"orgs":["C.O.R.A."],"code":"S-R","name":"Призрак синдиката","title":"Spectre","description":"Выполняет практически невозможные контракты против высшего руководства корпораций и целей с многоуровневой охраной.","prev":"A1-R","branch":"R","sync":180,"mut":85,"xp":270,"ek":500,"limitPerOrg":null,"hp":170,"dmg":155,"block":175},
 {"orgs":["C.O.R.A."],"code":"SS-R","name":"Легенда теневого мира","title":"Spectre","description":"Лично устраняет угрозы, способные привести к уничтожению C.O.R.A., и координирует участников Красной ветви более низких рангов.","prev":"S-R","branch":"R","sync":210,"mut":90,"xp":300,"ek":700,"limitPerOrg":2,"hp":175,"dmg":165,"block":180},
]
const orgs={
 WH:{name:'WHESTRA', label:'Уэстра',tone:'#85ddff',paths:['N','S']},
 VE:{name:'VEXORA', label:'Вексора',tone:'#c293ff',paths:['N','S']},
 CO:{name:'C.O.R.A.',label:'Кора',tone:'#ff7787',paths:['P','W','R']}
}
const fighting='Изучи правила РП-боя и работу оружия, учись писать РП-посты и помогай новичкам. На старших ступенях нужно уметь проводить тренировки РП-боя.'
const paths={
 N:{name:'Нетраннер',label:'N-DIV',tone:'#80c9ff',task:'Изучи виды построений и правила строя. Летун координирует движение участников и помогает новичкам. На старших грейдах нужно уметь проводить тренировки строя.'},
 S:{name:'Соло',label:'S-DIV',tone:'#c486ff',task:fighting},
 P:{name:'Розовая',label:'P',tone:'#ff78d0',task:'Помогай новичкам освоиться в клане, подсказывай, где найти статьи и обсуждения, и общайся в беседе.'},
 W:{name:'Белая',label:'W',tone:'#eeeaff',task:'Изучи основы ролевой игры, учись писать РП-посты и помогай другим участникам, когда у них возникают вопросы.'},
 R:{name:'Красная',label:'R',tone:'#ff7284',task:fighting}
}
const civilian={
 code:'C-U',name:'Гражданин',title:'CIV-UNIT',
 description:'Стартовый статус в Роделии. Системы анти-Мании подавляют Манию Грешника. На официальных мероприятиях и в РП-боях использовать аномальные способности пока нельзя.'
}
const levels=['D','D1','C','C1','B','B1','A','A1','S','SS']
function lookup(org,code){
 if(!Object.hasOwn(orgs,org))return
 if(code==='C-U')return civilian
 return ranks.find(r=>r.code===code&&r.orgs.includes(orgs[org].name))
}
function add(parent,tag,cls,text){
 const element=document.createElement(tag)
 if(cls)element.className=cls
 if(text!=null)element.textContent=text
 parent.append(element)
 return element
}
function button(parent,cls,text,click){
 const e=add(parent,'button',cls,text)
 e.type='button'
 e.onclick=click
 return e
}
function group(parent,cls,label){
 const el=add(parent,'div',cls)
 el.setAttribute('role','group')
 el.setAttribute('aria-label',label)
 return el
}
function pressed(btn,on){
 btn.setAttribute('aria-pressed',String(on))
}
let root
function destroy(){
 root?.remove()
 root=null
}
function mount(parent,org='WH',code='F'){
 destroy()
 if(!Object.hasOwn(orgs,org))org='WH'
 let selected=lookup(org,code)||lookup(org,'F')
 let path=selected.branch||orgs[org].paths[0]
 root=add(parent,'div','gr9')
 const tabs=group(root,'grTabs','Организация')
 const board=add(root,'div','grBoard')
 const info=add(root,'div','grInfo')
 info.setAttribute('aria-live','polite')
 const more=add(root,'div','grMore')
 const points=new Map()
 const branches=new Map()
 const starts=['C-U','F','F1']
 const orgButtons=Object.entries(orgs).map(([k,company])=>{
  const b=button(tabs,'grTab',null,()=>{
   if(org===k)return
   org=k
   // Keep the equivalent step selected when the visitor compares organisations.
   if(!company.paths.includes(path))path=company.paths[0]
   const newCode=selected.branch?selected.code.split('-')[0]+'-'+path:selected.code
   selected=lookup(org,newCode)||lookup(org,'F')
   paint()
  })
  b.style.setProperty('--tone',company.tone)
  b.setAttribute('aria-label',company.label+' · '+company.name)
  add(b,'span','',company.name)
  add(b,'small','',company.label)
  return [k,b]
 })
 function point(box,item,tone){
  const short=item.branch?item.code.split('-')[0]:item.code
  const b=button(box,'grPoint'+(short.endsWith('1')?' grHalf':''),null,()=>{
   if(item===selected)return
   selected=item
   if(item.branch)path=item.branch
   show()
  })
  b.dataset.rank=item.code
  b.style.setProperty('--tone',tone)
  const desc=item.code+' · '+item.name
  b.setAttribute('aria-label',desc)
  b.title=desc
  add(b,'span','',short)
  points.set(item.code,b)
 }
 function paint(){
  const company=orgs[org]
  root.style.setProperty('--org',company.tone)
  orgButtons.forEach(([k,b])=>pressed(b,k===org))
  board.replaceChildren()
  points.clear()
  branches.clear()
  const map=add(board,'div','grMap')
  const base=group(map,'grStart','Общий путь')
  starts.forEach(c=>point(base,lookup(org,c),'#ff70c9'))
  const join=add(map,'div','grFork')
  join.setAttribute('aria-hidden','true')
  const labels=group(map,'grLabels',org==='CO'?'Ветви':'Подразделения')
  const runs=add(map,'div','grRuns')
  const three=company.paths.length===3
  map.style.setProperty('--rows',company.paths.length)
  company.paths.forEach((key,i)=>{
   const p=paths[key]
   const tag=button(labels,'grPath',null,()=>{
    path=key
    selected=lookup(org,(selected.branch?selected.code.split('-')[0]:'D')+'-'+key)
    show()
   })
   tag.style.setProperty('--tone',p.tone)
   add(tag,'span','',p.label)
   add(tag,'small','',p.name)
   const line=add(join,'i',three&&i===1?'grMid':i===0?'grUp':'grDown')
   line.style.setProperty('--tone',p.tone)
   const run=group(runs,'grRoute',p.name)
   run.style.setProperty('--tone',p.tone)
   levels.forEach(l=>point(run,lookup(org,l+'-'+key),p.tone))
   branches.set(key,{tag,line,run})
  })
  const note=add(board,'div','grLegend')
  add(note,'span','','Выбери звезду, чтобы узнать условия повышения.')
  add(note,'span','grKey','Выбранная ступень')
  show()
 }
 function show(){
  let current=selected
  const route=new Set()
  while(current){
   route.add(current.code)
   current=current.prev&&lookup(org,current.prev)
  }
  for(const [key,b] of points){
   pressed(b,key===selected.code)
   b.classList.toggle('grPassed',route.has(key))
  }
  for(const [key,{tag,line,run}] of branches){
   pressed(tag,key===path)
   run.classList.toggle('grShown',key===path)
   line.classList.toggle('grTrace',key===selected.branch)
   run.style.setProperty('--trail',key===selected.branch?levels.indexOf(selected.code.split('-')[0])/levels.length*100+5+'%':'0%')
  }
  const item=selected, start=item===civilian, co=org==='CO'
  const role=paths[item.branch]
  info.replaceChildren()
  const head=add(info,'div','grHead')
  const mark=add(head,'div','grMark',item.code)
  mark.setAttribute('aria-hidden','true')
  const id=add(head,'div','grId')
  add(id,'div','grKicker',orgs[org].name+'  /  '+item.code+(role?'  /  '+role.name:''))
  add(id,'h2','',item.name)
  add(id,'p','grEnglish',item.title)
  const profile=add(info,'div','grProfile')
  add(profile,'p','grBio',item.description.replace(/〖s*/g,'').replace(/s*〗/g,''))
  const rules=add(info,'div','grRules')
  if(start){
   add(rules,'h3','','Первый шаг')
   add(rules,'p','','При вступлении ты получаешь статус CIV-UNIT. Можно остаться гражданином или перейти на ступень F в одной из трёх организаций.')
   button(rules,'grNext','Условия для F →',()=>{selected=lookup(org,'F');show();points.get('F').focus({preventScroll:true})})
   return
  }
  const combat=add(profile,'dl','grCombat')
  for(const [name,value,hint] of [['HP',item.hp,'Здоровье'],['DMG',item.dmg,'Урон'],['BLOCK',item.block,'Блок']]){
   const g=add(combat,'div')
   const term=add(g,'dt','',name)
   term.title=hint
   add(g,'dd','',value)
  }
  const row=add(rules,'div','grLead')
  add(row,'h3','','Условия повышения')
  add(row,'span','grPrev',item.prev+' → '+item.code)
  const metrics=add(rules,'dl','grStats')
  for(const [key,caption,n,unit] of [['SYNC','Синхронизация',item.sync,''],['MUT','Мутация',item.mut,'%'],['SIN-XP','Опыт Греха',item.xp,''],['ЭК','Стоимость',item.ek,'']]){
   const g=add(metrics,'div')
   const term=add(g,'dt','',key)
   add(term,'small','',caption)
   add(g,'dd','',n+unit)
  }
  if(item.code==='F'){
   add(rules,'p','grCallout','Заверши пятидневный испытательный срок и получи зачёт за три тренировки или обхода в любой комбинации. Для MUT достаточно 5% или больше.')
  }
  if(item.code==='F1'){
   add(rules,'p','grCallout',co?'После F1 выбери одну из трёх ветвей C.O.R.A.':'После F1 выбери подразделение Соло или Нетраннеров.')
  }
  if(item.limitPerOrg){
   add(rules,'p','grCallout',co?'На эту должность в синдикате отведено два места.':'На эту должность отведено по одному месту в каждой корпорации.')
  }
  add(rules,'p','grHint',item.ek?'Показатели должны быть не ниже указанных. ЭК списываются один раз, когда ТОП одобрит повышение.':'Для повышения нужно одобрение ТОПа. ЭК не списываются.')
  const action=button(rules,'grPlay',null,()=>window.arcade9.promotion(org,item.code))
  add(action,'i','').setAttribute('aria-hidden','true')
  add(action,'span','','Вручение '+(co?'ранга ':'грейда ')+item.code)
  action.title='Смотреть анимацию'
  action.setAttribute('aria-label',action.title+' «'+action.textContent+'»')
  if(role){
   const task=add(profile,'p','grTask')
   add(task,'strong','',role.name+(co?' ветвь':'')+' в Pony Town')
   task.append(document.createTextNode(role.task))
  }
 }
 function topic(label,lines){
  const e=add(more,'details')
  add(e,'summary','',label)
  for(const [term,text] of lines){
   const p=add(e,'p')
   if(term)add(p,'strong','',term+' ')
   p.append(document.createTextNode(text))
  }
 }
 topic('Как поднять показатели?',[
  ['SYNC','показывает контроль над Манией. Победа в официальном РП-бою приносит 20 единиц, поражение отнимает 5. Значение может быть выше 100.'],
  ['MUT','отражает силу мутации в процентах. Выполняй контракты в Терминале директив. Опасные задания могут снизить SYNC.'],
  ['SIN-XP','начисляют за сходки, тренировки, обходы, организацию событий, творчество и помощь клану.'],
  ['ЭК','можно заработать на сходках и за выполнение контрактов. У каждой ступени своя стоимость.']
 ])
 topic('Что будет при переводе?',[
  ['Смена подразделения или ветви','внутри одной организации понижает на одну ступень.'],
  ['Переход в другую организацию','понижает на две ступени. При переходе между корпорацией и C.O.R.A. прежние полномочия и внутренние допуски аннулируются.']
 ])
 paint()
}
window.guestRanks={mount,destroy,lookup}
})()

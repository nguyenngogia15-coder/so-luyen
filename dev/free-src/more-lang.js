/* ===== Săn lỗi trong đoạn văn · Họ từ · cụm từ mới · Nói · đề Viết và kho ý ===== */
/* {sai|đúng|vì sao|mã bài ngữ pháp}. Mỗi đoạn trộn nhiều bài ngữ pháp để tập nhận ra lỗi, giống lúc soát bài thi */
const MR_HUNT = [
{ id: "h1", lv: "A2", t: "My first week at university", x: "I started university last month, and my first week {is|was|last month → quá khứ đơn.|g13} very busy. Every morning that week I {get|got|Kể chuyện tuần đầu đã qua → quá khứ đơn.|g13} up at six and {take|took|Cùng chuỗi hành động trong quá khứ.|g13} the bus. There were {much|many|students đếm được → many.|g06} students in my class, and I did not know {nobody|anybody|did not đã phủ định, không dùng thêm nobody.|g17}. On Thursday I met Linh, who also {come|came|Quá khứ của come là came.|g13} from a small town. Now we are good {friend|friends|we là hai người → số nhiều.|b3}." },
{ id: "h2", lv: "A2", t: "My city", x: "I live in a city in the north of Vietnam. It {have|has|It → has.|g07} two rivers and {a|an|old bắt đầu bằng nguyên âm → an.|b4} old bridge. {There is|There are|many cafés số nhiều → there are.|g07} many cafés near the river, and people like {sit|sitting|like + V-ing (hoặc to sit).|c3} there in the evening. In summer it is {more hot|hotter|Tính từ ngắn: thêm -er.|g09} than in the capital. My city is not famous, but {the life|life|Nói chung, không cần the.|b4} here is quiet, and I love it." },
{ id: "h3", lv: "A2", t: "A healthy habit", x: "My father is fifty-two, but he {look|looks|he → động từ thêm s.|g07} younger. He {run|runs|he → runs.|g07} five kilometres every morning {before|before|x|b1} breakfast, and he {never don't drink|never drinks|never đã mang nghĩa phủ định; he → drinks.|g17} soft drinks. When I was a child, he {teached|taught|Quá khứ của teach là taught.|g13} me to swim. Now I swim twice a week {for|to|Chỉ mục đích: to + động từ.|c3} keep fit. It makes me {feeling|feel|make + người + động từ nguyên mẫu.|c3} happy." },
{ id: "h4", lv: "A2", t: "The lost wallet", x: "Yesterday I {have lost|lost|yesterday → quá khứ đơn, không dùng hiện tại hoàn thành.|g13} my wallet on the bus. I {was|was|x|b1} very worried because all my money {were|was|money không đếm được → was.|b3} in it. In the evening, a stranger {phoned|phoned|x|b1} me. He {finded|found|Quá khứ của find là found.|g13} my number on a card inside. We met at the station, and he gave {to me|me|give + người + vật, không có to.|g02} the wallet. I wanted {giving|to give|want + to V.|c3} him some money, but he said no. I {am never forgetting|will never forget|Hứa, dự đoán → will.|g15} his kindness." },
{ id: "h5", lv: "B1", t: "Online shopping", x: "Online shopping has {became|become|has + V3: become.|g12} very popular in recent years. {Although|Although|x|b1} it is convenient, {but|–|Đã có although thì bỏ but.|c5} it creates a lot of waste. Each product {are|is|each + số ít.|g07} wrapped in plastic, and most of it is {throw|thrown|Bị động: is + V3.|g19} away. In addition, many small shops have closed because {of they|they|because + mệnh đề; because of + danh từ.|c5} cannot compete. If people {will buy|buy|Mệnh đề if không dùng will.|c2} more from local shops, both problems will become smaller." },
{ id: "h6", lv: "B1", t: "Why students are tired", x: "Many students do not get enough {sleeps|sleep|sleep không đếm được.|b3}. One reason is that they spend too {many|much|time không đếm được → much.|g06} time on their phones at night. Another reason is homework, {that|which|Sau dấu phẩy dùng which, không dùng that.|g24} often takes several hours. A student {which|who|Chỉ người → who.|g24} sleeps only five hours cannot concentrate {good|well|Bổ nghĩa cho động từ → trạng từ well.|g08} in class. Schools should start {more late|later|Tính từ, trạng từ ngắn: later.|g09}, and parents should encourage their children {go|to go|encourage + người + to V.|c3} to bed earlier." },
{ id: "h7", lv: "B1", t: "Public transport", x: "In my opinion, governments should {to spend|spend|should + động từ nguyên mẫu.|c1} more money on public transport. Buses and trains are {more cheaper|cheaper|Đã có -er thì bỏ more.|g09} than cars, and they produce {fewer|less|pollution không đếm được → less.|g06} pollution. The number of cars in big cities {are|is|The number of → động từ số ít.|g07} rising quickly. {Beside|Besides|besides = ngoài ra; beside = bên cạnh.|c5}, people who {drives|drive|people → số nhiều.|g07} to work often spend an hour in traffic. A good train system would solve {this|these|problems số nhiều → these.|g05} problems." },
{ id: "h8", lv: "B1", t: "A visit to the museum", x: "Last Sunday, while my sister and I {walked|were walking|Hành động đang diễn ra thì có việc khác xen vào.|g13} in the old town, we {were seeing|saw|Việc xen vào → quá khứ đơn.|g13} a new museum. It {opened|had opened|Mở trước lúc chúng tôi thấy → quá khứ hoàn thành.|g14} only two days before. We decided {going|to go|decide + to V.|c3} inside. The most {interested|interesting|Vật gây hứng thú → -ing.|g08} room was full of old toys. My sister said that she {has|had|Tường thuật lùi thì: has → had.|g28} the same doll when she was small. We stayed {until|until|x|b1} it closed." },
{ id: "h9", lv: "B1", t: "Line graph: museum visitors", x: "The line graph {show|shows|Chủ ngữ số ít → shows.|g07} the number of visitors to two museums between 2010 and 2020. Overall, both museums became more popular, {despite|although|Sau nó là một mệnh đề → although.|c5} the History Museum grew more slowly. In 2010, the Science Museum {attracts|attracted|Năm đã qua → quá khứ đơn.|g13} 20,000 visitors. This figure {raised|rose|rise tự tăng; raise cần tân ngữ.|l3} to 60,000 in 2020, which was three times {as high|as high|x|b1} as before. The History Museum saw a {slightly|slight|Trước danh từ → tính từ.|g08} increase {of|in|increase in + thứ tăng lên.|g10} visitors, from 30,000 to 38,000." },
{ id: "h10", lv: "B1", t: "Working from home", x: "Since the pandemic, more companies {allowed|have allowed|since + mốc → hiện tại hoàn thành.|g12} their staff to work from home. {This|This|x|b1} has several {advantage|advantages|several + danh từ số nhiều.|b3}. First, employees save time {who|that|Thay cho vật (time) → that hoặc which.|g24} they used to spend on travel. Second, they can look {for|after|look after = chăm sóc; look for = tìm.|g21} their children more easily. However, some people find {it|it|x|b1} hard to stop working in the evening, and others miss {to talk|talking|miss + V-ing.|c3} to their colleagues. The best solution {might be|might be|x|b1} a mix of both." },
{ id: "h11", lv: "B1+", t: "Should museums be free?", x: "It is often {argue|argued|Bị động: is argued.|g19} that museums should be free for everyone. I agree with this view for two reasons. {The|The|x|b1} first is that art and history belong {for|to|belong to.|g10} the public. If entry {is|were|Giả định không thật ở hiện tại: were… would.|c2} expensive, poorer families would never visit. The second reason is economic: visitors who enter for free {spends|spend|visitors → số nhiều.|g07} more in the shop. {Some critics say|Some critics say|x|b1} museums cannot survive without ticket money, but the evidence {suggest|suggests|evidence không đếm được, số ít.|g07} otherwise. Not only {they attract|do they attract|Not only đứng đầu → đảo ngữ.|c6} more people, but they also receive more gifts." },
{ id: "h12", lv: "B1+", t: "The town that moved", x: "In the north of Sweden, a whole town {is moved|is being moved|Đang diễn ra và bị động → is being moved.|g19} right now. Kiruna {built|was built|Bị động quá khứ.|g19} beside an iron mine more than a century ago. As the mine {has grown|has grown|x|b1} deeper, the ground above it has begun {to crack|to crack|x|b1}. Rather than {close|close|x|b1} the mine, which employs thousands of people, the owners agreed {paying|to pay|agree + to V.|c3} for a new town three kilometres away. The old wooden church, {that|which|Mệnh đề không xác định, sau dấu phẩy → which.|g24} is one of the {more|most|one of the + so sánh nhất.|g09} beautiful in the country, was moved in one piece. {Had|Had|x|b1} they done nothing, the houses {will|would|Câu điều kiện loại 3/hỗn hợp: Had they… would have.|c2} have fallen into the ground." }];
/* Họ từ: từ gốc|nghĩa|động từ|danh từ|tính từ|trạng từ|câu 1 = đáp án|câu 2 = đáp án */
const MR_FAM = `succeed|thành công|succeed|success|successful|successfully|She ___ in passing the exam last year.=succeeded|The show was a great ___.=success
decide|quyết định|decide|decision|decisive|decisively|We must make a ___ today.=decision|He ___ to leave early yesterday.=decided
produce|sản xuất|produce|production, product|productive|productively|I am more ___ in the morning.=productive|Car ___ fell by 10% last year.=production
educate|giáo dục|educate|education|educational|educationally|The museum runs ___ games for children.=educational|Free ___ is a right for every child.=education
compete|cạnh tranh|compete|competition, competitor|competitive|competitively|The job market is very ___.=competitive|She won first prize in a singing ___.=competition
vary|thay đổi, đa dạng|vary|variety, variation|various, varied|variously|The shop sells a wide ___ of fruit.=variety|Prices ___ from city to city.=vary
employ|thuê làm|employ|employment, employer, employee|employed|–|The factory ___ 500 people now.=employs|Many ___ work from home on Fridays.=employees
analyse|phân tích|analyse|analysis, analyst|analytical|analytically|The scientists ___ the data last week.=analysed|This job needs strong ___ skills.=analytical
create|tạo ra|create|creation, creativity|creative|creatively|Games can improve children's ___.=creativity|She is a very ___ designer.=creative
pollute|gây ô nhiễm|pollute|pollution, pollutant|polluted|–|Air ___ is worst in winter.=pollution|Nobody swims in the ___ river.=polluted
grow|tăng, lớn lên|grow|growth, grower|growing|–|Economic ___ slowed last year.=growth|A ___ number of people live alone.=growing
increase|tăng|increase|increase|increasing|increasingly|English is becoming ___ important.=increasingly|There was a sharp ___ in prices.=increase
health|sức khoẻ|–|health|healthy, unhealthy|healthily|Fast food is ___ if you eat it every day.=unhealthy|Smoking damages your ___.=health
care|chăm sóc, cẩn thận|care|care, carer|careful, careless|carefully, carelessly|Please drive ___; the road is wet.=carefully|It was ___ of him to leave the door open.=careless
use|sử dụng|use|use, user, usage|useful, useless|usefully|This map is ___; it is thirty years old.=useless|Water ___ has doubled since 1990.=usage
depend|phụ thuộc|depend|dependence, independence|dependent, independent|independently|Teenagers want to be more ___.=independent|The price ___ on the season.=depends
differ|khác nhau|differ|difference|different|differently|There is a big ___ between the two plans.=difference|The two brothers think very ___.=differently
argue|tranh luận, lập luận|argue|argument|argumentative|arguably|Your essay needs a stronger ___.=argument|This is ___ the best film of the year.=arguably
solve|giải quyết|solve|solution|solvable, unsolved|–|There is no easy ___ to traffic jams.=solution|The problem was ___ in an hour.=solved
invest|đầu tư|invest|investment, investor|–|–|Foreign ___ has created many jobs.=investment|The city should ___ in clean energy.=invest
reduce|giảm|reduce|reduction|reduced|–|We saw a 20% ___ in waste.=reduction|Trees help to ___ the temperature.=reduce
economy|kinh tế|economise|economy, economist, economics|economic, economical|economically|Small cars are more ___ than large ones.=economical|The country is facing an ___ crisis.=economic
environment|môi trường|–|environment, environmentalist|environmental|environmentally|Paper bags are ___ friendly.=environmentally|Factories cause ___ damage.=environmental
necessary|cần thiết|necessitate|necessity|necessary, unnecessary|necessarily|Expensive does not ___ mean better.=necessarily|Clean water is a basic ___.=necessity
possible|có thể|–|possibility|possible, impossible|possibly|It is ___ to finish this in one hour.=impossible|There is a ___ of rain tonight.=possibility
strong|mạnh|strengthen|strength|strong|strongly|I ___ agree with this opinion.=strongly|Exercise will ___ your heart.=strengthen
wide|rộng|widen|width|wide, widespread|widely|English is ___ spoken here.=widely|They plan to ___ the road next year.=widen
danger|nguy hiểm|endanger|danger|dangerous, endangered|dangerously|The tiger is an ___ animal.=endangered|It is ___ to swim here at night.=dangerous
expect|mong đợi|expect|expectation|expected, unexpected|unexpectedly|The film did not meet our ___.=expectations|He arrived ___, and nobody was ready.=unexpectedly
develop|phát triển|develop|development, developer|developed, developing|–|Tourism has helped the ___ of the island.=development|Japan is a ___ country.=developed`.split("\n").map(l => { const [w, vi, v, n, a, d, s1, s2] = l.split("|"); return { w, vi, f: [["Động từ", v], ["Danh từ", n], ["Tính từ", a], ["Trạng từ", d]].filter(x => x[1] !== "–"), s: [s1, s2].map(s => { const i = s.lastIndexOf("="); return [s.slice(0, i), s.slice(i + 1)]; }) }; });
/* Cụm từ mới, thêm vào kho "Cụm từ đi với nhau" (chỉ thêm ở cuối để giữ lịch ôn cũ) */
const MR_COLL = [
["Cụm động từ hay gặp", `give|give up|từ bỏ|My uncle finally managed to ~ up smoking.
put|put off|hoãn lại|Don't ~ off your homework until Sunday night.
find|find out|tìm ra, biết được|I need to ~ out when the train leaves.
run|run out of|hết, cạn|We have to stop before we ~ out of petrol.
get|get on with|hợp với, thân với|Do you ~ on with your new roommate?
bring|bring up|nuôi dạy; nêu ra|It is not easy to ~ up three children alone.
carry|carry out|tiến hành|Scientists will ~ out a new survey in May.
turn|turn down|từ chối; vặn nhỏ|Why did she ~ down such a good job?
set|set up|thành lập|They plan to ~ up a small company together.
keep|keep up with|theo kịp|It is hard to ~ up with new technology.
look|look forward to|mong chờ|I ~ forward to meeting you next week.
cut|cut down on|cắt giảm|You should ~ down on sugar.`],
["Tính cách, con người", `get|get on well with|hoà hợp với|I ~ on well with my older brother.
sense|a good sense of humour|khiếu hài hước|He is popular because he has a good ~ of humour.
lose|lose one's temper|nổi nóng|Our teacher never seems to ~ her temper.
open|open-minded|cởi mở, dễ đón nhận cái mới|You need to be ~ to work with people from other cultures.
hard|hard-working|chăm chỉ|She is the most ~ student in our class.
first|first impression|ấn tượng đầu tiên|My ~ impression of him was completely wrong.
self|self-confident|tự tin|Playing in a band made me more ~.
look|look up to|ngưỡng mộ|Many children ~ up to famous athletes.
hearted|kind-hearted|tốt bụng|My grandmother is a kind-~ woman who helps everyone.
common|have a lot in common|có nhiều điểm chung|We became friends because we have a lot in ~.
word|keep one's word|giữ lời|You can trust him; he always keeps his ~.
make|make friends with|kết bạn với|It is easy to ~ friends with people at the club.`],
["Nói tự nhiên hơn", `honest|to be honest|thật ra thì|To be ~, I'm not very good at cooking.
depends|it depends on|còn tuỳ vào|It ~ on how much free time I have.
mood|be in the mood for|đang muốn, có hứng|I'm not in the ~ for a horror film tonight.
once|once in a while|thỉnh thoảng|We still meet for coffee ~ in a while.
far|as far as I know|theo tôi được biết|As ~ as I know, the museum is free on Sundays.
top|off the top of my head|nghĩ ngay ra thì|Off the ~ of my head, I'd say about fifty.
mind|spring to mind|nảy ra trong đầu|The first place that springs to ~ is Hoi An.
hang|hang out with|đi chơi với|At weekends I usually ~ out with my cousins.
huge|a huge fan of|rất mê|I'm a ~ fan of street food.
say|I'd say that|tôi cho rằng|I'd ~ that people read less than before.
used|get used to|quen dần với|It took me a month to get ~ to the noise.
worth|be worth + V-ing|đáng để|The film is ~ watching twice.`],
["Văn phòng, giao dịch", `attend|attend a meeting|dự họp|All staff must ~ a meeting at nine.
sign|sign a contract|ký hợp đồng|Read everything carefully before you ~ a contract.
place|place an order|đặt hàng|You can ~ an order on our website.
fill|fill in a form|điền đơn|Please ~ in this form and sign it.
in|in advance|trước|You need to book two weeks ~ advance.
out|out of stock|hết hàng|I'm sorry, that model is ~ of stock.
refund|a full refund|hoàn tiền toàn bộ|Customers can ask for a full ~ within 14 days.
charge|in charge of|phụ trách|Who is in ~ of the project?
free|free of charge|miễn phí|Children under six can travel ~ of charge.
on|on behalf of|thay mặt|I am writing ~ behalf of my company.
short|short notice|báo gấp|Thank you for coming at such ~ notice.
due|be due on|đến hạn vào|The report is ~ on Friday.`],
["Cảm xúc và trải nghiệm", `moon|over the moon|vui sướng tột độ|She was over the ~ when she passed the exam.
nerves|get on someone's nerves|làm ai bực mình|That noise is getting on my ~.
miss|miss the chance to|bỏ lỡ cơ hội|Don't ~ the chance to visit the old town.
blue|out of the blue|bất ngờ|He called me out of the ~ after ten years.
burnt|be burnt out|kiệt sức|After six exams in a week, I was completely ~ out.
change|make a change|thay đổi không khí|Let's eat outside tonight; it will ~ a change.
lifetime|a once-in-a-lifetime experience|trải nghiệm có một không hai|Seeing the northern lights was a once-in-a-~ experience.
proud|be proud of|tự hào về|My parents are ~ of my results.
fed|be fed up with|chán ngấy|I'm ~ up with waiting for this bus.
learn|learn from mistakes|rút kinh nghiệm|Everyone should ~ from their mistakes.
step|step out of one's comfort zone|bước ra khỏi vùng an toàn|Living abroad forced me to ~ out of my comfort zone.
day|make someone's day|làm ai vui cả ngày|Your kind message really made my ~.`]];

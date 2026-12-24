/* ===== Cụm từ hay đi với nhau (collocation) cho IELTS: từ cần nhớ | cả cụm | nghĩa | câu có chỗ trống ~ ===== */
const COLL_T = [
["Môi trường", `pose|pose a threat to|đe doạ, là mối nguy cho|Rising sea levels ~ a threat to coastal cities.
raise|raise awareness of|nâng cao nhận thức về|Schools should ~ awareness of climate change.
reduce|reduce carbon emissions|giảm khí thải carbon|Electric buses can ~ carbon emissions in cities.
renewable|renewable energy|năng lượng tái tạo|Denmark gets much of its power from ~ energy.
natural|natural resources|tài nguyên thiên nhiên|Many countries are running out of ~ resources.
take|take action|hành động|Governments must ~ action before it is too late.
endangered|endangered species|loài có nguy cơ tuyệt chủng|The new law protects ~ species.
cause|cause irreversible damage to|gây hư hại không thể phục hồi cho|Mining can ~ irreversible damage to forests.
dispose|dispose of waste|xử lý, vứt bỏ rác thải|Factories must ~ of waste safely.
throw|throw away|vứt đi|People ~ away tonnes of plastic every day.
strike|strike a balance between|giữ cân bằng giữa|We need to ~ a balance between growth and nature.
toxic|toxic chemicals|hoá chất độc hại|The river was polluted by ~ chemicals.`],
["Giáo dục", `acquire|acquire knowledge|tiếp thu kiến thức|Children ~ knowledge through play as well as study.
higher|higher education|giáo dục đại học|More young people now go on to ~ education.
gain|gain experience|tích luỹ kinh nghiệm|Students can ~ experience by doing part-time jobs.
broaden|broaden someone's horizons|mở rộng hiểu biết|Studying abroad can ~ your horizons.
meet|meet a deadline|kịp hạn chót|He worked all night to ~ the deadline.
pay|pay attention to|chú ý tới|It is hard to ~ attention to a boring lecture.
compulsory|compulsory subject|môn bắt buộc|English is a ~ subject in most schools.
drop|drop out of school|bỏ học giữa chừng|Some teenagers ~ out of school to earn money.
academic|academic performance|kết quả học tập|Lack of sleep affects ~ performance.
develop|develop critical thinking skills|phát triển tư duy phản biện|Debates help students ~ critical thinking skills.
learn|learn by heart|học thuộc lòng|We had to ~ long poems by heart.
sit|sit an exam|dự thi|All pupils ~ an exam at the end of the year.`],
["Công việc", `make|make a living|kiếm sống|It is difficult to ~ a living as an artist.
apply|apply for a job|xin việc|Over 200 people decided to ~ for the job.
work|work overtime|làm thêm giờ|Staff are often asked to ~ overtime.
job|job satisfaction|sự hài lòng với công việc|For many people, ~ satisfaction matters more than money.
heavy|heavy workload|khối lượng công việc nặng|Nurses often suffer from a ~ workload.
career|career prospects|triển vọng nghề nghiệp|A second language improves your ~ prospects.
meet|meet the needs of|đáp ứng nhu cầu của|Training should ~ the needs of employers.
earn|earn a high salary|có lương cao|Engineers usually ~ a high salary.
flexible|flexible working hours|giờ làm linh hoạt|Parents value ~ working hours.
work-life|work-life balance|cân bằng công việc và cuộc sống|Long hours destroy people's ~ balance.
run|run a business|điều hành doanh nghiệp|She left her job to ~ her own business.
unemployment|unemployment rate|tỉ lệ thất nghiệp|The ~ rate fell to 4% last year.`],
["Sức khoẻ", `balanced|a balanced diet|chế độ ăn cân bằng|Doctors recommend a ~ diet and regular exercise.
take|take regular exercise|tập thể dục đều đặn|People who ~ regular exercise sleep better.
sedentary|a sedentary lifestyle|lối sống ít vận động|Office workers often have a ~ lifestyle.
put|put on weight|tăng cân|Many students ~ on weight in their first year.
relieve|relieve stress|giảm căng thẳng|Listening to music can help ~ stress.
suffer|suffer from|mắc, chịu đựng (bệnh)|Millions of people ~ from back pain.
health|health care system|hệ thống y tế|An ageing population puts pressure on the ~ care system.
life|life expectancy|tuổi thọ trung bình|Average ~ expectancy has risen in most countries.
mental|mental health|sức khoẻ tinh thần|Social media can damage teenagers' ~ health.
prevent|prevent disease|phòng bệnh|Vaccines ~ disease and save lives.
junk|junk food|đồ ăn vặt không tốt|Advertising ~ food to children should be banned.
take|take responsibility for|chịu trách nhiệm về|Adults should ~ responsibility for their own health.`],
["Công nghệ", `have|have access to|tiếp cận được|Not all children ~ access to the internet.
rely|rely heavily on|phụ thuộc nhiều vào|We ~ heavily on our phones.
cutting-edge|cutting-edge technology|công nghệ tiên tiến nhất|The hospital uses ~ technology.
play|play a vital role in|đóng vai trò thiết yếu trong|Computers ~ a vital role in modern medicine.
keep|keep in touch with|giữ liên lạc với|Video calls help us ~ in touch with family.
personal|personal data|dữ liệu cá nhân|Companies collect our ~ data.
save|save time|tiết kiệm thời gian|Online shopping helps people ~ time.
replace|replace human workers|thay thế lao động con người|Robots may ~ human workers in factories.
technological|technological advances|tiến bộ công nghệ|~ advances have changed the way we work.
spread|spread false information|lan truyền tin sai|Some websites ~ false information.
become|become obsolete|trở nên lỗi thời|Many jobs will ~ obsolete in the future.
invade|invade someone's privacy|xâm phạm quyền riêng tư|Cameras in public places may ~ our privacy.`],
["Thành phố & giao thông", `traffic|traffic congestion|ùn tắc giao thông|A new metro line will ease ~ congestion.
public|public transport|giao thông công cộng|The city should invest in ~ transport.
rush|rush hour|giờ cao điểm|Avoid the city centre during ~ hour.
urban|urban areas|khu vực đô thị|Air quality is worse in ~ areas.
cost|the cost of living|chi phí sinh hoạt|The ~ of living is higher in big cities.
affordable|affordable housing|nhà ở giá phải chăng|There is not enough ~ housing for young families.
means|means of transport|phương tiện đi lại|Bicycles are a cheap ~ of transport.
standard|standard of living|mức sống|Their ~ of living has improved.
move|move to the city|chuyển lên thành phố|Many young people ~ to the city to find work.
green|green spaces|không gian xanh|Residents need more ~ spaces.
heavy|heavy traffic|giao thông đông đúc|I was late because of ~ traffic.
commit|commit a crime|phạm tội|People who ~ a crime should be punished fairly.`],
["Xã hội & chính phủ", `tackle|tackle a problem|giải quyết một vấn đề|The government has promised to ~ the problem of poverty.
impose|impose a tax on|đánh thuế|Some countries ~ a tax on sugary drinks.
ageing|an ageing population|dân số già hoá|Japan has an ~ population.
allocate|allocate money to|phân bổ tiền cho|The council should ~ more money to schools.
enforce|enforce the law|thực thi pháp luật|It is the job of the police to ~ the law.
widen|widen the gap between|nới rộng khoảng cách giữa|This policy may ~ the gap between rich and poor.
equal|equal opportunities|cơ hội bình đẳng|Everyone deserves ~ opportunities.
bridge|bridge the gap between|thu hẹp khoảng cách giữa|Education can ~ the gap between rich and poor.
bring|bring about change|tạo ra thay đổi|Young people can ~ about change.
basic|basic needs|nhu cầu cơ bản|Many families cannot meet their ~ needs.
public|public services|dịch vụ công|Taxes pay for ~ services.
address|address an issue|xử lý một vấn đề|Leaders must ~ the issue of housing.`],
["Gia đình & đời sống", `bring|bring up children|nuôi dạy con|It is expensive to ~ up children in the city.
spend|spend quality time with|dành thời gian chất lượng với|Parents should ~ quality time with their children.
do|do the housework|làm việc nhà|In many homes, men and women ~ the housework together.
close|close relationship|mối quan hệ thân thiết|She has a ~ relationship with her sister.
set|set a good example|làm gương tốt|Parents should ~ a good example for their children.
extended|extended family|đại gia đình|He grew up in an ~ family with his grandparents.
peer|peer pressure|áp lực bạn bè|Teenagers often start smoking because of ~ pressure.
follow|follow a tradition|theo truyền thống|Young couples no longer ~ this tradition.
generation|generation gap|khoảng cách thế hệ|The ~ gap can cause arguments at home.
make|make a decision|đưa ra quyết định|Children should learn to ~ a decision on their own.
take|take care of|chăm sóc|Who will ~ care of elderly parents?
lead|lead a healthy life|sống lành mạnh|It is possible to ~ a healthy life on a small budget.`],
["Kinh tế & tiêu dùng", `boost|boost the economy|thúc đẩy nền kinh tế|Tourism can ~ the local economy.
economic|economic growth|tăng trưởng kinh tế|Rapid ~ growth brings problems as well as benefits.
create|create jobs|tạo việc làm|New factories ~ jobs for local people.
afford|afford to do something|đủ tiền làm gì|Many people cannot ~ to buy a house.
consumer|consumer goods|hàng tiêu dùng|Advertising increases demand for ~ goods.
make|make a profit|có lãi|Companies need to ~ a profit.
generate|generate income|tạo ra thu nhập|Hotels ~ income for the region.
launch|launch a product|tung ra sản phẩm|The firm will ~ a new product in May.
value|value for money|đáng đồng tiền|This restaurant offers good ~ for money.
get|get into debt|mắc nợ|Credit cards make it easy to ~ into debt.
meet|meet demand|đáp ứng nhu cầu (hàng)|Farmers cannot ~ demand for organic food.
high|a high price|giá cao|Customers will pay a ~ price for quality.`],
["Du lịch & văn hoá", `tourist|tourist attraction|điểm thu hút du khách|The old bridge is a popular ~ attraction.
preserve|preserve cultural heritage|bảo tồn di sản văn hoá|Museums help ~ cultural heritage.
local|local community|cộng đồng địa phương|Tourism should benefit the ~ community.
experience|experience a different culture|trải nghiệm nền văn hoá khác|Travel lets people ~ a different culture.
peak|peak season|mùa cao điểm|Hotels are full in the ~ season.
culture|culture shock|sốc văn hoá|Many students suffer from ~ shock at first.
attract|attract visitors|thu hút du khách|The festival will ~ thousands of visitors.
historic|historic buildings|toà nhà lịch sử|It is expensive to repair ~ buildings.
off|off the beaten track|nơi ít người biết tới|We prefer places that are ~ the beaten track.
lose|lose one's identity|đánh mất bản sắc|Small towns may ~ their identity.
go|go sightseeing|đi tham quan|On the first day we decided to ~ sightseeing.
mass|mass tourism|du lịch đại trà|~ tourism can damage the environment.`],
["Task 1: tả số liệu", `account|account for|chiếm (tỉ lệ)|Cars ~ for 60% of all journeys.
reach|reach a peak of|đạt đỉnh ở mức|Sales were expected to ~ a peak of 500 units in May.
remain|remain stable|giữ ổn định|Prices are likely to ~ stable until 2030.
sharp|a sharp increase in|tăng mạnh về|There was a ~ increase in the number of visitors.
steady|a steady decline in|giảm đều về|The graph shows a ~ decline in coal use.
twice|twice as many as|nhiều gấp đôi|There were ~ as many women as men.
vast|the vast majority of|đại đa số|The ~ majority of students live at home.
slight|a slight fall in|giảm nhẹ về|There was a ~ fall in rent in 2012.
followed|followed by|tiếp theo là|Rice was the most popular food, ~ by noodles.
compared|compared with|so với|Men worked 40 hours, ~ with 35 hours for women.
significant|a significant difference between|khác biệt đáng kể giữa|There is a ~ difference between the two cities.
respectively|respectively|lần lượt là|France and Italy received 80 and 55 million visitors, ~.`],
["Task 2: lập luận", `play|play an important role in|đóng vai trò quan trọng trong|Parents ~ an important role in education.
have|have a negative impact on|có ảnh hưởng xấu tới|Long working hours ~ a negative impact on health.
outweigh|outweigh the disadvantages|nhiều hơn mặt hại|I believe the benefits ~ the disadvantages.
great|to a great extent|ở mức độ lớn|I agree with this view to a ~ extent.
widely|it is widely believed that|nhiều người tin rằng|It is ~ believed that exams cause stress.
draw|draw a conclusion|rút ra kết luận|It is too early to ~ a conclusion.
root|the root cause of|nguyên nhân gốc rễ của|Poverty is the ~ cause of many crimes.
viable|a viable solution|giải pháp khả thi|Building more roads is not a ~ solution.
long|in the long term|về lâu dài|In the ~ term, prevention is cheaper than cure.
take|take into account|tính đến, cân nhắc|Planners must ~ into account the needs of residents.
lead|lead to|dẫn tới|Too much sugar can ~ to serious illness.
hold|hold the view that|giữ quan điểm rằng|Some people ~ the view that art is a waste of money.`]
];
/* ===== Nối câu (sentence combining): p = các câu ngắn, c = từ phải dùng, ok = các đáp án chấp nhận, vi = vì sao nối như vậy ===== */
const COMB = [
{ p: ["The city is polluted.", "Many people still want to live there."], c: "although", ok: ["Although the city is polluted, many people still want to live there.", "Many people still want to live there although the city is polluted.", "Many people still want to live in the city although it is polluted."], vi: "Although đứng đầu vế trái ngược. Đã có although thì không thêm but.", l: "c5" },
{ p: ["Online courses are cheap.", "They are popular with students."], c: "because", ok: ["Online courses are popular with students because they are cheap.", "Because online courses are cheap, they are popular with students.", "Because they are cheap, online courses are popular with students."], vi: "Because + nguyên nhân. Không dùng so ở vế sau.", l: "c5" },
{ p: ["Some students work part-time.", "They have less time to study."], c: "who", ok: ["Students who work part-time have less time to study.", "Some students who work part-time have less time to study."], vi: "who thay cho students, nên bỏ they.", l: "g24" },
{ p: ["The government built a new bridge.", "It connects the two districts."], c: "which", ok: ["The government built a new bridge which connects the two districts.", "The government built a new bridge, which connects the two districts.", "The new bridge which the government built connects the two districts."], vi: "which thay cho a new bridge, nên bỏ it.", l: "g24" },
{ p: ["Sales rose in 2010.", "Profits fell in 2010."], c: "while", ok: ["Sales rose in 2010, while profits fell.", "While sales rose in 2010, profits fell.", "Sales rose while profits fell in 2010.", "While sales rose, profits fell in 2010.", "In 2010, sales rose while profits fell.", "In 2010 sales rose, while profits fell."], vi: "while đặt hai số liệu trái chiều cạnh nhau, rất hợp cho Task 1. in 2010 chỉ cần nói một lần.", l: "l7" },
{ p: ["The number of cars increased.", "This caused more traffic jams."], c: "causing", ok: ["The number of cars increased, causing more traffic jams.", "The number of cars increased causing more traffic jams."], vi: "V-ing sau dấu phẩy nêu kết quả của cả vế trước.", l: "g25" },
{ p: ["Coal use fell to 20%.", "Gas use rose to 45%."], c: "whereas", ok: ["Coal use fell to 20%, whereas gas use rose to 45%.", "Whereas coal use fell to 20%, gas use rose to 45%."], vi: "whereas = trong khi đó, dùng để đối chiếu hai đối tượng.", l: "l7" },
{ p: ["Children watch too much television.", "Their eyesight may suffer."], c: "if", ok: ["If children watch too much television, their eyesight may suffer.", "Children's eyesight may suffer if they watch too much television.", "Their eyesight may suffer if children watch too much television."], vi: "If + điều kiện, có dấu phẩy khi If đứng đầu.", l: "c2" },
{ p: ["The museum was opened in 1990.", "It attracts a million visitors a year."], c: "opened (bỏ which was)", ok: ["The museum, opened in 1990, attracts a million visitors a year.", "Opened in 1990, the museum attracts a million visitors a year.", "The museum opened in 1990 attracts a million visitors a year."], vi: "Rút gọn which was opened thành opened.", l: "g25" },
{ p: ["People live longer.", "Health care is better."], c: "due to", ok: ["People live longer due to better health care.", "Due to better health care, people live longer."], vi: "due to đi với cụm danh từ, nên is better phải đổi thành better health care.", l: "g33" },
{ p: ["Smoking is dangerous.", "Many teenagers smoke."], c: "despite", ok: ["Despite the dangers of smoking, many teenagers smoke.", "Many teenagers smoke despite the dangers.", "Many teenagers smoke despite the danger.", "Despite the danger of smoking, many teenagers smoke.", "Despite the dangers, many teenagers smoke.", "Many teenagers smoke despite the fact that it is dangerous.", "Despite the fact that smoking is dangerous, many teenagers smoke.", "Despite being dangerous, smoking is common among teenagers."], vi: "despite + cụm danh từ hoặc V-ing, không đi thẳng với cả câu.", l: "c5" },
{ p: ["Fast food is not healthy.", "It is not cheap either."], c: "neither … nor", ok: ["Fast food is neither healthy nor cheap."], vi: "neither A nor B, A và B cùng từ loại. Đã có neither thì bỏ not.", l: "g31" },
{ p: ["Exercise improves physical health.", "It also improves mental health."], c: "not only … but also", ok: ["Exercise improves not only physical health but also mental health.", "Exercise not only improves physical health but also improves mental health.", "Exercise improves not only physical but also mental health."], vi: "Hai phần sau not only và but also phải cùng kiểu (song song).", l: "g31" },
{ p: ["The water is heated.", "Then it is passed through a filter."], c: "after", ok: ["After the water is heated, it is passed through a filter.", "After being heated, the water is passed through a filter.", "The water is passed through a filter after it is heated.", "The water is passed through a filter after being heated.", "After it is heated, the water is passed through a filter."], vi: "Tả quy trình: After + bước trước, rồi tới bước sau, đều ở bị động.", l: "l8" },
{ p: ["The figure was 10% in 2000.", "The figure was 25% in 2020."], c: "from … to", ok: ["The figure rose from 10% in 2000 to 25% in 2020.", "The figure increased from 10% in 2000 to 25% in 2020.", "The figure grew from 10% in 2000 to 25% in 2020.", "The figure went up from 10% in 2000 to 25% in 2020.", "The figure climbed from 10% in 2000 to 25% in 2020."], vi: "Gộp hai con số thành một câu xu hướng: động từ tăng + from … to ….", l: "l4" },
{ p: ["Young people move to cities.", "They want to find better jobs."], c: "to (chỉ mục đích)", ok: ["Young people move to cities to find better jobs.", "Young people move to cities in order to find better jobs.", "To find better jobs, young people move to cities."], vi: "to V nói mục đích, gọn hơn because they want to.", l: "c3" },
{ p: ["Tourism creates jobs.", "Tourism damages the environment."], c: "but", ok: ["Tourism creates jobs but damages the environment.", "Tourism creates jobs, but it damages the environment.", "Tourism creates jobs but it damages the environment.", "Tourism creates jobs, but damages the environment."], vi: "Chủ ngữ giống nhau thì nói một lần, hoặc thay bằng it.", l: "b5" },
{ p: ["Fewer people read newspapers.", "Many newspapers have closed."], c: "therefore", ok: ["Fewer people read newspapers; therefore, many newspapers have closed.", "Fewer people read newspapers. Therefore, many newspapers have closed.", "Fewer people read newspapers, and therefore many newspapers have closed."], vi: "therefore không nối được hai câu bằng dấu phẩy: cần dấu chấm, dấu chấm phẩy hoặc and.", l: "c5" },
{ p: ["Some parents are very busy.", "Their children often feel lonely."], c: "whose", ok: ["Children whose parents are very busy often feel lonely.", "The children whose parents are very busy often feel lonely."], vi: "whose = của những đứa trẻ đó. Đưa children lên đầu làm chủ ngữ.", l: "g24" },
{ p: ["Prices rose.", "People bought less."], c: "as", ok: ["As prices rose, people bought less.", "People bought less as prices rose."], vi: "as = khi, cùng lúc: hai xu hướng đi cùng nhau.", l: "c5" },
{ p: ["The school is small.", "It has excellent results."], c: "in spite of", ok: ["In spite of its small size, the school has excellent results.", "The school has excellent results in spite of its small size.", "In spite of being small, the school has excellent results.", "The school has excellent results in spite of being small."], vi: "in spite of + danh từ / V-ing: is small → its small size.", l: "c5" },
{ p: ["We should protect forests.", "Otherwise many animals will lose their homes."], c: "unless", ok: ["Unless we protect forests, many animals will lose their homes.", "Many animals will lose their homes unless we protect forests."], vi: "unless = if … not, nên vế sau unless không có not.", l: "c2" },
{ p: ["In 2005 most people used the bus.", "The bus was the cheapest option."], c: "which", ok: ["In 2005 most people used the bus, which was the cheapest option.", "In 2005, most people used the bus, which was the cheapest option."], vi: "Dấu phẩy + which để thêm thông tin về the bus.", l: "g24" },
{ p: ["The internet makes information easy to find.", "This is its greatest benefit."], c: "The greatest benefit of the internet is that", ok: ["The greatest benefit of the internet is that it makes information easy to find."], vi: "is that + cả câu: cách nêu luận điểm mạnh đầu đoạn.", l: "c4" }
];

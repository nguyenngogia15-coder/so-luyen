/* ===== Bản đồ đọc cho 8 bài trong kho, theo hướng Linearthinking (rút gọn câu → nối câu → ý chính → so với câu hỏi).
   Nội dung tự soạn cho bài đọc của web này. Mỗi dòng: khung câu (cắt từ câu gốc, ngăn bằng " / ") | quan hệ với câu trước (đầu tiên là hợp nhất, sau dấu "," là chấp nhận được) | nghĩa gọn
   D nói rõ hơn · V ví dụ · R lý do · K kết quả · C trái chiều · A thêm ý ngang hàng.  m = [ý chính, nghĩa, ý quá hẹp, ý sai] ===== */
const LN = {
rb1: [
{ s: `the centre of a large city / can be / warmer than the countryside||Trung tâm thành phố có thể nóng hơn vùng quê
Scientists call this / the urban heat island effect|D|Gọi là đảo nhiệt đô thị
It is not caused mainly by the weather / but by the way cities are built|R,D,C|Nguyên nhân là cách xây thành phố, không phải thời tiết
Roads, car parks and dark roofs / absorb sunlight / slowly give the heat back|R,V,D|Đường, bãi xe, mái tối màu hút nắng rồi nhả nhiệt`, m: ["Why cities are hotter than the countryside", "Vì sao thành phố nóng hơn vùng quê", "How roofs take in sunlight", "How the weather makes cities hot"] },
{ s: `Other features of city life / make the problem worse||Những thứ khác trong thành phố làm nóng thêm
Tall buildings / block the wind / trap warm air|V,D,R|Nhà cao chắn gió, giữ khí nóng
Cars, factories and air conditioners / release heat|A,V|Xe, nhà máy, máy lạnh toả nhiệt
Air conditioning is a particular difficulty / it pushes hot air into the street|D,V|Máy lạnh đẩy hơi nóng ra đường`, m: ["Things in city life that add to the heat", "Những thứ trong thành phố làm nóng thêm", "The harm done by air conditioning", "Ways to make city air cleaner"] },
{ s: `The effects / are serious||Hậu quả nghiêm trọng
High night-time temperatures / prevent the body from recovering|V,D|Đêm nóng khiến cơ thể không hồi lại được
Energy use / rises|A,V|Tốn điện hơn
In poorer districts / residents may suffer most|A,D|Khu nghèo chịu nặng nhất`, m: ["The harm that city heat does to people", "Tác hại của nóng đô thị với con người", "Why old people sleep badly", "How cities have reduced their energy use"] },
{ s: `Trees / are among the cheapest answers||Cây là một cách giải quyết rẻ
They provide shade / they also cool the air|R,D|Vì cho bóng mát và làm mát không khí
However / a newly planted tree needs years to grow / many young trees in cities die|C|Nhưng cây mới lâu lớn và hay chết
caring for the trees a city already has / is as important as planting new ones|K|Nên chăm cây cũ quan trọng như trồng mới`, m: ["Trees help, but old ones need care too", "Cây giúp làm mát, nhưng phải chăm cả cây đang có", "Why young trees die in cities", "New trees solve the problem quickly"] },
{ s: `Roofs / offer another chance||Mái nhà là một cách nữa
A roof painted white / reflects much of the sunlight|V,D|Mái trắng phản lại nắng
Green roofs / are more expensive / they hold rainwater and provide a home for insects and birds|C,A,V|Mái cây đắt hơn nhưng giữ nước, có chỗ cho côn trùng và chim
Some cities / require new large buildings to have one or the other|K,D|Vài thành phố bắt nhà lớn mới phải có một trong hai`, m: ["Two kinds of roof that can cool a city", "Hai kiểu mái giúp làm mát thành phố", "The high price of green roofs", "Why dark roofs are still popular"] }],
rb2: [
{ s: `Tea is so closely linked with Britain / that many people forget how recently it arrived||Trà gắn với Anh tới mức người ta quên nó mới tới gần đây
The Chinese had been drinking it / before the first cups were sold in London|D,R|Người Trung Quốc uống từ lâu trước khi London bán
The coffee houses of the capital / offered tea as an unusual foreign drink|D|Quán cà phê bán trà như đồ uống lạ`, m: ["Tea came to Britain late, as something strange", "Trà tới Anh muộn và lúc đầu là thứ lạ", "Tea used as a medicine", "Britain gave tea to the rest of the world"] },
{ s: `only the rich / could afford it||Lúc đầu chỉ nhà giàu mua nổi
Tea came by ship from China / the government placed a heavy tax on it|R|Vì chở xa và thuế nặng
Families / kept their tea in locked boxes|K,V,D|Nên trà bị khoá trong hộp
Used leaves / were sometimes dried and sold again|A,D,K,V|Bã trà được phơi bán lại`, m: ["Tea was a costly luxury at first", "Lúc đầu trà là hàng xa xỉ", "Who kept the key to the tea box", "Tea was cheap because of low taxes"] },
{ s: `High taxes had another result / smuggling||Thuế cao còn sinh ra buôn lậu
large quantities of tea / were entering Britain secretly|D,V|Rất nhiều trà vào lậu
Smuggled tea was cheaper / but buyers could not be sure what was in it|D,A,C|Trà lậu rẻ nhưng không rõ trong có gì`, m: ["Taxes led to smuggled and impure tea", "Thuế cao sinh ra trà lậu và trà trộn", "Leaves of other plants in tea", "The government ended smuggling with police"] },
{ s: `Everything changed in 1784 / the government cut the tax||1784 giảm thuế, mọi thứ đổi
Smuggling stopped being profitable / legal sales rose|K|Buôn lậu hết lời, trà hợp pháp bán chạy
tea had become the everyday drink of ordinary workers|K,D|Trà thành đồ uống hằng ngày của công nhân
Factory owners approved / tea, unlike beer, kept their workers awake and sober|A,D|Chủ xưởng ủng hộ vì công nhân tỉnh táo`, m: ["A tax cut made tea a drink for everyone", "Giảm thuế khiến trà thành đồ uống của mọi người", "Why factory owners disliked beer", "Workers stopped drinking tea after 1784"] },
{ s: `the British / began to grow tea in India and later in Ceylon||Anh tự trồng trà ở Ấn Độ và Ceylon
Fast sailing ships / raced to bring the new season's tea to London|A,D|Tàu buồm nhanh đua chở trà
The arrival of steamships and the opening of the Suez Canal / ended the age of the clippers / but by then the British habit of drinking tea was firmly established|C,K,D|Tàu hơi nước chấm dứt tàu buồm, nhưng thói quen uống trà đã vững`, m: ["Britain found new sources and faster transport for tea", "Anh có nguồn trà mới và cách chở nhanh hơn", "Newspaper reports about ship races", "Britain depended on China more than ever"] }],
rb3: [
{ s: `Hermann Ebbinghaus / carried out one of the most patient experiments / he did it on himself||Ebbinghaus làm một thí nghiệm rất kiên nhẫn trên chính mình
He learned long lists of meaningless syllables / then tested how much he could recall|D|Học các âm vô nghĩa rồi thử xem nhớ bao nhiêu
the syllables had no meaning / they could not be connected with anything he already knew|R|Vì vô nghĩa nên không dính với kiến thức cũ`, m: ["How Ebbinghaus studied his own memory", "Ebbinghaus nghiên cứu trí nhớ của mình thế nào", "The meaning of 'WID' and 'ZOF'", "Why experiments on oneself fail"] },
{ s: `The pattern he found / is now called the forgetting curve||Quy luật tìm được gọi là đường quên
Memory falls steeply in the first hours / then more slowly|D|Quên nhanh lúc đầu rồi chậm lại
Ebbinghaus also noticed something more encouraging|A,C|Ông còn thấy một điều đáng mừng
he spread his repetitions over several days / he needed far fewer of them|D|Rải ra nhiều ngày thì cần ít lần hơn
This spacing effect / has since been confirmed in hundreds of studies|D,A|Hiệu ứng này đã được xác nhận nhiều lần`, m: ["We forget fast, but spacing helps", "Ta quên nhanh, nhưng giãn cách giúp nhớ", "Surgical skills and foreign words", "Studying in one long session works best"] },
{ s: `Spacing / is not the only technique that works||Giãn cách không phải cách duy nhất
Roediger and Jeffrey Karpicke / asked students to read short texts|V,D|Hai nhà nghiên cứu cho sinh viên đọc bài ngắn
Some then read the texts again / others tried to write down what they remembered|D|Nhóm đọc lại, nhóm tự nhớ viết ra
those who had reread the texts / did slightly better|D,K|Sau 5 phút nhóm đọc lại nhỉnh hơn
the result was reversed / the students who had tested themselves remembered considerably more|C|Một tuần sau thì ngược lại
The effort of pulling information out of memory / makes it easier to find next time|R,K|Vì cố nhớ ra khiến lần sau dễ nhớ`, m: ["Testing yourself makes memory last", "Tự kiểm tra giúp nhớ lâu", "What happened after five minutes", "Rereading is better in the long run"] },
{ s: `why do so few students use them||Vì sao ít người dùng?
The answer lies partly in how learning feels|R,D|Vì cảm giác khi học
Rereading a chapter is smooth and comfortable / the growing familiarity of the words is easily mistaken for knowledge|D,V,R|Đọc lại dễ chịu, thấy quen nên tưởng đã biết
Testing oneself / is uncomfortable / it reveals gaps|C|Tự kiểm tra khó chịu vì lộ lỗ hổng
the students who had only reread the material / were actually more confident|V|Nhóm đọc lại còn tự tin hơn
Robert Bjork / uses the phrase 'desirable difficulties'|D,A|Bjork gọi là "khó khăn đáng có"`, m: ["Good methods are avoided because they feel hard", "Cách học tốt bị né vì thấy khó chịu", "A phrase invented by Robert Bjork", "Students know which method is best"] },
{ s: `None of this means / that every difficulty is useful||Không phải khó nào cũng có ích
A text full of unknown words, or a test so hard that nothing can be recalled / wastes time|V,R|Bài quá khó thì chỉ phí giờ
memory is not the same as understanding|A|Nhớ không phải là hiểu
study in short sessions / close the book and try to recall / do not trust the feeling that you already know something|K,D|Lời khuyên: học ngắn, tự nhớ lại, đừng tin cảm giác`, m: ["Limits of these methods, and practical advice", "Giới hạn của các cách này và lời khuyên", "Texts with too many unknown words", "The harder the study, the better"] }],
rb4: [
{ s: `the age of a tree / can be found by counting the rings||Đếm vòng thì biết tuổi cây
Each year / a tree adds a layer of pale, fast-growing wood in spring and a thinner layer of dark wood|D,R|Mỗi năm thêm một lớp nhạt và một lớp sẫm
Together / they form one ring|D,K|Hai lớp thành một vòng
the rings are also a diary of the conditions / this diary can be used to date objects made of wood|A,C|Vòng cây còn là nhật ký khí hậu, dùng để định tuổi đồ gỗ`, m: ["Tree rings record more than a tree's age", "Vòng cây cho biết nhiều hơn tuổi cây", "The colour of wood in spring", "Tree rings cannot tell us about the past"] },
{ s: `The method / was developed / by Andrew Ellicott Douglass||Douglass phát triển phương pháp
he wanted to know whether changes in the activity of the sun affected the Earth's climate|D,R|Ông muốn biết mặt trời có ảnh hưởng khí hậu không
No weather records there went back far enough / so he turned to trees|R,K,D|Không có số liệu cũ nên dùng cây
a wet year produces a wide ring / a drought produces a narrow one / the same sequence of wide and narrow rings appeared in trees many kilometres apart|D,K|Năm ướt vòng rộng, năm hạn vòng hẹp, cây ở xa nhau vẫn giống`, m: ["An astronomer discovers matching ring patterns", "Một nhà thiên văn tìm ra kiểu vòng trùng nhau", "The lack of old weather records", "A botanist's lifelong study of forests"] },
{ s: `This discovery / made it possible to go further back than the life of any single tree||Nhờ đó đi xa hơn tuổi một cây
the outer rings of an old beam match the inner rings of a living tree / the two sequences can be joined|D,R|Ghép vòng của xà cũ với cây sống
Douglass had built a continuous record / long enough to give exact dates to the ruins|K,V|1929 có chuỗi đủ dài để định tuổi phế tích`, m: ["Joining ring records to date ancient places", "Nối các chuỗi vòng để định tuổi nơi cổ xưa", "How old beams were cut", "Archaeologists dated the villages without trees"] },
{ s: `The technique / has since been applied far beyond archaeology||Phương pháp được dùng rộng hơn khảo cổ
Art historians / use it to examine paintings on wooden panels|V|Xem tranh vẽ trên gỗ
Climate scientists / use the rings to reconstruct rainfall and temperature|A,V|Dựng lại mưa và nhiệt độ xưa
Tree rings / have even been used to correct radiocarbon dating|A,V|Hiệu chỉnh cách đo carbon`, m: ["The many uses of tree-ring dating", "Nhiều ứng dụng của cách định tuổi này", "How to recognise a false painting", "Why archaeologists stopped using rings"] },
{ s: `There are, however, limits||Nhưng có giới hạn
In tropical forests / many trees form no clear rings|V,R|Cây nhiệt đới không có vòng rõ
A date also refers to the growth of the tree, not to the use of the wood|A,V|Ngày là của cây, không phải lúc dùng gỗ
a sequence is reliable only within a region that shares the same climate|A,V|Mỗi chuỗi chỉ đúng trong một vùng khí hậu`, m: ["Three limits of the method", "Ba giới hạn của phương pháp", "Oak trees in Irish bogs", "The method works everywhere in the world"] }],
rb5: [
{ s: `The dome of the Pantheon / was completed around 1,900 years ago / is still the largest dome||Mái Pantheon 1.900 năm vẫn lớn nhất loại của nó
Roman harbour walls / have stood in sea water for two thousand years|A,V|Tường cảng đứng trong nước biển 2.000 năm
Modern concrete / is often designed to last between fifty and a hundred years|C|Bê tông hiện đại chỉ 50–100 năm
engineers have wondered / what the Romans knew that we do not|K,D|Nên kỹ sư tự hỏi người La Mã biết gì`, m: ["Roman concrete lasts far longer than ours", "Bê tông La Mã bền hơn hẳn bê tông nay", "The size of the Pantheon's dome", "Modern concrete is stronger in the sea"] },
{ s: `Part of the answer / has been clear for centuries||Một phần câu trả lời đã rõ từ lâu
Builders / mixed lime with volcanic ash|D|Trộn vôi với tro núi lửa
The ash reacts chemically with the lime / to form a strong material that sets even under water|K,R,D|Hai thứ phản ứng thành vật liệu cứng cả dưới nước
The Romans / exported this ash all over the Mediterranean|D,A,K|Họ chở tro đi khắp nơi`, m: ["Volcanic ash was a key ingredient", "Tro núi lửa là thành phần then chốt", "Trade around the Bay of Naples", "The recipe was lost for ever"] },
{ s: `Sea water / seems to have helped the Roman kind||Nước biển lại giúp bê tông La Mã
sea water passing through the concrete / had dissolved some of the ash / allowed new minerals to grow in the gaps|R,D|Nước biển hoà tan tro, khoáng mới mọc
These interlocking crystals / appear to have made the material stronger|K|Tinh thể khiến nó chắc hơn`, m: ["Sea water made Roman concrete stronger", "Nước biển làm bê tông La Mã chắc hơn", "Drilling samples from old harbours", "Sea water slowly destroyed Roman harbours"] },
{ s: `A study published in 2023 / suggested a further explanation||Nghiên cứu 2023 thêm một lời giải thích
Roman concrete contains small white lumps of lime / which had usually been dismissed as evidence of careless mixing|D|Các cục vôi trắng từng bị coi là trộn ẩu
The researchers argued instead / that the lumps resulted from mixing the ingredients at high temperatures / they give the concrete the ability to repair itself|C|Thật ra do trộn nóng, giúp bê tông tự vá
a crack forms and water enters / the lime dissolves and then hardens again|D,R|Nứt, nước vào, vôi tan rồi cứng lại
the team made new concrete by the same method / the cracks had closed|V,D,A|Làm thử: vết nứt tự kín`, m: ["Lime lumps let the concrete heal itself", "Cục vôi giúp bê tông tự vá", "An experiment that lasted two weeks", "The lumps prove that builders were careless"] },
{ s: `It would be wrong to conclude / that we should simply copy the Romans||Không nên chép y nguyên người La Mã
Their concrete gained strength slowly / without steel it could not be used for a long bridge or a tall tower|R|Vì cứng chậm, không làm được cầu dài tháp cao
The buildings we admire / are also the ones that survived|A,R|Ta chỉ thấy những cái còn sót lại
What makes the research important / is the environment|C,D,A|Điều quan trọng là môi trường
Producing cement is responsible for around eight per cent of the world's carbon dioxide emissions / concrete that lasted even twice as long would not have to be replaced so often|R|Vì xi măng thải nhiều CO₂, bền hơn thì đỡ thay`, m: ["Not a model to copy, but useful for the environment", "Không nên chép y, nhưng có ích cho môi trường", "Why tall towers need steel", "We should build exactly as the Romans did"] }],
rb6: [
{ s: `A placebo / is a treatment with no active ingredient||Giả dược là cách chữa không có hoạt chất
such treatments can make patients feel better / has been known for centuries / few doctors regarded the fact as anything more than a curiosity|D,C|Biết từ lâu nhưng ít bác sĩ coi trọng
The turning point is often said to have been a paper of 1955 / Henry Beecher claimed that about a third of patients were satisfactorily relieved by a placebo|C,D,K|Bước ngoặt là bài báo 1955 của Beecher`, m: ["What placebos are and when doctors took notice", "Giả dược là gì và khi nào được chú ý", "Surgery in which nothing is done", "Doctors have always respected placebos"] },
{ s: `Beecher's paper / helped to establish the placebo-controlled trial||Bài báo giúp hình thành thử nghiệm có giả dược
Its central figure / has not aged well|C|Nhưng con số chính nay không còn đáng tin
many of the patients in the studies he reviewed / would have improved anyway|R|Vì nhiều người đằng nào cũng khỏi
Most illnesses come and go / some improvement is likely whatever is done|R,D|Bệnh lên xuống, tự đỡ là thường
one must compare it / with no treatment at all|K|Nên phải so với nhóm không chữa gì`, m: ["Beecher's paper mattered, but its figure was wrong", "Bài của Beecher quan trọng nhưng con số không chuẩn", "Why people visit a doctor", "Later studies confirmed Beecher's figure"] },
{ s: `the results / have been mixed but revealing||Kết quả lẫn lộn nhưng đáng chú ý
Placebos / have little influence on conditions that can be measured objectively|D,V|Ít tác dụng với thứ đo được
Their effects are clearest / where the patient's own experience is the thing being treated|C,D|Rõ nhất ở thứ do bệnh nhân cảm nhận
In the case of pain / something physical is taking place|V,D|Với đau, có thay đổi thật trong cơ thể
a drug that blocks the body's natural painkillers / the relief produced by a placebo is reduced|R,D,V|Vì chặn chất giảm đau tự nhiên thì tác dụng giảm`, m: ["What placebos can and cannot affect", "Giả dược tác động được gì và không được gì", "Measuring the size of a tumour", "Placebos can cure any disease"] },
{ s: `The details of the treatment / matter too||Chi tiết cách chữa cũng quan trọng
Injections / work better than pills / a pill believed to be expensive better than one thought to be cheap|V,D|Tiêm hơn uống, thuốc tưởng đắt hơn thuốc rẻ
The manner of the person providing the treatment / may be the most important factor|A,D|Thái độ người chữa có thể quan trọng nhất
negative expectations can do harm|C|Ngược lại, lo sợ có thể gây hại`, m: ["How treatment is given changes its effect", "Cách chữa làm thay đổi tác dụng", "Side effects of sugar pills", "Cheap pills work as well as expensive ones"] },
{ s: `doctors have been reluctant to prescribe placebos / doing so appeared to require deception||Bác sĩ ngại dùng vì tưởng phải nói dối
a team led by Ted Kaptchuk / tested this assumption|K,C,D|Nhóm Kaptchuk kiểm tra điều đó
Patients with irritable bowel syndrome / were told that they contained no medicine|D|Bệnh nhân được nói rõ thuốc không có gì
they reported significantly greater improvement|C|Vậy mà vẫn đỡ hơn
The trial was small and lasted only three weeks / sceptics have questioned what exactly was being measured|C|Nhưng thử nghiệm nhỏ, còn bị nghi ngờ
It nevertheless raised the possibility / that the ritual of treatment has some value of its own|C,K|Dù vậy gợi ra: nghi thức chữa bệnh có giá trị riêng`, m: ["Placebos may work even without lying", "Giả dược có thể có tác dụng dù không nói dối", "A bottle with a clear label", "Deception is necessary for a placebo to work"] },
{ s: `It would be a mistake / to draw the conclusion that illness is 'all in the mind'||Đừng kết luận bệnh là do tưởng tượng
A more reasonable lesson is / that every real treatment comes wrapped in a set of expectations|C|Bài học hợp lý hơn: mọi cách chữa đều kèm kỳ vọng
A doctor who listens, explains and appears confident / is not merely being polite|V,K,D|Bác sĩ biết lắng nghe không chỉ là lịch sự`, m: ["The real lesson: how care is given matters", "Bài học thật: cách chăm sóc cũng là một phần của chữa bệnh", "Why doctors should be polite", "Placebos should replace medicine"] }],
rb7: [
{ s: `Modern organisations / are fond of numbers||Các tổ chức thích con số
Schools are judged by examination results|V|Trường bị xét theo điểm thi
The attraction / is obvious|R,D|Sức hút thì rõ
Numbers look objective / they allow comparisons to be made quickly / they protect managers|R,D|Vì trông khách quan, so nhanh, che chắn cho quản lý
the numbers have a way of improving / without anything else improving|C|Nhưng số đẹp lên mà thực tế không đổi`, m: ["Numbers are attractive but can mislead", "Con số hấp dẫn nhưng có thể đánh lừa", "How scientists' papers are counted", "Numbers always show real progress"] },
{ s: `Charles Goodhart / identified the problem / when a measure becomes a target, it ceases to be a good measure||Goodhart: thước đo thành mục tiêu thì hết là thước đo tốt
The reason / is not hard to see|R,D|Lý do dễ hiểu
An indicator is useful / because it is linked with something we care about|R,D|Chỉ số có ích vì gắn với điều ta quan tâm
people are rewarded for the indicator itself / they find ways of raising it that break the link|C,K,R|Khi thưởng cho chính chỉ số, người ta phá mối gắn đó`, m: ["Why a target stops being a good measure", "Vì sao mục tiêu thì không còn là thước đo tốt", "British monetary policy in 1975", "Rewards make measures more accurate"] },
{ s: `Examples / are easily found||Ví dụ thì nhiều
ambulance services were told to reach emergencies within a fixed number of minutes / some were found to have adjusted the recorded times|V|Xe cứu thương sửa giờ
Teachers whose pay depends on test scores / may spend months practising the format of the test|A,V|Giáo viên luyện dạng đề
A popular story / tells of a colonial government that paid for dead cobras / there is little evidence that it ever happened|A,V|Chuyện rắn hổ mang, có thể không thật`, m: ["Cases in which people raised the number only", "Những vụ chỉ làm đẹp con số", "Snakes under a colonial government", "Targets that improved public services"] },
{ s: `Not all of this behaviour / is dishonest||Không phải tất cả đều gian dối
Much of it / consists of sensible people responding to the signals they are given|R,D|Người ta chỉ phản ứng theo tín hiệu
A surgeon who avoids the most difficult cases / is not falsifying anything|V|Bác sĩ né ca khó không làm giả gì
The harm is done / to the patients who are quietly turned away|C,K,D|Nhưng bệnh nhân bị từ chối chịu thiệt
this kind of distortion / is far more serious than the occasional scandal|K,D|Kiểu méo mó này nặng hơn các vụ bê bối`, m: ["Honest behaviour can do hidden harm", "Hành vi không gian dối vẫn gây hại ngầm", "One surgeon's published score", "Invented figures are the worst problem"] },
{ s: `What / should be done||Vậy nên làm gì?
Some critics argue / that measurement should be abandoned|D|Có người muốn bỏ đo lường
I find this unconvincing|C|Tôi không đồng ý
Before results were published / poor hospitals could remain poor for years|R|Vì trước kia bệnh viện kém không ai biết
The fault lies not in measuring / but in attaching large rewards and punishments to a single figure|K,D|Lỗi là gắn thưởng phạt vào một con số`, m: ["Measuring is not the fault; big rewards are", "Đo không sai, sai ở thưởng phạt theo một số", "Poor hospitals in the past", "Measurement should be given up"] },
{ s: `A better approach / would combine several indicators||Cách tốt hơn: dùng nhiều chỉ số
figures should be used to start a conversation / rather than to end it|A,D|Số để mở đầu cuộc bàn luận
A sudden rise in a school's results / ought to prompt the question|V|Điểm tăng vọt thì nên hỏi vì sao
Numbers can tell us where to look / they cannot tell us what we will find|K,D,R|Số chỉ cho biết nên nhìn vào đâu`, m: ["How to use numbers wisely", "Cách dùng con số cho khôn ngoan", "One school's sudden success", "A single perfect indicator is needed"] }],
rb8: [
{ s: `visitors / may come across the skeleton of an elephant no taller than a small pony||Bộ xương voi chỉ cao như ngựa lùn
It is not a baby|C,D|Không phải voi con
It belonged to a species that lived on the island of Cyprus / it was fully grown|R,D|Là voi trưởng thành của một loài ở Cyprus
Similar dwarf elephants once lived on Malta and Sicily / other islands have produced the opposite surprise|A,C|Nơi khác cũng có voi lùn, có đảo lại sinh con khổng lồ`, m: ["Islands have produced both dwarfs and giants", "Đảo sinh ra cả con lùn lẫn con khổng lồ", "A museum skeleton of a baby elephant", "All island animals become smaller"] },
{ s: `J. Bristol Foster / compared mammals on islands with their relatives on the mainland / proposed that there was a pattern||Foster thấy có quy luật
Large animals / tend to become smaller on islands / small ones to become larger|D|Con lớn nhỏ đi, con nhỏ lớn lên
The idea came to be known as the island rule / various explanations have been offered|D|Gọi là quy luật đảo, có nhiều cách giải thích
For a large animal / the crucial fact is that an island has a limited supply of food|R,D|Với con lớn: thức ăn có hạn
An individual that needs less / has a better chance of surviving|K,D|Con cần ít dễ sống hơn
For a small animal / the absence of predators works the other way|C,A|Với con nhỏ: không có thú săn thì ngược lại
A mouse on the mainland is safer if it can disappear into a tiny hole / where there is nothing to hide from, a larger body stores more energy|R,V,D|Không phải trốn thì to có lợi hơn`, m: ["The island rule and the reasons behind it", "Quy luật đảo và lý do đằng sau", "Why mice hide in tiny holes", "Predators make island animals larger"] },
{ s: `Such changes / can take place surprisingly fast||Thay đổi có thể rất nhanh
red deer / shrank to about one sixth of their original weight in less than 6,000 years|V|Hươu đỏ ở Jersey còn 1/6 cân nặng
This is possible / because island populations are small and isolated|R|Vì đàn nhỏ và bị cô lập`, m: ["Size can change quickly on islands", "Kích thước đổi nhanh trên đảo", "The weight of red deer", "Evolution on islands is very slow"] },
{ s: `The most controversial example / concerns our own relatives||Ví dụ gây tranh cãi nhất là họ hàng của người
archaeologists / discovered the bones of an adult who had stood only about a metre tall|D|Tìm thấy xương người lớn cao 1 mét
Some scientists insisted / that the individual was a modern human suffering from a disease|C,D|Có người cho là bị bệnh
most came to accept / that this was a separate species|C|Nhưng phần lớn chấp nhận đó là loài riêng`, m: ["A small human species, at first disputed", "Một loài người nhỏ, lúc đầu bị tranh cãi", "The brain of a chimpanzee", "The Flores bones belonged to a sick child"] },
{ s: `Not everybody is convinced / that the island rule deserves its name||Không phải ai cũng tin
some groups of mammals followed the pattern / many others did not|R,V|Dữ liệu: nhiều nhóm không theo
Others reply / that a rule with exceptions may still be useful / found support for the general trend|C|Bên kia: có ngoại lệ vẫn có ích`, m: ["Scientists disagree about the rule", "Giới khoa học chưa thống nhất về quy luật", "The number of species in one study", "The rule has been completely disproved"] },
{ s: `the giants and dwarfs themselves / are disappearing||Các loài lùn và khổng lồ đang mất dần
they rarely had any defence / against humans|R|Vì không biết tự vệ trước người
A disproportionate number of the species known to have died out / lived on islands|V,D,A|Rất nhiều loài tuyệt chủng sống trên đảo`, m: ["Unusual island species are being lost", "Các loài lạ trên đảo đang biến mất", "Animals brought by humans", "Island species are well protected"] }]
};
/* So từng mảnh cho câu nhận định: [mảnh trong câu hỏi, mảnh trong bài, dấu]  = giống · x ngược · 0 bài không nói */
const LN_CMP = {
"rb1:0": [["The temperature difference between city and countryside", "the difference", "="], ["is usually largest", "is usually greatest", "="], ["during the day", "at night", "x"]],
"rb1:1": [["Air conditioners", "Air conditioning", "="], ["can raise the temperature", "the hotter the city becomes", "="], ["outside buildings", "into the street", "="]],
"rb1:2": [["elderly people", "elderly people who live alone", "="], ["Most cities give", "are especially at risk (chỉ nói gặp nguy hiểm)", "0"], ["free cooling systems", "(không có)", "0"]],
"rb1:3": [["Poorer areas", "poorer districts", "="], ["tend to have", "often have", "="], ["less green space", "fewer parks", "="]],
"rb2:5": [["Tea was drunk in Japan", "monks had carried it to Japan", "="], ["before", "before", "="], ["it was sold in London", "the first cups were sold in London", "="]],
"rb2:6": [["In wealthy homes", "(families who could afford tea)", "="], ["servants", "the lady of the house, not the servants", "x"], ["were responsible for the key", "held the key", "="]],
"rb2:7": [["Indian tea", "tea in India", "="], ["was considered better than", "so that they no longer depended on", "0"], ["Chinese tea", "China", "="]],
"rb3:3": [["Ebbinghaus used", "he did it", "="], ["other people", "on himself", "x"], ["as the subjects of his experiment", "experiments", "="]],
"rb3:4": [["The spacing effect", "This spacing effect", "="], ["has been observed", "has since been confirmed", "="], ["with practical skills as well as with words", "foreign vocabulary to surgical skills", "="]],
"rb3:5": [["rereading", "those who had reread the texts", "="], ["gave better results", "did slightly better", "="], ["after five minutes", "Five minutes later", "="]],
"rb3:6": [["Roediger and Karpicke's students", "students", "="], ["were studying", "(không nói học ngành gì)", "0"], ["psychology", "(không có)", "0"]],
"rb4:0": [["The dark part", "a thinner layer of dark wood", "="], ["is formed before", "towards the end of summer", "x"], ["the pale part", "a layer of pale wood in spring", "="]],
"rb4:1": [["Douglass", "Douglass", "="], ["was trained as", "was", "="], ["a plant scientist", "not a botanist but an astronomer", "x"]],
"rb4:2": [["the same pattern of rings", "the same sequence of wide and narrow rings", "="], ["in trees", "in trees", "="], ["that grew far from each other", "many kilometres apart", "="]],
"rb4:3": [["archaeologists", "archaeologists", "="], ["at first refused to accept", "had previously only been able to guess", "0"], ["the dates given by Douglass", "exact dates to the ruins", "="]],
"rb5:0": [["Larger domes than the Pantheon's", "the largest dome in the world made of concrete without steel", "0"], ["have been built using reinforced concrete", "(không nói tới mái có cốt thép)", "0"]],
"rb5:1": [["The Romans", "The Romans", "="], ["used only volcanic ash", "exported this ash", "="], ["found near each building site", "all over the Mediterranean, from the Bay of Naples", "x"]],
"rb5:2": [["Sea water", "Sea water", "="], ["can cause damage to", "attacks", "="], ["modern concrete", "modern concrete", "="]],
"rb5:3": [["Experts used to think", "had usually been dismissed as", "="], ["the white lumps", "small white lumps of lime", "="], ["were the result of poor mixing", "evidence of careless mixing", "="]],
"rb6:0": [["Before the mid-twentieth century", "until the middle of the twentieth century", "="], ["most doctors", "few doctors", "x"], ["took the placebo effect seriously", "regarded the fact as anything more than a curiosity", "="]],
"rb6:1": [["Beecher's estimate", "Its central figure", "="], ["is no longer considered reliable", "has not aged well", "="]],
"rb6:2": [["an untreated group", "no treatment at all… such a group", "="], ["Drug companies should be required", "few trials include (chỉ nói ít có)", "0"]],
"rb6:3": [["Placebos", "placebos", "="], ["could take the place of", "It would be a mistake… could replace", "x"], ["medicines that work", "effective medicine", "="]],
"rb7:0": [["Managers like numbers", "Modern organisations are fond of numbers", "="], ["because figures protect them", "they protect managers", "="], ["from criticism", "from the charge that a decision was merely opinion", "="]],
"rb7:1": [["The story about the cobras", "A popular story… dead cobras", "="], ["is supported by strong", "there is little", "x"], ["historical evidence", "evidence that it ever happened", "="]],
"rb7:2": [["Invented figures", "invented figures", "="], ["do more damage than", "is far more serious than (chiều ngược lại)", "x"], ["changes in behaviour that nobody notices", "this kind of distortion, which leaves no trace", "="]],
"rb7:3": [["Professionals should be trusted", "professionals should simply be trusted", "="], ["measurement should be given up", "measurement should be abandoned", "="], ["(ý của người viết)", "Some critics argue… I find this unconvincing", "x"]],
"rb7:4": [["Schools", "Schools", "="], ["publish too many", "(không nói)", "0"], ["different kinds of results", "examination results", "0"]],
"rb8:0": [["The elephant skeleton", "the skeleton of an elephant", "="], ["is that of", "belonged to", "="], ["a young animal", "not a baby… fully grown", "x"]],
"rb8:1": [["The bones found on Flores", "on the Indonesian island of Flores… the bones", "="], ["belonged to an adult", "of an adult", "="]],
"rb8:2": [["Homo floresiensis", "Homo floresiensis", "="], ["hunted", "(không nói)", "0"], ["dwarf elephants", "(chỉ nói ở Cyprus, Malta, Sicily)", "0"]],
"rb8:3": [["The Jersey deer", "red deer on Jersey", "="], ["became smaller", "shrank", "="], ["more than ten thousand years", "less than 6,000 years", "x"]]
};
/* Bẫy của từng đáp án sai: ng bài không nói · op ngược với bài · mis có trong bài nhưng trả lời câu khác · ext nói quá mức */
const LN_TRAP = {
"rb1:4": { A: ["ng", "Bài không nói mỗi năm phải trồng."], C: ["op", "Cây non chưa cho nhiều bóng mát."], D: ["op", "Bài nói cây là cách rẻ nhất."] },
"rb1:5": { A: ["mis", "Côn trùng, chim được nêu như điểm lợi."], B: ["mis", "Sơn là chuyện của mái trắng."], D: ["op", "Mái cây giữ nước mưa."] },
"rb3:7": { A: ["op", "Họ tự tin hơn, không hề nghĩ cách mình yếu."], C: ["mis", "Khó chịu là chuyện của tự kiểm tra."], D: ["ng", "Bài không nhắc họ xin kiểm tra lại."] },
"rb4:4": { B: ["mis", "Định tuổi làng cổ là kết quả về sau, không phải lý do bắt đầu."], C: ["ng", "Không ai nhờ ông."], D: ["ng", "Bài không nói ông quan tâm rừng."] },
"rb4:5": { A: ["mis", "Vòng hẹp nói về năm hạn, không nói về tranh giả."], B: ["ng", "Bài không nói vòng bị mất."], D: ["ng", "Bài không nhắc nước khác."] },
"rb5:9": { A: ["ng", "Bài không nói sửa nhà La Mã."], C: ["ng", "Bài không so đẹp xấu."], D: ["ng", "Bài không nói giá tro."] },
"rb6:7": { A: ["ng", "Bài không nói họ không biết mình đang được thử."], C: ["op", "Họ mắc hội chứng ruột kích thích."], D: ["ng", "Không có chuyện trả tiền."] },
"rb6:8": { A: ["ext", "Chỉ bị nghi ngờ, chưa bị chứng minh là sai."], B: ["op", "Thử nghiệm cho thấy không cần nói dối."], D: ["ng", "Bài không bàn số bác sĩ."] },
"rb7:5": { A: ["mis", "Khó quan sát là chuyện của điều ta quan tâm."], B: ["op", "Gắn với điều quan trọng làm chỉ số có ích."], D: ["mis", "Chính sách tiền tệ chỉ là bối cảnh."] },
"rb7:6": { A: ["op", "Bác sĩ này không làm giả gì."], C: ["ng", "Bài không nói điểm thường chính xác."], D: ["op", "Tác giả coi việc né ca khó là có hại."] },
"rb8:6": { A: ["mis", "Trốn là chuyện của chuột ở đất liền."], C: ["ng", "Bài không nói bơi."], D: ["ng", "Bài không nói sinh sản nhiều hơn."] },
"rb8:7": { A: ["ng", "Không nhắc tuổi thọ."], B: ["ng", "Không nhắc khí hậu đổi."], D: ["mis", "Con người là chuyện ở đoạn F."] }
};

"use strict";

// Order follows the seventh national population census, table 1-4.
// Entries describe one example. Silhouettes, palettes and small stitch motifs
// are graphic interpretations, not assertions about every community.
const Brocade = (() => {
  const entries = [
    ["汉族","赣南客家 · 蓝衫与冬头帕","赣南客家蓝衫为靛蓝大襟衫，以旋布扣扣合。取妇女的水裙和冬季防风的裹首头帕，双手露出袖口。",["23630"],"274d83 94cee0 fff3cf","side apron knots","winterWrap"],
    ["蒙古族","察哈尔 · 男袍与高顶圆帽","取察哈尔男袍的蓝色、竖领、右衽与宽襟，配高顶圆帽。衣襟和袖摆用明暗两道线表现镶边。",["15252"],"294e89 519caa fcc85c","side robe trim","high"],
    ["回族","宁夏 · 日常坎肩","坎肩有单、夹、棉等做法，便于活动手臂。取外穿无袖坎肩，保留浅色内衫和对襟，不采用礼拜服饰。",["15055"],"255550 f6ecd8 c69555","vest plain knots","plain"],
    ["藏族","林芝工布 · 无袖外套","工布服装有日常、劳动和节日之分。选无袖外套的轮廓，边缘用暖色勾出，未采用特定节日礼服。",["15263"],"563549 f9e2bd d47749","vest robe trim","plain"],
    ["维吾尔族","新疆 · 绣花四角帽与袷袢","取四角花帽、斜领长外衣的搭配。帽口小花为新绘，未采用特定地方的标志性绣样或礼仪小帽。",["shao-2-uygur.htm"],"28423d 55978a f7e5a0","side robe sash","square"],
    ["苗族","黔西北、滇东北 · 麻衣披毯","取当地男装的一种穿法，在彩饰麻衣外搭几何纹披毯。苗族各地衣饰差异很大，这里不搭配其他支系的头冠。",["shao-2-miao.htm"],"304565 e86451 f7d36e","front cape diamond","plain"],
    ["彝族","凉山、黔西 · 窄袖短上衣","取黑色窄袖、斜襟短衣和青蓝长布包头，保留折起的头巾末端。彝族各地区的衣装形制有别。",["shao-2-yi.htm"],"202539 314b85 ffbe40","side short trim","fold"],
    ["壮族","桂西南 · 方巾与无领衫","取桂西南妇女的方头巾、无领左开襟上衣。蓝黑底色与浅边为本作选色，方巾保留两侧折角。",["shao-2-zhuang.htm"],"223f64 398aa7 f6e5b4","left short trim","kerchief"],
    ["布依族","贵州 · 节庆衣裙","取贵州部分地区女盛装的头帕、围腰和褶裙，使用蓝、青、白相间的层次。节庆盛装并非日常穿法。",["15328"],"244e80 55a5ad fff3d3","side pleats apron","wrap"],
    ["朝鲜族","延边 · 短袄长裙","从延边女装取短袄、长裙和斜襟长衣带。白色短袄上的系带代替纽扣，裙色为画面选色。",["15253"],"fff9e7 e78182 9e3047","tie pleats ribbon","plain"],
    ["满族","吉林 · 传统旗袍","取宽直袍身、立领、右衽和盘扣，配窄袖滚边。保留传统宽松的剪裁，未使用宫廷等级纹饰。",["23801"],"477e79 e1b370 fbe7b9","side robe knots","plain"],
    ["侗族","黔东南 · 节庆女盛装","黎平、榕江等地的女盛装可见胸巾、披肩、围腰和百褶裙。这里选胸巾与褶裙的层次，不拼接不同村寨的整套银饰。",["15329"],"293552 d84e62 e9eff3","front pleats bib","kerchief"],
    ["瑶族","广西南丹 · 夏装","选南丹当地女子的夏季褂衣。取正面素黑方布与蓝色百褶裙、红色裙边，不借用男装上的特定纹样。",["15057"],"242534 375d92 e34b39","pullover pleats edge","plain"],
    ["白族","大理周城 · 扎染头巾","取周城妇女头巾用白布靛蓝扎染的做法，将绞扎留白简化成细小花点。浅色上衣和背心为画面搭配。",["bz/gy/12233","14304"],"284b99 f8f2df 9bc7e8","vest short flower","tieDye"],
    ["土家族","传统女装 · 宽袖与镶边","取短而宽的衣袖、衣边花带与包头布。参考湘西织锦的斜向组织，衣边折线为新绘。",["shao-2-tujia.htm","14282"],"304567 c44d45 efbd65","front wide chevron","wrap"],
    ["哈尼族","西双版纳 · 靛蓝衣衫","取西双版纳地区妇女深蓝衣裙、圆帽与银饰。用浅色小圆点表达饰件，不按其他地区的穿戴组合绘制。",["shao-2-hani.htm"],"202f4d 425e87 e3f2ed","side short beads","round"],
    ["哈萨克族","伊犁 · 冬日牧装","伊犁牧区可见圆形皮帽。取冬季外衣、腰带与圆帽，帽缘用浅色勾出厚度，避开仪礼配件。",["shao-2-kazak.htm","15271"],"844336 453336 f2d7a9","front winter sash","fur"],
    ["傣族","新平、元江 · 花腰傣","取红河上游花腰傣女装的斗笠、筒裙和傣雅妇女束腰的彩带。色带次序与色值为设计选色。",["23631"],"243441 c64349 ffce55","front tube rainbow","sunhat"],
    ["黎族","海南 · 织锦筒裙","取无扣短上衣配贴身筒裙的女装样式。裙面几何花带参考织锦的分区，未照搬具体方言区的标识性图纹。",["shao-2-li.htm","15255"],"34303c b63245 f3c662","pullover tube diamond","kerchief"],
    ["傈僳族","四川德昌 · 火草布衣裙","德昌火草和火麻混纺布可制衣裙、挎包。以红白圆点表现资料中另见的傈僳族女式珠饰，搭配为艺术设计。",["14481","shao-2-lisu.htm"],"f8eacb 367582 db5b40","front tube bag","bead"],
    ["佤族","云南西盟 · 条纹织锦","取传统女式短衣、直裙与额圈。衣裙参考西盟织锦的黑红色调与条纹，不画有特定信仰含义的图纹。",["23562","shao-2-va.htm"],"292330 c52e3c f8c357","pullover tube stripe","hoop"],
    ["畲族","福建罗源 · 围身裙","取上衣、围身裙与耳饰，领口点缀新绘小花。避开有婚礼用途的冠饰和标识婚姻阶段的发式。",["15254","shao-2-she.htm"],"203952 ca4653 f3d279","side apron flower","ear"],
    ["高山族","台湾 · 泰雅女性衣裙","取泰雅女子对襟长袖上衣配腰裙的穿法，用织带表现扣合处。未采用与身份有关的衣纹，也不混入其他族群头饰。",["gsz/wh/14407","shao-2-gaoshan.htm"],"f6e8cf ab3539 324469","front tube stripe","plain"],
    ["拉祜族","云南 · 开衩长袍","取传统女袍开衩处宽彩布和银饰，将沿背后垂下的长头巾缩短，露出两侧巾尾。",["shao-2-lahu.htm"],"242334 d94e40 f1cf74","side robe panels","drape"],
    ["水族","传统女装 · 绣花围腰","取蓝色无领上衣配黑色下装和绣花围腰，衣边以新绘花带装饰。没有采用节日银饰组合。",["shao-2-shui.htm"],"2d5e94 28283b b3e2ca","front apron flower","plain"],
    ["东乡族","甘肃 · 女式坎肩","取圆领大襟衣外套素色坎肩的女装样式。浅底衫上留出领口弧线，以小颗玛瑙色圆珠点缀。",["dxz/gy/1163"],"627f8c f3e1cd c7613d","vest short beads","plain"],
    ["纳西族","传统女装 · 宽袖与花腰带","取宽袖衣、装饰腰带及肩部披搭的层次。只画朴素披肩边缘，不挪用日月星辰等具体图纹。",["shao-2-naxi.htm"],"46536a ebd7ad 5198af","front wide sash","plain"],
    ["景颇族","传统女装 · 黑衣彩裙","取前襟黑色短上衣和彩色裙装，胸前点出银饰光泽。绚丽的裙带用自创色块表达。",["shao-2-jingp.htm"],"252335 b83045 f6cc49","front tube beads","plain"],
    ["柯尔克孜族","新疆 · 白毡帽和长外衣","取男子白毡帽「喀勒帕克」、绣边圆领白衫和驼毛长外衣。帽缝和翻边按小尺寸简化。",["15330"],"92603d fff8de 403b40","front robe trim","felt"],
    ["土族","青海互助 · 拼色衣袖","从传统女装取偏襟上衣、绣领和彩布拼袖。以五条不同颜色的布带表现接袖，未采用特定礼服头饰。",["shao-2-tu.htm","15268"],"355387 e74450 ffc952","side wide sleeves","plain"],
    ["达斡尔族","呼伦贝尔 · 布制长衫","取呼伦贝尔蓝色布制日常长衫的左开襟。额前白布参考达斡尔族男子夏日束额的记述。",["15324","shao-2-daur.htm"],"375788 596778 e9cea2","left robe knots","whiteBand"],
    ["仫佬族","广西 · 青布对襟衣","选传统男装中的深蓝对襟上衣，把较大的前扣和宽松下装缩为蛋身上的一排扣和宽边。",["shao-2-mulam.htm"],"233e69 547694 f2dda5","front short buttons","plain"],
    ["羌族","四川汶川 · 绣带和坎肩","取长衣外罩无袖羊毛坎肩，以挑花式几何小边表现绣带。图案为新绘，未使用法事服装或符号。",["shao-2-qiang.htm","14181"],"eee1bf 943c42 396469","vest robe diamond","plain"],
    ["布朗族","云南 · 无领衣与条裙","取传统女装无领合身短上衣、条纹裙的组合。裙带横向排列，色序为设计选色。",["shao-2-blang.htm"],"418896 303048 e45045","front tube stripe","plain"],
    ["撒拉族","青海循化 · 白衫黑坎肩","取男子白衫外罩黑坎肩、黑红布带束腰的日常搭配。省去与礼拜有关的穿戴。",["15269"],"252733 f9f4de b93738","vest short sash","plain"],
    ["毛南族","广西 · 花竹帽与双花边","取妇女青蓝右开襟上衣的两道花边，以及花竹帽的编织形态。帽面用明暗相间的竹篾线条表示。",["mnz/gy/6658","shao-2-maonan.htm"],"265272 499485 f2cd83","side short double","bamboo"],
    ["仡佬族","历史女装 · 三段裙","据历史服饰记述，女装可见短上衣、鱼鳞状袖绣和三段裙。红色中段上下配黑白条带，不作当代日常装束展示。",["shao-2-gelo.htm"],"31434a bf343d f2e9d8","front tube scales","plain"],
    ["锡伯族","新疆察布查尔 · 滚边长衫","参考新疆锡伯族女式长衫的前襟、下摆和袖口镶边，并以小绣花装饰。未复用婚嫁绣品。",["shao-2-xibe.htm","14242"],"5f477b cf799b f9d99f","side robe flower","plain"],
    ["阿昌族","云南 · 高包头与窄袖短衣","取部分地区已婚妇女用蓝布或黑布高高裹头、穿窄袖衣配裙的样式，区别于资料中其他年龄和地区的穿着。",["shao-2-achang.htm"],"224580 172c4d e7c469","front tube trim","highWrap"],
    ["普米族","兰坪、维西 · 绣带短褂","取当地妇女蓝色长袖上衣外搭无袖褂、腰系绣带的一种穿法。腰带几何纹为新绘。",["shao-2-pumi.htm"],"3b4357 558ab4 f2c175","vest wide chevron","plain"],
    ["塔吉克族","塔什库尔干 · 冬季男装","取高筒皮帽、无领外衣和束腰带的冬装轮廓，帽缘用深色绒边和绣线简写。",["shao-2-tajik.htm","15314"],"754650 422b36 f4c687","front winter sash","tall"],
    ["怒族","云南福贡 · 麻衣与串饰","参考福贡等地部分已婚女性的头发饰件和胸前串饰，以小色点表现玛瑙与贝饰，位置为游戏化处理。",["shao-2-nu.htm"],"e6d3a9 976153 3a8b90","side short beads","bead"],
    ["乌孜别克族","新疆 · 绣花帽和斜领袍","取彩线绣小帽与无扣斜领袍的穿法，腰间束三角绣带。帽面花点为原创简化。",["shao-2-ozbek.htm"],"57335d 28a391 ffcd66","side robe triangle","round"],
    ["俄罗斯族","传统女装 · 萨拉凡","参考领口带褶的浅色衬衫外穿无袖萨拉凡的传统搭配，用高腰线与裙褶表现层次。色彩为游戏选配。",["elsz/wh/7546","elsz/gy/1224"],"b33a46 fff1dd 448891","dress pleats flower","plain"],
    ["鄂温克族","陈巴尔虎旗 · 通古斯鄂温克服饰","取通古斯鄂温克已婚女装的起肩、衣裙褶皱和外穿坎肩。只取剪裁线索，不使用节日佩饰。",["15325"],"2a7378 e8c99c db763f","vest pleats shoulder","plain"],
    ["德昂族","云南 · 银扣花裙","取女装深色衣襟上醒目的大银扣及红黑花裙。沿裙摆画一排小花，花形为本作设计。",["shao-2-de%27ang.htm"],"26243b b9273b e9eee9","front tube silver","plain"],
    ["保安族","甘肃积石山 · 青布坎肩","依据大河家一带男装日常穿着的记述，取白布衫、青布坎肩。保留素面和襟口，省去节庆配饰。",["baz/gy/309"],"264c61 fff3d9 9db8b6","vest short plain","plain"],
    ["裕固族","甘肃肃南 · 毡帽偏襟袍","取男子白毡帽的深色帽檐、金色帽边和大领偏襟袍，腰间束彩带。未采用与婚姻身份相关的女式头面。",["15267"],"8d3339 293851 f9cc65","side robe sash","brim"],
    ["京族","广西三岛 · 短衫与胸兜","取妇女无领对襟短衫、菱形胸兜和深色下装。轮廓贴合蛋身，胸兜绣边为新绘。",["shao-2-jing.htm"],"56b5ae 303341 fce9ae","front short bib","plain"],
    ["塔塔尔族","新疆 · 绣边白衫和短背心","取男装白色绣衫、黑短背心与黑白绣花小帽。以双色短线简化帽口刺绣。",["shao-2-tartar.htm"],"302f41 fff6df d2e7df","vest short trim","square"],
    ["独龙族","云南贡山 · 披挂式独龙毯","取独龙毯作衣时斜披围裹的形态，画出棉麻彩线的条带。条带次序为自创，未采用文面图形。",["dlz/wh/12405","shao-2-drung.htm"],"216d7b d9534c f8d765","wrap cape rainbow","plain"],
    ["鄂伦春族","北方冬衣 · 狍皮袍","选历史冬装中的狍皮袍与御寒皮帽。只以绒色和缝线概括材质与结构，省略动物造型。",["elcz/wh/7285","14507","shao-2-oroqen.htm"],"965b3b f3d6a3 423644","side winter fur","winter"],
    ["赫哲族","传统鱼皮衣 · 云边领袖","取鱼皮衣的拼接感与领袖云形边饰，使用弧线和浅色块，不使用宗教或祭祀服饰。",["shao-2-hezhe.htm","hzz/gy/13352"],"d0ab72 366b83 794131","side robe cloud","plain"],
    ["门巴族","墨脱 · 条纹长裙","取墨脱部分妇女上衣配条纹长裙的穿法。门隅的围裙和帽式另有特点，这里不混搭。",["shao-2-moinba.htm"],"934346 323753 e6b44d","front tube stripe","plain"],
    ["珞巴族","西藏隆子 · 斜披织衣","据隆子服饰项目，植物纤维织布可见黑、红或白色相间。取当地男子长条布斜披与翻折的造型。",["15257"],"25262c be3735 fff1dd","wrap cape stripe","plain"],
    ["基诺族","云南 · 彩绣短衣与尖帽","参考女装绣饰无领短衣、红边黑裙及尖形麻布帽。以彩色小花概括绣边，未采用有特定含义的背部图纹。",["shao-2-jino.htm"],"f6ebd8 282f44 d94236","front tube edge","point"],
  ].map(([name, example, note, refs, colors, cut, hat], i) => ({
    name, example, note, refs, colors: colors.split(" ").map(c => "#" + c),
    cut: cut.split(" "), hat, id: i + 1,
  }));

  function source(key) {
    if (/^\d+$/.test(key)) return ["中国非遗网 · 项目 " + key, "https://www.ihchina.cn/project_details/" + key + ".html"];
    if (key.endsWith(".htm")) return ["中国网 · 民族介绍（英文）", "http://www.china.org.cn/e-groups/shaoshu/" + key];
    return ["民族网 · 服饰资料", "https://www.minzu56.net/" + key + ".html"];
  }

  const ink = "#462919";
  const cream = "#fff3d6";
  const palette = ["#eb5441", "#ffc44d", "#4da884", "#327eb4", "#ad5a86"];
  const path = (d, fill = "none", stroke = ink, w = 4) =>
    '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + w + '"/>';
  const circle = (x, y, r, fill, stroke = "none", w = 2) =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + w + '"/>';
  const group = (transform, shapes) => '<g transform="' + transform + '">' + shapes + '</g>';
  const pair = shapes => shapes + group("scale(-1 1)", shapes);
  const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const line = (d, c, w = 3) => path(d, "none", c, w);
  const flower = (x, y, size, c) => group("translate(" + x + " " + y + ") scale(" + size + ")",
    repeat(5, i => group("rotate(" + i * 72 + ")", circle(0, -4, 3, c))) + circle(0, 0, 2.8, "#ffbf54"));

  function headpiece({hat, colors: [a, b, c], id}) {
    const band = (color, trim) => path("M-57-50Q0-65 57-50L60-32Q0-46-60-32Z", color)
      + line("M-51-42Q0-54 51-42", trim, 2.8);
    const stitching = repeat(7, i => group("translate(" + (i-3)*14 + " " + (-48 + (i-3)**2*.65) + ")",
      i % 2 ? circle(0,0,2.4,c) : path("M0-5L5 0L0 5L-5 0Z",c,"none")));
    switch (hat) {
      case "winterWrap":
        return path("M-63-16L-68-57Q-61-94-8-96Q51-101 63-61L67-16Q0-64-63-16Z",a)
          + line("M-58-41Q0-81 56-42",b,4) + line("M-53-63L24-84",b,3);
      case "whiteBand":
      case "hoop":
      case "bead":
        return line("M-61-34Q1-17 61-34",ink,hat==="whiteBand"?16:7)
          + line("M-61-34Q1-17 61-34",hat==="hoop"?"#dbe2dc":cream,hat==="whiteBand"?12:4)
          + (hat==="bead" ? repeat(15,i=>circle(-56+i*8,-26-((i-7)**2*.14),4,i%2?"#dc573b":cream,ink,1.6)):"");
      case "ear":
        return pair(circle(-66,5,8,"none",ink,5)+circle(-66,5,8,"none","#e5d6b7",2.5)+circle(-66,15,4,"#eedc96",ink));
      case "drape":
        return pair(path("M-60-10L-78 55L-103 43L-72-49Z",a)+line("M-80 33l-18-8",b,5))
          + path("M-74-24Q-76-108 0-99Q78-111 72-24Q0-55-74-24Z",a)+band(a,b);
      case "fold":
        return path("M-60-44L-98-104L-48-79L-29-53Z",b)
          + path("M-63-28Q-77-87-12-98Q63-103 62-35Q0-55-63-28Z",b)
          + line("M-54-57L31-83M-53-69L8-91",a,6);
      case "highWrap":
        return path("M-58-39L-52-108L31-113L52-95L59-37Z",b)
          + repeat(4,i=>line("M-50 "+(-50-i*14)+"l98-15",a,8))+band(a,c);
      case "high":
        return path("M-51-43L-43-97Q-1-126 45-97L53-40Z",a)
          + line("M0-107V-49",b,4) + band(b,c);
      case "winter":
        return path("M-72-10L-65-61Q-48-113 7-98Q61-96 69-49L70-7L54-36Q0-60-54-35Z",a)
          + band(b,a)+repeat(10,i=>line("M"+(-48+10*i)+" -61l-4 10",b,4));
      case "sunhat":
        return path("M-96-43L-10-90L14-88L96-43Q12-25-96-43Z","#f1c46c")
          + line("M-69-56Q0-41 68-56M-44-69Q0-61 44-69","#c2813d",3)
          + path("M-94-42Q0-54 94-42Q0-19-94-42Z",b);
      case "square":
        return path("M-55-44L-53-82L0-95L51-82L55-44Z",a)
          + path("M-53-82L0-65L51-82L0-95Z",b)
          + pair(flower(-25,-62,.95,c)) + band(a,b) + stitching;
      case "round":
        return path("M-55-39Q-54-88 0-90Q54-88 55-39Z",a)
          + (id===43 ? pair(flower(23,-65,1.2,b))+flower(0,-72,1,c) : line("M-41-62Q0-89 41-62",b,6))
          + band(a,c) + stitching;
      case "wrap":
      case "kerchief":
      case "tieDye":
        return path("M25-65L73-45L79 14L54-3Z",a)
          + path("M-67-16L-58-65Q-45-94-6-88L40-83Q66-74 67-25Q14-52-67-16Z",a)
          + path("M-59-64Q-24-87 39-81L-63-36Z",id===14?a:b)
          + line("M-57-30Q18-56 58-39",id===14?cream:c,4)
          + (id===14 ? repeat(7,i=>flower(-44+i*15,-55-12*(i%2),.72,cream)) : line("M-51-55L8-75",c,3));
      case "bamboo":
        return path("M-99-42Q-61-65-15-100Q0-109 15-100Q49-73 99-42Q0-16-99-42Z","#e9b96c")
          + repeat(9,i=>line("M"+(i-4)*4+" -91L"+(i-4)*19+" -44","#b67437",2))
          + line("M-49-71Q0-64 49-71M-71-56Q0-46 71-56","#965e37",3)
          + path("M-99-42Q0-49 99-42Q0-13-99-42Z","#ffd98a");
      case "felt":
        return path("M-56-38L-39-94L0-121L39-94L56-38Z","#fff8dc")
          + pair(line("M-3-112L-22-55",ink,3))
          + path("M-66-69L-5-55L0-38L5-55L66-69L58-33Q0-41-58-33Z",c);
      case "brim":
        return path("M-54-51Q-47-98-22-99H24Q46-95 53-51Z",cream)
          + path("M-84-63Q0-41 84-63Q92-19 0-35Q-92-19-84-63Z",b)
          + line("M-77-56Q0-38 77-56",c,5);
      case "tall":
      case "fur":
        return path(hat==="tall"?"M-59-38L-55-92Q-4-109 55-92L59-38Z":"M-60-43Q-58-92 0-96Q59-93 60-43Z",a)
          + path("M-63-63Q0-75 63-63L65-30Q1-43-65-30Z",hat==="tall"?b:c)
          + (hat==="tall"?stitching:repeat(10,i=>line("M"+(i*12-56)+" -55l-3 10","#cc945c",2.6)));
      case "point":
        return path("M-77-6L-63-68L-17-115L16-105Q76-59 76-8Q17-62-77-6Z",cream)
          + line("M-64-29Q-4-65 64-28",c,6)+line("M-55-48L-17-105L45-56",b,3);
      default: return "";
    }
  }

  function hem(kind, a, b, c) {
    if (kind === "plain") return "";
    if (kind === "cloud") return line("M-55 91q8-14 18-6t18-4q8-9 18 4t18-2q8-8 18 3t18 3",b,4);
    if (kind === "rainbow" || kind === "stripe") {
      return (kind === "rainbow" ? palette : [b,c,b]).map((color,i)=>line("M-52 "+(78+i*4)+"Q0 "+(86+i*4)+" 52 "+(78+i*4),color,4)).join("");
    }
    if (kind === "flower" || kind === "silver") return repeat(7,i=>flower((i-3)*15,91-(i-3)**2*.44,.79,c));
    if (kind === "diamond") return repeat(7,i=>group("translate("+(i-3)*15+" "+(91-(i-3)**2*.44)+")",
      path("M-7 0L0-6L7 0L0 6Z",c,"none")+circle(0,0,2,a)));
    if (kind === "chevron") return line("M-52 82l10 11 10-8 10 11 10-9 10 10 10-10 10 9 10-11 10 8 10-11",c,4);
    return line("M-56 89Q0 103 56 89",c,kind==="edge"?7:3);
  }

  function outfit({colors:[a,b,c],cut:[front,base,decor],id}) {
    const pleat = base==="pleats" || front==="dress";
    const skirt = ["pleats","tube","apron"].includes(base);
    const edge = base==="winter" ? "#ffe4bb" : c;
    const sleeve = front==="vest" || front==="dress" ? b : a;
    const wide = base==="wide" || base==="winter";
    const sleeveShape = wide ? "M-48 22Q-79 21-96 59L-60 82L-34 43Z" : "M-50 22Q-78 23-92 50L-65 69L-37 42Z";
    let sleeves = path(sleeveShape,sleeve)
      + line(wide ? "M-88 51L-65 68":"M-84 46L-65 59",edge,base==="winter"?10:5);
    if(decor==="sleeves") sleeves += repeat(5,i=>line("M"+(-70-i*4)+" "+(32+i*5)+"l20 14",palette[i],6));
    if(decor==="scales") sleeves += line("M-79 43q0 6 6 5q-1 7 6 5q0 6 6 5M-72 38q0 6 6 5q-1 7 6 5",cream,2);
    if(decor==="shoulder") sleeves += line("M-62 24l-13 14m17-10-10 14m16-10-9 14",a,3);
    if(decor==="flower" || decor==="diamond") sleeves += flower(-68,43,.8,c);
    const cuff = pair(path("M-85 43Q-105 34-103 56Q-99 71-82 64L-72 58Z",base==="winter"?b:"#fff7e4") + sleeves);
    const lower = path(pleat ? "M-44 51L-71 95Q0 119 71 95L44 51Z" :
      "M-53 48L-62 95Q0 115 62 95L53 48Z",skirt && front!=="dress" ? b : a);
    let cloth = lower;
    if (pleat) cloth += repeat(11,i=>line("M"+((i-5)*8)+" 60l"+((i-5)*3.7)+" "+(40-Math.abs(5-i)),ink+"65",2.3));
    if (decor==="scales") cloth += [65,70,89,94].map(y=>line("M-56 "+y+"q56 10 112 0","#fef3dc",3)).join("");
    if (id===28) cloth += hem("stripe",a,a,c);
    cloth += hem(decor,a,b,c);
    const torso = "M-59 16Q0 47 59 16L57 63Q0 73-57 63Z";
    cloth += path(torso,front==="vest"||front==="dress" ? b : a);
    if(front==="vest") {
      cloth += pair(path("M-57 16L-26 27Q-14 42-13 68L-58 65Z",a)
        +line("M-33 30L-22 63",edge,3));
    } else if(front==="dress") {
      cloth += path("M-51 20L-36 27V40Q0 52 36 40V27L51 20L56 63Q0 72-56 63Z",a);
      cloth += pair(line("M-21 34l2 7m-13-11 2 8",ink+"88",2));
    } else if(front==="wrap") {
      cloth += path("M-64 14L-33 18L64 76L49 101L-68 46Z",b);
      cloth += [a,c,cream,a].map((color,i)=>line("M"+(-55-i*3)+" "+(16+6*i)+"l"+(113-i*1.5)+" 68",color,4)).join("");
    } else if(front==="side" || front==="left" || front==="tie"){
      const d="M17 30L-32 43L-33 64";
      cloth += group(front==="left"?"scale(-1 1)":"translate(0 0)",line(d,ink,8)+line(d,edge,5)+(decor==="double"?line("M-5 42L-22 49V64",b,4):""));
    } else if(front==="front") {
      cloth += line("M0 32V65",edge,5);
    }
    if(!["wrap","tie","pullover"].includes(front)) cloth+=line("M-51 24Q0 50 51 24",edge,base==="winter"?8:3.5);
    if(decor==="panels") cloth+=pair(line("M-49 31L-44 88",b,9)+line("M-49 31L-44 88",c,2.5));
    if(base==="apron"||decor==="apron") cloth+=path("M-33 53Q0 59 33 53L38 92Q0 99-38 92Z",id===1?b:a,ink,3)
      +line("M-29 84Q0 90 29 84",c,4)+flower(0,72,1.15,c);
    if(decor==="bib") cloth+=path("M0 29L28 48L0 73L-28 48Z",b,ink,3)+path("M0 39L13 49L0 61L-13 49Z",c,"none");
    if(decor==="ribbon") cloth+=path("M-20 36Q-54 14-46 44L-24 42L-34 82L-22 79L-16 45L-4 66L8 65L-11 39Q18 47 18 34Q2 25-20 36Z",c,ink,3);
    if(decor==="knots" || decor==="buttons"||decor==="silver"){
      cloth+=repeat(3,i=>group("translate("+((front==="side"?-31:front==="left"?31:0))+" "+(42+i*10)+")",
        decor==="knots"?line("M-8 0H8",c,3)+circle(4,0,3,c,ink,1.6):circle(0,0,decor==="silver"?5:4,c,ink,1.8)));
    }
    if(decor==="sash"||decor==="rainbow"||decor==="chevron"||decor==="triangle"||id===33){
      cloth+=path("M-57 56Q0 65 57 56L57 70Q0 81-57 70Z",id===35?c:b,ink,3.4);
      if(decor==="triangle")cloth+=path("M-27 62H26L4 94Z",b,c,4);
      if(decor==="rainbow")cloth+=palette.map((color,i)=>line("M-56 "+(52+i*4)+"q56 12 112 0",color,4)).join("");
      else cloth+=line("M-52 64Q0 71 52 64",c,3.5);
    }
    if(decor==="beads")cloth+=repeat(11,i=>circle((i-5)*8,53-(i-5)**2*.64,4.7,[c,"#fbf4cd",id===42?"#d45b46":c][i%3],ink,1.4));
    if(base==="cape"&&front!=="wrap")cloth+=pair(path("M-55 14L-7 34L-55 63L-79 39Z",b)+line("M-64 38l13 11 22-13",c,5));
    if(decor==="bag")cloth+=line("M43 24L-44 72",a,6)+path("M-62 59L-27 64L-30 94L-68 88Z",c,ink,3)+line("M-60 70l27 4",cream,4);
    // Details from the selected examples, kept separate from the invented quilt.
    switch (id) {
      case 2: case 11: case 38: case 48:
        cloth+=path("M-27 26Q0 36 27 26L24 37Q0 46-24 37Z",a,ink,3)
          +line("M-22 30Q0 38 22 30",c,3);
        if (id===11) cloth+=line("M-56 80Q0 94 56 80",b,4);
        break;
      case 4: case 27:
        cloth+=pair(path("M-56 18Q-51 43-29 51L-38 59Q-63 46-68 30Z",b,ink,3));
        break;
      case 12: case 33:
        cloth+=pair(flower(-29,37,.83,"#e7ecf2"));
        break;
      case 16: case 28: case 42:
        cloth+=repeat(9,i=>circle((i-4)*8,64-(i-4)**2*.67,3.2,id===42?"#d95132":c,ink,1));
        break;
      case 18:
        cloth+=palette.map((color,i)=>line("M"+(27+i*4)+" 65l-8 31",color,4)).join("");
        break;
      case 22: case 25:
        cloth+=pair(flower(-43,44,.94,c));
        break;
      case 24:
        cloth+=pair(repeat(5,i=>circle(-47,39+i*10,2.8,"#f0ebd3",ink,1)));
        break;
      case 29: case 41: case 52:
        cloth+=pair(line("M-46 31L-36 62",edge,7));
        break;
      case 30:
        cloth+=pair(repeat(4,i=>circle(-38+9*i,32+i*2,3.6,palette[i])));
        break;
      case 36: case 39:
        cloth+=line("M-50 82Q0 94 50 82",c,3);
        break;
      case 44:
        cloth+=pair(path("M-39 26L-32 45L-19 44L-23 30Z",a,ink,2.5));
        break;
      case 53:
        cloth+=pair(line("M-84 41q4-9 8-2t8-2q5-5 7 3",b,3));
        break;
      case 56:
        cloth+=repeat(5,i=>flower(-38+19*i,47,.8,palette[i]));
        break;
    }
    return cuff+cloth;
  }

  const portraits = [];
  function portrait(index) {
    if (portraits[index]) return portraits[index];
    const e=entries[index];
    const closed = line("M-34 0Q-26-13-18 0",ink,5);
    const open = circle(-26,-3,6.9,ink)+circle(-28,-5,2.2,"white");
    const eyes = [pair(open),pair(closed),open+group("scale(-1 1)",closed),pair(open)][index%4];
    const smile = index%3===0 ? path("M-10 5Q0 9 10 5Q1 26-10 5Z","#f47659",ink,3) : line("M-8 7Q0 16 8 7",ink,4);
    const face = path("M-66 0C-66-38-34-86 0-86S66-38 66 0C66 54-66 54-66 0Z","url(#shell)")
      + pair(line("M-46 8h9","#ffac90",9))+eyes+smile;
    const feet = pair(path("M-36 88Q-76 92-58 108Q-39 115-21 96Z","#ef983d"));
    const cap = headpiece(e);
    const body = outfit(e);
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-109 -126 218 244" stroke-linejoin="round" stroke-linecap="round">'
      + '<defs><radialGradient id="shell" cx=".38" cy=".32" r=".7"><stop stop-color="#fff"/><stop offset=".78" stop-color="#fff9e9"/><stop offset="1" stop-color="#ffd998"/></radialGradient></defs>'
      + feet + group("translate(0 -11) scale(1 .94)", face) + body + cap + '</svg>';
    portraits[index] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    return portraits[index];
  }

  const chapters = ["春芽", "花影", "山岚", "江波", "飞羽", "灯火", "团圆"];
  // Hand-drawn 7 × 7 silhouettes. A cell represents a full tile position.
  const maps = [
    ["双叶", "..###../#.###.#/##.#.##/#######/.#####./..###../...#..."],
    ["春笋", "...#.../..###../..###../.#####./.##.##./#######/.#####."],
    ["新枝", "#..#..#/##.#.##/.#####./...#.../##.#.##/.#####./..###.."],
    ["青藤", ".####../##..##./.##..##/..###../##..##./.##..##/..####."],
    ["松塔", "..###../.#####./..###../#######/.#####./#######/..###.."],
    ["麦穗", "..##.../..#####/####.../..#####/####.../..####./..##..."],
    ["竹影", ".##.##./###.##./.##.###/..###../###.##./.##.###/.##.##."],
    ["叶脉", "...####/..###.#/.###.##/###.###/##.###./#.###../####..."],
    ["四瓣", ".##.##./###.###/#######/..###../#######/###.###/.##.##."],
    ["玉兰", "...#.../#.###.#/#######/##.#.##/.#####./..###../..###.."],
    ["菱花", "...#.../.#####./.##.##./##...##/.##.##./.#####./...#..."],
    ["荷塘", "..###../.##.##./..###../##.#.##/#######/.#####./..###.."],
    ["繁星", "...#.../..###../#######/.#####./..###../.##.##./##...##"],
    ["花窗", "#######/#..#..#/#.###.#/#######/#.###.#/#..#..#/#######"],
    ["风车", "..##.../#.##.##/####.##/..###../##.####/##.##.#/...##.."],
    ["锦簇", ".#...#./###.###/.#####./#######/.#####./###.###/.#...#."],
    ["三峰", "...#.../.#.#.#./#######/##.#.##/##.#.##/#######/#######"],
    ["层峦", "..##.../.####../.#####./###.###/##...##/##.#.##/#######"],
    ["峡谷", "##...##/###.###/##..###/##...##/###..##/#######/.#####."],
    ["石阶", ".....##/....###/...####/..###.#/.###..#/###..##/#######"],
    ["叠岩", ".#####./..###../##.####/####.##/..###../#######/.#####."],
    ["悬桥", ".#...#./.#...#./###.###/#######/##.#.##/##...##/###.###"],
    ["峰回", "..####./.##..##/##.####/##.#.##/####.##/##..##./.####.."],
    ["远岫", "..#..../.###.#./#####.#/##.####/#...###/##.#.##/#######"],
    ["潮汐", ".###.../##.##.#/#...###/.#####./.###.../##.##.#/#...###"],
    ["小舟", "...#.../..##.../.###.#./####.##/...#.../#######/.#####."],
    ["曲水", "######./....###/..####./.####../###..../#######/.#####."],
    ["双溪", "##..##./.##..##/.##..##/##..##./##..##./.##..##/.#####."],
    ["涟漪", ".#####./##...##/#.###.#/#.#.#.#/#.###.#/##...##/.#####."],
    ["雨落", "...#.../..###../.#####./##..###/##..###/#######/.#####."],
    ["帆影", "..#.#../.##.##./###.###/###.###/..#.#../#######/.#####."],
    ["汇流", "###.###/.##.##./.##.##./..###../#######/##.#.##/.#####."],
    ["双翼", "##...##/###.###/#######/#######/.#####./..###../...#..."],
    ["雁阵", "#.....#/##...##/###.###/.#####./..###../##.#.##/.#####."],
    ["孔雀", ".#.#.#./#######/##.#.##/#######/.##.##./..###../..###.."],
    ["蝶舞", "##...##/#######/###.###/..###../###.###/#######/.#...#."],
    ["羽扇", ".#####./#######/#######/.##.##./..###../...#.../..###.."],
    ["飞燕", "#.....#/###.###/.#####./..###../.#####./##.#.##/#..#..#"],
    ["翔云", "...##../.#####./###.###/##...##/#######/.##.##./..####."],
    ["比翼", "##..###/#######/.##.##./..###../.##.##./#######/###..##"],
    ["灯笼", "..###../.#####./#######/##.#.##/#######/.#####./.#.#.#."],
    ["星河", "#...###/##..###/###.##./.#####./.##.###/###..##/###...#"],
    ["烛台", "...#.../..###../...#.../##.#.##/#######/..###../.#####."],
    ["长街", "###.###/#.#.#.#/###.###/#######/###.###/#.#.#.#/###.###"],
    ["烟花", "#..#..#/.#####./.##.##./##.#.##/.#####./.#.#.#./#..#..#"],
    ["暖炉", ".#...#./.##.##./#######/#.###.#/#..#..#/#######/##...##"],
    ["灯桥", ".#.#.#./#######/.#.#.#./#######/##...##/#..#..#/##.#.##"],
    ["万家", ".#...#./###.###/#######/#.#.#.#/#######/##.#.##/##.#.##"],
    ["同心", ".##.##./#######/##.#.##/.#####./.#####./..###../...#..."],
    ["缠枝", "##.#.##/#######/.#.#.#./###.###/.#.#.#./#######/##.#.##"],
    ["盘扣", "..###../.##.##./##.#.##/#######/##.#.##/.##.##./..###.."],
    ["回廊", "#######/#.....#/#.###.#/#.#.###/#.###../#....##/#######"],
    ["连环", ".###.../##.##../##.###./.#####./.###.##/..##.##/...###."],
    ["锦结", "#..#..#/.#####./.##.##./#######/.##.##./.#####./#..#..#"],
    ["满庭", ".#####./###.###/##.#.##/#######/##.#.##/###.###/.#####."],
    ["团花", "..###../.#####./#######/###.###/#######/.#####./..###.."],
  ];
  const chapterOf = index => Math.floor(index / 8);
  function spec(index) {
    const chapter = chapterOf(index);
    const kinds = [11, 11, 12, 12, 13, 13, 14][chapter];
    const sets = [5, 5, 5, 6, 6, 7, 7][chapter] + (index % 8 === 7 ? 1 : 0);
    return { name: maps[index][0], chapter, kinds, size: kinds * 3 * sets };
  }

  function positions(index) {
    const { chapter, size } = spec(index);
    const rows = maps[index][1].split("/");
    const base = [], bridges = [];
    for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) {
      if (rows[y][x] === "#") base.push([x, y]);
      if (x === 6 || y === 6) continue;
      const patch = rows[y].slice(x, x+2) + rows[y+1].slice(x, x+2);
      if (patch.split("#").length >= 4) bridges.push([x+.5, y+.5]);
    }
    const tile = ([x,y]) => [14+x*68, 30+y*72];
    const stack = [base.map(tile)];
    const count = 5 + chapter + index % 3;
    let left = size - count*2 - base.length;
    // Work from the visible outline down. Partial tiers concentrate near the centre.
    const top = bridges.filter(([x,y]) => (Math.floor(x)+Math.floor(y)+index)%2 === 0);
    stack.push(top.map(tile));
    left -= top.length;
    let tier = 0;
    while (left > 0) {
      const source = tier++ % 2 ? base : bridges;
      const cells = source.slice().sort(([x,y],[u,v]) => Math.hypot(x-3,y-3)-Math.hypot(u-3,v-3));
      const take = Math.min(left, Math.max(8, Math.ceil(cells.length*.8)));
      const layer = cells.slice(0,take).map(tile);
      stack.unshift(layer);
      left -= layer.length;
    }
    // Two independent folded stacks. Their ends stay inside the board at all depths.
    for (let i=0; i<count; i++) {
      const dx = i * Math.min(15, 108 / (count-1));
      if (!stack[i]) stack.push([]);
      stack[i].push([14+dx,552], [422-dx,552]);
    }
    return stack;
  }

  // A single composition shared across all 56 patches. The angular petals,
  // stitch lines and palette are original, not replicas of any group’s motifs.
  function textile() {
    const colors = ["#264d59","#217878","#e8b75b","#b54132","#ffd890","#204f57","#ef8360","#fff1b6"];
    let cells = "";
    for (let y=0; y<56; y++) for (let x=0; x<64; x++) {
      const dx=Math.abs(x-31.5), dy=Math.abs(y-27.5);
      const u=Math.min(dx,dy), v=Math.max(dx,dy);
      const ring = Math.floor(v + u*.45 + 3*Math.cos(8*Math.atan2(dy,dx)));
      const border = Math.min(31.5-dx,27.5-dy);
      const shade = border < 2 ? (x+y)%2*2 :
        border < 5 ? (Math.abs((x+y)%6-3)<2 ? 2 : 3) :
        [4,3,3,6,2,0,1,5,1,7,3,3,2,6,0,0,1,2][Math.abs(ring)%18];
      cells+= '<rect x="'+x+'" y="'+y+'" width="1.02" height="1.02" fill="'+colors[shade]+'"/>';
    }
    const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 56">'+cells+'</svg>';
    return "data:image/svg+xml,"+encodeURIComponent(svg);
  }

  return {entries, source, portrait, chapters, maps, chapterOf, spec, positions, textile};
})();
if (typeof module !== "undefined") module.exports = Brocade;

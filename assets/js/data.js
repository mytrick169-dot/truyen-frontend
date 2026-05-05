/* FILE: assets/js/data.js */

const categories = ["Manga", "Manhua", "Manhwa", "Action", "Ngôn tình", "Kiếm hiệp", "Tiên hiệp", "Trinh thám", "Xuyên không", "Học đường"];

// Ảnh fallback local (dùng khi API chưa có ảnh)
const localImages = [
    "assets/images/one-piece.jpg",
    "assets/images/conan.jpg",
    "assets/images/chuthuat.jpg",
    "assets/images/kny.jpg",
    "assets/images/onepuch.jpg",
    "assets/images/toanchucphapsu.jpg",
    "assets/images/solo.jpg",
    "assets/images/nguyen-ton.jpg",
    "assets/images/bach-luyen.jpg",
    "assets/images/yeu-than-ky.jpg"
];

// Hàm tạo content để render ảnh trong trang read.html
function generateChapterContent(storyId, chapterNum, totalPages = 20) {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
        pages.push({
            pageNum: i,
            imageUrl: `https://placehold.co/800x1200/1a1a1a/ffffff?text=Chuong+${chapterNum}+Trang+${i}`
        });
    }
    return pages;
}

// ============================================================
// ẢNH LOCAL FALLBACK - dùng khi backend offline
// Đường dẫn tương đối từ thư mục gốc website
// ============================================================
const LOCAL_IMG_MAP = {
    1:  'assets/images/one-piece.jpg',
    2:  'assets/images/conan.jpg',
    3:  'assets/images/chuthuat.jpg',
    4:  'assets/images/kny.jpg',
    5:  'assets/images/onepuch.jpg',
    6:  'assets/images/toanchucphapsu.jpg',
    7:  'assets/images/one-piece.jpg',
    8:  'assets/images/onepuch.jpg',
    9:  'assets/images/chuthuat.jpg',
    10: 'assets/images/one-piece.jpg',
    11: 'assets/images/solo.jpg',
    12: 'assets/images/conan.jpg',
    13: 'assets/images/chuthuat.jpg',
    14: 'assets/images/onepuch.jpg',
    15: 'assets/images/one-piece.jpg',
    16: 'assets/images/yeu-than-ky.jpg',
    17: 'assets/images/chuthuat.jpg',
    18: 'assets/images/one-piece.jpg',
    19: 'assets/images/bach-luyen.jpg',
    20: 'assets/images/one-piece.jpg',
    21: 'assets/images/solo.jpg',
    22: 'assets/images/nguyen-ton.jpg',
    23: 'assets/images/nguyen-ton.jpg',
    24: 'assets/images/conan.jpg',
    25: 'assets/images/toanchucphapsu.jpg',
    26: 'assets/images/one-piece.jpg',
};

// ============================================================
// DANH SÁCH TRUYỆN CHÍNH XÁC - ảnh lấy từ server
// ============================================================
function getComics() {
    const BASE = 'https://truyen-backend.onrender.com/uploads/comics';
    const data = [];

    // ===== 26 TRUYỆN CÓ ẢNH THẬT =====
    const realComics = [
        { id:1,  title:"Đảo Hải Tặc (One Piece)",     image:`${BASE}/one-piece.jpg`,          chapter:1105, isHot:true,  category:"Manga",    views:"1.2M",  author:"Oda Eiichiro",       status:"Đang tiến hành", description:"Monkey D. Luffy và băng hải tặc Mũ Rơm trên hành trình tìm kho báu One Piece bí ẩn nhất thế giới." },
        { id:2,  title:"Thám Tử Conan",               image:`${BASE}/conan.jpg`,               chapter:1090, isHot:true,  category:"Trinh thám",views:"900K",  author:"Gosho Aoyama",       status:"Đang tiến hành", description:"Thám tử thiên tài Kudo Shinichi bị thu nhỏ thành đứa trẻ, phá án dưới cái tên Edogawa Conan." },
        { id:3,  title:"Chú Thuật Hồi Chiến",         image:`${BASE}/jujutsu-kaisen.jpg`,      chapter:240,  isHot:true,  category:"Action",   views:"500K",  author:"Gege Akutami",       status:"Đã hoàn thành",  description:"Yuji Itadori nuốt ngón tay của Ryomen Sukuna và bước vào thế giới Chú Thuật nguy hiểm." },
        { id:4,  title:"Thanh Gươm Diệt Quỷ",         image:`${BASE}/kimetsu-no-yaiba.jpg`,    chapter:205,  isHot:true,  category:"Action",   views:"2.5M",  author:"Koyoharu Gotouge",   status:"Đã hoàn thành",  description:"Tanjiro Kamado gia nhập đội diệt quỷ để cứu em gái Nezuko bị biến thành quỷ." },
        { id:5,  title:"One Punch Man",                image:`${BASE}/one-punch-man.jpg`,       chapter:201,  isHot:true,  category:"Manga",    views:"800K",  author:"ONE & Yusuke Murata",status:"Đang tiến hành", description:"Saitama - anh hùng có thể hạ gục mọi kẻ thù chỉ bằng một cú đấm đang tìm kiếm đối thủ xứng tầm." },
        { id:6,  title:"Toàn Chức Pháp Sư",           image:`${BASE}/toan-chuc-phap-su.jpg`,   chapter:758,  isHot:true,  category:"Manhua",   views:"100K",  author:"Loạn",               status:"Đang tiến hành", description:"Mo Fan bước vào thế giới ma pháp và sở hữu hệ thống ma pháp đặc biệt giúp anh trở nên vô địch." },
        { id:7,  title:"Naruto",                       image:`${BASE}/one-piece.jpg`,           chapter:700,  isHot:false, category:"Manga",    views:"3M",    author:"Masashi Kishimoto",  status:"Đã hoàn thành",  description:"Uzumaki Naruto, cậu bé chứa cửu vĩ, ước mơ trở thành Hokage vĩ đại nhất làng Lá." },
        { id:8,  title:"Dragon Ball Super",            image:`${BASE}/one-punch-man.jpg`,       chapter:100,  isHot:false, category:"Manga",    views:"2M",    author:"Akira Toriyama",     status:"Đang tiến hành", description:"Son Goku tiếp tục cuộc hành trình trở nên mạnh mẽ hơn trong vũ trụ bao la." },
        { id:9,  title:"Bleach",                       image:`${BASE}/jujutsu-kaisen.jpg`,      chapter:686,  isHot:false, category:"Manga",    views:"1.5M",  author:"Tite Kubo",          status:"Đã hoàn thành",  description:"Ichigo Kurosaki nhận sức mạnh của thần chết và chiến đấu bảo vệ Soul Society." },
        { id:10, title:"Attack on Titan",              image:`${BASE}/attack-on-titan.jpg`,     chapter:139,  isHot:true,  category:"Manga",    views:"2M",    author:"Hajime Isayama",     status:"Đã hoàn thành",  description:"Trong thế giới bị Titan thống trị, Eren Yeager chiến đấu để tự do cho nhân loại." },
        { id:11, title:"Solo Leveling",                image:`${BASE}/solo-leveling.jpg`,       chapter:200,  isHot:true,  category:"Manhwa",   views:"1.8M",  author:"Chugong",            status:"Đã hoàn thành",  description:"Sung Jinwoo - thợ săn yếu nhất thế giới nhận được hệ thống đặc biệt và bắt đầu level up một mình." },
        { id:12, title:"Hunter x Hunter",              image:`${BASE}/conan.jpg`,               chapter:400,  isHot:false, category:"Manga",    views:"1.2M",  author:"Yoshihiro Togashi",  status:"Đang tiến hành", description:"Gon Freecss tìm kiếm cha mình và bước vào thế giới Hunter đầy nguy hiểm." },
        { id:13, title:"Spy x Family",                 image:`${BASE}/jujutsu-kaisen.jpg`,      chapter:100,  isHot:false, category:"Manga",    views:"600K",  author:"Tatsuya Endo",       status:"Đang tiến hành", description:"Điệp viên Loid ghép gia đình giả để thực hiện nhiệm vụ bí mật, không ngờ vợ cũng là sát thủ." },
        { id:14, title:"My Hero Academia",             image:`${BASE}/one-punch-man.jpg`,       chapter:430,  isHot:false, category:"Manga",    views:"900K",  author:"Kohei Horikoshi",    status:"Đã hoàn thành",  description:"Izuku Midoriya không có siêu năng lực nhưng được thừa hưởng sức mạnh của anh hùng số 1." },
        { id:15, title:"Fullmetal Alchemist",          image:`${BASE}/attack-on-titan.jpg`,     chapter:108,  isHot:false, category:"Manga",    views:"700K",  author:"Hiromu Arakawa",     status:"Đã hoàn thành",  description:"Hai anh em Elric dùng thuật giả kim tìm Đá Hiền Triết để phục hồi thân thể đã mất." },
        { id:16, title:"Yêu Thần Ký",                 image:`${BASE}/yeu-than-ky.jpg`,         chapter:500,  isHot:false, category:"Manhua",   views:"450K",  author:"Nhược Thủy",         status:"Đang tiến hành", description:"Ninh Khải bước vào thế giới tu tiên đầy hiểm nguy và tìm kiếm đỉnh cao của tu luyện." },
        { id:17, title:"Chainsaw Man",                 image:`${BASE}/jujutsu-kaisen.jpg`,      chapter:180,  isHot:false, category:"Manga",    views:"500K",  author:"Tatsuki Fujimoto",   status:"Đang tiến hành", description:"Denji nghèo khổ hợp nhất với con chó quỷ của mình trở thành Chainsaw Man huyền thoại." },
        { id:18, title:"Vinland Saga",                 image:`${BASE}/attack-on-titan.jpg`,     chapter:200,  isHot:false, category:"Manga",    views:"300K",  author:"Makoto Yukimura",    status:"Đang tiến hành", description:"Thorfinn Viking báo thù cho cha và tìm kiếm vùng đất hòa bình Vinland." },
        { id:19, title:"Bạch Luyện Thành Thần",        image:`${BASE}/bach-luyen.jpg`,          chapter:600,  isHot:false, category:"Manhua",   views:"350K",  author:"Bạch Tử",            status:"Đang tiến hành", description:"Hành trình tu luyện của thiên tài luyện đan từ phàm nhân đến thần thánh." },
        { id:20, title:"Black Clover",                 image:`${BASE}/one-piece.jpg`,           chapter:370,  isHot:false, category:"Manga",    views:"400K",  author:"Yuki Tabata",        status:"Đang tiến hành", description:"Asta không có ma pháp nhưng quyết tâm trở thành Vua Ma Pháp." },
        { id:21, title:"Re:Zero",                      image:`${BASE}/solo-leveling.jpg`,       chapter:90,   isHot:false, category:"Manga",    views:"280K",  author:"Tappei Nagatsuki",   status:"Đang tiến hành", description:"Natsuki Subaru bị triệu hồi vào thế giới khác với năng lực quay về cái chết." },
        { id:22, title:"Overlord",                     image:`${BASE}/nguyen-ton.jpg`,          chapter:80,   isHot:false, category:"Manga",    views:"260K",  author:"Kugane Maruyama",    status:"Đang tiến hành", description:"Game thủ Ainz Ooal Gown bị kẹt trong game YGGDRASIL và thống trị thế giới mới." },
        { id:23, title:"Nguyên Tôn",                   image:`${BASE}/nguyen-ton.jpg`,          chapter:1500, isHot:true,  category:"Manhua",   views:"600K",  author:"Thiên Tằm Thổ Đậu",  status:"Đang tiến hành", description:"Chu Nguyên hành trình tu luyện trong vũ trụ bao la, chinh phục đỉnh cao Nguyên Tôn." },
        { id:24, title:"Lookism",                      image:`${BASE}/conan.jpg`,               chapter:480,  isHot:false, category:"Manhwa",   views:"600K",  author:"Park Tae-joon",      status:"Đang tiến hành", description:"Daniel Park phát hiện mình có thể chuyển đổi giữa hai thân xác - xấu và đẹp." },
        { id:25, title:"Đấu Phá Thương Khung",         image:`${BASE}/dau-pha-thuong-khung.jpg`,chapter:500,  isHot:true,  category:"Manhua",   views:"750K",  author:"Thiên Tằm Thổ Đậu",  status:"Đang tiến hành", description:"Tiêu Viêm mất đi phẩm cấp, quyết tâm phục hồi và trở thành đỉnh cao Đấu Đế." },
        { id:26, title:"Berserk",                      image:`${BASE}/attack-on-titan.jpg`,     chapter:374,  isHot:false, category:"Manga",    views:"800K",  author:"Kentaro Miura",      status:"Đang tiến hành", description:"Guts chiến binh cô độc mang Thanh Gươm Đen vĩ đại, chiến đấu chống lại vận mệnh tối tăm." },
    ];

    realComics.forEach(c => {
        c.time = "Đang cập nhật";
        c.pagesPerChapter = 18;
        c.latest_chapter = c.chapter;
        data.push(c);
    });

    // Sinh thêm truyện demo từ id 27+
    for (let i = 27; i <= 200; i++) {
        const imgIndex = (i * 3) % realComics.length;
        const cat = categories[i % categories.length];
        data.push({
            id: i,
            title: `Truyện Tranh Số ${i} - ${cat}`,
            image: realComics[imgIndex].image,
            chapter: (i * 3) % 300 + 10,
            latest_chapter: (i * 3) % 300 + 10,
            isHot: false,
            category: cat,
            views: ((i * 15) % 900) + "K",
            author: "Tác giả Demo",
            status: "Đang tiến hành",
            time: "Đang cập nhật",
            description: `Nội dung của truyện tranh số ${i} thuộc thể loại ${cat}.`,
            pagesPerChapter: 15 + (i % 10)
        });
    }

    return data;
}

const comicsData = getComics();
window.SLIDES_CHAPTERS = window.SLIDES_CHAPTERS || [];

window.SLIDES_CHAPTERS.push({
  chapter: 1,
  title: "Chương 1: Internet Backbone & Kết nối Liên mạng IP",
  shortTitle: "Ch.1 Backbone & IP",
  pdfFile: "../IT5651 handout_Chương 1_Internet backbone và kết nối liên mạng IP.pdf",
  slides: [
    {
      num: 1,
      pdfPage: 1,
      img: "slides/ch1/s01.webp",
      title: "Trang bìa: Internet Backbone & Kết nối Liên mạng IP",
      summary: "Slide mở đầu Chương 1 học phần Thiết kế & Triển khai Mạng IP (IT5651), giới thiệu chủ đề tổng quan về cấu trúc xương sống Internet (Internet Backbone) và cơ chế kết nối liên mạng IP (IP Internetworking).",
      details: [
        "<strong>Trọng tâm chương:</strong> Làm rõ cách Internet được tổ chức thành hệ thống phân tầng từ lõi toàn cầu (Tier 1) tới mạng truy nhập doanh nghiệp/gia đình và cách gói tin IP di chuyển từ đầu cuối tới đầu cuối.",
        "<strong>Bối cảnh môn học:</strong> Chương 1 đặt nền tảng kiến thức về địa chỉ IP/CIDR, bảng định tuyến, giao thức ICMP, tường lửa Linux <code>iptables</code> và khái niệm Hệ thống tự trị (AS) trước khi đi sâu vào IGP (Chương 2) và BGP (Chương 3)."
      ],
      exampleOrTip: "",
      theorySectionId: "c1-backbone",
      relatedUids: []
    },
    {
      num: 2,
      pdfPage: 1,
      img: "slides/ch1/s02.webp",
      title: "Mục lục nội dung Chương 1 (Tiếng Việt)",
      summary: "Liệt kê 6 chủ đề cốt lõi của Chương 1 từ vĩ mô (kiến trúc Backbone Internet, kết nối mạng business) đến vi mô (đóng gói/chuyển tiếp gói tin IP end-to-end, bảng routing và phương pháp định tuyến).",
      details: [
        "<strong>Mạch kiến thức 1 (Hạ tầng):</strong> Kiến trúc backbone phân tầng (Tier 1/2/3, IXP) và cách tổ chức kết nối mạng nghiệp vụ (business network) vào trục backbone.",
        "<strong>Mạch kiến thức 2 (Cơ chế IP):</strong> Kết nối liên mạng (IP internetworking), vai trò Gateway/Router, bảng định tuyến, hai giải thuật chuyển tiếp IP (nội mạng vs liên mạng) và phân biệt routing tĩnh/động."
      ],
      exampleOrTip: "",
      theorySectionId: "c1-backbone",
      relatedUids: []
    },
    {
      num: 3,
      pdfPage: 2,
      img: "slides/ch1/s03.webp",
      title: "Mục lục nội dung Chương 1 (Tiếng Anh)",
      summary: "Bản tiếng Anh song ngữ của Slide 2 nhằm giúp sinh viên làm quen với thuật ngữ chuyên ngành chuẩn quốc tế như Internetworking, End-to-End IP Connection, Intra-Network và Inter-Network forwarding.",
      details: [
        "<strong>Thuật ngữ cần nhớ:</strong> <em>Intra-Network</em> là chuyển tiếp trong cùng một mạng LAN (dựa vào MAC/Broadcast), còn <em>Inter-Network</em> là chuyển tiếp qua các mạng khác nhau (dựa vào Router/IP).",
        "<strong>Chuẩn bị cho các slide sau:</strong> Toàn bộ slide bài giảng thường trình bày song song các cặp slide tiếng Việt và tiếng Anh với nội dung tương đương."
      ],
      exampleOrTip: "",
      theorySectionId: "c1-backbone",
      relatedUids: []
    },
    {
      num: 4,
      pdfPage: 2,
      img: "slides/ch1/s04.webp",
      title: "Mô hình Internet 2003 & Bài tập phân tích hạ tầng",
      summary: "Minh họa kiến trúc kết nối Internet giai đoạn 2003 (trích sách Tanenbaum 4th ed.) và đặt câu hỏi thảo luận về chức năng các thành phần, tổ chức quản lý và sự tiến hóa của chúng.",
      details: [
        "<strong>Các thành phần trên sơ đồ:</strong> Người dùng (<code>Client</code>) quay số qua hệ thống điện thoại (<code>Telephone system</code>) tới điểm hiện diện (<code>POP</code>) của <code>Regional ISP</code>, đi qua điểm truy nhập mạng (<code>NAP</code>) lên trục <code>Backbone</code> để tới <code>Corporate LAN</code> hoặc <code>Server farm</code>.",
        "<strong>Điểm đã lỗi thời cần cập nhật:</strong> Kết nối quay số (Dial-up qua đường thoại) đã bị thay bằng cáp quang FTTH/DSL/4G-5G; <code>NAP</code> do chính phủ quản lý trước đây được thay bằng các trạm trung chuyển ngang hàng <code>IXP</code> thương mại; <code>Server farm</code> phát triển thành các siêu trung tâm dữ liệu (<code>Data center</code>).",
        "<strong>Phân biệt mạng và mạng con:</strong> Mỗi cụm <code>Corporate LAN</code>, mạng truy nhập tại POP, mạng vùng của Regional ISP và mạng lõi Backbone là các mạng/mạng con (subnet) độc lập được nối với nhau qua các <code>Router</code>."
      ],
      exampleOrTip: "Đi thi/vấn đáp thường hỏi: Thành phần nào trong mô hình 2003 không còn phổ biến ngày nay? Đáp án: Telephone system (Dial-up modem) và NAP — nay là FTTH/CMTS/Mobile và IXP.",
      theorySectionId: "c1-backbone",
      relatedUids: ["Q-025", "Q-026"]
    },
    {
      num: 5,
      pdfPage: 3,
      img: "slides/ch1/s05.webp",
      title: "Mô hình Internet 2003 (Bản tiếng Anh)",
      summary: "Phiên bản tiếng Anh của bài tập phân tích mô hình Internet 2003, nhấn mạnh kỹ năng nhận diện thành phần phần cứng/logic và ánh xạ tới các nhà mạng thực tế.",
      details: [
        "<strong>Tổ chức vận hành thực tế:</strong> Ở Việt Nam, vai trò <code>Regional ISP / Tier 3</code> tương ứng với VNPT, Viettel, FPT Telecom; các tổ chức điều phối tên miền/IP là ICANN, APNIC, VNNIC (quản lý trạm VNIX).",
        "<strong>Cách nhìn topo theo tầng:</strong> Đường nét nối giữa Client → Telephone → POP → Regional ISP → Backbone → NAP → Server farm phản ánh đường đi vật lý và phân vùng quản trị từ mạng truy nhập lên mạng lõi."
      ],
      exampleOrTip: "Lưu ý phân biệt giữa đơn vị vận hành hạ tầng vật lý (ISP, nhà mạng Backbone) với tổ chức cấp phát tài nguyên số (ICANN, APNIC, VNNIC).",
      theorySectionId: "c1-backbone",
      relatedUids: ["Q-025", "Q-026"]
    },
    {
      num: 6,
      pdfPage: 3,
      img: "slides/ch1/s06.webp",
      title: "Mô hình Internet 2020: Hạ tầng băng rộng, IXP & Data Center",
      summary: "Sơ đồ Internet hiện đại (Tanenbaum 5th ed.) cho thấy sự thay thế hoàn toàn hạ tầng quay số cũ bằng cáp quang FTTH, DSL/DSLAM, Cable/CMTS, di động 3G/4G/5G và cơ chế Peering qua IXP.",
      details: [
        "<strong>Đa dạng hóa mạng truy nhập (Access):</strong> Hộ gia đình kết nối qua <code>Fiber (FTTH)</code>, <code>DSL + DSLAM</code> hoặc truyền hình cáp (<code>Cable modem + CMTS</code>) tới <code>POP</code> của ISP; thiết bị di động đi qua trạm thu phát sóng vô tuyến vào mạng lõi di động.",
        "<strong>Liên kết ngang hàng tại IXP:</strong> Đường nét đứt <code>Peering at IXP</code> nối trực tiếp giữa các <code>Other ISPs</code> và <code>Tier 1 ISP</code> giúp lưu lượng nội địa/khu vực trao đổi trực tiếp mà không phải trả phí transit vòng ra trục quốc tế.",
        "<strong>Luồng dữ liệu (Data path):</strong> Đường mũi tên xám đậm minh họa một luồng dữ liệu thực tế đi từ thuê bao cáp/DSL qua POP → ISP → Peering tại IXP → Tier 1 Backbone → <code>Data center</code>."
      ],
      exampleOrTip: "Thực tế Việt Nam: Khi đứt cáp quang biển quốc tế, truy cập báo điện tử/ngân hàng trong nước vẫn nhanh vì các ISP (FPT, Viettel, VNPT) peering trực tiếp qua IXP quốc gia (VNIX).",
      theorySectionId: "c1-backbone",
      relatedUids: ["Q-025", "Q-026", "EXT-002"]
    },
    {
      num: 7,
      pdfPage: 4,
      img: "slides/ch1/s07.webp",
      title: "Phân tầng Tier Networks (Tier 1 / 2 / 3) & Vai trò BGP",
      summary: "Giải thích cấu trúc phân cấp kinh tế–kỹ thuật của mạng lõi Internet theo 3 tầng Tier và cách giao thức BGP liên kết các Hệ thống tự trị (AS) để hình thành Internet toàn cầu.",
      details: [
        "<strong>Tier 1 Network (Lõi toàn cầu):</strong> Là mạng IP có thể kết nối tới mọi mạng khác trên Internet thông qua quan hệ <strong>Peering</strong> ngang hàng dựa trên <em>Peering Policy</em> mà <strong>không cần mua transit</strong> từ bất kỳ ai. Bảng định tuyến của Tier 1 là <strong>Default-free</strong> (chứa đầy đủ các tuyến toàn cầu, không dùng default route).",
        "<strong>Mô hình kinh doanh Uplink / Downlink:</strong> Tier 1 bán buôn lưu lượng xuống Tier 2; Tier 2 tiếp tục kết nối xuống Tier 3 (ISP nội địa); cuối cùng ISP bán kết nối Internet cho người dùng cuối (end-user).",
        "<strong>Phối hợp BGP và IGP:</strong> Mỗi Tier thường là một hoặc nhiều <strong>AS</strong>. <code>BGP</code> chạy ở biên để trao đổi thông tin định tuyến giữa các AS, kết hợp với <code>IGP</code> (RIP, OSPF) chạy bên trong từng AS để tạo nên bảng định tuyến hoàn chỉnh."
      ],
      exampleOrTip: "Bẫy đi thi: Tier 1 KHÔNG mua transit và bảng định tuyến là Default-free (không cấu hình 0.0.0.0/0 trỏ ra ngoài). Nếu một mạng phải mua transit để đi tới một phần Internet, đó là Tier 2 hoặc Tier 3.",
      theorySectionId: "c1-backbone",
      relatedUids: ["Q-025", "EXT-001"]
    },
    {
      num: 8,
      pdfPage: 4,
      img: "slides/ch1/s08.webp",
      title: "Phân tầng Tier Networks & BGP (Bản tiếng Anh)",
      summary: "Phiên bản tiếng Anh của Slide 7, làm rõ các khái niệm Default-free, Peering Policy, wholesale traffic giữa Tier 1 → Tier 2 → Tier 3 và sự kết hợp giữa BGP và IGP.",
      details: [
        "<strong>Ý nghĩa của Default-free:</strong> Router ở lõi Tier 1 phải biết đường tới mọi prefix hợp lệ trên Internet (DFZ — Default-Free Zone); nếu gặp địa chỉ không có trong bảng, gói tin bị hủy chứ không đẩy lên cấp trên vì không có cấp nào cao hơn Tier 1.",
        "<strong>BGP như 'chất keo' liên mạng:</strong> Sơ đồ góc phải cho thấy các <code>BGP router</code> đặt ở biên mỗi <code>AS</code> giao tiếp với nhau để gắn kết hàng chục nghìn AS độc lập thành một mạng Internet thống nhất."
      ],
      exampleOrTip: "Nhớ cặp thuật ngữ: Peering (ngang hàng, thường miễn phí giữa các bên tương đương) vs Transit (trả tiền mua băng thông đi toàn cầu từ nhà mạng cấp trên).",
      theorySectionId: "c1-backbone",
      relatedUids: ["Q-025", "EXT-001"]
    },
    {
      num: 9,
      pdfPage: 5,
      img: "slides/ch1/s09.webp",
      title: "Danh sách các nhà mạng Tier 1 Backbone thực tế trên thế giới",
      summary: "Bảng thống kê các tập đoàn viễn thông Tier 1 toàn cầu kèm số hiệu AS (ASN), thứ hạng CAIDA AS Rank, chiều dài tuyến cáp quang và chính sách Peering công khai.",
      details: [
        "<strong>Các đại diện tiêu biểu:</strong> <code>CenturyLink / Level 3</code> (AS3356 — hạng 1 CAIDA, AS3549), <code>Telia Carrier</code> (AS1299 — hạng 2), <code>GTT</code> (AS3257 — hạng 3), <code>NTT Communications</code> (AS2914 — hạng 5), <code>Tata Communications</code> (AS6453 — hạng 6), <code>AT&amp;T</code> (AS7018), <code>Verizon/UUNET</code> (AS701), <code>Orange OpenTransit</code> (AS5511), <code>PCCW Global</code> (AS3491).",
        "<strong>Bản chất hạ tầng vật lý:</strong> Các Tier 1 sở hữu hàng trăm nghìn km cáp quang xuyên lục địa và cáp biển liên đại dương, kèm <em>Peering Policy</em> rất khắt khe (yêu cầu đối tác phải có lưu lượng cân xứng và phủ sóng đa khu vực)."
      ],
      exampleOrTip: "Thứ hạng CAIDA và các ASN như AS3356 (Level 3), AS7018 (AT&T), AS701 (Verizon), AS2914 (NTT) thường xuất hiện khi lấy ví dụ thực tế về AS Tier 1.",
      theorySectionId: "c1-backbone",
      relatedUids: ["EXT-001"]
    },
    {
      num: 10,
      pdfPage: 5,
      img: "slides/ch1/s10.webp",
      title: "Internet Backbone mức 3: ISP và kết nối IXP tại Việt Nam",
      summary: "Phân tích vị trí của các ISP cấp quốc gia (Tier 3) thông qua ví dụ hạ tầng kết nối quốc tế của FPT Telecom và vai trò của IXP trong tối ưu lưu lượng.",
      details: [
        "<strong>Vị thế của Tier 3 (ISP):</strong> Các ISP như FPT, VNPT, Viettel mua kết nối (uplink) từ các nhà mạng Tier 2/quốc tế và bán dịch vụ truy nhập (FTTH, Leased Line) cho hộ gia đình và doanh nghiệp.",
        "<strong>Dự phòng đa tuyến quốc tế:</strong> Sơ đồ minh họa FPT kết nối ra quốc tế qua nhiều tuyến cáp biển (AAG, APG, IA, AAE-1) và cáp đất liền đi Trung Quốc, Campuchia, Lào để đảm bảo tính sẵn sàng cao.",
        "<strong>Peering qua IXP:</strong> Các ISP trong cùng quốc gia kết nối chéo tại IXP (như VNIX) nhằm giữ lưu lượng nội địa ở lại trong nước, giảm độ trễ và tiết kiệm chi phí thuê băng thông quốc tế."
      ],
      exampleOrTip: "Câu hỏi Q-026 trong ngân hàng đề hỏi trực tiếp về vai trò của ISP Việt Nam (Viettel, VNPT, FPT): thuộc tầng Tier 3 và peering qua IXP để giảm phụ thuộc bên ngoài.",
      theorySectionId: "c1-backbone",
      relatedUids: ["Q-026", "EXT-002"]
    },
    {
      num: 11,
      pdfPage: 6,
      img: "slides/ch1/s11.webp",
      title: "Tier 3 Internet Backbone: ISP (Bản tiếng Anh)",
      summary: "Phiên bản tiếng Anh của Slide 10, nhấn mạnh mô hình mua kết nối từ Tier 2, bán dịch vụ cho end-user và thiết lập peering tại IXP để giảm phụ thuộc bên ngoài.",
      details: [
        "<strong>Single-homed vs Multi-homed ISP:</strong> Một ISP hiện đại thường kết nối nhiều uplink tới nhiều nhà mạng cấp trên khác nhau (multi-homed) và tham gia IXP để tránh điểm lỗi đơn (single point of failure).",
        "<strong>Lợi ích kinh tế của IXP:</strong> Lưu lượng trao đổi qua IXP giữa hai ISP thường không tính phí theo dung lượng như đường transit, giúp giảm giá thành Internet cho người dùng cuối."
      ],
      exampleOrTip: "Phân biệt rõ: Peering tại IXP chỉ giúp trao đổi traffic tới mạng của các đối tác peering và khách hàng của họ, không thay thế hoàn toàn đường Transit để đi toàn bộ phần Internet còn lại.",
      theorySectionId: "c1-backbone",
      relatedUids: ["Q-026", "EXT-002"]
    },
    {
      num: 12,
      pdfPage: 6,
      img: "slides/ch1/s12.webp",
      title: "Khái niệm kết nối liên mạng (Internetworking): Phân cấp vs Phẳng",
      summary: "Làm rõ bản chất kỹ thuật của Internet: tuy tổ chức quản trị theo phân cấp (LAN → mạng tổ chức → Internet), nhưng cơ chế chuyển gói tin IP thực tế lại vận hành theo mô hình 'phẳng' (flat) hop-by-hop.",
      details: [
        "<strong>Phân biệt Router nội bộ và Router biên:</strong> Khi 'zoom out' một mạng, bên trong gồm nhiều mạng nhỏ hơn nối qua <strong>Internal router</strong> (chạy <code>IGP</code>), còn các router kết nối ra mạng khác gọi là <strong>Border router</strong> (chạy <code>BGP</code>).",
        "<strong>Đơn vị nhỏ nhất là LAN:</strong> Gồm các trạm cuối (PC, server, IoT) và một router đóng vai trò cửa ngõ (<code>Gateway</code> — First-Hop Router <code>FHR</code> / Last-Hop Router <code>LHR</code>) để đi ra ngoài.",
        "<strong>Tại sao gọi là kết nối 'phẳng' (Flat):</strong> Về mặt quản lý là phân cấp, nhưng khi gói tin IP thực sự di chuyển, không có thiết bị trung tâm điều phối; mọi router đều xử lý ngang hàng theo cơ chế <strong>store &amp; forward</strong> từng chặng (hop-by-hop) dựa trên địa chỉ IP đích."
      ],
      exampleOrTip: "Câu hỏi lý thuyết kinh điển: Tại sao kiến trúc quản trị là phân cấp nhưng truyền gói tin IP thực tế lại là phẳng? Vì ở tầng IP, gói tin chỉ đi lần lượt store-and-forward qua từng router kế tiếp không phân biệt cấp bậc.",
      theorySectionId: "c1-internetworking",
      relatedUids: ["Q-027", "EXT-010"]
    },
    {
      num: 13,
      pdfPage: 7,
      img: "slides/ch1/s13.webp",
      title: "Khái niệm kết nối liên mạng (Bản tiếng Anh)",
      summary: "Phiên bản tiếng Anh của Slide 12, tóm lược cấu trúc từ LAN đơn vị nhỏ nhất tới liên kết các mạng bằng Internal/Border Router và quá trình chuyển tiếp phẳng store-and-forward.",
      details: [
        "<strong>Vai trò của FHR / LHR trên sơ đồ:</strong> <code>FHR</code> (First-Hop Router) là gateway đầu tiên nhận gói tin từ máy nguồn rời khỏi LAN; <code>LHR</code> (Last-Hop Router) là gateway cuối cùng giao gói tin vào LAN chứa máy đích.",
        "<strong>Tách biệt miền định tuyến:</strong> IGP chỉ chịu trách nhiệm tìm đường trong phạm vi một mạng (một AS), còn BGP kết nối giữa các router biên thuộc các AS khác nhau."
      ],
      exampleOrTip: "Nắm chắc định nghĩa <code>IP</code> (Internet Protocol) và vai trò tầng mạng (Layer 3) là tầng duy nhất tạo ra sự thống nhất toàn cầu bất chấp sự khác biệt của tầng vật lý/liên kết dữ liệu bên dưới.",
      theorySectionId: "c1-internetworking",
      relatedUids: ["Q-006", "EXT-010"]
    },
    {
      num: 14,
      pdfPage: 7,
      img: "slides/ch1/s14.webp",
      title: "Mô hình kết nối IP End-to-End qua các chặng LAN và Router",
      summary: "Mô tả đầy đủ hành trình từ đầu cuối tới đầu cuối (End-to-End) của một gói tin IP từ trạm A (Network #1) sang trạm X (Network #n) qua chuỗi nhiều mạng LAN và router trung gian.",
      details: [
        "<strong>3 giai đoạn của kết nối End-to-End:</strong> (1) <em>LAN broadcast connection</em> từ trạm truyền <code>A</code> tới gateway <code>R1</code> (FHR); (2) <em>Inter-networking (store &amp; forward)</em> từ <code>R1 → R2 → R4 → R6 → ... → Rn</code>; (3) <em>LAN broadcast connection</em> từ gateway đích <code>Rn</code> (LHR) tới trạm nhận <code>X</code>.",
        "<strong>Cơ chế trên LAN nội bộ:</strong> Các trạm trong cùng mạng LAN nối chung môi trường vật lý/switch; khi gửi xuống tầng 2, frame được phát tới các trạm trong broadcast domain để gateway (<code>R1</code>) bắt lấy và xử lý tiếp.",
        "<strong>Diễn giải chuỗi đường đi trên hình:</strong> <code>[A → B,S,R1]</code> nghĩa là trên Network #1, frame đi qua hạ tầng chia sẻ/switch tới R1; tiếp theo <code>[R1 → C,D,R2]</code> qua Network #2, rồi qua các đường nối điểm-điểm/backbone tới Rn và cuối cùng <code>[Rn → Y,S,X]</code>."
      ],
      exampleOrTip: "Chú ý: Dù A và X giao tiếp trực tiếp với nhau ở tầng Ứng dụng/TCP, ở bên dưới tầng IP lại là tổng hợp của nhiều bước nhảy độc lập qua các miền LAN khác nhau.",
      theorySectionId: "c1-internetworking",
      relatedUids: ["Q-027", "Q-028", "Q-029"]
    },
    {
      num: 15,
      pdfPage: 8,
      img: "slides/ch1/s15.webp",
      title: "Mô hình kết nối IP End-to-End (Bản tiếng Anh)",
      summary: "Phiên bản tiếng Anh của Slide 14, hệ thống hóa lại mô hình 3 pha (LAN → Router store & forward → LAN) và vai trò tra cứu bảng định tuyến tại từng Gateway/Router.",
      details: [
        "<strong>Phân biệt vai trò trong mạng:</strong> Máy trạm thông thường (A, B, X, Y) chỉ quan tâm gửi ra <code>Gateway</code> khi đích ở ngoài LAN; còn Router (R1..Rn) phải chạy thuật toán tìm đường để xác định <code>next-hop router</code>.",
        "<strong>Sơ đồ đa đường:</strong> Trên phần lõi giữa <code>R2</code> và <code>R6</code> có hai nhánh song song (<code>R2-R4-R6</code> và <code>R2-R3-R5-R6</code>), đặt tiền đề cho việc chọn đường tối ưu ở các slide bảng định tuyến sau."
      ],
      exampleOrTip: "Unicast là phương pháp truyền tin 1-1 (từ một nguồn tới một đích xác định) — kiến thức hay hỏi trong câu Q-001.",
      theorySectionId: "c1-internetworking",
      relatedUids: ["Q-001", "Q-027", "Q-028"]
    },
    {
      num: 16,
      pdfPage: 8,
      img: "slides/ch1/s16.webp",
      title: "Chồng giao thức TCP/IP qua các bước nhảy (Hop-by-Hop)",
      summary: "So sánh ngăn xếp giao thức tại nút mạng đầu cuối (đủ 5 tầng) và tại Router trung gian (chỉ xử lý tới tầng Network/IP) để giải thích cơ chế đóng gói và chuyển tiếp từng chặng.",
      details: [
        "<strong>Nút mạng đầu cuối vs Router vs Switch:</strong> Nút đầu cuối chạy đủ 5 tầng (Physical → Datalink → Network → Transport → Application); <strong>Router chỉ hoạt động đến tầng 3 (Network)</strong> để đọc IP đích và định tuyến; <strong>Switch chỉ hoạt động đến tầng 2 (Datalink)</strong> nên không tham gia định tuyến IP.",
        "<strong>3 bước xử lý chuẩn tại Router:</strong> (1) Nhận frame từ tầng Datalink và tách lấy gói tin IP; (2) Tra bảng định tuyến tìm địa chỉ IP của bước nhảy kế tiếp (<code>next hop</code>); (3) Đóng gói lại vào frame tầng Datalink mới và đẩy ra cổng vật lý tương ứng.",
        "<strong>Ý nghĩa của mỗi 'Hop':</strong> Kết nối logic End-to-End ở tầng Transport/Application được thực hiện bằng chuỗi các hop ở tầng IP, và mỗi hop tầng IP lại dựa trên một kết nối trực tiếp ở tầng Datalink."
      ],
      exampleOrTip: "Câu hỏi Q-028: Trong mỗi bước nhảy IP, hai router giao tiếp qua tầng 2 (Data Link) -> hai router đó phải kết nối trực tiếp vật lý (trên cùng một liên kết/subnet) với nhau!",
      theorySectionId: "c1-internetworking",
      relatedUids: ["Q-027", "Q-028", "Q-029"]
    },
    {
      num: 17,
      pdfPage: 9,
      img: "slides/ch1/s17.webp",
      title: "Bảng định tuyến (Routing Table) tại Gateway và Router",
      summary: "Minh họa cấu trúc bảng định tuyến theo quy tắc <Destination Network IP> → <Next Hop> trên từng router R1..Rn trong mô hình mạng nhiều nhánh.",
      details: [
        "<strong>Quy tắc ánh xạ:</strong> Router không lưu đường tới từng máy trạm đơn lẻ mà lưu theo <strong>địa chỉ mạng đích</strong> (<code>Network IP</code>) ánh xạ sang <code>Next Hop</code> (router kế tiếp) hoặc <code>direct</code> (nếu mạng đó nối trực tiếp vào chính router).",
        "<strong>Bất biến IP trên đường đi:</strong> Ghi chú giữa slide nhấn mạnh gói tin IP từ A → X luôn giữ nguyên cặp <code>(IPa → IPx)</code> gồm <code>IPnet + IPhost</code> trong suốt hành trình qua R1..Rn; router chỉ đọc phần <code>IPnet_x</code> để tra bảng.",
        "<strong>Bài toán cân nhắc:</strong> Tại R2 đi Network #n có thể chọn R3 hoặc R4 (<code>R3 | R4</code>); ở cuối slide đặt câu hỏi mở: <em>How about routing with classless IP?</em> — dẫn nhập sang CIDR và Longest Prefix Match."
      ],
      exampleOrTip: "Cẩn thận đọc cột Next Hop: nếu bảng ghi 'direct' nghĩa là router gắn trực tiếp vào mạng đích và có thể dùng ARP tìm MAC máy đích; nếu ghi IP router kế tiếp thì phải đóng gói MAC của router đó.",
      theorySectionId: "c1-forwarding",
      relatedUids: ["Q-029", "Q-007", "Q-010"]
    },
    {
      num: 18,
      pdfPage: 9,
      img: "slides/ch1/s18.webp",
      title: "Hai giải thuật chuyển tiếp gói tin IP (Tại trạm nguồn & Tại Router)",
      summary: "Trình bày sơ đồ khối chuẩn cho hai thuật toán cốt lõi của tầng IP: quyết định gửi nội bộ hay ra gateway tại trạm nguồn, và lưu đồ 4 nhánh xử lý gói tin tại router trung gian.",
      details: [
        "<strong>Giải thuật tại trạm truyền (bên trái):</strong> Thực hiện phép AND giữa IP đích với Subnet Mask của mình để kiểm tra cùng mạng hay khác mạng. Nếu <em>nội bộ</em> → dùng ARP phân giải IP đích thành MAC đích; nếu <em>ra ngoài</em> → dùng ARP lấy MAC của <code>Default Gateway</code> (nhưng IP đích trong header vẫn giữ nguyên là máy đích cuối).",
        "<strong>Lưu đồ xử lý tại Router trung gian (bên phải):</strong> Gói tin đến giao diện → Router tra bảng định tuyến: (1) Khớp <em>Directly Connected</em>? → kiểm tra ARP cache và gửi thẳng tới host trên subnet; (2) Khớp <em>Remote network</em>? → đóng gói frame mới gửi tới next-hop; (3) Có <em>Gateway of last resort</em> (Default Route)? → đẩy ra đó; (4) Không có → <strong>Drop gói tin và gửi thông báo lỗi ICMP</strong> (cấu trúc IP header + ICMP header 8 bytes ở góc trái dưới) về IP nguồn."
      ],
      exampleOrTip: "Cực kỳ hay thi: Câu hỏi EXT-007 kiểm tra đúng nhánh cuối cùng của lưu đồ — khi không khớp route nào và không có default route, router Drop gói tin và gửi ICMP Destination Unreachable (Type 3 Code 0).",
      theorySectionId: "c1-forwarding",
      relatedUids: ["Q-009", "Q-013", "EXT-007"]
    },
    {
      num: 19,
      pdfPage: 10,
      img: "slides/ch1/s19.webp",
      title: "Kết nối các mạng Business vào mạng Backbone doanh nghiệp",
      summary: "Phân tích kiến trúc mạng doanh nghiệp thực tế gồm các LAN nghiệp vụ ở lớp biên (Network Perimeter), lõi LAN/MAN backbone (R1–R4), kết nối WAN chi nhánh (R7–R8) và cổng ra Internet (R5–R6).",
      details: [
        "<strong>Phân định các vùng trên sơ đồ:</strong> Lõi <code>LAN/MAN</code> kết nối tốc độ cao giữa 4 router/switch lớp 3 trung tâm <code>R1, R2, R3, R4</code> đóng vai trò <strong>mạng backbone</strong> nội bộ của tổ chức.",
        "<strong>Các mạng Business (lớp truy nhập):</strong> Nằm ở phía dưới và bên trái (<code>192.168.2.0/24</code>, <code>192.168.4.0/24</code>, <code>192.168.5.0/24</code>, <code>192.168.6.0/24</code>, <code>192.168.7.0/24</code>) chứa máy trạm người dùng và Mainframe/Server, nối vào backbone thông qua các gateway <code>R1, R3, R4</code>.",
        "<strong>Kết nối bên ngoài (WAN &amp; Internet):</strong> Chi nhánh từ xa (<code>Branch Office</code>) nối qua đám mây <code>WAN</code> tới <code>R7, R8</code> rồi vào <code>R1</code>; kết nối ra <code>Internet</code> đi từ <code>R2</code> qua <code>R5, R6</code> (có tường lửa bảo vệ) với đường thuê bao ngoài (<code>192.151.29.33/30</code>...)."
      ],
      exampleOrTip: "Nhớ phân biệt: R3, R4 là gateway của các LAN người dùng đi vào backbone; R5, R6 là router biên kết nối tổ chức ra Internet.",
      theorySectionId: "c1-internetworking",
      relatedUids: ["Q-016", "Q-027"]
    },
    {
      num: 20,
      pdfPage: 10,
      img: "slides/ch1/s20.webp",
      title: "Broadcast Zone tầng 2 & Công nghệ Virtual LAN (VLAN)",
      summary: "Giải thích cách Switch tầng 2 chuyển tiếp frame dựa trên bảng MAC-Port, khái niệm Broadcast Zone và cách VLAN chia tách một hạ tầng switch vật lý thành nhiều miền broadcast logic.",
      details: [
        "<strong>Cơ chế hoạt động của Switch:</strong> Switch đọc địa chỉ MAC đích trong frame tầng 2, tra bảng ánh xạ <code>MAC ↔ Port</code> (slide ghi chú bảng ánh xạ MAC-cổng, lưu ý trên thực tế là bảng MAC address table/CAM) để chỉ đẩy frame ra đúng cổng chứa trạm nhận, thay vì phát tràn như HUB.",
        "<strong>Vấn đề Broadcast Zone:</strong> Frame broadcast (hoặc unknown unicast) vẫn bị đẩy ra tất cả các cổng trong cùng một Switch/LAN; nếu mạng lớn, lưu lượng broadcast gây nghẽn và mất an toàn.",
        "<strong>Giải pháp Virtual LAN (VLAN):</strong> Chia hạ tầng switch thành nhiều miền broadcast độc lập (trên hình là <code>vLAN #1</code>, <code>vLAN #2</code>, <code>vLAN #3</code>). Các switch nối nhau qua <strong>đường trunking</strong> gắn thẻ mã VLAN (VLAN ID) để các máy ở các switch vật lý khác nhau vẫn có thể thuộc cùng một VLAN (cùng broadcast zone)."
      ],
      exampleOrTip: "Lưu ý trên sơ đồ: HUB không phân tách được collision/broadcast nên các máy D, E, F, G nối vào HUB dùng chung một cổng switch (#5 trên Switch trái); còn giữa Switch và Core Switch dùng đường trunking để truyền dữ liệu của cả 3 VLAN.",
      theorySectionId: "c1-icmp-iptables-as",
      relatedUids: ["Q-028", "EXT-003"]
    },
    {
      num: 21,
      pdfPage: 11,
      img: "slides/ch1/s21.webp",
      title: "\"Zoom in\" một mạng Business: Quy hoạch IP & Quy trình Gửi/Nhận",
      summary: "Phóng to một mạng LAN nghiệp vụ cụ thể (192.168.4.0/24) để xác định quy tắc đặt IP cho máy trạm, máy chủ, gateway R3 và tóm tắt trọn vẹn luồng gửi/nhận gói tin tại máy trạm và gateway.",
      details: [
        "<strong>Quy hoạch địa chỉ IP trong LAN:</strong> Cả máy trạm (<code>.20</code>, <code>.21</code>, <code>.22</code>), máy chủ (<code>IPs</code>) và cổng LAN của gateway <code>R3</code> (<code>IPr</code>, thường là <code>.1</code> hoặc <code>.254</code>) đều phải thuộc cùng dải <code>192.168.4.0/24</code>; các trạm phải khai báo <code>GW = IPr</code>.",
        "<strong>Phân biệt luồng Gửi tại trạm:</strong> Nếu đích nội bộ → phân giải IP thành MAC trạm nhận rồi phát frame trong LAN; nếu đích ra ngoài → đóng gói frame với <strong>MAC đích là MAC của Gateway R3</strong>.",
        "<strong>Phân biệt luồng Nhận:</strong> Trạm làm việc/máy chủ chỉ kiểm tra MAC đích ở tầng 2 (đúng của mình mới đẩy lên tầng 3); riêng <strong>Gateway</strong> khi nhận được frame có MAC đích là mình sẽ tách lấy gói IP, đọc <strong>IP đích</strong>, tra bảng routing để đẩy tới router kế tiếp (<code>R2</code> hoặc <code>R4</code>)."
      ],
      exampleOrTip: "Câu hỏi mở cuối slide ('Làm sao Gateway liệt kê hết được các mạng trên Internet?') chính là động lực để học Default Route và các giao thức định tuyến động ở Chương 2 & 3.",
      theorySectionId: "c1-forwarding",
      relatedUids: ["Q-009", "Q-014", "EXT-003"]
    },
    {
      num: 22,
      pdfPage: 11,
      img: "slides/ch1/s22.webp",
      title: "Minh họa chuyển tiếp giữa 2 LAN (Bước 1: Tại trạm gửi A)",
      summary: "Ví dụ trực quan từng bước quá trình máy A (111.111.111.111) gửi gói tin IP tới máy B (222.222.222.222) qua router R: bước khởi tạo gói tin và đóng khung tầng Data Link tại A.",
      details: [
        "<strong>Kiểm tra mạng đích:</strong> Máy A so sánh IP đích <code>222.222.222.222</code> với mạng của mình <code>111.111.111.x</code> → kết luận khác mạng, phải chuyển qua Gateway <code>R</code> (cổng <code>111.111.111.110</code>).",
        "<strong>Đóng gói 2 lớp địa chỉ tại A:</strong> Gói IP mang <code>IP src: 111.111.111.111</code>, <code>IP dest: 222.222.222.222</code>; khi xuống tầng Data Link (Ethernet), Data Frame mang <code>MAC src: 74-29-9C-E8-FF-55</code> (của A) và <strong><code>MAC dest: E6-E9-00-17-BB-4B</code> (MAC cổng trái của R, KHÔNG phải MAC của B!)</strong>."
      ],
      exampleOrTip: "Đây là mẫu câu hỏi chắc chắn có trong đề thi cuối kỳ (như Câu 13 ở slide 25 và EXT-003): Khi rời máy gửi đi khác mạng, MAC đích luôn là MAC của Default Gateway gần nhất.",
      theorySectionId: "c1-forwarding",
      relatedUids: ["EXT-003"]
    },
    {
      num: 23,
      pdfPage: 12,
      img: "slides/ch1/s23.webp",
      title: "Minh họa chuyển tiếp giữa 2 LAN (Bước 2: Truyền tới & Tách gói tại R)",
      summary: "Tiếp nối ví dụ A → B: Data Frame đi qua switch mạng LAN bên trái tới Router R, sau đó R gỡ bỏ tiêu đề Data Link cũ để đẩy gói tin IP nguyên vẹn lên tầng IP.",
      details: [
        "<strong>Truyền trong LAN A:</strong> Switch dựa vào <code>MAC dest = E6-E9-00-17-BB-4B</code> để chuyển frame từ máy A tới đúng cổng nối với router R.",
        "<strong>Xử lý bóc tách tại Router R:</strong> Vì MAC đích khớp với card mạng trái của R, tầng Data Link của R nhận frame, <strong>loại bỏ Ethernet header cũ</strong> và chuyển phần payload (gói tin IP có <code>IP src: 111.111.111.111</code>, <code>IP dest: 222.222.222.222</code>) lên tầng Network (IP)."
      ],
      exampleOrTip: "Lưu ý: Ethernet header chỉ có giá trị trong phạm vi 1 broadcast zone (1 chặng LAN); qua mỗi router, Ethernet header cũ bị vứt bỏ hoàn toàn.",
      theorySectionId: "c1-forwarding",
      relatedUids: ["Q-028", "EXT-003"]
    },
    {
      num: 24,
      pdfPage: 12,
      img: "slides/ch1/s24.webp",
      title: "Minh họa chuyển tiếp giữa 2 LAN (Bước 3: R đóng gói lại tới B)",
      summary: "Hoàn tất hành trình A → B: Router R tra bảng định tuyến, giữ nguyên cặp IP nguồn/đích của gói tin và tạo Data Frame mới với cặp MAC của chặng bên phải để gửi tới B.",
      details: [
        "<strong>Tra bảng routing tại R:</strong> R thấy <code>222.222.222.222</code> thuộc mạng <code>222.222.222.0</code> gắn trực tiếp vào card mạng phải của R (<code>222.222.222.220</code>, MAC <code>1A-23-F9-CD-06-9B</code>).",
        "<strong>Đóng gói frame mới:</strong> Gói IP vẫn giữ nguyên <code>IP src: 111.111.111.111 → IP dest: 222.222.222.222</code>, nhưng tầng Data Link đóng thành frame hoàn toàn mới với <code>MAC src: 1A-23-F9-CD-06-9B</code> (cổng ra của R) và <code>MAC dest: 49-BD-D2-C7-56-2A</code> (máy B)."
      ],
      exampleOrTip: "Quy tắc vàng đi thi: Qua mỗi router (không NAT), <strong>IP nguồn & IP đích KHÔNG ĐỔI</strong>, còn <strong>MAC nguồn & MAC đích ĐỔI Ở MỌI CHẶNG</strong>.",
      theorySectionId: "c1-forwarding",
      relatedUids: ["EXT-003"]
    },
    {
      num: 25,
      pdfPage: 13,
      img: "slides/ch1/s25.webp",
      title: "Bài tập tự học (Câu 13): Xác định MAC & IP qua Switch và Router",
      summary: "Đề thi mẫu (Câu 13) kiểm tra khả năng xác định 4 thông số địa chỉ (MAC nguồn, MAC đích, IP nguồn, IP đích) của gói tin ICMP tại thời điểm rời PC và tại thời điểm tới Server.",
      details: [
        "<strong>Phân tích topo đề bài:</strong> <code>PC (192.168.1.10, MAC cc-cc-cc-11-11-11)</code> → <code>Switch 1</code> → <code>Router e0 (192.168.1.1, MAC cc-cc-cc-e0-e0-e0)</code> | <code>Router e1 (10.0.0.1, MAC bb-bb-bb-e1-e1-e1)</code> → <code>Switch 2</code> → <code>Server (10.0.0.20, MAC bb-bb-bb-22-22-22)</code>.",
        "<strong>Đáp án ý a (Khi gói tin gửi đi từ PC):</strong> <code>MAC src = cc-cc-cc-11-11-11</code> (PC), <code>MAC dest = cc-cc-cc-e0-e0-e0</code> (Router-e0 — <em>bẫy: Switch 1 là thiết bị tầng 2 trong suốt, KHÔNG dùng MAC của Switch!</em>), <code>IP src = 192.168.1.10</code>, <code>IP dest = 10.0.0.20</code>.",
        "<strong>Đáp án ý b (Khi gói tin tới Server):</strong> <code>MAC src = bb-bb-bb-e1-e1-e1</code> (Router-e1), <code>MAC dest = bb-bb-bb-22-22-22</code> (Server), <code>IP src = 192.168.1.10</code>, <code>IP dest = 10.0.0.20</code>."
      ],
      exampleOrTip: "Bẫy kinh điển trong đề thi: Bảng cho sẵn địa chỉ MAC của Switch1-e0, Switch1-e1, Switch2-e0, Switch2-e1 để đánh lạc hướng! Switch tầng 2 chuyển frame trong suốt nên KHÔNG BAO GIỜ lấy MAC của cổng Switch làm MAC nguồn/đích của gói tin.",
      theorySectionId: "c1-forwarding",
      relatedUids: ["EXT-003"]
    },
    {
      num: 26,
      pdfPage: 13,
      img: "slides/ch1/s26.webp",
      title: "Bài Lab 1: Thiết lập mạng giả lập VirtualBox & Kết nối Internet qua Host",
      summary: "Hướng dẫn thực hành dựng topo 3 router (R1, R2, R3) và 3 mạng ảo (192.168.1.0/24, 2.0/24, 3.0/24) trên VirtualBox, nối ra Internet thông qua máy thật (Host) và cấu hình định tuyến tĩnh.",
      details: [
        "<strong>Kết nối R1 ra Internet qua Host:</strong> Cổng ngoài của <code>R1</code> dùng chế độ NAT trên VirtualBox (<code>10.0.2.15</code> trỏ gateway tới <code>10.0.2.2</code> là máy host ảo hóa) để R1 ra được Internet.",
        "<strong>Cấu hình các LAN ảo (Internal Network):</strong> LAN1 (<code>192.168.1.0/24</code>) nối R1 (<code>.1</code>), R2 (<code>.2</code>), trạm A (<code>.20</code>) và B (<code>.21</code>) đều đặt <code>GW = 192.168.1.1</code>; LAN2 (<code>192.168.2.0/24</code>) nối R2 (<code>.1</code>) với R3 (<code>.2</code>); LAN3 (<code>192.168.3.0/24</code>) nối R3 (<code>.1</code>) với trạm X (<code>.20</code>, <code>GW = 192.168.3.1</code>).",
        "<strong>Bài toán bảng routing 2 chiều:</strong> Để X ra được Internet và ping được A/B, không chỉ cần <code>R3, R2</code> có default route đẩy về <code>R1</code>, mà <code>R1</code> và <code>R2</code> cũng <strong>bắt buộc phải có static route chiều về</strong> cho <code>192.168.3.0/24</code> (và <code>192.168.2.0/24</code>)."
      ],
      exampleOrTip: "Rất nhiều câu thi (Q-009, Q-012, Q-013, Q-014, Q-023) lấy nguyên sơ đồ VirtualBox này để hỏi: Nếu R1 thiếu route tới 192.168.3.0/24 thì A ping X nhận thông báo gì? (Request timed out vì gói đi tới được X nhưng gói trả lời từ X đến R1 bị kẹt ở chiều về!).",
      theorySectionId: "c1-forwarding",
      relatedUids: ["Q-009", "Q-013", "Q-014"]
    },
    {
      num: 27,
      pdfPage: 14,
      img: "slides/ch1/s27.webp",
      title: "Bài Lab 1 (Bản tiếng Anh): Simulated Network & Internet Connection",
      summary: "Phiên bản tiếng Anh của Slide 26 mô tả các bước dựng máy ảo, cấu hình gateway R1 ra Internet và thiết lập bảng routing tĩnh trên R1, R2, R3 để thông suốt toàn mạng.",
      details: [
        "<strong>Kiểm tra tính chất bắc cầu của định tuyến tĩnh:</strong> R1 cần trỏ <code>192.168.2.0/24</code> và <code>192.168.3.0/24</code> qua <code>192.168.1.2</code> (R2); R2 cần trỏ <code>192.168.3.0/24</code> qua <code>192.168.2.2</code> (R3) và <code>0.0.0.0/0</code> qua <code>192.168.1.1</code> (R1).",
        "<strong>Lưu ý bật IP Forwarding trên Linux:</strong> Trên các máy ảo Linux đóng vai trò router (R1, R2, R3), bắt buộc bật <code>net.ipv4.ip_forward = 1</code> thì nhân hệ điều hành mới chuyển tiếp gói tin giữa các card mạng."
      ],
      exampleOrTip: "Trong bài lab VirtualBox, nếu máy trạm A ping ra Internet (vd: 8.8.8.8) bị lỗi dù R1 ping được, hãy kiểm tra quy tắc NAT (MASQUERADE) hoặc route cho mạng 192.168.1.0/24 trên R1.",
      theorySectionId: "c1-forwarding",
      relatedUids: ["Q-009", "Q-014", "Q-023"]
    },
    {
      num: 28,
      pdfPage: 14,
      img: "slides/ch1/s28.webp",
      title: "Chú ý về CIDR (1): Chồng lấn dải IP & Debug bằng iptables",
      summary: "Phân tích tình huống lỗi bất đối xứng khi quy hoạch nhầm subnet mask 192.168.3.0/22 chồng lấn lên 192.168.1.0/24 (A ping X được nhưng X không ping được A) và cách gỡ lỗi tường lửa Linux.",
      details: [
        "<strong>Hiện tượng bất thường trên sơ đồ:</strong> Mạng LAN1 dùng <code>192.168.1.0/24</code>, nhưng mạng của X lại cấu hình nhầm thành <code>192.168.3.0/22</code> (chứa 1024 địa chỉ từ <code>192.168.0.0</code> đến <code>192.168.3.255</code>) — bao trùm luôn cả mạng <code>192.168.1.0/24</code>!",
        "<strong>Kết quả kiểm tra ping:</strong> <code>A ping R2, R3</code> thành công; <code>X ping R3</code> thành công; nhưng <strong><code>X ping R2, A</code> thất bại</strong> (lý do giải thích sâu ở slide 29).",
        "<strong>Lệnh debug trên Router Linux:</strong> Xóa luật chặn trên chain <code>FORWARD</code> gây lỗi <em>ICMP prohibited</em> bằng <code>iptables -L --line-number</code> và <code>iptables -D FORWARD &lt;#&gt;</code>; bật log gói ICMP xuyên qua router bằng <code>iptables -t mangle -A FORWARD -j LOG</code> rồi theo dõi <code>/var/log/messages</code>."
      ],
      exampleOrTip: "Chú ý chữ 'CIRP' trên tiêu đề slide là lỗi đánh máy từ 'CIDR' (Classless Inter-Domain Routing). Lỗi chồng lấn /22 này là câu hỏi cực kỳ phổ biến (EXT-004).",
      theorySectionId: "c1-ip-cidr",
      relatedUids: ["Q-002", "Q-011", "EXT-004"]
    },
    {
      num: 29,
      pdfPage: 15,
      img: "slides/ch1/s29.webp",
      title: "Chú ý về CIDR (2): Giải thích bản chất lỗi chồng lấn 192.168.3.0/22",
      summary: "Giải thích nguyên nhân sâu xa vì sao A ping X chạy được (nhờ subnet match trên R2) nhưng X ping A lại chết ngay tại trạm nguồn X (vì tưởng A nằm cùng mạng LAN).",
      details: [
        "<strong>Tại sao A ping được 192.168.3.100:</strong> A (<code>192.168.1.20/24</code>) thấy <code>192.168.3.100</code> khác mạng nên đẩy lên <code>R2</code>. Trên bảng định tuyến của R2 có dòng <code>192.168.3.0/22</code> (thực chất mặt nạ <code>/22</code> quy về địa chỉ mạng <code>192.168.0.0/22</code>); khi AND IP đích <code>192.168.3.100</code> với <code>/22</code> cũng ra <code>192.168.0.0</code> → khớp và chuyển tiếp tới <code>192.168.2.2</code> (R3)!",
        "<strong>Tại sao X ping A bị lỗi:</strong> Khi X (<code>192.168.3.100/22</code>) ping A (<code>192.168.1.21</code>), X lấy IP đích AND với netmask <code>/22</code> của chính mình → ra <code>192.168.0.0/22</code>, trùng với Net ID của X! Do đó X kết luận A nằm <strong>cùng LAN</strong>, tự phát ARP tìm MAC của A trong mạng LAN3 thay vì gửi ra Gateway R3 → gói tin không bao giờ rời khỏi LAN3.",
        "<strong>Bài học quy hoạch AS:</strong> Cần quy hoạch dải IP không chồng lấn trong cùng một vùng quản trị (Autonomous System) để tránh sai lệch thuật toán phân định nội bộ/ngoại mạng."
      ],
      exampleOrTip: "Nhớ mẹo tính nhanh với /20, /22: lấy 256 trừ giá trị octet mặt nạ để ra bước nhảy (vd: /22 là 255.255.252.0 → bước nhảy 4 ở octet thứ 3 → 192.168.0.0 đến 192.168.3.255). Áp dụng tương tự cho câu Q-003, Q-004, Q-005!",
      theorySectionId: "c1-ip-cidr",
      relatedUids: ["Q-003", "Q-004", "EXT-004"]
    },
    {
      num: 30,
      pdfPage: 15,
      img: "slides/ch1/s30.webp",
      title: "Chú ý về CIDR (3): Chia nhỏ mạng /25 & Longest Prefix Match",
      summary: "Minh họa cách bảng định tuyến phân biệt hai mạng con chia từ 192.168.3.0/24 là 192.168.3.0/25 (qua R4) và 192.168.3.128/25 (qua R3) bằng cách áp dụng netmask của từng dòng.",
      details: [
        "<strong>Topo phân nhánh trên hình:</strong> <code>R2</code> nối tới <code>R4</code> (qua <code>192.168.5.0/24</code>) quản lý mạng <code>192.168.3.0/25</code> chứa máy <code>Y (192.168.3.100)</code>, và nối tới <code>R3</code> (qua <code>192.168.2.0/24</code>) quản lý mạng <code>192.168.3.128/25</code> chứa máy <code>X (192.168.3.200)</code>.",
        "<strong>Cách R2 tìm đường khi A ping 192.168.3.200:</strong> Nếu chỉ nhìn phần 24 bit đầu thì khớp với <code>192.168.3.0</code> ở cả hai dòng; nhưng router thực hiện phép AND IP đích <code>192.168.3.200</code> với <strong>netmask của từng dòng</strong> (<code>/25</code> = <code>255.255.255.128</code>).",
        "<strong>Kết quả khớp chính xác:</strong> <code>192.168.3.200 AND /25 = 192.168.3.128</code> → chỉ khớp duy nhất dòng <code>192.168.3.128/25 → 192.168.2.2</code> (R3). Nếu có nhiều dòng có độ dài tiền tố khác nhau cùng khớp (vd <code>/24</code> và <code>/25</code>), router áp dụng quy tắc <strong>Longest Prefix Match</strong> (chọn tiền tố dài nhất)."
      ],
      exampleOrTip: "Câu Q-011, Q-024 kiểm tra kiến thức chia subnet CIDR và Longest Prefix Match: 162.16.168.196/28 và 162.16.168.196/30 có cùng nằm trong 1 mạng không? KHÔNG, vì netmask khác nhau tạo ra 2 dải mạng khác nhau!",
      theorySectionId: "c1-forwarding",
      relatedUids: ["Q-008", "Q-011", "Q-024"]
    },
    {
      num: 31,
      pdfPage: 16,
      img: "slides/ch1/s31.webp",
      title: "Linux iptables: Kiến trúc Chains và Tables",
      summary: "Giới thiệu bộ lọc gói tin tích hợp trong nhân Linux (iptables), cách tổ chức các luật (rule) vào các bảng (table: filter, nat, mangle) và đường đi của gói tin qua 5 chuỗi (chain).",
      details: [
        "<strong>Luồng xử lý gói tin xuyên qua Router (FORWARD):</strong> Gói tin đi từ card mạng #1 vào nhân Linux → qua chain <code>PREROUTING</code> → ra quyết định <strong>Routing</strong> → nếu không gửi cho chính máy này thì đi qua chain <code>FORWARD</code> → qua chain <code>POSTROUTING</code> → đẩy ra card mạng #2.",
        "<strong>Luồng cho gói tin đi vào/ra chính máy (INPUT/OUTPUT):</strong> Nếu gói tin có đích là chính router (sau bước routing) thì rẽ vào chain <code>INPUT</code> để lên tiến trình cục bộ; gói tin do tiến trình cục bộ sinh ra đi qua <code>OUTPUT</code> → <code>POSTROUTING</code>.",
        "<strong>3 bảng (Tables) chính:</strong> <code>filter</code> (mặc định — chặn/cho phép gói tin), <code>nat</code> (biến đổi địa chỉ IP/cổng nguồn hoặc đích — SNAT/DNAT), và <code>mangle</code> (chỉnh sửa header hoặc gắn log như lệnh <code>iptables -t mangle -A FORWARD -j LOG</code>)."
      ],
      exampleOrTip: "Câu hỏi EXT-006 hỏi đúng thứ tự Chain mà một gói tin đi XUYÊN QUA router Linux phải trải qua: <code>PREROUTING → FORWARD → POSTROUTING</code> (không đi qua INPUT/OUTPUT).",
      theorySectionId: "c1-icmp-iptables-as",
      relatedUids: ["EXT-006"]
    },
    {
      num: 32,
      pdfPage: 16,
      img: "slides/ch1/s32.webp",
      title: "Linux iptables (Bản tiếng Anh)",
      summary: "Phiên bản tiếng Anh của Slide 31, làm rõ vị trí thực thi của từng chain so với bước ra quyết định định tuyến (routing decision) trong nhân Linux.",
      details: [
        "<strong>Điểm mốc Routing Decision:</strong> <code>PREROUTING</code> chạy <em>trước</em> khi định tuyến (thích hợp cho DNAT để đổi IP đích trước khi tra bảng routing); <code>FORWARD</code> chạy <em>ngay sau</em> khi định tuyến; <code>POSTROUTING</code> chạy <em>ngay trước</em> khi gói tin rời card mạng (thích hợp cho SNAT/Masquerade).",
        "<strong>Gỡ lỗi định tuyến bằng log:</strong> Ghi log ở <code>mangle/FORWARD</code> giúp xác nhận xem gói ICMP có thực sự đi xuyên qua router hay bị drop bởi bảng <code>filter</code> trước đó."
      ],
      exampleOrTip: "Khi làm lab thực hành trên Linux router, nếu ping không thông dù bảng routing đã đúng, hãy kiểm tra <code>iptables -L -n -v</code> xem chain FORWARD có rule REJECT/DROP mặc định nào không.",
      theorySectionId: "c1-icmp-iptables-as",
      relatedUids: ["EXT-006"]
    },
    {
      num: 33,
      pdfPage: 17,
      img: "slides/ch1/s33.webp",
      title: "Giao thức IP & ICMP: Bất đối xứng đường đi & Các lỗi Ping",
      summary: "Giải thích bản chất truyền không kết nối/không tin cậy của IP, vai trò báo lỗi của giao thức ICMP (đóng gói trong payload của IP) và tại sao thông đường chiều đi chưa chắc thông chiều về.",
      details: [
        "<strong>Vị trí của ICMP trong chồng giao thức:</strong> Tuy ICMP là giao thức hỗ trợ tầng mạng, về mặt đóng gói nó <strong>nằm trong phần payload của gói tin IP</strong> (tương tự TCP/UDP, với Protocol = 1).",
        "<strong>Hệ quả của định tuyến độc lập từng chiều:</strong> Đường đi từ A → X (nét đứt xanh) và đường gói tin ICMP trả lời từ X → A (nét liền đỏ) tra bảng routing độc lập tại các router; nếu thiếu route chiều về hoặc bị tường lửa chặn giữa đường, gói ICMP phản hồi sẽ bị mất → A báo <code>Request timed out</code>.",
        "<strong>Phân biệt các thông báo lỗi lệnh Ping:</strong> <code>Request timed out</code> (gói đi hoặc gói về bị mất, không nhận được hồi âm đúng hạn); <code>Destination host unreachable</code> (router không có tuyến tới đích hoặc không ARP được); <code>Destination prohibited</code> (bị firewall trả về ICMP Administratively Prohibited); <code>Transmit failed</code> (lỗi ngay tại card mạng/bảng định tuyến máy gửi)."
      ],
      exampleOrTip: "Câu hỏi EXT-008 & Q-012 đến Q-022 xoay quanh chính hiện tượng: Chiều đi thông suốt nhưng chiều về thiếu route → kết quả là Request timed out (KHÔNG phải lúc nào cũng báo Unreachable).",
      theorySectionId: "c1-icmp-iptables-as",
      relatedUids: ["Q-012", "Q-017", "EXT-008"]
    },
    {
      num: 34,
      pdfPage: 17,
      img: "slides/ch1/s34.webp",
      title: "Giao thức IP & ICMP (Bản tiếng Anh)",
      summary: "Phiên bản tiếng Anh của Slide 33, nhấn mạnh tính chất connectionless/unreliable của IP và các nguyên nhân phổ biến khiến lệnh ping thất bại dù đường truyền vật lý vẫn hoạt động.",
      details: [
        "<strong>Asymmetric Routing (Định tuyến bất đối xứng):</strong> Trong mạng lớn, gói tin chiều đi và chiều về có thể đi qua hai chuỗi router khác nhau; chỉ cần một router trên đường về cấu hình sai bảng định tuyến hoặc chặn ICMP là kết nối hỏng.",
        "<strong>Ý nghĩa thực tế của Ping:</strong> Ping thành công chứng minh thông cả hai chiều (Echo Request tới đích và Echo Reply quay về nguồn), không chỉ một chiều."
      ],
      exampleOrTip: "Đừng nhầm: ICMP không đảm bảo tin cậy cho IP, nó chỉ giúp chẩn đoán lỗi (best-effort notification).",
      theorySectionId: "c1-icmp-iptables-as",
      relatedUids: ["Q-012", "EXT-008"]
    },
    {
      num: 35,
      pdfPage: 18,
      img: "slides/ch1/s35.webp",
      title: "Bảng mã ICMP Type & Code thông dụng",
      summary: "Tổng hợp các cặp ICMP Type và Code quan trọng nhất dùng trong chẩn đoán mạng (Echo Request/Reply của Ping, Destination Unreachable và Time Exceeded của Traceroute).",
      details: [
        "<strong>Cặp thông điệp của lệnh Ping:</strong> <code>Type 8, Code 0</code> (<em>Echo Request</em> — máy gửi yêu cầu kiểm tra) và <code>Type 0, Code 0</code> (<em>Echo Reply</em> — máy đích phản hồi).",
        "<strong><code>Type 3</code> (Destination Unreachable):</strong> Phân biệt theo Code: <code>Code 0</code> (không tìm được mạng đích — Network Unreachable), <code>Code 1</code> (Host Unreachable), <code>Code 2</code> (Protocol Unreachable), <code>Code 3</code> (Port Unreachable).",
        "<strong><code>Type 11</code> (Time Exceeded):</strong> <code>Code 0</code> báo lỗi hết thời gian sống <strong>TTL của gói IP</strong> (đây chính là cơ chế hoạt động cốt lõi của <code>traceroute/tracert</code> để dò từng hop); <code>Code 1</code> báo hết thời gian chờ ghép mảnh (fragment reassembly)."
      ],
      exampleOrTip: "Câu EXT-005 hỏi đúng cặp Type/Code của lỗi hết TTL (nền tảng traceroute): đáp án là <strong>Type 11, Code 0</strong>. Đừng nhầm Type 8 (Request) với Type 0 (Reply)!",
      theorySectionId: "c1-icmp-iptables-as",
      relatedUids: ["EXT-005", "EXT-007"]
    },
    {
      num: 36,
      pdfPage: 18,
      img: "slides/ch1/s36.webp",
      title: "Hệ thống tự trị (Autonomous System — AS), IGP & EGP",
      summary: "Định nghĩa Autonomous System (AS) — khái niệm mang tính quản trị hành chính nhưng quyết định ranh giới hoạt động của hai nhóm giao thức định tuyến: IGP (nội vùng) và EGP (liên vùng).",
      details: [
        "<strong>Bản chất của AS:</strong> Là tập hợp các mạng IP kết nối nhau nằm dưới quyền quản lý định tuyến của <strong>một thực thể hành chính duy nhất</strong> (như một ISP, trường đại học hay tập đoàn).",
        "<strong>Tính khép kín thông tin:</strong> Trong nội bộ một AS, sơ đồ kết nối và quy hoạch địa chỉ là xác định; ngược lại, tổ chức quản lý AS này <strong>không nắm được thiết kế nội bộ</strong> của AS khác.",
        "<strong>Phân chia IGP và EGP:</strong> <strong>IGP</strong> (Interior Gateway Protocol — RIP, OSPF) tận dụng thông tin quy hoạch nội bộ để định tuyến bên trong một AS; <strong>EGP</strong> (Exterior Gateway Protocol — BGP) dùng để kết nối giữa các AS với nhau dựa trên chính sách."
      ],
      exampleOrTip: "Lưu ý bản chất: AS là ranh giới <em>quản trị</em> chứ không chỉ là ranh giới địa lý. Một tổ chức có mạng ở nhiều quốc gia vẫn có thể vận hành dưới một số hiệu AS duy nhất.",
      theorySectionId: "c1-icmp-iptables-as",
      relatedUids: ["Q-025", "EXT-010"]
    },
    {
      num: 37,
      pdfPage: 19,
      img: "slides/ch1/s37.webp",
      title: "Autonomous System, IGPs & EGPs (Bản tiếng Anh)",
      summary: "Phiên bản tiếng Anh của Slide 36, nhấn mạnh việc yếu tố quản trị hành chính (administrative entity) chi phối trực tiếp hành vi trao đổi thông tin của các thiết bị định tuyến.",
      details: [
        "<strong>Tại sao không thể dùng chung một giao thức cho toàn Internet:</strong> Vì các tổ chức không muốn (và không thể về mặt hiệu năng) tiết lộ toàn bộ topo chi tiết bên trong AS của mình cho đối thủ cạnh tranh hoặc phần còn lại của thế giới.",
        "<strong>Cầu nối sang Chương 2 &amp; 3:</strong> Toàn bộ Chương 2 sẽ nghiên cứu sâu các giao thức <strong>IGP</strong> (RIP, OSPF) chạy trong 1 AS, và Chương 3 nghiên cứu <strong>EGP</strong> (BGP) kết nối các AS."
      ],
      exampleOrTip: "Ghi nhớ quy tắc phân loại: RIP, OSPF, IS-IS, EIGRP là IGP; BGP là EGP duy nhất đang được sử dụng phổ biến trên Internet hiện nay.",
      theorySectionId: "c1-icmp-iptables-as",
      relatedUids: ["Q-025", "EXT-010"]
    },
    {
      num: 38,
      pdfPage: 19,
      img: "slides/ch1/s38.webp",
      title: "Các phương pháp định tuyến: Định tuyến Tĩnh (Static) vs Động (Dynamic)",
      summary: "So sánh định tuyến tĩnh (quản trị viên cấu hình thủ công theo quy hoạch) và định tuyến động (router tự giao tiếp qua giao thức để phát hiện và cập nhật đường đi), kèm lưu ý bảo mật.",
      details: [
        "<strong>Định tuyến tĩnh (Static routing):</strong> Đường đi giữa các mạng nghiệp vụ được tính sẵn theo quy hoạch AS và nhập thủ công vào bảng routing. Ưu điểm là nhẹ, kiểm soát tuyệt đối, không tốn băng thông trao đổi bản tin; nhược điểm là không tự thích nghi khi đứt cáp hay mở rộng mạng lớn.",
        "<strong>Định tuyến động (Dynamic routing):</strong> Các router chạy thuật toán định tuyến để tự động trao đổi thông tin và cập nhật bảng routing khi topo thay đổi.",
        "<strong>Phạm vi và vấn đề bảo mật:</strong> Định tuyến động dùng cả bên trong AS lẫn giữa các AS; đặc biệt khi chạy giữa các AS (với đối tác bên ngoài) phải chú ý <strong>bảo mật và lọc tuyến</strong> để tránh bị quảng bá sai hoặc tấn công chiếm quyền định tuyến (route hijacking)."
      ],
      exampleOrTip: "Trong đề thi hay hỏi: Định tuyến động áp dụng được ở đâu? Đáp án: Cả bên trong một AS (IGP) và giữa các AS (EGP/BGP, cần lưu ý bảo mật).",
      theorySectionId: "c1-forwarding",
      relatedUids: ["Q-029"]
    },
    {
      num: 39,
      pdfPage: 20,
      img: "slides/ch1/s39.webp",
      title: "Static Routing & Dynamic Routing (Bản tiếng Anh)",
      summary: "Slide kết thúc Chương 1 (bản tiếng Anh của Slide 38), tổng kết sự đối lập giữa cấu hình thủ công (Static) và tự động khám phá duy trì đường đi (Dynamic).",
      details: [
        "<strong>Khi nào dùng Static vs Dynamic:</strong> Mạng nhỏ, đường ra duy nhất (stub network) hoặc tuyến mặc định (<code>0.0.0.0/0</code>) dùng Static là tối ưu; mạng backbone nhiều nhánh dự phòng bắt buộc dùng Dynamic để tự chuyển hướng khi đứt liên kết.",
        "<strong>Chuyển tiếp sang Chương 2:</strong> Router dùng định tuyến tĩnh chỉ cần mặt phẳng dữ liệu (Data Plane), còn router chạy định tuyến động phải bổ sung mặt phẳng điều khiển (Control Plane) — nội dung mở đầu Chương 2."
      ],
      exampleOrTip: "",
      theorySectionId: "c1-forwarding",
      relatedUids: []
    }
  ]
});

window.SLIDES_CHAPTERS.push({
  chapter: 2,
  title: "Chương 2: Triển khai Backbone (AS) với IGP — RIP & OSPF",
  shortTitle: "Ch.2 IGP (RIP & OSPF)",
  pdfFile: "../IT5651 handout_Chương 2_Triển khai backbone (AS) với IGP.pdf",
  slides: [
    {
      num: 1,
      pdfPage: 1,
      img: "slides/ch2/s01.webp",
      title: "Trang bìa: Triển khai Backbone (AS) với giao thức định tuyến IGP",
      summary: "Slide mở đầu Chương 2 môn Thiết kế & Triển khai Mạng IP (IT5651), tập trung vào việc triển khai mạng đường trục bên trong một Hệ thống tự trị (AS) bằng các giao thức IGP.",
      details: [
        "<strong>Mục tiêu chương:</strong> Hiểu kiến trúc bên trong một router hiện đại (Control Plane &amp; Data Plane) và nắm vững nguyên lý, gói tin, cách chống vòng lặp cũng như triển khai thực tế trên FRR của hai giao thức IGP điển hình: <strong>RIP</strong> và <strong>OSPF</strong>.",
        "<strong>Phạm vi ứng dụng:</strong> Mọi kỹ thuật trong chương này vận hành bên trong phạm vi quản trị thống nhất của một AS."
      ],
      exampleOrTip: "",
      theorySectionId: "c2-planes",
      relatedUids: []
    },
    {
      num: 2,
      pdfPage: 1,
      img: "slides/ch2/s02.webp",
      title: "Mục lục nội dung Chương 2",
      summary: "Tóm tắt 5 phần chính của Chương 2: ôn lại khái niệm AS, phân biệt IGP & EGP, so sánh định tuyến tĩnh/động, đi sâu giao thức RIP và cuối cùng là giao thức OSPF.",
      details: [
        "<strong>Phần nền tảng (Slides 3–5):</strong> Kết nối mạch kiến thức cuối Chương 1 sang bài toán triển khai backbone AS.",
        "<strong>Hai trụ cột giao thức IGP (Slides 6–55):</strong> Phần 1 học <code>RIP</code> (đại diện thuật toán <em>Distance Vector</em>) với các cơ chế hội tụ và chống loop; Phần 2 học <code>OSPF</code> (đại diện thuật toán <em>Link-State</em>) từ Single-Area đến Multi-Area và Stub Area."
      ],
      exampleOrTip: "",
      theorySectionId: "c2-planes",
      relatedUids: []
    },
    {
      num: 3,
      pdfPage: 2,
      img: "slides/ch2/s03.webp",
      title: "Nhắc lại Autonomous System (AS) & Phân chia IGP / EGP",
      summary: "Ôn lại khái niệm Autonomous System là yếu tố quản trị nhưng ảnh hưởng trực tiếp tới hành vi thiết bị định tuyến, phân định rõ vai trò IGP trong nội bộ AS và EGP giữa các AS.",
      details: [
        "<strong>Đặc trưng nội bộ AS:</strong> Vì do một tổ chức quản lý nên cấu hình và topo kết nối trong AS được xác định rõ ràng (well-defined); ngược lại một AS không biết thiết kế bên trong của AS khác.",
        "<strong>Tác động tới giao thức:</strong> <code>IGP</code> khai thác được thông tin tổng thể của AS để tối ưu theo <em>metric kỹ thuật</em> (hop, băng thông), trong khi <code>EGP</code> kết nối liên AS phải dựa vào <em>chính sách</em>."
      ],
      exampleOrTip: "Cẩn thận đọc kỹ đề thi: AS là khái niệm mang tính quản lý (management factor) nhưng lại chi phối hành vi kỹ thuật của router.",
      theorySectionId: "c2-planes",
      relatedUids: ["Q-032", "Q-082"]
    },
    {
      num: 4,
      pdfPage: 2,
      img: "slides/ch2/s04.webp",
      title: "IGP & EGP trong kiến trúc phân tầng Tier 1 / 2 / 3",
      summary: "Đặt IGP (RIP, OSPF) và EGP (BGP) vào bức tranh tổng thể Internet phân tầng Tier 1/2/3 để thấy cách chúng phối hợp xây dựng bảng định tuyến đầy đủ cho toàn cầu.",
      details: [
        "<strong>EGP (BGP) ở tầng liên AS:</strong> Các router BGP kết nối các Tier network (AS) với nhau; ở mức Tier 1 thực hiện peering dựa trên Peering Policy và duy trì bảng định tuyến Default-free.",
        "<strong>IGP bên trong từng AS:</strong> Bên trong mỗi nhà mạng Tier 1, Tier 2 hoặc Tier 3 (ISP), các router lõi dùng IGP (chủ yếu OSPF hoặc IS-IS) để tìm đường đi giữa các PoP và tới các router biên BGP."
      ],
      exampleOrTip: "Tóm tắt ngắn gọn: BGP tìm đường đi qua chuỗi các AS, còn IGP tìm đường đi qua từng router bên trong một AS.",
      theorySectionId: "c2-planes",
      relatedUids: ["Q-032"]
    },
    {
      num: 5,
      pdfPage: 3,
      img: "slides/ch2/s05.webp",
      title: "Định tuyến Tĩnh (Static) & Động (Dynamic) trong AS",
      summary: "Nhắc lại sự khác biệt giữa định tuyến tĩnh (admin cấu hình sẵn theo quy hoạch) và định tuyến động (router tự trao đổi thông tin để khám phá và duy trì tuyến đường).",
      details: [
        "<strong>Nhu cầu định tuyến động trong backbone AS:</strong> Backbone doanh nghiệp/ISP thường có nhiều đường dự phòng; định tuyến động giúp mạng tự động chuyển hướng khi đứt liên kết mà không cần con người can thiệp.",
        "<strong>Lưu ý bảo mật:</strong> Khi bật giao thức định tuyến động (cả IGP lẫn EGP), cần chú ý xác thực/kiểm soát để tránh thiết bị lạ tiêm bản tin giả mạo làm sai lệch bảng routing."
      ],
      exampleOrTip: "Câu Q-083 hỏi: Router chạy định tuyến động cần bổ sung thêm gì so với router định tuyến tĩnh? Đáp án: Bổ sung Control Plane (chạy tiến trình routing protocol để xây dựng RIB trước khi đẩy xuống FIB).",
      theorySectionId: "c2-planes",
      relatedUids: ["Q-082", "Q-083"]
    },
    {
      num: 6,
      pdfPage: 3,
      img: "slides/ch2/s06.webp",
      title: "Mở đầu phần RIP (Routing Information Protocol)",
      summary: "Slide giới thiệu lộ trình tìm hiểu giao thức RIP: tổng quan, khái niệm metric 'distance vector', cơ chế vận hành, cấu trúc bản tin, minh họa xây dựng bảng và thực hành FRR.",
      details: [
        "<strong>Vị trí của RIP:</strong> Là một trong những giao thức IGP lâu đời nhất, đơn giản và dễ cấu hình cho mạng quy mô nhỏ.",
        "<strong>6 nội dung sẽ học:</strong> Từ định nghĩa hop-count, cấu trúc gói tin UDP port 520, quy trình hội tụ RIB, các bẫy vòng lặp (Split Horizon, Route Poisoning) đến bài lab trên FRRouting."
      ],
      exampleOrTip: "",
      theorySectionId: "c2-rip-core",
      relatedUids: []
    },
    {
      num: 7,
      pdfPage: 4,
      img: "slides/ch2/s07.webp",
      title: "Giới thiệu RIP: Distance Vector & Hop Count Metric",
      summary: "Giải thích nguyên lý cốt lõi của RIP: dùng số bước nhảy (hop count — số router trung gian) làm đại lượng Metric và chọn đường có Metric nhỏ nhất bằng cách lan tỏa qua láng giềng trực tiếp.",
      details: [
        "<strong>Khái niệm Distance Vector:</strong> 'Vector khoảng cách' đo bằng số router trung gian (tương tự cơ chế TTL) từ router hiện tại tới mạng đích; biểu diễn trong cột <code>Metric</code> của bảng định tuyến.",
        "<strong>Quy tắc chọn đường và nhược điểm cố hữu:</strong> RIP luôn chọn đường có <code>Metric</code> nhỏ nhất vì ngầm giả định ít bước nhảy hơn thì nhanh hơn — nhưng <strong>thực tế không phải lúc nào cũng đúng</strong> vì RIP bỏ qua hoàn toàn băng thông đường truyền (1 hop đường 56 kbps chậm hơn nhiều so với 3 hop cáp quang 100 Mbps).",
        "<strong>Giao tiếp chỉ với láng giềng trực tiếp:</strong> Mỗi router RIP chỉ trao đổi thông tin với các router nằm chung liên kết vật lý trực tiếp với mình ('tin đồn qua hàng xóm')."
      ],
      exampleOrTip: "Bẫy câu hỏi Q-051: Đề viết 'RIP gọi là distance vector vì tính toán bằng giải thuật Dijkstra' → SAI! Dijkstra là của OSPF (Link-State); RIP dùng thuật toán Bellman-Ford (Distance Vector) dựa trên số hop.",
      theorySectionId: "c2-rip-core",
      relatedUids: ["Q-031", "Q-051", "Q-084"]
    },
    {
      num: 8,
      pdfPage: 4,
      img: "slides/ch2/s08.webp",
      title: "Định dạng bản tin RIP (RIPv1 vs RIPv2) & Cấu trúc RTE",
      summary: "Phân tích đóng gói gói tin RIP trên UDP port 520, so sánh cấu trúc bit giữa RIPv1 (classful, broadcast) và RIPv2 (classless, multicast 224.0.0.9) cùng 2 loại bản tin Request và Response.",
      details: [
        "<strong>Truyền tải &amp; Đóng gói:</strong> RIP chạy ở tầng ứng dụng trên giao thức <strong>UDP port 520</strong> (IP header 20 bytes + UDP header 8 bytes + RIP message). Có 3 phiên bản: RIPv1 (1988), RIPv2 (1993), RIPng (1997 cho IPv6).",
        "<strong>2 loại bản tin (<code>Command</code>):</strong> <code>Request</code> (yêu cầu láng giềng gửi bảng định tuyến) và <code>Response</code> (gửi thông tin cập nhật; mỗi dòng trong bảng định tuyến được mã hóa thành một <strong>RTE — Route Table Entry</strong> dài 20 bytes lặp lại).",
        "<strong>Điểm nâng cấp quyết định của RIPv2 trên sơ đồ:</strong> So với RIPv1 để trống (<em>All zeroes</em>) các trường sau IP address, RIPv2 bổ sung <code>Routing domain</code>, <code>Route tag</code>, đặc biệt là <strong><code>Subnet mask</code></strong> (giúp hỗ trợ định tuyến <em>classless/CIDR</em>) và <code>Next hop IP address</code>, đồng thời dùng multicast <code>224.0.0.9</code> thay cho broadcast."
      ],
      exampleOrTip: "Thuộc lòng bộ thông số đi thi (Q-052, Q-085, Q-086): RIP chạy trên <strong>UDP port 520</strong>, RIPv2 gửi đến multicast <strong>224.0.0.9</strong> và hỗ trợ CIDR nhờ có trường Subnet mask trong mỗi RTE 20 bytes.",
      theorySectionId: "c2-rip-core",
      relatedUids: ["Q-052", "Q-085", "Q-086"]
    },
    {
      num: 9,
      pdfPage: 5,
      img: "slides/ch2/s09.webp",
      title: "Kiến trúc bên trong Router: Control Plane & Data Forward Plane",
      summary: "Phân tách hai mặt phẳng chức năng bên trong router hiện đại: Control Plane ('điều khiển thông minh' — xây dựng RIB/LIB) và Data Forward Plane ('vận hành' — so khớp FIB/LFIB để chuyển tiếp gói tin).",
      details: [
        "<strong>Control Plane (Mặt phẳng điều khiển):</strong> Chạy các tiến trình giao thức định tuyến động (<code>Routing Process</code> như RIP/OSPF/BGP nhận <em>Route Updates</em> kiểu <em>'You Can Reach 192.168.2.0/24 Thru Me'</em>) để tổng hợp mọi tuyến học được vào cơ sở dữ liệu <strong>RIB (Routing Information Base)</strong>.",
        "<strong>Data Forward Plane (Mặt phẳng dữ liệu):</strong> Là giai đoạn thực thi tốc độ cao; từ RIB trích xuất ra những tuyến tối ưu nhất để nạp vào <strong>FIB (Forwarding Information Base — Routing Table)</strong> dùng trực tiếp cho việc chuyển tiếp <code>IP Traffic</code> sang next-hop.",
        "<strong>Mở rộng sang MPLS (Other switching):</strong> Tương tự IP routing, chuyển mạch nhãn MPLS dùng <code>Other Process</code> trao đổi gán nhãn để dựng <strong>LIB</strong> (Label Information Base) ở Control Plane và đẩy xuống <strong>LFIB</strong> ở Data Plane."
      ],
      exampleOrTip: "Phân biệt rõ RIB vs FIB (Q-030, Q-096, EXT-011): Trên FRRouting, lệnh <code>show ip route</code> xem thông tin mức Control Plane (RIB), còn lệnh <code>route -n</code> / <code>ip route</code> ở nhân Linux xem bảng chuyển tiếp thực tế (FIB). RIB có thể giữ nhiều đường dự phòng, FIB chỉ giữ đường tốt nhất.",
      theorySectionId: "c2-planes",
      relatedUids: ["Q-030", "Q-096", "EXT-011"]
    },
    {
      num: 10,
      pdfPage: 5,
      img: "slides/ch2/s10.webp",
      title: "Khám phá láng giềng & Giao tiếp RIP (IRDP vs Multicast 224.0.0.9)",
      summary: "Giải thích cách router RIP biết sự hiện diện của láng giềng: từ giao thức cũ ICMP IRDP (RFC 1256) chuyển sang cơ chế gửi trực tiếp multicast 224.0.0.9 của RIPv2, minh họa bằng log tcpdump thực tế.",
      details: [
        "<strong>Cơ chế cũ (1991 — ICMP IRDP, RFC 1256):</strong> Tương tự ARP, router broadcast gói <em>Router presence request</em> trên liên kết vật lý; chỉ các router RIP mới phản hồi <em>Router presence response</em> để nhận diện nhau trước khi gửi bản tin RIP.",
        "<strong>Cơ chế RIPv2 qua Multicast <code>224.0.0.9</code>:</strong> Tầng IP ánh xạ <code>224.0.0.9</code> xuống địa chỉ MAC multicast đặc biệt dạng <code>01:00:5e:xx:xx:xx</code>, nhờ đó chỉ các card mạng lắng nghe nhóm RIPv2 mới xử lý frame — cả Request và Response đều dùng multicast này (với <code>TTL = 1</code> để không lọt qua router khác).",
        "<strong>Đọc log <code>tcpdump</code> trên slide:</strong> Dòng 1 thấy <code>192.168.1.1.520 &gt; 224.0.0.9.520</code> gửi <em>RIPv2 Response</em> chứa 3 tuyến (<code>10.1.0.0/24</code> metric 1, <code>10.3.0.0/24</code> metric 2, <code>192.168.3.0/24</code> metric 1); dòng 2 thấy <code>192.168.1.2.520 &gt; 224.0.0.9.520</code> gửi <em>RIPv2 Request</em> toàn bảng với cú pháp đặc biệt <code>AFI 0, 0.0.0.0/0, metric: 16</code>."
      ],
      exampleOrTip: "Bẫy cực hay gặp trong đề thi (Q-119..Q-128): Trong log tcpdump, gói tin <code>RIPv2 Request, AFI 0, 0.0.0.0/0, metric: 16</code> KHÔNG phải là thông báo lỗi hay route poisoning! Đó là lệnh yêu cầu láng giềng gửi toàn bộ bảng định tuyến của họ sang.",
      theorySectionId: "c2-rip-core",
      relatedUids: ["Q-049", "Q-056", "Q-128"]
    },
    {
      num: 11,
      pdfPage: 6,
      img: "slides/ch2/s11.webp",
      title: "Lợi ích của việc sử dụng Multicast 224.0.0.9 trong RIPv2",
      summary: "Tóm lược ưu điểm kỹ thuật khi RIPv2 thay thế cơ chế phát hiện láng giềng rời rạc bằng truyền thông nhóm multicast 224.0.0.9 trên các interface cục bộ.",
      details: [
        "<strong>Loại bỏ bước dò tìm riêng biệt:</strong> Router chỉ cần gửi trực tiếp bản tin RIP chứa các RTE tới <code>224.0.0.9</code> qua mọi local interface tham gia RIP thay vì phải chạy thêm bước IRDP dò từng hàng xóm.",
        "<strong>Tiết kiệm băng thông và tài nguyên xử lý:</strong> Một gói tin multicast duy nhất tới được tất cả router RIP trên cùng segment (giảm số gói so với gửi nhiều unicast) và giúp các máy trạm thường (không chạy RIP) bỏ qua gói tin ngay ở tầng phần cứng MAC."
      ],
      exampleOrTip: "Lưu ý địa chỉ <code>224.0.0.9</code> nằm trong dải link-local multicast (224.0.0.0/24) nên không bao giờ được định tuyến qua router khác (luôn đi kèm TTL = 1).",
      theorySectionId: "c2-rip-core",
      relatedUids: ["Q-052", "Q-087"]
    },
    {
      num: 12,
      pdfPage: 6,
      img: "slides/ch2/s12.webp",
      title: "Quy trình hoạt động của RIP: Xây dựng RIB & Điểm hội tụ",
      summary: "Hệ thống hóa thuật toán xử lý từng RTE nhận được từ láng giềng để xây dựng bảng RIB và đạt tới trạng thái hội tụ (convergence) trên toàn topo mạng.",
      details: [
        "<strong>Quy tắc cập nhật RIB khi nhận RTE <code>(net, m)</code> từ láng giềng <code>N</code>:</strong> Router luôn cộng thêm 1 hop thành <code>metric_mới = m + 1</code> với gateway là <code>N</code>. Sau đó xét 3 trường hợp: (1) Nếu mạng <code>net</code> <em>chưa có</em> trong RIB → thêm mới; (2) Nếu <em>đã có cùng network và cùng gateway N</em> → giữ bản ghi có Metric nhỏ hơn, loại bản ghi Metric cao hơn; (3) Nếu <em>đã có cùng network nhưng khác gateway</em> → giữ lại trong RIB làm đường dự phòng, còn FIB chọn đường Metric nhỏ nhất.",
        "<strong>Trạng thái hội tụ (Convergence):</strong> Là thời điểm quá trình lan tỏa kết thúc khi mọi network prefix trong miền RIP đều đã nằm trong RIB của tất cả các router và không còn thay đổi bảng tuyến nào nữa."
      ],
      exampleOrTip: "Slides 13–22 tiếp theo sẽ chạy từng bước bằng tay thuật toán này trên đúng sơ đồ R1–R2–R3–R4–R5–R6–Rn bên dưới; hãy đối chiếu kỹ trường hợp cùng gateway vs khác gateway!",
      theorySectionId: "c2-rip-core",
      relatedUids: ["Q-087", "Q-088", "Q-089"]
    },
    {
      num: 13,
      pdfPage: 7,
      img: "slides/ch2/s13.webp",
      title: "Minh họa RIP (Bước 1): R1 khởi tạo RIB với các mạng nối trực tiếp",
      summary: "Bước đầu tiên của quá trình hội tụ RIP: router R1 tự điền vào bảng RIB của mình các mạng kết nối trực tiếp (Network #1 và Network #2) với gateway 'direct' và Metric = 0.",
      details: [
        "<strong>Trạng thái ban đầu của mỗi router:</strong> Trước khi nhận bất kỳ gói RIP nào, mỗi router chỉ biết các subnet gắn trực tiếp vào card mạng của chính mình với <code>Metric = 0</code> (trên hình: R1 có <code>net1, direct, 0</code> và <code>net2, direct, 0</code>).",
        "<strong>Vai trò của Metric = 0:</strong> Mạng nối trực tiếp không cần đi qua router trung gian nào nên chi phí hop là 0; đây là điểm xuất phát để các láng giềng cộng dần <code>+1</code> khi lan tỏa."
      ],
      exampleOrTip: "Lưu ý trong bảng định tuyến Linux/FRR, các tuyến kết nối trực tiếp được đánh dấu cờ <code>C</code> (Connected) hoặc <code>U</code> với Metric = 0.",
      theorySectionId: "c2-rip-core",
      relatedUids: ["Q-088"]
    },
    {
      num: 14,
      pdfPage: 7,
      img: "slides/ch2/s14.webp",
      title: "Minh họa RIP (Bước 2): R1 quảng bá sang R2",
      summary: "R1 gửi 2 RTE (net1 và net2, metric 0) sang láng giềng R2; R2 chấp nhận net1 với metric 0+1 = 1 qua R1, nhưng từ chối net2 vì R2 đã nối trực tiếp với net2 (metric 0).",
      details: [
        "<strong>Xử lý tại R2 cho <code>net1</code>:</strong> R2 chưa có <code>net1</code> trong RIB nên thêm dòng mới: <code>(net1, R1, 0+1 = 1)</code>.",
        "<strong>Xử lý tại R2 cho <code>net2</code>:</strong> R2 đã có sẵn <code>(net2, direct, 0)</code> gắn trực tiếp trên mình; tuyến nhận từ R1 thành <code>(net2, R1, 1)</code> có metric lớn hơn (1 &gt; 0) nên bị loại bỏ (<code>(-)</code>)."
      ],
      exampleOrTip: "Một router không bao giờ thay thế tuyến kết nối trực tiếp (metric 0) bằng tuyến học qua láng giềng (metric ≥ 1).",
      theorySectionId: "c2-rip-core",
      relatedUids: ["Q-088", "Q-089"]
    },
    {
      num: 15,
      pdfPage: 8,
      img: "slides/ch2/s15.webp",
      title: "Minh họa RIP (Bước 3): R2 quảng bá sang R4",
      summary: "R2 lan tỏa tiếp bảng định tuyến của mình sang R4 (nhánh trên của vòng backbone): R4 học được cả net1 (metric 2) và net2 (metric 1) qua gateway R2.",
      details: [
        "<strong>Cập nhật RIB của R4:</strong> R4 nhận <code>(net1, R1, 1)</code> → cộng 1 thành <code>(net1, R2, 2)</code>; nhận <code>(net2, direct, 0)</code> → cộng 1 thành <code>(net2, R2, 1)</code>.",
        "<strong>Thay đổi trường Gateway:</strong> Để ý rằng R4 không lưu gateway là R1 (nguồn gốc của net1), mà lưu <strong>R2</strong> — láng giềng trực tiếp vừa gửi RTE cho R4, đúng với nguyên lý Distance Vector."
      ],
      exampleOrTip: "Câu Q-089 hỏi chính xác bước này: Khi R2 quảng bá sang R4 (R4 chưa biết net1, net2), R4 cập nhật gateway là R2 và metric lần lượt là 2 và 1.",
      theorySectionId: "c2-rip-core",
      relatedUids: ["Q-089"]
    },
    {
      num: 16,
      pdfPage: 8,
      img: "slides/ch2/s16.webp",
      title: "Minh họa RIP (Bước 4): R4 quảng bá sang R6",
      summary: "R4 tiếp tục lan tỏa hai tuyến net1 và net2 sang R6: R6 ghi nhận vào RIB hai dòng (net1, R4, 3) và (net2, R4, 2).",
      details: [
        "<strong>Tăng dần Metric theo từng hop:</strong> Mỗi lần đi qua một router trung gian (R1 → R2 → R4 → R6), khoảng cách tới <code>net1</code> tăng đều: 0 → 1 → 2 → 3.",
        "<strong>Trạng thái hiện tại của R6:</strong> Vì nhánh dưới (R2–R3–R5–R6) chưa báo tới, R6 tạm thời mới chỉ có đường đi qua nhánh trên <code>R4</code>."
      ],
      exampleOrTip: "Quan sát độ dài đường đi: Nhánh trên từ R2 đến R6 chỉ qua 1 router trung gian (R4), nên hứa hẹn luôn có metric nhỏ hơn nhánh dưới.",
      theorySectionId: "c2-rip-core",
      relatedUids: ["Q-089"]
    },
    {
      num: 17,
      pdfPage: 9,
      img: "slides/ch2/s17.webp",
      title: "Minh họa RIP (Bước 5): R6 quảng bá sang Rn",
      summary: "R6 lan tỏa tuyến net1 (metric 3) và net2 (metric 2) sang Rn; Rn thêm vào RIB các dòng (net1, R6, 4) và (net2, R6, 3) bên cạnh mạng nối trực tiếp netn.",
      details: [
        "<strong>Hoàn thiện đường tới đích xa:</strong> Từ <code>Rn</code> (cửa ngõ của <code>Network #n</code>), gói tin tới <code>Network #1</code> phải đi qua 4 router trung gian là <code>R6 → R4 → R2 → R1</code>, khớp với giá trị <code>Metric = 4</code> trong RIB của Rn.",
        "<strong>Tương tác hai chiều (ẩn):</strong> Tương tự, Rn cũng sẽ quảng bá <code>netn (metric 0)</code> ngược trở lại cho R6, R4, R5... để toàn mạng biết đường đi tới Network #n."
      ],
      exampleOrTip: "Đếm số hop theo bảng RIB: Nếu từ Rn đến net1 có Metric = 4, thì giữa Rn và R1 có đúng 4 bước nhảy router (hoặc tương ứng số link/router theo quy ước bảng).",
      theorySectionId: "c2-rip-core",
      relatedUids: ["Q-091"]
    },
    {
      num: 18,
      pdfPage: 9,
      img: "slides/ch2/s18.webp",
      title: "Minh họa RIP (Bước 6): R2 quảng bá xuống nhánh dưới R3",
      summary: "Song song với nhánh trên, R2 cũng gửi multicast RTE tới láng giềng R3 ở nhánh dưới: R3 học (net1, R2, 2) và (net2, R2, 1).",
      details: [
        "<strong>Lan tỏa đa hướng trong đồ thị:</strong> Khi R2 phát gói tin RIP Response, tất cả các láng giềng nối trực tiếp với R2 (cả R4 lẫn R3) đều nhận được thông tin giống nhau.",
        "<strong>Ghi chú chỉnh sửa trên slide:</strong> Phần text bên trái ghi nhầm <code>R2 → R3: net1, direct, 0</code> nhưng bảng trên sơ đồ ở góc phải ghi đúng giá trị là <code>net1, R2, 2</code> và <code>net2, R2, 1</code> (vì tại R2, net1 đã có metric = 1 qua R1)."
      ],
      exampleOrTip: "Khi xem slide 18, luôn đối chiếu theo sơ đồ bảng đúng bên phải (net1 qua R2 có metric = 2).",
      theorySectionId: "c2-rip-core",
      relatedUids: ["Q-089"]
    },
    {
      num: 19,
      pdfPage: 10,
      img: "slides/ch2/s19.webp",
      title: "Minh họa RIP (Bước 7): R3 quảng bá sang R5",
      summary: "R3 tiếp tục chuyển thông tin tới R5 trên nhánh dưới; R5 cập nhật RIB với (net1, R3, 3) và (net2, R3, 2).",
      details: [
        "<strong>Lan truyền tiếp trên nhánh dưới:</strong> R5 chưa có thông tin về <code>net1</code> và <code>net2</code> nên chấp nhận hai RTE từ R3 với metric cộng thêm 1.",
        "<strong>Chuẩn bị gặp nhau tại R6:</strong> Sau bước này, nhánh dưới tiến tới R6 — nơi đã nhận được thông tin từ nhánh trên (R4) ở bước 4."
      ],
      exampleOrTip: "Tốc độ hội tụ của hai nhánh có thể lệch nhau tùy thời điểm gửi định kỳ (mặc định 30 giây trong RIP) hoặc triggered update.",
      theorySectionId: "c2-rip-core",
      relatedUids: ["Q-090"]
    },
    {
      num: 20,
      pdfPage: 10,
      img: "slides/ch2/s20.webp",
      title: "Minh họa RIP (Bước 8): R5 quảng bá sang R6 (Xuất hiện đa đường trong RIB)",
      summary: "R6 nhận được các RTE từ nhánh dưới R5: (net1, R5, 4) và (net2, R5, 3). Vì khác gateway với tuyến qua R4 đã có, R6 lưu thêm cả 2 dòng này vào RIB để dự phòng.",
      details: [
        "<strong>Tại sao R6 không vứt bỏ tuyến Metric lớn hơn của R5:</strong> Quy tắc xây dựng RIB chỉ loại bỏ tuyến metric cao hơn khi <strong>trùng cả network lẫn gateway</strong>; ở đây tuyến cũ đi qua <code>R4</code> còn tuyến mới đi qua <code>R5</code> (khác gateway)!",
        "<strong>Ý nghĩa của đa tuyến trong RIB:</strong> R6 lưu giữ đồng thời 4 dòng trong RIB (2 tuyến qua R4 có metric 3, 2; và 2 tuyến qua R5 có metric 4, 3) nhằm làm đường dự phòng (backup) ngay khi nhánh R4 gặp sự cố."
      ],
      exampleOrTip: "Câu Q-090 hỏi chính xác tình huống này: R6 có loại bỏ RTE nhận từ R5 không? KHÔNG — R6 lưu vào RIB vì khác gateway, còn bảng FIB sẽ chỉ chọn đường tốt nhất qua R4.",
      theorySectionId: "c2-rip-core",
      relatedUids: ["Q-090"]
    },
    {
      num: 21,
      pdfPage: 11,
      img: "slides/ch2/s21.webp",
      title: "Minh họa RIP (Bước 9): R6 rút trích FIB & Chống trùng lặp lên Rn",
      summary: "Phân biệt rõ RIB (lưu cả đường chính R4 và dự phòng R5) với FIB (chỉ chọn R4 có metric nhỏ hơn) tại R6; đồng thời giải thích vì sao Rn từ chối các RTE metric 5, 4 do R6 gửi tiếp.",
      details: [
        "<strong>Rút trích FIB (Routing Table) tại R6:</strong> Từ 4 dòng trong RIB của R6, tiến trình chọn đường so sánh metric và chỉ đưa 2 tuyến tối ưu nhất xuống FIB: <code>net1 → R4</code> (metric 3 &lt; 4) và <code>net2 → R4</code> (metric 2 &lt; 3).",
        "<strong>Xử lý tại Rn khi R6 gửi nhánh R5 sang:</strong> R6 gửi <code>(net1, R5, 4)</code> sang Rn thành <code>(net1, R6, 5)</code>. Rn kiểm tra thấy đã có <code>(net1, R6, 4)</code> — <strong>trùng cả network lẫn gateway (R6)</strong> với metric nhỏ hơn (4 &lt; 5) → Rn loại bỏ bản tin mới."
      ],
      exampleOrTip: "Câu Q-091 & Q-092 kiểm tra trực tiếp logic chọn FIB tại R6 và logic từ chối RTE trùng gateway tại Rn!",
      theorySectionId: "c2-rip-core",
      relatedUids: ["Q-090", "Q-091", "Q-092"]
    },
    {
      num: 22,
      pdfPage: 11,
      img: "slides/ch2/s22.webp",
      title: "Minh họa RIP (Bước 10): R6 quảng bá ngược lại R4 (Nguy cơ tiềm ẩn)",
      summary: "Hoàn tất minh họa RIB khi R6 gửi ngược thông tin sang R4: R4 nhận (net1, R6, 5) và (net2, R6, 4) — khác gateway với R2 nên giữ trong RIB, nhưng FIB của R4 vẫn chọn R2.",
      details: [
        "<strong>Nghịch lý bắt đầu xuất hiện:</strong> Tuyến <code>(net1, R6, 5)</code> mà R4 vừa học từ R6 thực chất lại đi vòng ngược qua chính R4 (<code>R4 → R6 → R4 → R2 → R1</code> nếu qua nhánh trên, hoặc qua R5)!",
        "<strong>Tại sao tạm thời chưa bị loop:</strong> Trong bảng FIB của R4, đường qua <code>R2</code> có metric = 2 nhỏ hơn hẳn metric = 5 qua <code>R6</code> nên gói tin vẫn đi đúng hướng. Tuy nhiên, nếu đường R2–R4 đứt, nguy cơ tạo vòng lặp định tuyến sẽ bùng phát — dẫn nhập sang Slide 24."
      ],
      exampleOrTip: "Quan sát thật kỹ sự khác biệt giữa việc <em>chỉ lưu trong RIB</em> và việc <em>kích hoạt xuống FIB</em>: có mặt tuyến vòng trong RIB là mầm mống của routing loop khi có sự cố đứt cáp.",
      theorySectionId: "c2-rip-core",
      relatedUids: ["Q-090", "Q-092"]
    },
    {
      num: 23,
      pdfPage: 12,
      img: "slides/ch2/s23.webp",
      title: "Thực hành RIP với FRRouting (FRR): Tự động thích nghi khi topo đổi",
      summary: "Giới thiệu bộ định tuyến mã nguồn mở FRRouting (FRR, kế thừa Quagga) và minh họa qua output thực tế khả năng tự cập nhật bảng routing của RIP khi thêm/ngắt liên kết serial R1–R3.",
      details: [
        "<strong>Hệ sinh thái FRRouting:</strong> Phần mềm routing mã nguồn mở cho Linux/Unix hỗ trợ BGP, OSPF, RIP, IS-IS, PIM, BFD, VRRP... Trên mỗi router chạy daemon lõi <code>zebra</code> (quản lý giao diện &amp; đẩy FIB xuống nhân Linux) và <code>ripd</code>.",
        "<strong>Đọc kết quả <code>show ip route</code> trên R4 trước và sau khi có link Serial <code>10.0.0.0/24</code>:</strong> Khi chưa có đường tắt Serial R1–R3, tuyến <code>192.168.0.0/24</code> đi qua <code>192.168.3.1</code> có <code>[120/4]</code> (AD = 120, Metric = 4) và <code>tracepath</code> tốn 3 hop. Khi bật Serial R1–R3, R4 tự động cập nhật metric giảm còn <code>[120/3]</code> và <code>tracepath</code> rút xuống chỉ còn 2 hop (<code>192.168.3.1 → 192.168.0.1</code>)!"
      ],
      exampleOrTip: "Ghi nhớ con số <code>120</code> trong dấu ngoặc vuông <code>[120/4]</code>: 120 là Administrative Distance mặc định của RIP, 4 là Metric (hop count). Khi đứt đường Serial, RIP tự động quay lại tuyến 4 hop.",
      theorySectionId: "c2-rip-core",
      relatedUids: ["Q-096", "Q-097"]
    },
    {
      num: 24,
      pdfPage: 12,
      img: "slides/ch2/s24.webp",
      title: "Vòng lặp định tuyến 2 router (Loop bé) & Giải pháp Split Horizon",
      summary: "Phân tích kịch bản tạo vòng lặp vô tận giữa Rn và R6 khi các liên kết R4, R5 hỏng, và giải thích nguyên lý Split Horizon để triệt tiêu loại vòng lặp này.",
      details: [
        "<strong>Kịch bản phát sinh Loop giữa R6 và Rn:</strong> R6 gửi <code>(net1, R4, 3)</code> sang Rn thành <code>(net1, R6, 4)</code>. Nếu Rn gửi ngược lại cho R6, R6 lưu <code>(net1, Rn, 5)</code> vào RIB (tưởng có đường dự phòng qua Rn). Khi cả hai đường R4 và R5 của R6 đều hỏng, R6 chỉ còn đường <code>net1 → Rn</code> trong khi Rn đang trỏ <code>net1 → R6</code> → gói tin bị đá qua lại mãi mãi giữa R6 và Rn!",
        "<strong>Giải pháp Split Horizon:</strong> Đặt ra luật đơn giản nhưng hiệu quả: <em>'Không bao giờ quảng bá một RTE ngược trở lại chính router láng giềng mà mình đã học RTE đó từ nó'</em> (Rn học net1 từ R6 thì không gửi thông tin net1 ngược lại cho R6)."
      ],
      exampleOrTip: "Câu EXT-012 kiểm tra đúng ý này: Split Horizon triệt tiêu hoàn toàn vòng lặp giữa 2 router kề nhau ('loop bé'), nhưng bất lực trước vòng lặp có từ 3 router trở lên!",
      theorySectionId: "c2-rip-loops",
      relatedUids: ["Q-050", "EXT-012"]
    },
    {
      num: 25,
      pdfPage: 13,
      img: "slides/ch2/s25.webp",
      title: "Split Horizon: Trường hợp vòng lặp lớn (Big Loop Case ≥ 3 router)",
      summary: "Chứng minh hạn chế của Split Horizon cơ bản khi topo có vòng ≥ 3 router (R6 → Rn → R7 → R6) và liệt kê 4 hướng giải quyết bổ sung trong thực tế.",
      details: [
        "<strong>Tại sao Split Horizon thất bại với Big Loop:</strong> Vì <code>Rn</code> không gửi ngược cho <code>R6</code> mà gửi cho <code>R7</code>, sau đó <code>R7</code> lại gửi cho <code>R6</code> (<code>R6</code> không phải nguồn gửi trực tiếp tới <code>R7</code> nên Split Horizon cho phép gửi!). Kết quả R6 nhận <code>(net1, R7, 6)</code> chứa chính mình trong đường đi.",
        "<strong>4 hướng khắc phục trên slide:</strong> (1) <em>Split Horizon tuyệt đối</em>: ghi lại lịch sử danh sách Router ID mà RTE đã đi qua để không gửi lại về router đã nằm trong danh sách (giống cơ chế <code>AS_PATH</code> của BGP); (2) Chấp nhận có trong RIB (FIB không dùng vì metric lớn hơn); (3) Đặt <strong>Max Metric = 16</strong> (không quảng bá RTE đạt 16 để chặn vòng lặp đếm tới vô cùng); (4) Bổ sung cơ chế <strong>Route Poisoning</strong>."
      ],
      exampleOrTip: "Rất dễ mất điểm nếu trả lời Split Horizon chống được mọi routing loop! Phải nói rõ: Split Horizon chỉ chống được 2-node loop; từ 3-node loop trở lên cần Max Metric = 16, Route Poisoning và Holddown Timer.",
      theorySectionId: "c2-rip-loops",
      relatedUids: ["Q-050", "EXT-012"]
    },
    {
      num: 26,
      pdfPage: 13,
      img: "slides/ch2/s26.webp",
      title: "Cơ chế Route Poisoning (Đầu độc tuyến) khi đứt liên kết",
      summary: "Giải thích cách RIP xử lý chủ động khi một liên kết bị đứt (ví dụ link R4–R6 và R2–R3 hỏng gây vòng R6 ↔ R5 ↔ R3): gán Metric = ∞ (16) và ép láng giềng cập nhật ngay lập tức.",
      details: [
        "<strong>Tình huống đứt link R4–R6:</strong> R6 rà soát RIB thấy các RTE đi tới <code>net1</code> và <code>net2</code> có gateway là <code>R4</code> → R6 lập tức gán <strong><code>Metric = ∞ (16)</code></strong> cho các RTE này và quảng bá bản tin poisoning <code>(net1, R6, ∞)</code>, <code>(net2, R6, ∞)</code> sang láng giềng <code>R5</code> (và <code>Rn</code>).",
        "<strong>Ngoại lệ bắt buộc ngược quy tắc thông thường:</strong> Thông thường router chỉ nhận RTE có metric nhỏ hơn, nhưng khi nhận được RTE bị đầu độc (<code>Metric = ∞</code>) từ đúng router đang là gateway của tuyến đó, <code>R5</code> <strong>bắt buộc phải cập nhật</strong> <code>Metric = ∞</code> vào RIB để ngừng đẩy gói tin net1, net2 sang R6.",
        "<strong>Giải đáp câu hỏi gợi ý với Rn:</strong> R6 cũng gửi Route Poisoning sang <code>Rn</code> để Rn đánh dấu đường đi net1/net2 qua R6 đã chết và kích hoạt <em>Holddown timer</em> ngăn nhận tin sai từ các vòng lặp khác."
      ],
      exampleOrTip: "Câu Q-055, Q-093, Q-094, EXT-013 kiểm tra rất kỹ cơ chế Route Poisoning: Khi link R4–R6 đứt, cặp router trao đổi route poisoning là R6→R5 và R6→Rn; và láng giềng bắt buộc ghi đè metric = 16 dù lớn hơn metric cũ!",
      theorySectionId: "c2-rip-loops",
      relatedUids: ["Q-055", "Q-093", "EXT-013"]
    },
    {
      num: 27,
      pdfPage: 14,
      img: "slides/ch2/s27.webp",
      title: "Các cơ chế bổ sung trong RIP: Holddown Timer, Hội tụ & Max Metric",
      summary: "Trình bày 3 cơ chế giữ ổn định cho Distance Vector: Holddown Timer (180s) chống nhận tin cũ sau poisoning, bài toán thời gian hội tụ chậm và đánh đổi của giới hạn Max Metric = 16.",
      details: [
        "<strong>Holddown Timer (180 giây):</strong> Khi nhận được <em>poisoned RTE</em>, router bật đồng hồ đếm ngược 180s và <strong>bỏ qua (ignore)</strong> mọi cập nhật về mạng đó từ các router khác, <em>ngoại trừ chính router đã gửi poisoned RTE</em> (nếu đường link phục hồi hoặc chính router đó tìm thấy đường mới thì được phép cập nhật ngay).",
        "<strong>Thời gian hội tụ (Convergence time):</strong> Trong mạng lớn dùng Distance Vector, việc lan tỏa thông tin từng bước khiến toàn mạng mất nhiều thời gian để thống nhất bảng định tuyến; trong khoảng thời gian chưa hội tụ này rất dễ phát sinh định tuyến sai và mất ổn định.",
        "<strong>Giới hạn Max Metric (= 16):</strong> Đặt trần số hop tối đa là 15 (16 là vô cùng/không tới được) giúp rút ngắn vòng lặp đếm tới vô cùng, nhưng đánh đổi bằng việc <strong>không thể định tuyến tới những đường đi hợp lệ dài hơn 15 hop</strong> → RIP chỉ phù hợp mạng nhỏ."
      ],
      exampleOrTip: "Con số cần nhớ: Holddown timer mặc định là <strong>180 giây</strong>; Max Metric của RIP là <strong>16</strong> (đường đi hợp lệ tối đa 15 hop). Đây là lý do thực tế buộc phải chuyển sang OSPF ở phần sau.",
      theorySectionId: "c2-rip-loops",
      relatedUids: ["Q-055", "Q-084"]
    },
    {
      num: 28,
      pdfPage: 14,
      img: "slides/ch2/s28.webp",
      title: "Bài Lab 2: Triển khai RIP với FRR & Lan tỏa mạng ngoài AS",
      summary: "Hướng dẫn thực hành cấu hình RIP (zebra & ripd) trên 3 router R1–R2–R3, kiểm chứng khả năng định tuyến lại khi thêm/cắt đường Serial R1–R3 và quảng bá mạng ngoài qua redistribute connected.",
      details: [
        "<strong>Cấu hình cơ bản và kiểm tra thích nghi:</strong> Dựng 4 mạng <code>192.168.0.0/24 .. 3.0/24</code> nối R1–R2–R3, bật <code>zebra</code> &amp; <code>ripd</code>, khai báo các câu lệnh <code>network</code> trong <code>ripd.conf</code>. Sau đó thêm link Serial <code>192.168.178.0/24</code> giữa R1 và R3 để thấy <code>traceroute</code> giữa A và X rút ngắn hop, rồi ngắt Serial để thấy RIP tự chuyển lại qua R2.",
        "<strong>Kết nối ra ngoài AS với <code>redistribute connected</code>:</strong> Mạng Host-only <code>192.168.56.0/24</code> nối vào R1 đóng vai trò hệ thống AS bên ngoài; khai báo <code>redistribute connected</code> trong <code>ripd.conf</code> của R1 giúp tự động lan tỏa tuyến tới <code>192.168.56.0/24</code> sang R2 và R3 mà không cần bật giao thức RIP trên card mạng Host-only."
      ],
      exampleOrTip: "Câu Q-062 hay hỏi: Khai báo <code>network</code> trong cấu hình RIP có những tác dụng gì? Nó vừa bật gửi/nhận gói RIP trên interface thuộc dải mạng đó, vừa cho phép quảng bá prefix mạng đó tới các láng giềng.",
      theorySectionId: "c2-rip-core",
      relatedUids: ["Q-053", "Q-062", "Q-097"]
    },
    {
      num: 29,
      pdfPage: 15,
      img: "slides/ch2/s29.webp",
      title: "Mở đầu phần OSPF (Open Shortest Path First)",
      summary: "Slide chuyển tiếp sang phần trọng tâm lớn thứ hai của Chương 2: giao thức định tuyến trạng thái liên kết OSPF — giải pháp khắc phục triệt để các điểm yếu về băng thông và hội tụ chậm của RIP.",
      details: [
        "<strong>Động lực học OSPF:</strong> RIP chọn đường theo hop count (mù băng thông), bị giới hạn 15 hop và hội tụ chậm; OSPF ra đời để giải quyết bài toán backbone AS quy mô lớn và tốc độ cao.",
        "<strong>Nội dung sắp tới:</strong> Nguyên lý Link-State, công thức Cost, 5 loại gói tin OSPF, quy trình xử lý LSA &amp; Dijkstra SPF, cơ chế bầu DR/BDR và tối ưu hóa OSPF Multi-Area / Stub Area."
      ],
      exampleOrTip: "",
      theorySectionId: "c2-ospf-core",
      relatedUids: []
    },
    {
      num: 30,
      pdfPage: 15,
      img: "slides/ch2/s30.webp",
      title: "Giới thiệu OSPF: Đồ thị trạng thái liên kết, Công thức Cost & SPF",
      summary: "Trình bày triết lý Link-State của OSPF: mọi router cùng nắm toàn bộ bản đồ đồ thị topo mạng với trọng số cạnh là Cost tỷ lệ nghịch băng thông, và chạy Dijkstra SPF để chọn đường tối ưu.",
      details: [
        "<strong>Các phiên bản chuẩn:</strong> OSPFv1 (RFC 1131 — 1989), <strong>OSPFv2 (RFC 2328 — 1998)</strong> cho IPv4 và <strong>OSPFv3 (RFC 5340 — 2008)</strong> hỗ trợ IPv6.",
        "<strong>Công thức tính Cost chuẩn:</strong> <code>Cost = 10^8 / Bandwidth (bps)</code>. Vì tỷ lệ nghịch băng thông nên đường càng nhanh Cost càng nhỏ: 56 kbps = 1785, T1 (1.544 Mbps) = 64, Ethernet (10 Mbps) = 10, Fast Ethernet (100 Mbps) = 1. <strong>Nhược điểm thực tế:</strong> Gigabit Ethernet (1 Gbps) trở lên bị làm tròn xuống 1, không phân biệt được với Fast Ethernet nếu giữ băng thông tham chiếu mặc định 100 Mbps.",
        "<strong>Ví dụ trên sơ đồ đánh bại RIP:</strong> Từ R1 đi Rn có đường trực tiếp serial 56 kbps (Cost = 1785), nhưng đi vòng qua mạng 10 Mbps + FDDI 100 Mbps + T1 1.544 Mbps tổng Cost chỉ là <code>10 + 1 + 1 + 64 = 76</code> → OSPF chọn đường vòng băng thông cao này; và vì mọi router dùng chung 1 bản đồ nên không sinh vòng lặp."
      ],
      exampleOrTip: "Câu Q-038 bẫy cực dễ nhầm: 'Giá trị cost tăng lên tỷ lệ theo tốc độ đường truyền tăng lên' → SAI! Tốc độ tăng thì Cost GIẢM (tỷ lệ nghịch). Còn câu EXT-014 hỏi đúng vấn đề Gigabit Ethernet cùng có Cost = 1.",
      theorySectionId: "c2-ospf-core",
      relatedUids: ["Q-033", "Q-038", "EXT-014"]
    },
    {
      num: 31,
      pdfPage: 16,
      img: "slides/ch2/s31.webp",
      title: "3 Khái niệm cốt lõi OSPF: Link State, LSDB & LSA",
      summary: "Định nghĩa chính xác và phân biệt 3 thuật ngữ nền tảng trong OSPF: Link State (trạng thái từng kết nối), LS Database (toàn bộ bản đồ topo) và LSA (bản tin quảng bá sự thay đổi).",
      details: [
        "<strong>Link State (Trạng thái liên kết):</strong> Là trạng thái kết nối mạng gắn trên từng cổng của mỗi router (tốc độ/cost, đang Up hay Down) do router tự giám sát.",
        "<strong>Link State Database (LSDB):</strong> Là cơ sở dữ liệu chứa <strong>tất cả Link State</strong> trong hệ thống (vùng). Mọi router trong cùng vùng đều giữ một bản sao LSDB giống hệt nhau để tự dựng lại đồ thị topo hoàn chỉnh và chạy SPF cho ra kết quả nhất quán.",
        "<strong>Link State Advertisement (LSA):</strong> Là gói dữ liệu mô tả Link State được router phát hiện thay đổi (gọi là <strong>Advertising Router</strong>) gửi đi và các láng giềng tiếp tục truyền tràn (<em>Link State Flooding</em>) ra toàn vùng."
      ],
      exampleOrTip: "3 câu điền từ Q-099, Q-100, Q-101 kiểm tra chính xác định nghĩa của 3 thuật ngữ này: trạng thái kết nối riêng (Link State) vs dữ liệu toàn hệ thống được nhân bản (LS Database) vs thông tin đang lan truyền (LSA).",
      theorySectionId: "c2-ospf-core",
      relatedUids: ["Q-099", "Q-100", "Q-101"]
    },
    {
      num: 32,
      pdfPage: 16,
      img: "slides/ch2/s32.webp",
      title: "Quy trình hoạt động tổng quát của OSPF",
      summary: "Mô tả chu trình vận hành khép kín của OSPF từ lúc khởi động: Hello khám phá láng giềng → đồng bộ LSDB qua Database Description/LSR → Flooding LSA khi có thay đổi → chạy Dijkstra SPF cập nhật FIB.",
      details: [
        "<strong>Bước 1 — Thiết lập quan hệ láng giềng (Neighbor):</strong> Router mới kết nối chạy <em>Hello protocol</em> gửi gói Hello tìm hàng xóm và xây dựng bảng Neighbor.",
        "<strong>Bước 2 — Đồng bộ LSDB ban đầu &amp; định kỳ:</strong> Hai router láng giềng trao đổi các bản tin <strong>Database Description (DBD)</strong> chứa danh sách tóm tắt các LSA; nếu phát hiện thiếu hoặc cũ hơn thì gửi <strong>LSA Request (LSR)</strong> xin bản chi tiết.",
        "<strong>Bước 3 — Lan truyền thay đổi (Flooding) &amp; Chạy SPF:</strong> Khi liên kết thay đổi, router phát LSA mới lan tràn toàn vùng; sau khi cập nhật LSDB, mọi router tự chạy lại thuật toán <strong>Dijkstra SPF</strong> để tính đường đi tổng cost nhỏ nhất tới mọi mạng và nạp vào bảng routing."
      ],
      exampleOrTip: "Khác biệt lớn nhất với RIP: RIP lan tỏa trực tiếp <em>bảng định tuyến</em> đã tính sẵn (Distance Vector), còn OSPF chỉ lan tỏa <em>trạng thái các kết nối rời rạc</em> (LSA) rồi từng router tự giải đồ thị tìm đường.",
      theorySectionId: "c2-ospf-core",
      relatedUids: ["Q-034", "Q-098"]
    },
    {
      num: 33,
      pdfPage: 17,
      img: "slides/ch2/s33.webp",
      title: "Định dạng gói tin OSPF & Cấu trúc LSA Header",
      summary: "Phân tích cách đóng gói OSPF trực tiếp trên tầng IP (Protocol = 89), 5 loại gói tin OSPF, các định danh topo (Area ID, Router ID, Link State ID) và cấu trúc chi tiết của LSA Header.",
      details: [
        "<strong>Đóng gói &amp; 5 loại gói tin OSPF:</strong> OSPF chạy thẳng trên tầng IP với <strong>Protocol number = 89</strong> (không qua UDP/TCP). 5 loại gói tin gồm: <code>1: Hello</code>, <code>2: Database Description</code>, <code>3: Link-State Request</code>, <code>4: Link-State Update</code>, <code>5: Link-State Acknowledgment</code>.",
        "<strong>3 định danh quan trọng:</strong> <code>Area ID</code> (chia vùng tối ưu hội tụ), <code>Router ID</code> (định danh duy nhất 32-bit của router, do admin cấu hình hoặc tự lấy IP cao nhất), và <code>Link State ID</code> (định danh của bản ghi LSA).",
        "<strong>Các trường cốt lõi trong LSA Header (20 bytes):</strong> <code>LS age</code> (khởi tạo 0, tăng mỗi giây tới <code>MaxAge</code> thì xóa khỏi LSDB); <code>LS sequence number</code> (khởi tạo <code>0x80000001</code>, tăng +1 mỗi lần cập nhật để phân biệt bản mới/cũ); và <code>Advertising Router</code> (router duy nhất tạo và kiểm soát LSA này)."
      ],
      exampleOrTip: "Chú ý thuộc lòng các con số hay thi: OSPF chạy trên IP Protocol <strong>89</strong> (Q-036); InitialSequenceNumber = <strong>0x80000001</strong> (Q-104); trường xác định tuổi LSA là <code>LS age</code> (Q-103).",
      theorySectionId: "c2-ospf-core",
      relatedUids: ["Q-036", "Q-103", "Q-104"]
    },
    {
      num: 34,
      pdfPage: 17,
      img: "slides/ch2/s34.webp",
      title: "Chi tiết cấu trúc 4 gói tin OSPF chính (Hello, DBD, LSR, LSU)",
      summary: "Trình bày cấu trúc khung từng trường dữ liệu của 4 loại gói tin OSPF dùng chung 24 bytes OSPF Header: Type 1 (Hello), Type 2 (Database Description), Type 3 (LSR) và Type 4 (LSU).",
      details: [
        "<strong>Type 1 — Hello:</strong> Ngoài OSPF Header, chứa <code>Network mask</code>, <code>Hello interval</code>, <code>Options</code>, <code>Rtr Pri</code> (độ ưu tiên bầu DR), <code>Router dead interval</code>, địa chỉ <code>Designated router</code>, <code>Backup designated router</code> và danh sách IP/ID các <code>Neighbor</code> đã nghe thấy.",
        "<strong>Type 2 — Database Description (DBD):</strong> Chứa <code>Interface MTU</code>, các bit cờ điều khiển phiên đồng bộ (<code>I</code>-Init, <code>M</code>-More, <code>MS</code>-Master/Slave), <code>DD sequence number</code> và danh sách tóm tắt các <code>LSA header</code>.",
        "<strong>Type 3 — Link-State Request (LSR) &amp; Type 4 — Link-State Update (LSU):</strong> Gói LSR chỉ gửi bộ 3 khóa (<code>LS type</code>, <code>Link-state ID</code>, <code>Advertising router</code>) để hỏi xin bản ghi cụ thể; gói LSU chứa <code>No. of Advertisements</code> và toàn bộ dữ liệu đầy đủ của danh sách các LSA."
      ],
      exampleOrTip: "Câu Q-057 hỏi: Router OSPF dùng gói tin nào để lan tỏa thông tin trạng thái mạng? Đáp án là gói <strong>Link-State Update (Type 4)</strong> mang theo cấu trúc dữ liệu <strong>LSA</strong>.",
      theorySectionId: "c2-ospf-core",
      relatedUids: ["Q-057", "Q-098"]
    },
    {
      num: 35,
      pdfPage: 18,
      img: "slides/ch2/s35.webp",
      title: "Các kiểu Interface mạng & Cấu trúc Router-LSA (Type = 1)",
      summary: "Giải thích chi tiết LSA cơ bản nhất là Router-LSA (LS Type = 1) dùng để mỗi router khai báo toàn bộ các kết nối mạng của mình theo 4 kiểu interface chuẩn RFC 2328.",
      details: [
        "<strong>Định danh &amp; Các bit cờ của Router-LSA:</strong> <code>Link State ID</code> chính là <code>Router ID</code> của router khởi tạo; <code># links</code> cho biết số lượng bản ghi Link State đi kèm bên dưới. Có 3 bit cờ vai trò: bit <code>V</code> (có Virtual link), bit <code>E</code> (là router biên AS — <strong>ASBR</strong>) và bit <code>B</code> (là router biên vùng — <strong>ABR</strong>).",
        "<strong>4 kiểu giao diện mạng (<code>Type</code> trong mỗi Link State record):</strong> (1) <code>Type 1 — Point-to-point</code>: nối thẳng 1-1 tới router láng giềng (Link ID = Router ID/IP láng giềng); (2) <code>Type 2 — Transit network</code>: mạng vận chuyển nối nhiều router như Ethernet LAN (Link ID = IP của <strong>Designated Router</strong>); (3) <code>Type 3 — Stub network</code>: mạng nghiệp vụ cuối không có router khác (Link ID = IP mạng stub); (4) <code>Type 4 — Virtual link</code>."
      ],
      exampleOrTip: "Bẫy hay thi: Trong Router-LSA Type=1, mỗi dòng mô tả một kết nối đều có trường <code>metric</code> (cost) của interface đó; và khi nối vào mạng LAN nhiều router (Transit), <code>Link ID</code> là IP của DR chứ không phải địa chỉ mạng.",
      theorySectionId: "c2-ospf-lsa12",
      relatedUids: ["Q-041", "Q-043"]
    },
    {
      num: 36,
      pdfPage: 18,
      img: "slides/ch2/s36.webp",
      title: "Bảng tổng hợp các loại LSA trong OSPF (Type 1 đến 11)",
      summary: "Liệt kê bảng phân loại các Link-State Type và chức năng OSPF tương ứng từ Type 1 (Router link states) đến Type 11 (Opaque LSA), đánh dấu Type 1 là loại cơ bản đầu tiên vừa tìm hiểu.",
      details: [
        "<strong>Nhóm nội vùng (Intra-area):</strong> <code>Type 1</code> (Router link states — trạng thái kết nối của từng router) và <code>Type 2</code> (Network link states — mô tả mạng transit do DR phát).",
        "<strong>Nhóm liên vùng &amp; ngoại vùng:</strong> <code>Type 3</code> (Summary link states — mạng từ vùng khác), <code>Type 4</code> (ASBR link state — đường tới ASBR), <code>Type 5</code> (External link advertisement — mạng ngoài AS).",
        "<strong>Nhóm mở rộng đặc biệt:</strong> <code>Type 7</code> (NSSA external link state), <code>Type 8</code> (External attributes for BGP) và <code>Type 9, 10, 11</code> (Opaque LSA phục vụ MPLS-TE, v.v.)."
      ],
      exampleOrTip: "Chú ý bảng trên slide đánh dấu tích xanh vào Type 1; ở Slide 41 sẽ phân tích tiếp ý nghĩa phân nhóm giữa Type 1–2 (dựng đồ thị + chạy SPF) với các Type còn lại (tối ưu không cần chạy lại SPF).",
      theorySectionId: "c2-ospf-lsa12",
      relatedUids: ["Q-041", "Q-043"]
    },
    {
      num: 37,
      pdfPage: 19,
      img: "slides/ch2/s37.webp",
      title: "Lưu đồ hành vi Router OSPF khi nhận LSA & Tính toàn bộ SPF",
      summary: "Mô tả từng bước thuật toán xử lý một LSA trích từ gói LSU (Type 4): kiểm tra tồn tại trong LSDB, so sánh LS Sequence Number để quyết định bỏ qua/phản hồi bản mới/cập nhật và chạy lại SPF.",
      details: [
        "<strong>Trường hợp 1 — LSA chưa có trong LSDB:</strong> Router thêm ngay vào LSDB → gửi gói xác nhận <strong>ACK (OSPF Type 5)</strong> và <strong>Flood</strong> tới các láng giềng khác → chạy thuật toán <strong>SPF</strong> tính lại đường đi tới tất cả mạng (RIB) → chọn đường tốt nhất đưa vào FIB.",
        "<strong>Trường hợp 2 — LSA đã có trong LSDB (So sánh Sequence Number):</strong> Nếu LSA nhận được <em>cũ hơn</em> (Seq nhỏ hơn) → gửi trả lại gói <strong>LSU (Type 4)</strong> chứa LSA mới hơn từ LSDB của chính mình để đồng bộ ngược cho hàng xóm rồi dừng; nếu <em>mới hơn</em> → ghi đè LSDB, ACK, flood và chạy lại SPF.",
        "<strong>Trả lời câu hỏi đỏ cuối slide ('Tại sao phải chạy SPF cho TẤT CẢ mạng?'):</strong> Vì trong đồ thị có trọng số, sự thay đổi cost hoặc đứt/nối một liên kết trung gian ở xa có thể làm thay đổi cây đường đi ngắn nhất tới bất kỳ mạng đích nào khác, không chỉ riêng mạng gắn với LSA đó."
      ],
      exampleOrTip: "Câu Q-102 và EXT-015 kiểm tra đúng nhánh so sánh Sequence Number: Khi nhận LSA có Sequence Number NHỎ HƠN (cũ hơn) bản đang giữ trong LSDB, router gửi trả lại gói LSU (Type 4) chứa bản mới hơn!",
      theorySectionId: "c2-ospf-core",
      relatedUids: ["Q-102", "EXT-015"]
    },
    {
      num: 38,
      pdfPage: 19,
      img: "slides/ch2/s38.webp",
      title: "Minh họa xây dựng LSDB bằng Router-LSA trên topo mẫu",
      summary: "Ví dụ cụ thể cách mỗi router R1..Rn tạo ra một bản ghi Router-LSA liệt kê từng giao diện mạng (Stub, Transit, Point-to-point) kèm giá trị Cost và số Sequence.",
      details: [
        "<strong>Cách đọc từng Router-LSA:</strong> Chẳng hạn <code>R1-LSA</code> có <code>#link = 3</code> gồm: Interface #1 nối stub network #1 (10 Mbps → cost=10), Interface #2 nối transit network #2 (10 Mbps → cost=10), Interface #3 nối point-to-point tới Rn (56 kbps → cost=1785).",
        "<strong>Hình thành đồ thị đồng nhất:</strong> Khi mọi router nhận đủ 7 bản ghi <code>R1-LSA .. Rn-LSA</code>, chúng ghép lại được đúng đồ thị trọng số ở góc phải dưới để chạy Dijkstra (ví dụ đường R1 → R2 → R4 → R6 → Rn có tổng cost <code>10 + 1 + 1 + 64 = 76</code> nhỏ hơn nhiều so với 1785)."
      ],
      exampleOrTip: "Chú ý trên hình: các đoạn giữa R2–R3–R5–R6–R4 nối trong vòng FDDI 100 Mbps nên mỗi đoạn có <code>cost = 10^8 / 10^8 = 1</code>.",
      theorySectionId: "c2-ospf-lsa12",
      relatedUids: ["Q-040", "Q-064"]
    },
    {
      num: 39,
      pdfPage: 20,
      img: "slides/ch2/s39.webp",
      title: "Network-LSA (Type = 2) & Cơ chế Designated Router (DR)",
      summary: "Giải thích bài toán biểu diễn sai topo khi nhiều router nối chung một mạng transit (Ethernet/Switch) và vai trò của Designated Router (DR) cùng Network-LSA (Type 2) để vẽ đúng đồ thị.",
      details: [
        "<strong>Bài toán mạng Transit:</strong> Khi 4 router R1, R2, R3, R4 cùng cắm vào một Switch (mạng transit), nếu chỉ dùng Router-LSA thì đồ thị hiểu nhầm là kết nối <em>full-mesh point-to-point</em> giữa từng đôi một (hình vẽ bên phải trên: R1–R2, R2–R3, R1–R3... nối chằng chịt — SAI thực tế!).",
        "<strong>Giải pháp Network-LSA (Type = 2) &amp; DR:</strong> Các router trong mạng transit bầu ra một <strong>Designated Router (DR)</strong> qua giao thức Hello. DR đại diện cho cả mạng transit phát hành <code>Network-LSA</code> mô hình hóa mạng transit như một <em>nút giả</em> ở giữa nối tới cả 4 router (hình vẽ bên phải dưới), giúp giảm bùng nổ bản tin láng giềng từ $O(N^2)$ xuống $O(N)$.",
        "<strong>Cấu trúc Network-LSA:</strong> Chỉ dùng dựng topo nên <strong>KHÔNG có trường metric</strong> (cost vẫn lấy từ Router-LSA); <code>Link State ID</code> là IP giao diện mạng transit của DR (kèm Network Mask); <code>Advertising Router</code> là Router ID của DR; phần dữ liệu liệt kê danh sách các router gắn vào mạng transit đó."
      ],
      exampleOrTip: "Câu Q-040, Q-066, Q-106, Q-107, EXT-016 xoay quanh chính slide này: Lưu ý trên Ethernet, <strong>2 router nối trực tiếp với nhau cũng được coi là 1 mạng transit đặc biệt</strong> nên vẫn bầu DR/BDR và sinh ra Network-LSA!",
      theorySectionId: "c2-ospf-lsa12",
      relatedUids: ["Q-040", "Q-106", "EXT-016"]
    },
    {
      num: 40,
      pdfPage: 20,
      img: "slides/ch2/s40.webp",
      title: "Bài Lab 3: OSPF Single-Area trên FRR & Phân tích gói Hello",
      summary: "Hướng dẫn thực hành cấu hình OSPF đơn vùng (Single Area) trên 3 router R1–R2–R3 bằng FRR, bắt gói tin OSPF Hello bằng tcpdump và kiểm tra Router/Network LSA trong LSDB qua vtysh.",
      details: [
        "<strong>Các lệnh kiểm tra trong <code>vtysh</code>:</strong> Dùng <code>show ip ospf database router</code> để xem chi tiết các Router-LSA (Type 1) và <code>show ip ospf database network</code> để xem các Network-LSA (Type 2) do DR phát hành.",
        "<strong>Đọc log <code>tcpdump</code> gói OSPF Hello trên slide:</strong> Hai router <code>192.168.1.2</code> (Router-ID <code>2.2.2.2</code>) và <code>192.168.1.1</code> (Router-ID <code>1.1.1.1</code>) đều gửi gói Hello tới địa chỉ multicast <strong><code>224.0.0.5</code></strong> (IP Protocol 89, TTL = 1) trong <code>Area 0.0.0.1</code> với <code>Hello Timer 10s</code>, <code>Dead Timer 40s</code>, <code>Priority 1</code>. Kết quả bầu cử: <code>DR = 192.168.1.1</code>, <code>BDR = 192.168.1.2</code>."
      ],
      exampleOrTip: "Rất nhiều câu thi (Q-035, Q-037, Q-129..Q-132) lấy y nguyên log tcpdump này: Địa chỉ multicast trao đổi OSPF Hello là <strong>224.0.0.5</strong> (còn 224.0.0.6 dành cho All DRs); và yếu tố quyết định bầu DR/BDR là <strong>Priority</strong> cao nhất (nếu bằng nhau thì xét <strong>Router-ID</strong> cao nhất).",
      theorySectionId: "c2-ospf-lsa12",
      relatedUids: ["Q-035", "Q-037", "Q-129"]
    },
    {
      num: 41,
      pdfPage: 21,
      img: "slides/ch2/s41.webp",
      title: "Phân nhóm chức năng LSA: Nhóm chạy SPF vs Nhóm tối ưu hóa",
      summary: "Làm rõ lý do kiến trúc đằng sau 11 loại LSA của OSPF: Type 1 và Type 2 dùng dựng đồ thị và chạy Dijkstra SPF, còn Type 3–11 sinh ra để tối ưu hóa, tránh phải chạy lại SPF tốn kém.",
      details: [
        "<strong>Nhóm 1 (Type 1 &amp; Type 2 — dấu tích xanh):</strong> Lan truyền topo mạng (<em>Network-LSA</em>) và trạng thái liên kết (<em>Router-LSA</em>) để mọi router cùng vùng giữ trong LSDB và <strong>chạy thuật toán SPF</strong> tìm đường tối ưu.",
        "<strong>Nhóm 2 (Type 3, 4, 5, 7, 8, 9–11):</strong> Vì chạy lại SPF trên toàn mạng là tác vụ ngốn CPU nặng nhất và không cần thiết trong nhiều trường hợp (như mạng ở vùng khác hay bên ngoài AS), các LSA này giúp router chỉ cần cộng trừ tuyến tính/cập nhật bảng định tuyến mà không phải giải lại toàn bộ đồ thị."
      ],
      exampleOrTip: "Đây là câu trả lời cốt lõi cho các câu hỏi lý thuyết về lý do tồn tại của OSPF Multi-Area và Summary-LSA (Q-041, Q-058, Q-110).",
      theorySectionId: "c2-ospf-multi",
      relatedUids: ["Q-041", "Q-058", "Q-110"]
    },
    {
      num: 42,
      pdfPage: 21,
      img: "slides/ch2/s42.webp",
      title: "Các vấn đề của OSPF Single-Area khi mạng mở rộng lớn",
      summary: "Phân tích 5 nhược điểm nghiêm trọng khiến OSPF Single-Area không thể mở rộng lên hàng trăm/nghìn router, từ kích thước LSDB, flooding đến việc lãng phí tài nguyên khi chạy lại SPF liên tục.",
      details: [
        "<strong>Quá tải bộ nhớ, băng thông và CPU:</strong> Khi mạng có hàng trăm/nghìn router, (1) LSDB phình quá to vượt bộ nhớ router; (2) Thời gian flooding LSA kéo dài; (3) Chỉ một cổng mạng xa chập chờn ở đầu kia hệ thống cũng ép <strong>tất cả router chạy lại thuật toán SPF</strong>; (4) Bảng định tuyến dài làm chậm tra cứu chuyển tiếp.",
        "<strong>Lãng phí với quy hoạch IP phân cấp:</strong> Trên sơ đồ, Area 1 dùng các subnet <code>172.16.x.0/24</code> và Area 2 dùng <code>10.x.0.0/16</code>. Các router biên/trục ở giữa chỉ cần biết địa chỉ khối lớn (<code>172.16.0.0/16</code>, <code>10.0.0.0/8</code>) thay vì phải nhận hàng loạt LSA chi tiết của từng subnet nội vùng."
      ],
      exampleOrTip: "Câu Q-044 và Q-110 khai thác ý này: Trong mô hình Single-Area mọi router đều biết bản đồ chi tiết toàn mạng, còn Multi-Area ra đời để ẩn chi tiết nội vùng đi.",
      theorySectionId: "c2-ospf-multi",
      relatedUids: ["Q-044", "Q-110"]
    },
    {
      num: 43,
      pdfPage: 22,
      img: "slides/ch2/s43.webp",
      title: "Sơ đồ tổng quan OSPF Multi-Area & Kết nối sang AS khác",
      summary: "Sơ đồ minh họa kiến trúc phân vùng thực tế: AS 1234 chạy OSPF chia thành Area 0 (trục lõi FDDI), Area 1 (172.16.x) và Area 2 (10.x), đồng thời có kết nối biên sang AS 2345 chạy RIP.",
      details: [
        "<strong>Cấu trúc 3 vùng bên trong AS 1234:</strong> <code>Area 0</code> ở trung tâm gồm R2, R3, R4, R5, R6; <code>Area 1</code> nối qua R6 (gồm Rn với <code>172.16.1.0/24</code>); <code>Area 2</code> nối qua R2 (gồm R1 với <code>10.1.0.0/16</code>).",
        "<strong>Điểm nối liên AS:</strong> Đường nối đỏ từ <code>R5</code> (nằm ở biên AS 1234) sang router thuộc <code>AS 2345 (RIP)</code> đặt bài toán cách đưa tuyến từ một giao thức ngoài (RIP) vào trong miền OSPF (sẽ giải quyết bằng ASBR &amp; External-LSA ở slide 48)."
      ],
      exampleOrTip: "Quan sát hình vẽ: Area 1 và Area 2 tuyệt đối không nối tắt trực tiếp với nhau mà đều phải đi qua vùng xương sống Area 0.",
      theorySectionId: "c2-ospf-multi",
      relatedUids: ["Q-110", "Q-112"]
    },
    {
      num: 44,
      pdfPage: 22,
      img: "slides/ch2/s44.webp",
      title: "Kiến trúc OSPF Multi-Area: Phân loại Router & Quy tắc định tuyến",
      summary: "Trình bày thiết kế phân vùng OSPF Multi-Area xoay quanh Area 0 (Backbone Area), phân biệt các loại router (Backbone, ABR, Internal) và quy tắc chia cắt đường định tuyến qua ABR.",
      details: [
        "<strong>Vai trò trung tâm của Area 0:</strong> Tất cả các vùng khác (Area 1, Area 2...) không kết nối trực tiếp với nhau mà luôn giao tiếp thông qua vùng xương sống <code>Area 0</code>.",
        "<strong>Phân loại vai trò Router:</strong> <strong>Backbone Router</strong> (nằm trong Area 0: R2, R3, R4); <strong>ABR (Area Border Router)</strong> (nằm ở ranh giới giữa Area 0 và vùng khác — trên sơ đồ là R2 và R6); và <strong>Internal Area Router</strong> (chỉ nằm trọn trong một vùng như R1, Rn, R5).",
        "<strong>Cơ chế chia cắt đường đi qua ABR:</strong> Mỗi vùng chỉ lưu bản đồ topo đầy đủ của riêng vùng mình; đường đi tới vùng xa được phân tách thành các chặng trong từng vùng lấy các ABR làm điểm trung chuyển dựa trên cost."
      ],
      exampleOrTip: "Cảnh giác câu Q-044 ('Trong hệ thống OSPF multi area, các router luôn cập nhật đầy đủ hình trạng mạng của tất cả các vùng') → SAI! Router chỉ giữ bản đồ topo đầy đủ của chính vùng nó đang đứng.",
      theorySectionId: "c2-ospf-multi",
      relatedUids: ["Q-044", "Q-110"]
    },
    {
      num: 45,
      pdfPage: 23,
      img: "slides/ch2/s45.webp",
      title: "Summary-LSA (Type = 3): Cấu trúc và Luồng lan truyền 3 chặng",
      summary: "Giải thích cách ABR chặn Router-LSA/Network-LSA ở biên vùng và tạo ra Summary-LSA (Type 3) để thông báo sự tồn tại cùng giá trị Cost tới các prefix mạng ở vùng khác.",
      details: [
        "<strong>Cấu trúc gói Summary-LSA (Type = 3):</strong> <code>Link State ID</code> mang <em>prefix mạng nguồn</em> (<code>172.16.1.0/24</code>); <code>Advertising Router</code> mang Router ID của <strong>ABR sinh ra bản tin đó</strong>; và trường <code>Metric</code> là tổng cost ngắn nhất từ ABR đó tới prefix.",
        "<strong>Quá trình biến đổi qua 3 chặng (Area 1 → Area 0 → Area 2):</strong> (1) Khi <code>172.16.1.0/24</code> ở Area 1 thay đổi, Type 1/2 lan tới ABR <code>R6</code>; R6 chạy SPF trong Area 1 rồi tạo Summary-LSA (Adv = R6) đẩy vào Area 0. (2) Các router Area 0 (như R4) nhận và chuyển tiếp tiếp trong Area 0. (3) Khi tới ABR <code>R2</code>, R2 <strong>không chuyển tiếp nguyên bản</strong> mà tạo một <strong>Summary-LSA mới</strong> (<code>Adv = R2</code>, <code>Metric = cost từ R2 tới đích</code>) rồi mới phát vào Area 2 cho R1."
      ],
      exampleOrTip: "Điểm hay nhầm nhất về Type 3 (Q-042, Q-111): Type 3 <strong>không dùng để dựng đồ thị topo</strong>; và mỗi lần đi qua một ABR để sang Area mới, <code>Advertising Router</code> bị thay bằng chính ABR đó kèm Metric được cộng dồn lại!",
      theorySectionId: "c2-ospf-multi",
      relatedUids: ["Q-042", "Q-043", "Q-111"]
    },
    {
      num: 46,
      pdfPage: 23,
      img: "slides/ch2/s46.webp",
      title: "Tối ưu OSPF liên vùng: Tính đường qua Summary-LSA KHÔNG chạy lại SPF",
      summary: "Chứng minh cơ chế toán học giúp router ở Area 0 và Area 2 cập nhật nhanh chi phí đường đi liên vùng bằng phép cộng trừ đơn giản với Summary-LSA thay vì phải chạy lại Dijkstra SPF.",
      details: [
        "<strong>Nguyên lý phân tách (Giống Distance Vector giữa các vùng):</strong> Vì ABR chặn toàn bộ LSA Type 1 &amp; 2 không cho vượt biên, các router vùng khác không cần biết chi tiết topo vùng nguồn; chỉ riêng các ABR của vùng nguồn (<code>R1, R2</code> trên hình) phải chạy SPF khi <code>Network 1</code> đổi.",
        "<strong>Tính lại Cost tức thì không cần chạy SPF:</strong> Router <code>R</code> trong Area 0 đã biết sẵn <code>cost_đến_ABR</code> từ cây SPF nội vùng của nó. Khi nhận được Summary-LSA <code>(net1, sum_R1)</code> từ R1, nó chỉ việc cộng trực tiếp (<code>cost_mới = cost_đến_R1 + sum_R1</code>, hay theo công thức hiệu chỉnh trên slide: <code>cost_cũ - cost_đến_ABR + sum_R1</code>) — hoàn toàn bỏ qua bước chạy Dijkstra!"
      ],
      exampleOrTip: "Câu Q-058 hỏi thẳng: Khi nhận được Summary-LSA và cập nhật vào LSDB, router có chạy lại thuật toán SPF không? Đáp án: <strong>KHÔNG</strong>, chỉ thực hiện phép tính cộng cost cập nhật bảng định tuyến!",
      theorySectionId: "c2-ospf-multi",
      relatedUids: ["Q-058", "Q-111"]
    },
    {
      num: 47,
      pdfPage: 24,
      img: "slides/ch2/s47.webp",
      title: "Bài Lab 4: Kiểm chứng Summary-LSA khi có nhiều ABR",
      summary: "Thực hành cấu hình OSPF 3 vùng (Area 0, Area 1, Area 2) trên 4 router R1..R4 và quan sát cách R1 chọn đường có tổng cost nhỏ nhất khi cả R3 và R4 cùng là ABR quảng bá Summary-LSA cho mạng ở Area 2.",
      details: [
        "<strong>Phân vùng topo trên hình:</strong> <code>Area 0</code> ở giữa (R1, R2, R3, R4); <code>Area 1</code> gắn sau ABR <code>R1</code> (<code>192.168.0.0/24</code>); <code>Area 2</code> gắn sau hai ABR song song là <code>R3</code> và <code>R4</code> (nối mạng <code>192.168.3.0/24</code> hoặc <code>/25</code>).",
        "<strong>Quan sát LSDB thực tế:</strong> Kiểm tra bảng Summary-LSA trên <code>R2</code> thấy tồn tại đồng thời hai bản Summary-LSA cho mạng ở Area 2 (một do R3 phát, một do R4 phát với Metric khác nhau). Khi đi tiếp qua ABR <code>R1</code> vào Area 1, R1 so sánh tổng cost và chỉ chọn giá trị nhỏ hơn (qua R4) để tạo Summary-LSA đẩy vào Area 1."
      ],
      exampleOrTip: "Rất nhiều câu bài tập lab (Q-067, Q-068, Q-069, Q-079, Q-118) dùng mô hình 2 ABR song song như bài lab này để hỏi số lượng Summary-LSA xuất hiện trong Area 0.",
      theorySectionId: "c2-ospf-multi",
      relatedUids: ["Q-067", "Q-069", "Q-118"]
    },
    {
      num: 48,
      pdfPage: 24,
      img: "slides/ch2/s48.webp",
      title: "Kết nối OSPF với bên ngoài: ASBR, Lệnh redistribute & External-LSA",
      summary: "Giải thích cách kết nối một AS chạy OSPF với các hệ thống bên ngoài (chạy RIP, Static routing hoặc BGP) thông qua router biên ASBR và câu lệnh redistribute tạo ra External-LSA.",
      details: [
        "<strong>Vai trò của ASBR (Autonomous System Border Router):</strong> Là router vừa tham gia miền OSPF, vừa kết nối với hệ thống định tuyến khác (RIP, Static, BGP...); nhiệm vụ của nó là 'bơm' (redistribute) các prefix bên ngoài vào dưới dạng <strong>External-LSA</strong>.",
        "<strong>4 câu lệnh <code>redistribute</code> trong <code>router ospf</code>:</strong> <code>redistribute static</code> (đưa tuyến tĩnh vào OSPF), <code>redistribute connected</code> (đưa mạng nối trực tiếp nhưng không khai báo <code>network</code> OSPF), <code>redistribute rip</code>, và <code>redistribute bgp</code>.",
        "<strong>Đọc output trên slide:</strong> Lệnh <code>show ip ospf database</code> hiện mục <em>AS External Link States</em> với các tuyến gắn cờ <code>E2</code> (ví dụ <code>192.168.56.0/24</code> do ADV Router <code>1.1.1.1</code> quảng bá)."
      ],
      exampleOrTip: "Lưu ý bài lab Q-077, Q-078, Q-080, Q-081: Sau khi gõ <code>redistribute connected</code> trên ASBR, trong bảng định tuyến các router OSPF khác tuyến ngoài hiện ký hiệu <code>O E2</code> (hoặc <code>O E1</code>) với AD = 110.",
      theorySectionId: "c2-ospf-multi",
      relatedUids: ["Q-078", "Q-108", "Q-112"]
    },
    {
      num: 49,
      pdfPage: 25,
      img: "slides/ch2/s49.webp",
      title: "Cấu trúc & Vận hành External-LSA (Type = 5): Bit E & Forwarding Address",
      summary: "Phân tích chi tiết cấu trúc External-LSA (Type 5), sự khác biệt giữa Metric Type E1 (bit E=0) và E2 (bit E=1), và cơ chế định hướng next-hop thông qua trường Forwarding Address.",
      details: [
        "<strong>Bit <code>E</code> (External Metric Type):</strong> <code>E = 0</code> (<strong>E1</strong>) dùng khi hệ metric bên ngoài tương thích OSPF (tổng cost = internal cost đến ASBR + external metric); <code>E = 1</code> (<strong>E2</strong> — mặc định) dùng khi hệ metric khác biệt (chỉ so sánh external metric, coi E2 luôn lớn hơn đường nội bộ).",
        "<strong>Ý nghĩa sống còn của <code>Forwarding Address</code>:</strong> Nếu bằng <code>0.0.0.0</code>, mọi router OSPF đều tìm đường đẩy gói tin tới chính <code>Advertising Router</code> (ASBR). Nếu <strong>khác <code>0.0.0.0</code></strong> (như hình góc trái dưới: <code>Forwarding addr: 10.0.100.1</code> trên Switch chung giữa R2–R3–R4), router <code>R1</code> và <code>R3</code> sẽ đi thẳng tới <code>10.0.100.1</code> thay vì đi vòng qua ASBR R2!"
      ],
      exampleOrTip: "Hai câu EXT-017 và EXT-018 kiểm tra chính xác hai khái niệm này: E1 vs E2 và tại sao Forwarding Address khác 0.0.0.0 giúp tránh định tuyến vòng qua ASBR.",
      theorySectionId: "c2-ospf-multi",
      relatedUids: ["Q-112", "EXT-017", "EXT-018"]
    },
    {
      num: 50,
      pdfPage: 25,
      img: "slides/ch2/s50.webp",
      title: "Summary-LSA Type 4 (ASBR-Summary-LSA): Vai trò và Cấu trúc",
      summary: "Giải thích lý do tồn tại của LSA Type 4: giúp các router nằm ở Area khác (không thấy Router-LSA Type 1 của ASBR) biết đường đi tới ASBR để gửi lưu lượng External.",
      details: [
        "<strong>Ai tạo ra Type 4:</strong> Do <strong>ABR</strong> (KHÔNG phải ASBR) tạo ra và phát vào các Area khác khi cần chỉ đường tới một ASBR nằm ở vùng bên ngoài.",
        "<strong>So sánh nhanh Type 3 và Type 4:</strong> Cấu trúc gói tin giống hệt nhau, chỉ khác ý nghĩa của <code>Link State ID</code>: với <strong>Type 3</strong> là <em>IP của mạng đích</em>, còn với <strong>Type 4</strong> là <strong><em>Router ID của ASBR</em></strong>.",
        "<strong>Câu hỏi mở cuối slide:</strong> Liệu chức năng của External-LSA (Type 5) và Summary-LSA Type 4 có trùng lặp? Slide 51 ngay sau đây sẽ giải đáp qua sơ đồ thí nghiệm thực tế."
      ],
      exampleOrTip: "Câu EXT-019 hỏi rất sát: Ai tạo ra Type 4 LSA? Trả lời: <strong>ABR</strong> (Area Border Router), dùng để chỉ đường tới ASBR cho các router ở Area khác.",
      theorySectionId: "c2-ospf-multi",
      relatedUids: ["Q-043", "EXT-019"]
    },
    {
      num: 51,
      pdfPage: 26,
      img: "slides/ch2/s51.webp",
      title: "Hiểu rõ OSPF Type-4 LSA qua kịch bản đối chứng Area 0 vs Area 25",
      summary: "So sánh trực quan hai tình huống: khi R2 nằm chung Area 0 với ASBR R4 (không có Type 4) và khi chuyển R2 sang Area 25 (ABR R5 phải sinh Type 4 đẩy vào Area 25 để R2 biết đường tới R4).",
      details: [
        "<strong>Kịch bản trái (R2, R5, R4 cùng thuộc Area 0):</strong> ASBR <code>R4</code> đưa mạng RIP <code>33.33.33.33/32</code> vào bằng <code>External-LSA (Type 5)</code>. Vì cùng Area 0 nên R2 và R5 đã có sẵn Router-LSA (Type 1) của R4 → tự biết đường tới R4 để trỏ <code>33.33.33.33 → R4</code>; <strong>không xuất hiện Type 4</strong>.",
        "<strong>Kịch bản phải (Chuyển R2 sang Area 25 qua ABR R5):</strong> Router-LSA của R4 bị chặn tại biên Area 0 nên R2 ở Area 25 tuy nhận được Type 5 (<code>Adv Router = R4</code>) nhưng không biết R4 ở đâu! Lúc này ABR <code>R5</code> phải phát <code>Summary-LSA Type 4</code> (<code>Link State ID = R4</code>) vào Area 25 để R2 biết cần đẩy gói tin đi <code>33.33.33.33</code> qua R5.",
        "<strong>Ghi chú thực nghiệm trên slide:</strong> Khi test trên phiên bản Quagga OSPF cũ trong lab, đôi khi thấy Type 5 vẫn vào vùng riêng mà chưa thấy xuất hiện Type 4 (tùy cấu hình/địa chỉ Forwarding Address)."
      ],
      exampleOrTip: "Nhớ quy tắc chuẩn RFC: Trong cùng Area với ASBR → chỉ cần Type 1 + Type 5; sang Area khác → cần thêm Type 4 do ABR tạo (nếu Forwarding Address = 0.0.0.0).",
      theorySectionId: "c2-ospf-multi",
      relatedUids: ["Q-114", "EXT-019"]
    },
    {
      num: 52,
      pdfPage: 26,
      img: "slides/ch2/s52.webp",
      title: "Bài Lab 5: Thực hành External-LSA với Host-only Adapter",
      summary: "Hướng dẫn bài lab kết nối mô hình OSPF Multi-Area (R1..R4) ra mạng ngoài qua card Host-only (192.168.56.0/24) gắn trên R2 đóng vai trò ASBR.",
      details: [
        "<strong>Cấu hình ASBR R2:</strong> R2 vừa nối Area 0 vừa có card Host-only (<code>192.168.56.101</code>) nối máy Host (<code>192.168.56.1</code>). Chạy <code>redistribute connected</code> trong cấu hình OSPF trên R2 để R2 phát <code>External-LSA (Type 5)</code>.",
        "<strong>Kiểm tra lan tỏa toàn AS:</strong> Quan sát bảng LSDB và bảng routing trên <code>R1, R3, R4</code> (và cả các vùng Area 1, Area 2) để kiểm chứng tuyến <code>192.168.56.0/24</code> xuất hiện với <code>Forwarding Address = 0.0.0.0</code> trỏ về phía R2."
      ],
      exampleOrTip: "Lưu ý trong mô hình này, để máy Host thật ping ngược vào được các mạng ảo phía sau R1/R3/R4, máy Host cần thêm static route trỏ các dải 192.168.0.0/22 về IP 192.168.56.101 của R2.",
      theorySectionId: "c2-ospf-multi",
      relatedUids: ["Q-078", "Q-112"]
    },
    {
      num: 53,
      pdfPage: 27,
      img: "slides/ch2/s53.webp",
      title: "Stub Area (Vùng cụt) & Tối ưu bảng định tuyến bằng Default Route",
      summary: "Giải thích khái niệm Stub Area (RFC 2328): chặn toàn bộ External-LSA (Type 5) không cho tràn vào vùng cụt và thay thế bằng một Summary-LSA mặc định 0.0.0.0/0 do ABR tạo ra.",
      details: [
        "<strong>Động lực dùng Stub Area:</strong> Nếu bên ngoài AS có hàng nghìn tuyến External (Type 5), đẩy hết vào các vùng nhánh cuối (như <code>Area 10</code> trên hình) là vô ích vì mọi lưu lượng ra ngoài đều bắt buộc phải đi qua ABR (<code>R2</code> hoặc <code>R4</code>).",
        "<strong>Cơ chế hoạt động của Stub Area:</strong> Không còn Type 5 (và Type 4) trong <code>Area 10</code>; thay vào đó, mỗi ABR cấu hình <code>area 10 stub</code> sẽ tự sinh một <strong>Summary-LSA (Type 3) đặc biệt cho prefix <code>0.0.0.0/0</code></strong>. Lưu ý Stub Area <strong>vẫn nhận Type 3</strong> của các mạng nội bộ AS ở vùng khác (như <code>10.1.0.0/24</code>, <code>10.2.0.0/24</code>).",
        "<strong>Chọn Default Gateway khi có nhiều ABR:</strong> Trên output <code>R3# show ip ospf database</code>, thấy hai bản <code>0.0.0.0</code> từ ABR <code>2.2.2.2</code> và <code>4.4.4.4</code>; R3 chọn tuyến có tổng metric nhỏ hơn làm đường chính (có thể tinh chỉnh bằng lệnh <code>area 10 default-cost 20</code> trên R4)."
      ],
      exampleOrTip: "Các câu Q-047, Q-048, Q-061, Q-117 kiểm tra cực kỹ: 3 loại LSA được lan truyền trong Stub Area là <strong>Type 1, Type 2 và Type 3</strong> (bao gồm Type 3 cho 0.0.0.0/0). Stub Area KHÔNG thể là Area 0 và không chứa ASBR!",
      theorySectionId: "c2-ospf-multi",
      relatedUids: ["Q-047", "Q-061", "Q-117"]
    },
    {
      num: 54,
      pdfPage: 27,
      img: "slides/ch2/s54.webp",
      title: "Totally Stub Area (TSA): Tối ưu triệt để bảng định tuyến vùng nhánh",
      summary: "Giới thiệu Totally Stub Area (cải tiến của Cisco, hỗ trợ trên FRR): chặn cả External-LSA (Type 5) lẫn Summary-LSA của các mạng liên vùng (Type 3), chỉ giữ lại duy nhất tuyến 0.0.0.0/0.",
      details: [
        "<strong>So sánh Stub Area vs Totally Stub Area:</strong> Trong Stub Area, router nội vùng <code>R3</code> vẫn phải lưu các tuyến Type 3 liên vùng (<code>10.1.0.0/24</code>, <code>10.2.0.0/24</code>). Trong <strong>Totally Stub Area</strong> (cấu hình trên ABR bằng lệnh <strong><code>area 10 stub no-summary</code></strong>), ABR chặn sạch cả Type 3 lẫn Type 5, chỉ đẩy vào <strong>duy nhất Summary-LSA <code>0.0.0.0/0</code></strong>.",
        "<strong>Kết quả trên bảng định tuyến <code>R3# show ip route</code>:</strong> Toàn bộ tuyến ra ngoài vùng biến mất, thay bằng duy nhất một dòng <code>O>* 0.0.0.0/0 [110/101] via 192.168.2.1</code>.",
        "<strong>Dự phòng nhiều ABR trong TSA:</strong> Một TSA vẫn có thể có từ 2 ABR trở lên; mỗi ABR đều quảng bá <code>0.0.0.0/0</code> nên router nội vùng chọn ABR metric nhỏ nhất làm gateway chính và ABR còn lại làm backup tự động."
      ],
      exampleOrTip: "Câu Q-045, Q-046 và EXT-020 hỏi đúng từ khóa cấu hình Totally Stub trong FRR/Quagga: từ khóa là <code>no-summary</code>, cú pháp đầy đủ trên ABR là <strong><code>area &lt;id&gt; stub no-summary</code></strong>.",
      theorySectionId: "c2-ospf-multi",
      relatedUids: ["Q-045", "Q-046", "EXT-020"]
    },
    {
      num: 55,
      pdfPage: 28,
      img: "slides/ch2/s55.webp",
      title: "Bài Lab 6: Chuyển đổi Area 2 thành Stub Area & Totally Stub Area",
      summary: "Bài thực hành tổng kết Chương 2: biến Area 2 (kết nối qua ABR duy nhất R3) lần lượt thành Stub Area và Totally Stub Area, kiểm tra sự thu gọn dần của bảng định tuyến trên router nội vùng R5.",
      details: [
        "<strong>Bước 1 — Cấu hình Stub Area cho Area 2:</strong> Khai báo <code>area 2 stub</code> trên cả <code>R3</code> (ABR) và <code>R5</code> (Internal Router — lưu ý mọi router trong cùng vùng stub phải khai báo khớp cờ Stub mới kết nối được láng giềng Hello). Kiểm tra <code>R5# show ip route</code> thấy mất tuyến ngoài (Host <code>192.168.56.0/24</code>) và xuất hiện <code>0.0.0.0/0</code> qua R3, nhưng vẫn còn các tuyến liên vùng <code>192.168.0.0/24, 1.0/24, 2.0/24</code>.",
        "<strong>Bước 2 — Nâng cấp thành Totally Stub Area:</strong> Trên ABR <code>R3</code> đổi thành <code>area 2 stub no-summary</code> (R5 vẫn giữ nguyên <code>area 2 stub</code>). Kiểm tra lại bảng định tuyến trên R5 thấy các tuyến liên vùng cũng biến mất nốt — R5 chỉ còn các mạng nối trực tiếp (<code>192.168.3.0/24</code>, <code>4.0/24</code>) và <strong>duy nhất 1 dòng <code>0.0.0.0/0</code></strong> trỏ qua R3 cho mọi điểm đến bên ngoài Area 2."
      ],
      exampleOrTip: "Bẫy thực hành cực hay gặp: Khi cấu hình Stub Area, PHẢI gõ <code>area &lt;id&gt; stub</code> trên TẤT CẢ các router trong vùng đó (nếu thiếu trên R5 thì gói Hello không khớp cờ E-bit và không lên được neighbor!), còn từ khóa <code>no-summary</code> chỉ cần gõ trên ABR (R3).",
      theorySectionId: "c2-ospf-multi",
      relatedUids: ["Q-045", "Q-046", "EXT-020"]
    }
  ]
});

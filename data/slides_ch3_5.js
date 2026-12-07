window.SLIDES_CHAPTERS = window.SLIDES_CHAPTERS || [];

// =========================================================================
// CHƯƠNG 3: LIÊN KẾT CÁC BACKBONE (AS) VỚI BGP (15 SLIDES)
// =========================================================================
window.SLIDES_CHAPTERS.push({
  chapter: 3,
  title: "Chương 3: Liên kết các Backbone (AS) với BGP",
  shortTitle: "Ch.3 BGP",
  pdfFile: "../IT5651 handout_Chương 3_Liên kết các backbone (AS) với BGP.pdf",
  slides: [
    {
      num: 1,
      pdfPage: 1,
      img: "slides/ch3/s01.webp",
      title: "Kết nối nhiều backbone (AS) với BGP",
      summary: "Slide mở đầu Chương 3 giới thiệu chủ đề liên kết các hệ thống tự trị (Autonomous System — AS) ở tầng liên miền trên Internet bằng giao thức BGP (Border Gateway Protocol). Đây là bước chuyển từ định tuyến nội bộ IGP (Chương 2) sang định tuyến toàn cầu giữa các nhà mạng.",
      details: [
        "<strong>Phạm vi bài giảng:</strong> Kết nối nhiều mạng backbone độc lập (AS) với nhau tạo thành hệ thống Internet thống nhất.",
        "<strong>Trọng tâm:</strong> Kiến trúc BGP-4, tiến trình chọn đường theo chính sách (Policy), phân biệt eBGP/iBGP, đồng bộ hóa và thực trạng bảng định tuyến toàn cầu."
      ],
      exampleOrTip: "",
      theorySectionId: "c3-overview",
      relatedUids: []
    },
    {
      num: 2,
      pdfPage: 1,
      img: "slides/ch3/s02.webp",
      title: "Nội dung Chương 3",
      summary: "Liệt kê 8 phần nội dung chính của Chương 3, đi từ tổng quan BGP, cơ chế vận hành, cấu trúc bản tin đến chính sách định tuyến, xử lý nội tại router và thực hành eBGP/iBGP.",
      details: [
        "<strong>Kiến thức nền tảng:</strong> BGP Introduction, Hoạt động chung của BGP, BGP packet format và Hiện trạng Internet backbone BGP.",
        "<strong>Cơ chế chuyên sâu & Thực hành:</strong> BGP routing policy (13 bước), Hoạt động bên trong router BGP (RIB-in/Loc-RIB/RIB-out), eBGP vs. iBGP và bài lab cấu hình."
      ],
      exampleOrTip: "",
      theorySectionId: "c3-overview",
      relatedUids: []
    },
    {
      num: 3,
      pdfPage: 2,
      img: "slides/ch3/s03.webp",
      title: "Kiến trúc Internet với các AS",
      summary: "Internet được tổ chức từ nhiều mạng backbone của các tổ chức/nhà mạng (Tier 1, Tier 2, Tier 3), mỗi mạng là một Autonomous System (AS) kết nối qua quan hệ Peering hoặc Uplink/Downlink. Bên trong mỗi AS chạy giao thức IGP, còn để liên kết giữa các AS bắt buộc dùng giao thức EGP là BGP.",
      details: [
        "<strong>Các mạng Tier (AS):</strong> Mỗi Tier Network đăng ký một số hiệu AS riêng; Tier 1 kết nối ngang hàng (<em>Peering</em>) miễn phí transit với nhau, trong khi Tier 2/3 mua kết nối <em>Uplink/Downlink</em> (Transit) từ tầng trên hoặc peering qua IXP.",
        "<strong>Phân công vai trò router:</strong> Router nội bộ AS chạy <strong>IGP</strong> (RIP, OSPF) dựa trên metric kỹ thuật để tìm đường tối ưu trong một vùng quản trị thống nhất; router biên kết nối liên AS chạy <strong>EGP (BGP)</strong> dựa trên chính sách thương mại/quản trị."
      ],
      exampleOrTip: "Bẫy thi: Trong câu hỏi về kiến trúc phân tầng, các AS chỉ có thể kết nối với nhau ở lớp liên mạng nhờ BGP (EGP), không thể dùng OSPF hay RIP chạy xuyên qua nhiều nhà mạng độc lập.",
      theorySectionId: "c3-overview",
      relatedUids: ["Q-154", "Q-155"]
    },
    {
      num: 4,
      pdfPage: 2,
      img: "slides/ch3/s04.webp",
      title: "BGP Introduction (BGP-4 & RFC 4271)",
      summary: "BGP (Border Gateway Protocol) là giao thức định tuyến liên AS duy nhất đóng vai trò \"chất keo\" gắn kết toàn bộ Internet hiện nay, phiên bản BGP-4 được chuẩn hóa năm 2006 (RFC 4271). Khác với IGP chọn đường ngắn nhất, BGP định tuyến theo Policy và lấy đơn vị định tuyến là AS.",
      details: [
        "<strong>Lịch sử & Hỗ trợ CIDR:</strong> Ra đời năm 1994, chuẩn BGP-4 (RFC 4271) hỗ trợ đầy đủ <strong>CIDR</strong> (Classless Inter-Domain Routing) giúp quảng bá prefix theo mặt nạ độ dài bất kỳ và gộp tuyến.",
        "<strong>Định tuyến theo Policy:</strong> Đường đi tốt nhất không nhất thiết là đường ngắn nhất mà phụ thuộc chính sách (chi phí thuê kênh, băng thông, thỏa thuận peering/transit, chính trị).",
        "<strong>Đơn vị định tuyến là AS:</strong> BGP tìm đường theo chuỗi các AS đi qua (AS-Path), kết hợp với IGP (RIP, OSPF) bên trong từng AS để hoàn thiện hệ thống định tuyến động toàn cầu."
      ],
      exampleOrTip: "Mẹo nhớ: IGP (RIP, OSPF) định tuyến theo Metric (hop count / cost); BGP định tuyến theo Policy và đơn vị là AS (Autonomous System).",
      theorySectionId: "c3-overview",
      relatedUids: ["Q-154", "Q-155", "Q-157"]
    },
    {
      num: 5,
      pdfPage: 3,
      img: "slides/ch3/s05.webp",
      title: "Hoạt động chung của BGP (eBGP/iBGP, TCP 179 & ASN)",
      summary: "BGP thiết lập phiên làm việc tin cậy qua TCP cổng 179 với các láng giềng được khai báo thủ công (tĩnh), chia thành eBGP (giữa 2 AS) và iBGP (trong cùng 1 AS). Khi tin quảng bá prefix đi qua eBGP, số hiệu AS được cập nhật nối thêm vào AS-Path để định tuyến và chống lặp.",
      details: [
        "<strong>Khai báo láng giềng & Truyền tải TCP 179:</strong> Khác với RIP/OSPF tự tìm láng giềng bằng multicast/broadcast, láng giềng BGP phải được <strong>cấu hình thủ công</strong> và trao đổi bản tin qua kênh <strong>TCP port 179</strong> (nhờ vậy các peer iBGP không cần nối vật lý trực tiếp).",
        "<strong>eBGP vs. iBGP:</strong> Giữa 2 AS khác nhau là <strong>eBGP</strong> (gửi trực tiếp, có cập nhật <code>AS_PATH</code>); bên trong cùng 1 AS là <strong>iBGP</strong> (gửi gián tiếp dựa trên hạ tầng IGP, không đổi <code>AS_PATH</code>). Trong sơ đồ slide, từ AS1 export <code>10.0.0.0/8</code>, router BGP5 ở AS5 nhận 4 đường ứng viên: <code>[3 1 i]</code>, <code>[3 2 1 i]</code>, <code>[4 3 2 1 i]</code>, <code>[4 2 1 i]</code>.",
        "<strong>AS Number (ASN):</strong> Theo handout có độ dài <strong>16-bit</strong>; dải <strong><code>64512–65535</code></strong> dành cho Private AS. Ví dụ thực tế: FPT Telecom là <code>AS18403</code>, Viettel là <code>AS7552</code>."
      ],
      exampleOrTip: "Câu tủ hay hỏi: Giao thức giao vận và port của BGP là <code>TCP 179</code>; láng giềng BGP được khám phá bằng cách khai báo thủ công (không dùng Hello/multicast); dải Private ASN 16-bit là <code>64512–65535</code>.",
      theorySectionId: "c3-overview",
      relatedUids: ["Q-136", "Q-137", "EXT-021"]
    },
    {
      num: 6,
      pdfPage: 3,
      img: "slides/ch3/s06.webp",
      title: "Tra cứu AS Number và Prefix thực tế",
      summary: "Minh họa công cụ tra cứu thông tin Autonomous System và các dải địa chỉ IP (Prefixes) đang được quảng bá trên Internet qua trang web hackertarget.com/as-ip-lookup. Qua đó giúp hiểu rõ mỗi tổ chức lớn sở hữu các ASN và khối IP public cụ thể nào.",
      details: [
        "<strong>Kết quả tra cứu tại Việt Nam trên slide:</strong> Tìm kiếm từ khóa \"Vietnam\" hiển thị các tổ chức tiêu biểu như VNPT (<code>AS7643</code>), VNNIC (<code>AS38736</code>, <code>AS38737</code>, <code>AS38739</code>), BIDV (<code>AS45541</code>), ĐHQG Hà Nội (<code>AS45542</code>).",
        "<strong>Ý nghĩa vận hành:</strong> Mỗi ASN gắn liền với danh sách các prefix IPv4/IPv6 (như <code>203.162.64.0/21</code>, <code>2001:dc8::/48</code>) mà AS đó được quyền xuất (export) ra bảng định tuyến BGP toàn cầu."
      ],
      exampleOrTip: "Trong đề thi có thể nhắc tên một số ASN Việt Nam quen thuộc trong slide như FPT (AS18403), Viettel (AS7552), VNPT (AS7643).",
      theorySectionId: "c3-overview",
      relatedUids: ["EXT-022"]
    },
    {
      num: 7,
      pdfPage: 4,
      img: "slides/ch3/s07.webp",
      title: "Định dạng gói tin BGP (BGP Packet Format)",
      summary: "Mọi gói tin BGP đều dùng chung phần header 19 byte gồm Marker (16B), Length (2B) và Type (1B), tương ứng với 4 loại bản tin: OPEN (1), UPDATE (2), NOTIFICATION (3) và KEEPALIVE (4). Trong đó, UPDATE là bản tin trung tâm vừa có thể quảng bá tuyến mới vừa có thể thu hồi tuyến cũ.",
      details: [
        "<strong>Type 1 — OPEN:</strong> Gửi ngay sau khi bắt tay TCP thành công; chứa <code>Version</code>, <code>My Autonomous System</code>, <code>Hold Time</code> (timeout duy trì phiên), <code>BGP Identifier</code> (tương tự Router ID trong OSPF) và <code>Optional Parameters</code>. Peer chấp nhận sẽ trả về <code>KEEPALIVE</code>.",
        "<strong>Type 4 — KEEPALIVE & Type 3 — NOTIFICATION:</strong> <code>KEEPALIVE</code> không có phần Data (chỉ có 19B header, <code>Type=4</code>), gửi định kỳ trước khi <code>Hold Time</code> hết hạn để giữ kết nối. <code>NOTIFICATION</code> (<code>Type=3</code>) mang Error code/subcode dùng để báo lỗi và đóng phiên.",
        "<strong>Type 2 — UPDATE:</strong> Gồm 5 phần theo thứ tự: <code>Withdrawn Routes Length (2B)</code> → <code>Withdrawn Routes</code> (danh sách tuyến cần hủy dạng <code>&lt;length, prefix&gt;</code>) → <code>Total Path Attribute Length (2B)</code> → <code>Path Attributes</code> (<code>AS_PATH</code>, <code>NEXT_HOP</code>, <code>LOCAL_PREF</code>...) → <code>NLRI</code> (danh sách prefix mới có thể tới được)."
      ],
      exampleOrTip: "Bẫy thi: Một gói tin <code>UPDATE</code> duy nhất có thể thực hiện ĐỒNG THỜI việc thu hồi (Withdrawn) một số route và quảng bá bổ sung/cập nhật (NLRI + Path Attributes) các route khác.",
      theorySectionId: "c3-overview",
      relatedUids: ["EXT-023"]
    },
    {
      num: 8,
      pdfPage: 4,
      img: "slides/ch3/s08.webp",
      title: "BGP Policy: Tiến trình quyết định 13 bước (Decision Process)",
      summary: "Khi học được nhiều đường đi tới cùng một prefix, router BGP duyệt tuần tự qua 13 tiêu chí ưu tiên (theo RFC 4271 Sec 9.1 và triển khai Cisco/FRR) cho tới khi tìm được duy nhất một tuyến tốt nhất. Các thuộc tính chính sách như Weight và Local Preference đứng đầu bảng, vượt lên trên độ dài AS_PATH.",
      details: [
        "<strong>Nhóm ưu tiên hàng đầu (Bước 1–4):</strong> (1) <strong>Weight</strong> cao nhất (cục bộ router); (2) <strong>Local Preference</strong> cao nhất (trong toàn AS); (3) <strong>Local route</strong> (static/aggregate/redistributed hơn route nhận từ peer); (4) <strong>AS_PATH length</strong> ngắn nhất.",
        "<strong>Nhóm thuộc tính & khoảng cách (Bước 5–8):</strong> (5) <strong>Origin</strong> thấp nhất theo thứ tự ưu tiên <code>IGP (i) &gt; EGP (e) &gt; Incomplete (?)</code>; (6) <strong>MED</strong> nhỏ nhất (nếu nhận từ cùng 1 AS); (7) <strong>External check</strong>: ưu tiên <code>eBGP</code> hơn <code>iBGP</code>; (8) <strong>IGP cost</strong> tới next-hop nhỏ nhất.",
        "<strong>Nhóm cân bằng tải & Tie-breaker (Bước 9–13):</strong> (9) Multi-path check (<code>multipath-relax</code>); (10) Already-selected external route (chống dao động, bỏ qua nếu bật <code>compare-routerid</code>); (11) <strong>Router-ID</strong> thấp nhất (hoặc <code>ORIGINATOR_ID</code> nếu có Route Reflection); (12) <strong>Cluster-List</strong> ngắn nhất; (13) <strong>Peer address</strong>: theo đúng slide handout chọn peer có địa chỉ tầng giao vận <em>cao hơn</em>."
      ],
      exampleOrTip: "Cực kỳ hay thi: Thứ tự vàng <strong>W-L-O-A-O-M-E</strong> (Weight cao → Local Pref cao → Local route → AS_PATH ngắn → Origin i &lt; e &lt; ? → MED thấp → eBGP &gt; iBGP). Lưu ý riêng bước 13 trong slide của thầy Hoàng ghi chọn peer address <em>higher</em>.",
      theorySectionId: "c3-decision",
      relatedUids: ["Q-146", "EXT-024", "EXT-025"]
    },
    {
      num: 9,
      pdfPage: 5,
      img: "slides/ch3/s09.webp",
      title: "Thực hành BGP cơ bản: So sánh AS-Path và Weight",
      summary: "Bài lab kết nối 4 AS nối tiếp (R1–R2–R3–R4) rồi bổ sung R5 (AS 65500) nối tắt R1 và R4 để kiểm chứng thứ tự ưu tiên của BGP Decision Process. Kết quả thực nghiệm chứng minh chỉ cần tăng Weight trên kết nối R1–R2 cao hơn R1–R5 thì lưu lượng sẽ đi đường dài 3 hop AS thay vì đi tắt qua R5.",
      details: [
        "<strong>Giai đoạn 1 (AS_PATH length):</strong> Ban đầu R1 (AS 65100) tới <code>172.16.0.0/16</code> qua chuỗi <code>R2 → R3 → R4</code> (AS path dài). Khi thêm R5 (AS 65500) nối trực tiếp R1 &amp; R4, R1 chuyển sang đi qua R5 vì độ dài <code>AS_PATH</code> ngắn hơn (2 AS thay vì 3 AS).",
        "<strong>Giai đoạn 2 (Weight thắng AS_PATH):</strong> Cấu hình <code>weight = 101</code> cho peer R1–R2 và <code>weight = 55</code> cho peer R1–R5. Đường đi lập tức chuyển lại sang R2 vì <strong>Weight (bước 1)</strong> có độ ưu tiên cao hơn <strong>AS_PATH (bước 4)</strong>.",
        "<strong>Quan sát bảng định tuyến (<code>route -n</code> trên R2):</strong> Các tuyến BGP hiển thị cờ <code>UG</code> với cột <code>Metric = 20</code> (chính là Administrative Distance mặc định của eBGP trong FRR)."
      ],
      exampleOrTip: "Khi gặp bài tập đọc đầu ra <code>show ip bgp</code> hoặc sơ đồ R1–R5: luôn kiểm tra cột <code>Weight</code> và <code>LocPrf</code> trước khi đếm số lượng AS trong cột <code>Path</code>.",
      theorySectionId: "c3-decision",
      relatedUids: ["Q-141", "Q-149", "Q-157"]
    },
    {
      num: 10,
      pdfPage: 5,
      img: "slides/ch3/s10.webp",
      title: "Xử lý bên trong router BGP (6 bước)",
      summary: "Mô tả luồng dữ liệu qua 6 bước bên trong một router BGP từ lúc nhận bản tin UPDATE qua TCP đến khi cập nhật bảng chuyển tiếp IP và quảng bá tiếp sang láng giềng. Ba cấu trúc dữ liệu cốt lõi theo đúng thứ tự là Adj-RIB-In → Loc-RIB (Best Route Table) → Adj-RIB-Out.",
      details: [
        "<strong>Bước 1–2 (Nhận &amp; Import Policy):</strong> Gói BGP UPDATE từ kết nối TCP đi vào <strong>RIB-in</strong> (<code>Adj-RIB-In</code>), sau đó đi qua bộ lọc <em>Import Policy</em> để lọc bỏ hoặc chỉnh sửa thuộc tính tuyến.",
        "<strong>Bước 3 (BGP Routing Process):</strong> (3.1) Cập nhật <code>AS_PATH</code> từ router hiện tại tới prefix đích; (3.2) Chạy Decision Process chọn tuyến tốt nhất theo policy đưa vào <strong>Best Route Table (Loc-RIB)</strong> và tính toán next-hop.",
        "<strong>Bước 4–5 (Cập nhật FIB &amp; Lan tỏa IGP):</strong> Nạp tuyến tốt nhất cùng next-hop (vd <code>10.0.0.0/8 gateway 192.168.2.1</code>) vào <strong>IP Forwarding Table (FIB)</strong>; đồng thời kích hoạt <code>Redistribute BGP</code> để tiến trình IGP lan tỏa tuyến mới vào bên trong AS.",
        "<strong>Bước 6 (Export Policy &amp; RIB-out):</strong> Áp dụng <em>Export Policy</em> trên các tuyến tốt nhất để tạo <strong>RIB-out</strong> (<code>Adj-RIB-Out</code>) rồi truyền bản tin BGP UPDATE sang các peer kế tiếp."
      ],
      exampleOrTip: "Lưu ý đề thi: Router BGP tính toán lại bảng định tuyến khi (1) nhận được cập nhật tuyến mới từ peer (RIB-in thay đổi) hoặc (2) người quản trị thay đổi Import/Export Policy hoặc cấu hình thuộc tính BGP.",
      theorySectionId: "c3-internal",
      relatedUids: ["Q-143", "Q-147", "EXT-028"]
    },
    {
      num: 11,
      pdfPage: 6,
      img: "slides/ch3/s11.webp",
      title: "eBGP và iBGP — Quy tắc Next-Hop & Vấn đề Synchronization",
      summary: "eBGP và iBGP đều là một giao thức BGP nhưng xử lý khác nhau giữa môi trường liên AS và nội AS: khi truyền qua iBGP trong cùng một AS, cả AS_PATH lẫn BGP Next-Hop đều được giữ nguyên. Điều này dẫn tới hiện tượng next-hop BGP khác next-hop định tuyến IP nội vùng và phát sinh vấn đề Synchronization.",
      details: [
        "<strong>So sánh IGP (RIP) vs. BGP:</strong> RIP định tuyến giữa các network (next-hop = router vật lý kế tiếp, bắt buộc nối trực tiếp); BGP định tuyến giữa các AS (next-hop = AS, chạy trên TCP 179 nên láng giềng iBGP kết nối gián tiếp qua hạ tầng IGP).",
        "<strong>Quy tắc Next-Hop trên sơ đồ (AS 65400):</strong> R4.3 nhận <code>10.0.0.0/8</code> qua <strong>eBGP</strong> từ R3 (<code>192.168.3.1</code>) → ở giao diện biên <code>next hop (BGP) = next hop (routing)</code>. Khi R4.3 gửi qua <strong>iBGP</strong> cho R4, trên R4 vẫn giữ nguyên <code>Next Hop = 192.168.3.1</code> và <code>AS Path = 65300 65200</code> → <code>next hop (BGP) ≠ next hop (routing)</code> (vì R4 phải đi qua R4.1, R4.2 theo RIP/OSPF mới tới được <code>192.168.3.1</code>).",
        "<strong>Vấn đề Synchronization (Đồng bộ hóa BGP–IGP):</strong> R4 học <code>10.0.0.0/8</code> qua iBGP nhanh hơn tiến trình IGP (RIP/OSPF) nên quảng bá sớm qua eBGP cho R5. Khi R5 gửi gói tin tới <code>10.0.0.0/8</code> vào R4, các router lõi R4.1/R4.2 chưa có tuyến trong bảng IGP sẽ làm rơi gói tin (black hole)."
      ],
      exampleOrTip: "Cạm bẫy kinh điển: Trong cùng một AS (iBGP), <code>AS_PATH</code> KHÔNG thêm số AS và <code>NEXT_HOP</code> KHÔNG đổi thành IP của router gửi iBGP (trừ khi cấu hình <code>next-hop-self</code>).",
      theorySectionId: "c3-ebgp-ibgp",
      relatedUids: ["Q-139", "Q-140", "EXT-026"]
    },
    {
      num: 12,
      pdfPage: 6,
      img: "slides/ch3/s12.webp",
      title: "Thực hành: eBGP & iBGP (Tích hợp Redistribute với OSPF)",
      summary: "Bài lab mở rộng AS 65400 gồm hai BGP router R4.3 và R4 chạy iBGP với nhau, bên dưới là các router nội bộ R4.1 và R4.2 chạy OSPF. Để giải quyết vấn đề đồng bộ hóa và đảm bảo gói tin đi xuyên qua AS 65400 tới mạng 10.0.0.0/8, cần khai báo redistribute giữa BGP và OSPF.",
      details: [
        "<strong>Kiểm chứng iBGP trên R4.3 và R4:</strong> Cả R4.3 và R4 cùng hiển thị <code>AS Path</code> và <code>Next Hop</code> tới <code>10.0.0.0/8</code> giống hệt nhau (cùng trỏ về phía R3 là <code>192.168.3.1</code>).",
        "<strong>Tích hợp BGP và IGP (Redistribute):</strong> Thực hiện redistribute để đưa tuyến <code>10.0.0.0/8</code> (học từ BGP) lan tỏa vào OSPF cho R4.1 và R4.2 (và ngược lại), nhờ đó khắc phục lỗ đen định tuyến khi R5 ở AS 65500 gửi gói tin đi qua AS 65400."
      ],
      exampleOrTip: "Lưu ý thực hành: Nếu không chạy IGP để thông tuyến tới <code>192.168.3.1</code> và redistribute (hoặc không thiết lập full-mesh iBGP + định tuyến tới next-hop), router biên R4 sẽ thấy tuyến iBGP ở trạng thái không hợp lệ (inaccessible next-hop).",
      theorySectionId: "c3-ebgp-ibgp",
      relatedUids: ["Q-145", "Q-156", "EXT-027"]
    },
    {
      num: 13,
      pdfPage: 7,
      img: "slides/ch3/s13.webp",
      title: "Hiện trạng Internet backbone BGP (CIDR Report)",
      summary: "Số lượng AS (vượt mốc 70.000) và số lượng prefix trong bảng định tuyến BGP toàn cầu (FIB) đang tăng trưởng theo hàm mũ, tiến sát và vượt ngưỡng 1 triệu tuyến đường. Để xử lý khối lượng tuyến khổng lồ này ở tốc độ cao, các nhà mạng buộc phải đầu tư phần cứng router chuyên dụng đắt tiền từ Cisco hoặc Juniper.",
      details: [
        "<strong>Cơ chế làm phình bảng BGP:</strong> Mỗi khi một ISP/AS mới mua khối địa chỉ IP toàn cầu và quảng bá (export) ra mạng toàn cầu, mọi router BGP default-free trên thế giới đều phải lưu thêm mục đó vào FIB.",
        "<strong>Số liệu biểu đồ CIDR Report:</strong> Biểu đồ trên cho thấy <em>Number of AS</em> tăng liên tục từ vài nghìn (1997) lên trên 70.000 AS; biểu đồ dưới cho thấy <em>Active BGP entries (FIB)</em> tăng từ vài chục nghìn lên gần 1.000.000 bản ghi."
      ],
      exampleOrTip: "Hãy phân biệt rõ: Lợi thế của router BGP lõi không nằm ở thuật toán nhẹ như IGP mà cần bộ nhớ TCAM/RAM cực lớn để chứa ~1 triệu tuyến FIB.",
      theorySectionId: "c3-ipv4-agg",
      relatedUids: ["Q-150", "EXT-029"]
    },
    {
      num: 14,
      pdfPage: 7,
      img: "slides/ch3/s14.webp",
      title: "Tối ưu BGP routing bằng quản lý địa chỉ IP phân vùng & Gộp tuyến",
      summary: "Để kìm hãm sự bùng nổ bảng BGP toàn cầu (~1 triệu prefix), IANA phân cấp địa chỉ IP theo 5 khu vực RIR (APNIC, AFRINIC, ARIN, LACNIC, RIPE NCC) nhằm đảm bảo các khối IP cấp phát liên tục theo vùng địa lý. Nhờ tính liên tục này, các ISP có thể gộp nhiều prefix nhỏ thành một siêu mạng (Route Aggregation) trước khi quảng bá ra BGP backbone.",
      details: [
        "<strong>Hệ thống IANA &amp; 5 RIR:</strong> <strong>APNIC</strong> (Châu Á – Thái Bình Dương), <strong>AFRINIC</strong> (Châu Phi), <strong>ARIN</strong> (Bắc Mỹ, một phần Caribe &amp; Bắc Đại Tây Dương), <strong>LACNIC</strong> (Mỹ Latinh &amp; Caribe), <strong>RIPE NCC</strong> (Châu Âu, Trung Đông &amp; Trung Á).",
        "<strong>Nguyên tắc gộp tuyến (Aggregation / Supernetting):</strong> Không export rời rạc từng mạng con <code>/24</code> hay <code>/16</code> trong AS (vd <code>59.0.0.0/24</code>, <code>59.1.0.0/16</code>, <code>59.2.0.0/16</code>, <code>59.3.0.0/8</code>...) mà gom thành một tiền tố đại diện như <code>59/8</code>, hoặc gộp các khối liên tiếp của khu vực thành <code>57/6</code>."
      ],
      exampleOrTip: "Gặp câu hỏi về RIR của Việt Nam hoặc Châu Á – Thái Bình Dương: đáp án luôn là <strong>APNIC</strong> (còn cơ quan quản lý tại Việt Nam là VNNIC).",
      theorySectionId: "c3-ipv4-agg",
      relatedUids: ["Q-138", "EXT-029", "EXT-030"]
    },
    {
      num: 15,
      pdfPage: 8,
      img: "slides/ch3/s15.webp",
      title: "IPv4: Điều gì đã xảy ra từ 2010 & Tác động tới BGP?",
      summary: "Từ năm 2011, IANA chính thức hết kho địa chỉ IPv4 chưa cấp phát và lần lượt các RIR (đầu tiên là APNIC tháng 4/2011, sau đó là RIPE tháng 12/2012) cũng cạn kiệt. Chính sách Inter-RIR Transfer cho phép mua bán chuyển nhượng IPv4 xuyên khu vực làm giá IPv4 tăng vọt và phá vỡ tính phân vùng địa lý, khiến bảng BGP ngày càng phân mảnh.",
      details: [
        "<strong>Các mốc cạn kiệt IPv4:</strong> Tháng 2/2011 IANA cấp 5 block cuối cùng cho các RIR; tháng 4/2011 <strong>APNIC</strong> là RIR đầu tiên cạn kiệt; tháng 9/2011 APNIC áp dụng <strong>Inter-RIR Transfer Policy</strong>; tháng 7/2012 ARIN theo sau và tháng 12/2012 tới lượt RIPE NCC cạn kiệt.",
        "<strong>Thị trường mua bán &amp; IPv6:</strong> Cuối 2014 giá chuyển nhượng IPv4 lớp B (<code>/16</code>) khoảng 5 USD/IP và tăng mạnh lên mức 40–60 USD/IP trên biểu đồ IPXO giai đoạn 2021–2022. Tỷ lệ người dùng IPv6 theo Google đạt 5% (1/2015) và 20% (1/2018 — slide ghi nhầm 1/2028 dưới mục 2018)."
      ],
      exampleOrTip: "Điểm liên kết tư duy: Chính chính sách <em>Inter-RIR Transfer</em> khiến một dải <code>/24</code> của khu vực này bị bán sang khu vực khác, không thể gộp tuyến vào khối lớn <code>/8</code> như thiết kế ban đầu và làm bảng BGP toàn cầu phình to hơn.",
      theorySectionId: "c3-ipv4-agg",
      relatedUids: ["EXT-029", "EXT-030"]
    }
  ]
});

// =========================================================================
// CHƯƠNG 4: MẠNG RIÊNG, DHCP, NAT & MẠNG RIÊNG ẢO (VPN) (41 SLIDES)
// =========================================================================
window.SLIDES_CHAPTERS.push({
  chapter: 4,
  title: "Chương 4: Mạng riêng, DHCP, NAT & Mạng riêng ảo (VPN)",
  shortTitle: "Ch.4 Private & VPN",
  pdfFile: "../IT5651 handout_Chương 4_Mạng riêng & mạng riêng ảo (VPN).pdf",
  slides: [
    {
      num: 1,
      pdfPage: 1,
      img: "slides/ch4/s01.webp",
      title: "Mạng riêng (Private network) & Mạng riêng ảo (VPN)",
      summary: "Slide mở đầu Chương 4 giới thiệu hai chủ đề lớn gắn liền với hạ tầng mạng doanh nghiệp: tổ chức mạng riêng (Private Network) và mở rộng kết nối an toàn qua mạng công cộng bằng Mạng riêng ảo (VPN).",
      details: [
        "<strong>Phần 1 — Private Network:</strong> Gồm LAN, VLAN, Switching Layer 3, quy hoạch IP &amp; DHCP, Default Gateway, ICMP Redirect, NAT/NAPT và Port Forwarding.",
        "<strong>Phần 2 — Virtual Private Network (VPN):</strong> Gồm các tiêu chí bảo mật, mô hình Host-to-Net, Net-to-Net, kỹ thuật IP Tunneling và phân loại công nghệ triển khai VPN."
      ],
      exampleOrTip: "",
      theorySectionId: "c4-private-ip",
      relatedUids: []
    },
    {
      num: 2,
      pdfPage: 1,
      img: "slides/ch4/s02.webp",
      title: "Nội dung Phần 1 — Mạng riêng (Private Network)",
      summary: "Tóm tắt 8 mục nội dung trọng tâm của phần Mạng riêng, đi từ khái niệm cơ bản, hạ tầng LAN/VLAN/Layer 3 Switch đến cơ chế cấp phát địa chỉ tự động DHCP và kết nối ra Internet bằng NAT/Port Forwarding.",
      details: [
        "<strong>Hạ tầng nội bộ:</strong> Khái niệm &amp; định nghĩa, Private network đơn giản (LAN, VLAN, Inter-LAN) và Công nghệ Switching Layer 3.",
        "<strong>Địa chỉ &amp; Kết nối Internet:</strong> Địa chỉ IP cho private network, DHCP, Kết nối mạng nội bộ với Internet, Quy hoạch gateway và NAT/NAPT/Port Forwarding."
      ],
      exampleOrTip: "",
      theorySectionId: "c4-private-ip",
      relatedUids: []
    },
    {
      num: 3,
      pdfPage: 2,
      img: "slides/ch4/s03.webp",
      title: "Khái niệm & Định nghĩa Private Network",
      summary: "Mạng riêng (Private Network) là hệ thống mạng thiết lập cho mục đích sử dụng riêng của một tổ chức, thường dùng không gian địa chỉ IP riêng (RFC 1918) để tránh thủ tục xin IP public rườm rà và được bảo vệ trước truy nhập từ bên ngoài. Mạng riêng vẫn kết nối với Internet thông qua Gateway hoặc liên kết các chi nhánh qua VPN.",
      details: [
        "<strong>Góc nhìn địa chỉ (Wikipedia):</strong> Mạng máy tính sử dụng không gian địa chỉ IP private (được định nghĩa cho cả IPv4 và IPv6), phổ biến trong LAN gia đình, văn phòng và doanh nghiệp.",
        "<strong>Góc nhìn an toàn thông tin (Techopedia):</strong> Mạng có thiết lập các cơ chế hạn chế để tạo môi trường bảo mật, ngăn không cho thiết bị bên ngoài tự ý truy cập vào tài nguyên nội bộ.",
        "<strong>Đặc điểm thực tế:</strong> Có kết nối với mạng public bên ngoài qua Gateway; sử dụng dải IP private để dễ triển khai và tiết kiệm chi phí/thời gian xin cấp phát IP public."
      ],
      exampleOrTip: "Bẫy thi hay gặp: Mạng riêng KHÔNG có nghĩa là tách rời hoàn toàn khỏi Internet hay chỉ được phép dùng IP private — nó vẫn có thể kết nối Internet và về lý thuyết vẫn có thể dùng IP public nếu tổ chức tự xin được.",
      theorySectionId: "c4-private-ip",
      relatedUids: ["Q-171", "Q-192", "Q-201"]
    },
    {
      num: 4,
      pdfPage: 2,
      img: "slides/ch4/s04.webp",
      title: "Kiến trúc tổng thể: Private Network >< Public Network",
      summary: "Sơ đồ tổng thể chỉ rõ 5 thành phần biên bảo vệ và kết nối một Private Network ra Internet công cộng: Gateway, Firewall, DMZ, NAT/Port Forwarding và đường hầm VPN. Nhờ kiến trúc này, tài nguyên nội bộ vừa được bảo vệ an toàn vừa có thể cung cấp dịch vụ ra ngoài hoặc mở rộng thành VPN liên chi nhánh.",
      details: [
        "<strong>Gateway &amp; Firewall:</strong> <strong>Gateway</strong> là router biên nối mạng private với public Internet; trên Gateway đặt các tập luật kiểm soát gói tin gọi là <strong>Tường lửa (Firewall)</strong> để chặn truy nhập trái phép.",
        "<strong>DMZ (Demilitarized Zone):</strong> Vùng trung lập đặc biệt nằm tại biên cho phép người dùng từ mạng public truy nhập có kiểm soát vào các máy chủ dịch vụ (Web, Mail, DNS).",
        "<strong>NAT/Port Forwarding &amp; VPN:</strong> <strong>NAT &amp; Port Forwarding</strong> chuyển đổi IP private sang public để trao đổi dữ liệu với Internet; <strong>đường hầm VPN</strong> (IP tunnelling giữa 2 gateway) ghép nối các mạng private ở xa qua Internet thành một mạng riêng lớn hơn."
      ],
      exampleOrTip: "Nhớ thuộc 5 từ khóa điền khuyết trong đề thi từ slide này: <code>gateway</code>, <code>firewall</code>, <code>DMZ</code>, <code>NAT</code>, <code>VPN</code>.",
      theorySectionId: "c4-private-ip",
      relatedUids: ["Q-193", "Q-194", "Q-195"]
    },
    {
      num: 5,
      pdfPage: 3,
      img: "slides/ch4/s05.webp",
      title: "Private Network đơn giản nhất: LAN",
      summary: "LAN (Local Area Network) là dạng mạng nội bộ đơn giản nhất hoạt động ở tầng 1–2, nổi bật với khả năng chia sẻ tài nguyên dễ dàng và yếu tố xác định cốt lõi là quản lý tài nguyên tập trung. Mỗi trạm trong LAN cần cấu hình địa chỉ IP riêng và địa chỉ Default Gateway bằng cách gán tĩnh hoặc tự động qua DHCP.",
      details: [
        "<strong>Yếu tố xác định LAN:</strong> Không chỉ là kết nối vật lý tầng 2 để chia sẻ file, thư mục, máy in mà cốt lõi nằm ở khả năng <strong>quản lý tài nguyên tập trung</strong>.",
        "<strong>Các phương pháp gán địa chỉ IP:</strong> (1) Gán tĩnh (Static IP); (2) Cấp động qua <strong>DHCP</strong>; (3) Kết hợp DHCP + Static (phân vùng dải IP); (4) <strong>DHCP Reserved IP</strong> (đặt trước IP cố định theo địa chỉ MAC).",
        "<strong>Minh họa sơ đồ:</strong> Mạng <code>192.168.100.0</code> có Router <code>R1 (192.168.100.1)</code> làm Gateway ra Internet, máy chủ <code>DHCP server (192.168.100.2)</code> cấp IP cho các trạm <code>.15</code>, <code>.21</code>, <code>.34</code>."
      ],
      exampleOrTip: "Câu hỏi hay bẫy: DHCP hoàn toàn CÓ THỂ cấp địa chỉ IP cố định cho một máy trạm cụ thể dựa vào địa chỉ MAC (cơ chế Reserved IP address).",
      theorySectionId: "c4-dhcp",
      relatedUids: ["Q-165", "Q-171"]
    },
    {
      num: 6,
      pdfPage: 3,
      img: "slides/ch4/s06.webp",
      title: "Giao thức DHCP (Quy trình 6 bước & Lỗ hổng Fake DHCP)",
      summary: "DHCP tự động cấp phát IP và tham số mạng cho client theo quy trình 6 bước gồm: Discover → Offer → Request → ACK → kiểm tra trùng IP (ARP / DHCPDECLINE) → Release. Vì thiết kế nguyên thủy không có cơ chế xác thực server, DHCP rất dễ bị tấn công giả mạo (Fake / Rogue DHCP).",
      details: [
        "<strong>Chu trình DORA (Bước 1–4):</strong> (1) Client broadcast <code>DHCPDISCOVER</code>; (2) Các server đáp lại bằng <code>DHCPOFFER</code> kèm IP đề xuất; (3) Client chọn 1 offer (hoặc dùng cấu hình cũ nếu không có offer) và broadcast <code>DHCPREQUEST</code>; (4) Server được chọn gửi <code>DHCPACK</code> xác nhận.",
        "<strong>Bước 5–6 (Verify ARP &amp; Release):</strong> Client dùng <strong>ARP</strong> kiểm tra IP vừa nhận — nếu phát hiện trùng IP thì gửi <code>DHCPDECLINE</code> và xin lại từ đầu; nếu sạch thì áp dụng cấu hình cùng thời gian thuê (lease time). Khi ngừng dùng, client gửi <code>DHCPRELEASE</code>.",
        "<strong>Lỗ hổng bảo mật:</strong> Client không xác thực được đâu là DHCP server thật → kẻ tấn công cắm máy giả mạo phát <code>DHCPOFFER</code> nhanh hơn để đánh lừa client nhận Gateway/DNS giả (Fake DHCP)."
      ],
      exampleOrTip: "Cẩn thận câu hỏi về Rogue DHCP: DHCP không có cơ chế kiểm tra chứng thực server (không PKI, không IPsec), client chỉ chấp nhận gói Offer hợp lệ đầu tiên nhận được.",
      theorySectionId: "c4-dhcp",
      relatedUids: ["Q-162", "Q-163", "Q-199"]
    },
    {
      num: 7,
      pdfPage: 4,
      img: "slides/ch4/s07.webp",
      title: "Chi tiết cấu trúc 4 thông điệp DHCP",
      summary: "Phân tích gói tin thực tế của 4 thông điệp DHCPDISCOVER, DHCPOFFER, DHCPREQUEST và DHCPACK chạy trên giao thức UDP (Client port 68, Server port 67). Các tham số mở rộng như Subnet Mask, Router, Lease Time và DNS được đóng gói linh hoạt trong phần DHCP Options.",
      details: [
        "<strong>Cổng UDP &amp; Địa chỉ:</strong> Client luôn gửi từ port <strong>68</strong> tới Server port <strong>67</strong> bằng broadcast <code>255.255.255.255</code> (<code>DHCPDISCOVER</code> và <code>DHCPREQUEST</code> dùng IP nguồn <code>0.0.0.0</code>); Server trả lời từ port <strong>67</strong> về port <strong>68</strong>.",
        "<strong>Các trường chính trong header:</strong> <code>OP = 0x01</code> (Request) / <code>0x02</code> (Reply); <code>XID</code> (Transaction ID khớp phiên); <code>YIADDR</code> (Your IP — chứa IP được cấp như <code>192.168.1.100</code>); <code>SIADDR</code> (Server IP); <code>GIADDR</code> (Relay IP); <code>CHADDR</code> (MAC client).",
        "<strong>DHCP Options tiêu biểu:</strong> Option 53 (loại gói DHCP), Option 55 (Parameter Request List: hỏi Mask [1], Router [3], Domain [15], DNS [6]), Option 1 (Subnet Mask), Option 3 (Default Gateway), Option 51 (Lease time, vd <code>86400s</code>), Option 50 (Requested IP), Option 54 (Server ID), Option 6 (DNS Servers)."
      ],
      exampleOrTip: "Mẹo nhớ nhanh cổng DHCP: Server = <code>UDP 67</code>, Client = <code>UDP 68</code>; <code>YIADDR</code> là IP cấp cho client, <code>Option 3</code> là Gateway và <code>Option 6</code> là DNS.",
      theorySectionId: "c4-dhcp",
      relatedUids: ["Q-181", "Q-198", "EXT-031"]
    },
    {
      num: 8,
      pdfPage: 4,
      img: "slides/ch4/s08.webp",
      title: "Thực hành: Thiết lập DHCP cho LAN",
      summary: "Slide giới thiệu bài thực hành triển khai máy chủ DHCP (như isc-dhcp-server trên Linux) để cấp phát tự động dải IP, Subnet Mask, Default Gateway và DNS cho các máy trạm trong mạng LAN giả lập. Sau khi cấu hình, sinh viên bắt gói tin kiểm chứng 4 bước DORA và kiểm tra lease trên client.",
      details: [
        "<strong>Khai báo pool DHCP:</strong> Định nghĩa <code>subnet</code>, <code>range</code> dải IP cấp động, <code>option routers</code> (gateway), <code>option domain-name-servers</code> (DNS) và thời gian thuê (<code>default-lease-time</code>).",
        "<strong>Kiểm thử thực nghiệm:</strong> Bắt gói tin UDP port 67/68 bằng <code>tcpdump</code>/Wireshark khi client xin IP và thử cấu hình <code>host ... fixed-address</code> (Reserved IP theo MAC)."
      ],
      exampleOrTip: "Lưu ý khi làm lab: Đảm bảo tắt DHCP mặc định của VirtualBox Host-Only nếu tự dựng DHCP server bên trong máy ảo để tránh xung đột cấp nhầm IP.",
      theorySectionId: "c4-dhcp",
      relatedUids: ["Q-165", "Q-198"]
    },
    {
      num: 9,
      pdfPage: 5,
      img: "slides/ch4/s09.webp",
      title: "Inter-LAN & Virtual LAN (VLAN)",
      summary: "Khi mạng nội bộ phình to và đòi hỏi cô lập bảo mật giữa các phòng ban phân tán trên nhiều switch vật lý, Virtual LAN (VLAN) cho phép tạo ra các miền quảng bá (broadcast zone) logic độc lập. Các switch liên kết với nhau qua cổng đặc biệt gọi là Trunk port để vận chuyển lưu lượng của nhiều VLAN cùng lúc.",
      details: [
        "<strong>Từ LAN sang Inter-LAN:</strong> Mạng lớn cần chia nhỏ để giảm miền quảng bá và cô lập bảo mật theo từng phòng ban (giảm tải kiểm soát tập trung thủ công cho Admin).",
        "<strong>Từ Inter-LAN sang VLAN:</strong> Giải quyết sự phân tán địa lý — các máy cùng phòng ban cắm ở nhiều tầng/switch khác nhau vẫn nằm chung một VLAN logic.",
        "<strong>Trunk port &amp; 3 công nghệ VLAN:</strong> Trunk port nối giữa các switch chở frame của nhiều VLAN. Ba công nghệ triển khai gồm: <em>Port-based (Untagged)</em>, <em>Protocol-based</em> và <em>802.1Q Tagged VLAN</em>."
      ],
      exampleOrTip: "Hiểu đúng bản chất: VLAN chia tách <strong>broadcast domain</strong> ở tầng 2 ngay trên hạ tầng switch vật lý dùng chung.",
      theorySectionId: "c4-vlan-l3",
      relatedUids: ["EXT-033"]
    },
    {
      num: 10,
      pdfPage: 5,
      img: "slides/ch4/s10.webp",
      title: "Port-based VLAN & Protocol-based VLAN",
      summary: "Port-based VLAN gán cứng mỗi cổng switch vào duy nhất một VLAN, còn Protocol-based VLAN dùng bộ lọc gói tin (theo trường Type, LLC hoặc SNAP) để một cổng switch có thể tham gia đồng thời nhiều VLAN khác nhau. Sơ đồ minh họa cách switch phân loại lưu lượng IP vào VLAN cam và IPX vào VLAN xanh.",
      details: [
        "<strong>Port-based (Untagged) VLAN:</strong> Mỗi cổng switch chỉ thuộc về 1 VLAN duy nhất; frame nhận từ một cổng chỉ được chuyển mạch tới các cổng khác có cùng số hiệu VLAN.",
        "<strong>Protocol-based VLAN:</strong> Admin cấu hình <em>packet filter</em> kiểm tra trường <code>Type (2B)</code>, <code>LLC (3B)</code> hoặc <code>SNAP (5B)</code> trong khung Ethernet chuẩn (64–1518 bytes). Trên hình: cổng 4 cắm máy chạy cả IP và IPX nên vừa đưa frame IP vào VLAN <em>orange</em> vừa đưa frame IPX vào VLAN <em>blue</em>."
      ],
      exampleOrTip: "Khác biệt chính: Port-based = 1 cổng thuộc đúng 1 VLAN; Protocol-based = 1 cổng có thể tham gia nhiều VLAN tùy loại giao thức trong frame.",
      theorySectionId: "c4-vlan-l3",
      relatedUids: ["EXT-033"]
    },
    {
      num: 11,
      pdfPage: 6,
      img: "slides/ch4/s11.webp",
      title: "IEEE 802.1Q Tagged VLAN",
      summary: "Chuẩn IEEE 802.1Q chèn thêm một thẻ (Tag) dài 4 byte vào giữa Source MAC và trường Type/Length của khung Ethernet để nhận diện VLAN ID trên đường truyền chung (Trunk). Việc gắn thẻ này làm kích thước tối đa của khung Ethernet tăng từ 1518 byte lên 1522 byte.",
      details: [
        "<strong>Cấu trúc 802.1Q Tag (4 bytes = 32 bits):</strong> Gồm 4 trường theo đúng thứ tự: <strong>TPID</strong> (2 bytes, giá trị <code>0x8100</code> nhận diện thẻ 802.1Q), <strong>User Priority</strong> (3 bits theo chuẩn 802.1p), <strong>CFI</strong> (Canonical Format Indicator, 1 bit) và <strong>VID</strong> (VLAN Identifier, 12 bits).",
        "<strong>Thay đổi kích thước khung:</strong> Khung Ethernet 802.1Q có độ dài từ 64 bytes tối thiểu đến <strong>1522 bytes tối đa</strong> (thay vì 1518 bytes của Ethernet không gắn thẻ)."
      ],
      exampleOrTip: "Câu hỏi tủ: Thẻ 802.1Q dài <code>4 bytes</code>, mã TPID là <code>0x8100</code>, trường VID dài <code>12 bits</code> (tối đa 4096 VLAN ID), MTU khung tăng lên <code>1522 bytes</code>.",
      theorySectionId: "c4-vlan-l3",
      relatedUids: ["EXT-032"]
    },
    {
      num: 12,
      pdfPage: 6,
      img: "slides/ch4/s12.webp",
      title: "Quan hệ giữa VLAN và tầng IP (Inter-VLAN)",
      summary: "Các giao thức tầng IP hoạt động hoàn toàn độc lập với việc tầng 2 có dùng VLAN hay không, nhưng bản chất VLAN thu hẹp broadcast zone làm giao thức ARP không thể phân giải MAC giữa các VLAN khác nhau. Do đó, máy trạm khác VLAN bắt buộc phải giao tiếp thông qua tầng 3 (Router hoặc Layer 3 Switch).",
      details: [
        "<strong>Tại sao khác VLAN không thấy nhau ở tầng 2:</strong> Giao thức <strong>ARP</strong> (ánh xạ IP sang MAC) và DHCP đều dùng broadcast tầng 2. Khi VLAN chia tách broadcast zone, gói ARP broadcast bị chặn trong phạm vi VLAN nguồn.",
        "<strong>Kết nối Inter-VLAN:</strong> Hai máy ở hai VLAN khác nhau liên lạc giống hệt hai máy ở hai LAN riêng biệt — phải đi qua <strong>Router</strong> (như sơ đồ) hoặc hiện đại hơn là dùng <strong>Layer 3 Switch</strong>."
      ],
      exampleOrTip: "Nếu hai máy cắm cùng một switch vật lý, đặt cùng dải IP nhưng gán khác VLAN thì <code>ping</code> vẫn thất bại vì ARP Request không vượt qua được ranh giới broadcast zone của VLAN.",
      theorySectionId: "c4-vlan-l3",
      relatedUids: ["EXT-033"]
    },
    {
      num: 13,
      pdfPage: 7,
      img: "slides/ch4/s13.webp",
      title: "Switching Layer 3 thay cho Routing trong mạng riêng",
      summary: "Định tuyến IP truyền thống vốn thiết kế cho mạng backbone diện rộng nên bộc lộ nhược điểm chậm chạp (do không có netmask trong gói IP, phải tra bảng theo quy tắc try-all và longest matching) và khó quản trị tài nguyên tập trung trong mạng doanh nghiệp. Switching Layer 3 đưa tốc độ chuyển mạch phần cứng của tầng 2 áp dụng cho tầng 3 để tối ưu hiệu năng nội bộ.",
      details: [
        "<strong>Hạn chế của Routing truyền thống trong mạng riêng:</strong> Gói tin IP không chứa thông tin netmask nên router phải thực hiện thao tác <em>longest prefix match</em> tốn tài nguyên; việc vận hành nhiều router kết nối LAN phức tạp và khó quản lý tài nguyên tập trung.",
        "<strong>Vai trò Switching Layer 3:</strong> Dùng Layer 3 Switch thay cho router để liên kết nội bộ các LAN/VLAN với hiệu năng cao; tuy nhiên khi kết nối ra <strong>Internet backbone hoặc mạng WAN</strong> vẫn bắt buộc phải dùng <strong>Router</strong>."
      ],
      exampleOrTip: "Phân biệt vai trò: Nội bộ mạng riêng doanh nghiệp/trường học → ưu tiên Layer 3 Switch; kết nối biên ra WAN/Internet → bắt buộc dùng Router.",
      theorySectionId: "c4-vlan-l3",
      relatedUids: ["EXT-034"]
    },
    {
      num: 14,
      pdfPage: 7,
      img: "slides/ch4/s14.webp",
      title: "Các công nghệ Switching Layer 3 & Chuẩn MPLS (Tầng 2.5)",
      summary: "Bên cạnh các giải pháp độc quyền từ nhà sản xuất (Cisco, Juniper, Toshiba CSR, IBM), IETF đã chuẩn hóa MPLS như một tầng \"2.5\" chèn giữa tầng 2 và tầng IP. MPLS giữ nguyên hoàn toàn chồng giao thức TCP/IP phía trên nhưng dùng nhãn (label) cố định để chuyển tiếp gói tin cực nhanh.",
      details: [
        "<strong>Giải pháp thiết bị:</strong> Cisco &amp; Juniper (inter-LAN/inter-VLAN switch), Toshiba (Cell Switching Router — CSR), IBM (Aggregate Route-based IP Switching).",
        "<strong>Chuẩn IETF MPLS (Tầng 2.5):</strong> Đặt giữa tầng 2 (Ethernet, PPP, FR, ATM, MPλS/DWDM) và tầng 3 (IP), không làm thay đổi ứng dụng hay TCP/UDP. Chạy được trên cả switch (tầng 2 + 2.5) và router (tầng 2.5 + 3).",
        "<strong>Kiểm chứng qua <code>tcpdump</code>:</strong> Khung Ethernet mang <code>ethertype MPLS unicast (0x8847)</code> với <code>MPLS (label 123, exp 0, [S], ttl 255)</code> bọc trọn gói ICMP <code>192.168.1.120 &gt; 192.168.2.123</code> bên trong."
      ],
      exampleOrTip: "Nhớ kỹ mã Ethertype của MPLS unicast trong gói Ethernet là <code>0x8847</code> và vị trí của MPLS là <strong>tầng 2.5</strong>.",
      theorySectionId: "c4-vlan-l3",
      relatedUids: ["EXT-034"]
    },
    {
      num: 15,
      pdfPage: 8,
      img: "slides/ch4/s15.webp",
      title: "Private Network với Cisco Layer 3 Switch (Mô hình 3 tầng)",
      summary: "Mạng doanh nghiệp hoặc trường đại học cỡ vừa đến lớn dùng VLAN thường triển khai theo kiến trúc toàn switch 3 tầng của Cisco gồm Core, Distribution và Access. Thiết kế phân cấp này vừa giải quyết bài toán liên kết Inter-VLAN tốc độ cao vừa hỗ trợ quản trị tập trung người dùng và tài nguyên.",
      details: [
        "<strong>Core Layer (Lõi):</strong> Tầng chuyển mạch chịu tải lớn nhất, tạo đường trục tốc độ cao kết nối các khối phân phối và nối lên gateway ra Internet.",
        "<strong>Distribution Layer (Phân phối):</strong> Tập trung lưu lượng từ nhiều Access switch, thực hiện định tuyến/chuyển mạch Inter-VLAN và áp chính sách truy cập.",
        "<strong>Access Layer (Truy cập):</strong> Cổng cắm trực tiếp cho các máy trạm người dùng cuối và phân chia các VLAN theo phòng ban."
      ],
      exampleOrTip: "Thứ tự 3 tầng từ người dùng cuối lên lõi của Cisco luôn là: <strong>Access → Distribution → Core</strong>.",
      theorySectionId: "c4-vlan-l3",
      relatedUids: ["EXT-034"]
    },
    {
      num: 16,
      pdfPage: 8,
      img: "slides/ch4/s16.webp",
      title: "Mạng riêng với Cisco Switch & Kết nối Internet bằng Router",
      summary: "Minh họa topo mạng doanh nghiệp thực tế kết hợp hệ thống Cisco Layer 3 Switch ở phần lõi/phân phối/truy cập (R1–R4 và các switch tầng dưới) với các Router biên (R5–R8) để kết nối ra WAN/Branch Office và Internet. Việc thay router bằng Layer 3 switch trong nội bộ hoàn toàn trong suốt đối với các ứng dụng TCP/IP.",
      details: [
        "<strong>Trong suốt với tầng ứng dụng:</strong> Máy trạm người dùng vẫn chạy trên nền TCP/IP bình thường, không cần biết hạ tầng dưới đang dùng switch tầng 3 thay cho router.",
        "<strong>Phân định ranh giới mạng:</strong> Các bài toán quản lý tài khoản người dùng, phân quyền máy chủ nội bộ, chia sẻ file/máy in được xử lý hiệu quả trên hệ thống switch; còn các kết nối ra mạng WAN (R7, R8) hoặc Internet backbone (R5, R6) vẫn phải giao cho Router."
      ],
      exampleOrTip: "Trong sơ đồ mạng hoàn chỉnh, Core/Distribution switch xử lý lưu lượng LAN/MAN nội bộ, còn Router biên chỉ đứng ở Network Perimeter nối ra ngoài.",
      theorySectionId: "c4-vlan-l3",
      relatedUids: ["EXT-034"]
    },
    {
      num: 17,
      pdfPage: 9,
      img: "slides/ch4/s17.webp",
      title: "Kết nối tầng IP với Internet",
      summary: "Slide chuyển mục giới thiệu 4 chủ đề liên quan đến kết nối tầng mạng (IP) trong mạng riêng và ra ngoài Internet: quy hoạch default gateway, cơ chế ICMP hỗ trợ định tuyến, quản lý tài nguyên địa chỉ IP và kỹ thuật NAT.",
      details: [
        "<strong>Quy hoạch &amp; Hỗ trợ định tuyến:</strong> Inter-LAN với nhiều router, chọn Default Gateway tối ưu và vai trò của ICMP Redirect.",
        "<strong>Địa chỉ &amp; Biên mạng:</strong> Cấp phát địa chỉ IP toàn cầu/Việt Nam, vai trò Private IP và cơ chế chuyển đổi địa chỉ NAT."
      ],
      exampleOrTip: "",
      theorySectionId: "c4-vlan-l3",
      relatedUids: []
    },
    {
      num: 18,
      pdfPage: 9,
      img: "slides/ch4/s18.webp",
      title: "Inter-LAN và Quy hoạch Default Gateway",
      summary: "Trong mạng riêng gồm nhiều LAN nối với nhau qua nhiều router, Default Gateway của một LAN cần được quy hoạch theo router hướng về luồng lưu lượng chính (chiếm tỷ trọng lớn nhất). Trong sơ đồ 3 LAN, lưu lượng ra Internet (màu xanh dương) lớn hơn lưu lượng nội bộ nên LAN 2 chọn R2 và LAN 3 chọn R3 làm default gateway.",
      details: [
        "<strong>Trường hợp 1 router:</strong> LAN 1 (<code>192.168.1.0/25</code>) chỉ có duy nhất <code>R1 (.1/25)</code> nên R1 mặc nhiên là Default Gateway.",
        "<strong>Trường hợp nhiều router:</strong> LAN 2 (<code>192.168.1.128/25</code>) nối cả R1 (<code>.129/25</code>) và R2 (<code>.130/25</code>); vì hướng đi qua R2 ra LAN 3 và Internet (mũi tên xanh dương) nhiều lưu lượng hơn hướng về LAN 1 (mũi tên xanh lá), Default Gateway của LAN 2 đặt là <code>R2 (.130/25)</code>. Tương tự LAN 3 chọn <code>R3 (.2/24)</code>.",
        "<strong>Hệ quả cho luồng phụ:</strong> Các kết nối đi ngược hướng lưu lượng chính (vd từ LAN 3 về LAN 1) sẽ bị đi vòng qua R3 rồi mới quay lại R2, kích hoạt gói tin <strong>ICMP Redirect</strong>."
      ],
      exampleOrTip: "Nguyên tắc vàng quy hoạch Gateway: Khi một LAN có ≥ 2 router, đặt Default Gateway là router hướng về luồng lưu lượng giao thông chính (nhiều nhất, thường là hướng ra Internet).",
      theorySectionId: "c4-vlan-l3",
      relatedUids: ["Q-175", "EXT-040"]
    },
    {
      num: 19,
      pdfPage: 10,
      img: "slides/ch4/s19.webp",
      title: "ICMP Redirect & hiện tượng Routing vòng",
      summary: "Khi máy 192.168.2.15 (LAN 3, GW mặc định là R3) ping tới 192.168.1.20 (LAN 1), gói tin đi vòng lên R3 rồi R3 lại đẩy ngược xuống R2 (192.168.2.1) nằm trên cùng mạng LAN 3. Phát hiện đường vòng này, R3 vừa chuyển tiếp gói tin vừa gửi thông điệp ICMP Redirect (New nexthop: 192.168.2.1) để nhắc máy trạm gửi thẳng sang R2.",
      details: [
        "<strong>Cơ chế phát hiện tại R3:</strong> R3 nhận gói <code>192.168.2.15 → 192.168.1.20</code> từ LAN 3, tra bảng định tuyến thấy next-hop là <code>192.168.2.1</code> (R2) thuộc chính phân đoạn mạng vừa nhận gói tin → nhận diện đường vòng cục bộ.",
        "<strong>Phản hồi trong log <code>ping</code>:</strong> R3 vẫn định tuyến gói tin sang R2 (gói tin vẫn thông, TTL giảm qua R3, R2, R1 còn <code>ttl=62</code>), đồng thời gửi về máy phát thông báo <code>From 192.168.2.2: icmp_seq=1 Redirect Host(New nexthop: 192.168.2.1)</code>.",
        "<strong>Cách xử lý triệt để:</strong> Ngoài việc máy trạm tự cập nhật bảng route theo <code>nexthop</code> từ ICMP Redirect, quản trị viên có thể khai báo sẵn nhiều tuyến/gateway tĩnh trên máy trạm thay vì chỉ 1 default gateway."
      ],
      exampleOrTip: "Bẫy thi hay gặp: Khi xảy ra <strong>ICMP Redirect</strong>, gói tin <code>ping</code> vẫn đi tới đích thành công (không bị drop!), chỉ là đi vòng ở những gói đầu tiên trước khi host cập nhật route cache.",
      theorySectionId: "c4-vlan-l3",
      relatedUids: ["Q-018", "Q-200", "Q-017"]
    },
    {
      num: 20,
      pdfPage: 10,
      img: "slides/ch4/s20.webp",
      title: "Thực hành: Quy hoạch Gateway cho LAN & Private Network",
      summary: "Bài lab tái hiện mô hình 3 LAN (LAN 1, LAN 2, LAN 3) và 3 router (R1, R2, R3) để kiểm chứng thực tế việc cấu hình Default Gateway theo ưu tiên lưu lượng. Sinh viên quan sát ICMP Redirect xuất hiện khi ping từ LAN 3 sang LAN 1 và cách khắc phục bằng khai báo thêm route/gateway trên host.",
      details: [
        "<strong>Bước 1–2:</strong> Cấu hình IP và Default Gateway tối ưu theo lưu lượng (LAN 1 → <code>.1/25</code>, LAN 2 → <code>.130/25</code>, LAN 3 → <code>.2/24</code>), sau đó đứng ở máy LAN 3 (<code>192.168.2.15</code>) ping sang LAN 1 (<code>192.168.1.20</code>) để bắt gói ICMP Redirect từ R3.",
        "<strong>Bước 3:</strong> Thêm tuyến tĩnh (static route) trỏ mạng <code>192.168.1.0/24</code> qua gateway <code>192.168.2.1</code> (R2) trên máy trạm LAN 3 rồi ping lại để xác nhận không còn hiện tượng đi vòng qua R3."
      ],
      exampleOrTip: "Quan sát TTL trong thực hành: Đi vòng qua R3 → R2 → R1 mất 3 hop router (Linux TTL mặc định 64 giảm còn 61/62); khi thêm route qua R2 trực tiếp sẽ giảm đi 1 hop.",
      theorySectionId: "c4-vlan-l3",
      relatedUids: ["Q-018", "Q-200", "EXT-040"]
    },
    {
      num: 21,
      pdfPage: 11,
      img: "slides/ch4/s21.webp",
      title: "Quản lý tài nguyên địa chỉ IP (RIRs & VNNIC)",
      summary: "Mỗi trạm tham gia Internet cần một địa chỉ IP công cộng duy nhất do các tổ chức quản lý khu vực (RIR) như ARIN, RIPE, APNIC phân bổ, và tại Việt Nam do VNNIC đảm nhiệm. Đối với người dùng gia đình và văn phòng nhỏ (SOHO), thay vì tự xin VNNIC, họ thuê đường truyền từ ISP để được cấp 1 IP WAN (thường động qua DHCP) từ dải IP của ISP.",
      details: [
        "<strong>Quản lý toàn cầu (theo slide):</strong> <strong>ARIN</strong> (Bắc Mỹ, Nam Mỹ, Caribbean &amp; châu Phi), <strong>RIPE</strong> (Châu Âu, Trung Đông &amp; một phần châu Phi) và <strong>APNIC</strong> (Châu Á – Thái Bình Dương, bao gồm Việt Nam).",
        "<strong>Quy trình cấp IP của VNNIC (xem lưu đồ):</strong> Tổ chức nộp hồ sơ → VNNIC xét duyệt (nếu thiếu yêu cầu hoàn thiện) → Thông báo đóng phí (nếu miễn phí thì bỏ qua) → Tổ chức đóng phí → VNNIC xin cấp từ APNIC → Ra quyết định cấp địa chỉ IP → Thông báo, kết thúc.",
        "<strong>Mô hình SOHO:</strong> ISP xin một dải IP lớn từ VNNIC rồi cấp lại cho mỗi thuê bao SOHO thường 01 địa chỉ IP động (hoặc tĩnh tùy hợp đồng)."
      ],
      exampleOrTip: "Câu hỏi hay gặp: Các phương án hợp lệ để tổ chức ở Việt Nam kết nối Internet qua ISP là: dùng prefix của ISP export ra, xin ASN độc lập chạy BGP với ISP, hoặc dùng LAN tự chủ nối với ISP qua router (KHÔNG tự nối thẳng vào Tier 1).",
      theorySectionId: "c4-private-ip",
      relatedUids: ["Q-164", "Q-173"]
    },
    {
      num: 22,
      pdfPage: 11,
      img: "slides/ch4/s22.webp",
      title: "Vai trò của Private IP Addresses & Kiến trúc SOHO",
      summary: "Router FTTH của mạng SOHO có hai mặt giao diện: WAN IP mặt ngoài (nhận qua DHCP của ISP, vd 203.162.11.25) và LAN IP mặt trong (dải private, vd 192.168.1.1/24) làm gateway cho toàn bộ thiết bị nội bộ. Việc dùng 3 dải Private IP giúp mạng nội bộ hoạt động kỹ thuật bình thường mà không tốn thủ tục xin cấp phát IP public.",
      details: [
        "<strong>3 dải địa chỉ Private IPv4:</strong> <code>10.x.x.x/8</code>, <code>172.16–31.x.x/16</code> (tức <code>172.16.0.0/12</code>) và <code>192.168.x.x/24</code> (tức <code>192.168.0.0/16</code>).",
        "<strong>Phân biệt WAN IP &amp; LAN IP trên SOHO Router:</strong> Mặt ngoài gắn với đường truyền FTTH mang <code>WAN IP: 203.162.11.25</code>; mặt trong gắn với SOHO LAN mang <code>LAN IP: 192.168.1.1/24</code> đóng vai trò Gateway cho các máy <code>.20/24</code>, <code>.21/24</code>.",
        "<strong>Giao tiếp với bên ngoài:</strong> Kết nối từ trong ra ngoài dùng <strong>NAT</strong>; nhận kết nối chủ động từ ngoài vào server nội bộ dùng <strong>Port Forwarding</strong>."
      ],
      exampleOrTip: "Hãy nhớ câu bẫy: Dải Private lớp B là từ <code>172.16.0.0</code> đến <code>172.31.255.255</code> (<code>/12</code>), chứ không phải toàn bộ <code>172.0.0.0/8</code> hay chỉ <code>172.16.0.0/16</code>.",
      theorySectionId: "c4-private-ip",
      relatedUids: ["Q-192", "Q-201"]
    },
    {
      num: 23,
      pdfPage: 12,
      img: "slides/ch4/s23.webp",
      title: "Network Address Translation (Basic NAT)",
      summary: "Về mặt kỹ thuật router không phân biệt IP public hay private, nhưng về mặt quản lý các router trên Internet không lưu định tuyến cho địa chỉ private. Basic NAT hoạt động tại tầng 3 trên Gateway để đổi IP nguồn nội bộ thành IP public mặt ngoài khi gói tin đi ra, và đổi ngược lại khi nhận gói tin trả lời.",
      details: [
        "<strong>Lý do bắt buộc có NAT:</strong> Bảng định tuyến của router Internet công cộng không chứa các mạng private; nếu gửi gói tin mang nguồn <code>192.168.100.15</code> ra ngoài thì máy chủ đích không biết đường định tuyến gói trả lời về lại mạng riêng.",
        "<strong>Cơ chế Basic NAT (1-to-1) trên hình:</strong> Chiều đi (<em>outbound NAT</em>): đổi <code>S: 192.168.100.15 → S: 203.162.11.25</code> (giữ nguyên <code>D: 205.192.25.17</code>). Chiều về (<em>inbound reply</em>): đổi <code>D: 203.162.11.25 → D: 192.168.100.15</code>.",
        "<strong>Giới hạn của Basic NAT:</strong> Vì chỉ ánh xạ thuần IP ở tầng 3 (1 IP public ↔ 1 IP private), một địa chỉ WAN IP chỉ phục vụ được đồng thời <strong>1 trạm nội bộ</strong> kết nối Internet."
      ],
      exampleOrTip: "Phân biệt rõ trong đề thi: <strong>Basic NAT</strong> chỉ chạy ở tầng 3 (sửa IP) nên 1 IP public chỉ phục vụ 1 host; muốn nhiều host dùng chung 1 IP public phải dùng <strong>NAPT</strong>.",
      theorySectionId: "c4-nat",
      relatedUids: ["Q-196", "Q-202", "EXT-035"]
    },
    {
      num: 24,
      pdfPage: 12,
      img: "slides/ch4/s24.webp",
      title: "One-to-Many NAT: NAPT",
      summary: "NAPT (Network Address and Port Translation) khắc phục giới hạn của Basic NAT bằng cách hoạt động ở cả tầng 3 và tầng 4: thay đổi đồng thời địa chỉ IP và số hiệu cổng TCP/UDP nguồn dựa trên một bảng ánh xạ (Translation table). Nhờ phân biệt bằng Port mặt ngoài khác nhau, hàng loạt máy trạm trong mạng riêng có thể chia sẻ chung 1 IP public cùng lúc.",
      details: [
        "<strong>Cơ chế tầng 3 &amp; 4:</strong> Gateway duy trì bảng ánh xạ ghép cặp <code>(Private IP : Private Port) ⇔ (Public IP : Public Port)</code>.",
        "<strong>Minh họa trên sơ đồ:</strong> Hai trạm nội bộ cùng truy cập Web server <code>205.192.25.17:80</code> đồng thời thông qua duy nhất WAN IP <code>203.162.11.25</code>: trạm <code>192.168.100.15:3456</code> được đổi sang <code>203.162.11.25:3457</code>; trạm <code>192.168.100.34:6543</code> được đổi sang <code>203.162.11.25:6542</code>.",
        "<strong>Xử lý chiều về:</strong> Khi gói trả lời quay về cổng <code>3457</code> hoặc <code>6542</code> trên <code>203.162.11.25</code>, NAPT Gateway tra bảng ánh xạ để trả về đúng IP và Port nguồn của từng trạm nội bộ."
      ],
      exampleOrTip: "Câu hỏi tủ: Tại sao nhiều thiết bị nội bộ có thể dùng chung 1 IP public trong NAPT? Vì router sử dụng thêm <strong>số hiệu Port (TCP/UDP)</strong> khác nhau để phân biệt từng phiên kết nối.",
      theorySectionId: "c4-nat",
      relatedUids: ["Q-203", "EXT-035"]
    },
    {
      num: 25,
      pdfPage: 13,
      img: "slides/ch4/s25.webp",
      title: "NAT lồng nhau (Nested NAT)",
      summary: "Do thiếu hụt địa chỉ IPv4, một gói tin từ máy trạm trong phòng ban đi ra Internet thực tế thường phải đi qua nhiều tầng NAT Gateway nối tiếp nhau (LAN NAT → Office NAT → ISP NAT/CGNAT). Cơ chế NAT lồng nhau hoàn toàn trong suốt đối với máy trạm và về nguyên tắc không bị giới hạn số mức lồng nhau.",
      details: [
        "<strong>Chuỗi biến đổi địa chỉ nguồn trên sơ đồ:</strong> Máy <code>A (IP4)</code> gửi tới máy <code>X (IPx)</code> qua 3 tầng NAT tạo chuỗi gói tin: <code>[IP4 → IPx]</code> → LAN Gateway đổi thành <code>[IP3 → IPx]</code> → Office Gateway đổi thành <code>[IP2 → IPx]</code> → ISP Gateway đổi thành <code>[IP1 → IPx]</code>.",
        "<strong>Ứng dụng trong thực hành:</strong> Khi sinh viên chạy mạng ảo trong VirtualBox nối qua card NAT của máy host, rồi máy host lại nối qua router Wi-Fi ở nhà, rồi router nhà nối qua NAT của ISP — đó chính là Nested NAT.",
        "<strong>Ghi chú chi tiết về IPv6 trên slide:</strong> IPv6 tăng độ dài địa chỉ gấp 4 lần từ 32 bit lên 128 bit (lưu ý slide có lỗi đánh máy ghi tăng không gian địa chỉ gấp <code>2^24</code> thay vì <code>2^96</code> lần)."
      ],
      exampleOrTip: "Dạng bài tập đếm/truy vết gói tin qua Nested NAT rất hay thi: Ở mỗi chặng đi qua một NAT Gateway theo chiều ra, <strong>IP nguồn</strong> đổi thành IP mặt ngoài của Gateway đó, còn <strong>IP đích</strong> (vd <code>8.8.8.8</code>) giữ nguyên không đổi!",
      theorySectionId: "c4-nat",
      relatedUids: ["Q-166", "Q-167", "Q-168"]
    },
    {
      num: 26,
      pdfPage: 13,
      img: "slides/ch4/s26.webp",
      title: "Thảo luận ưu điểm & hạn chế của NAT & NAPT",
      summary: "NAT và NAPT chỉ sửa đổi thông tin địa chỉ IP và Port trong phần header nên hoạt động trong suốt đối với đa số ứng dụng tầng trên. Tuy nhiên, cơ chế này bộc lộ hai nhược điểm lớn: không tương thích với ứng dụng nhúng IP/Port vào phần dữ liệu (như FTP) và không tự hỗ trợ kết nối chủ động từ ngoài Internet vào bên trong (Inbound).",
      details: [
        "<strong>Ưu điểm (Tầng 3 &amp; 4):</strong> Độc lập với tầng ứng dụng vì chỉ xử lý header gói tin, giúp mọi ứng dụng client thông thường (Web, Mail, Ping...) ra Internet dễ dàng.",
        "<strong>Nhược điểm 1 (Ứng dụng nhúng IP/Port trong payload):</strong> Các giao thức như <strong>FTP</strong> (chế độ Active) mở kênh dữ liệu riêng và gửi thông tin IP/Port nằm trong phần payload dữ liệu tầng ứng dụng — NAT/NAPT không sửa payload nên dẫn đến sai lệch kết nối.",
        "<strong>Nhược điểm 2 (Chỉ hỗ trợ Outbound):</strong> Chỉ cho phép trạm bên trong chủ động gọi ra ngoài và nhận gói trả lời; không thể nhận kết nối mới khởi tạo từ bên ngoài Internet vào máy chủ đặt trong mạng riêng."
      ],
      exampleOrTip: "Ghi nhớ hai giới hạn kinh điển của NAT/NAPT để làm câu hỏi trắc nghiệm: (1) Xung đột với giao thức chứa IP/Port trong payload như FTP; (2) Chỉ hỗ trợ chiều Outbound (muốn mở Inbound phải dùng Port Forwarding).",
      theorySectionId: "c4-nat",
      relatedUids: ["Q-204"]
    },
    {
      num: 27,
      pdfPage: 14,
      img: "slides/ch4/s27.webp",
      title: "NAT Port Forwarding (Port Mapping)",
      summary: "Port Forwarding (còn gọi là Port Mapping) giải quyết hạn chế kết nối Inbound của NAT bằng cách cấu hình tĩnh trước trên Gateway bảng ánh xạ từ một cổng mặt ngoài (Public IP:Port) vào đúng cổng dịch vụ của máy chủ nội bộ (Private IP:Port). Nhờ đó người dùng ngoài Internet có thể chủ động truy cập Web server hoặc các dịch vụ đặt sau NAT.",
      details: [
        "<strong>Bảng Port Forwarding trên hình:</strong> Ánh xạ <code>203.162.11.25:80 → 192.168.100.3:801</code> (Web server) và <code>203.162.11.25:90 → 192.168.100.34:901</code>.",
        "<strong>Luồng gói tin chiều vào (Inbound NAT):</strong> Client ngoài gửi gói <code>S: 205.192.25.17:xxx | D: 203.162.11.25:80</code> → Gateway tra bảng ánh xạ và đổi địa chỉ <strong>đích</strong> thành <code>D: 192.168.100.3:801</code> để chuyển vào LAN.",
        "<strong>Luồng trả lời (Outbound reply):</strong> Server nội bộ gửi ra <code>S: 192.168.100.3:801 | D: 205.192.25.17:xxx</code> → Gateway đổi ngược địa chỉ <strong>nguồn</strong> thành <code>S: 203.162.11.25:80</code> để đẩy ra Internet."
      ],
      exampleOrTip: "Cẩn thận chiều biến đổi trong Port Forwarding vs Outbound NAT: Outbound NAT sửa <strong>Source IP:Port</strong> khi đi ra; Port Forwarding sửa <strong>Destination IP:Port</strong> khi đi vào (và sửa ngược Source khi trả lời).",
      theorySectionId: "c4-nat",
      relatedUids: ["Q-189", "EXT-036"]
    },
    {
      num: 28,
      pdfPage: 14,
      img: "slides/ch4/s28.webp",
      title: "Linux iptables cho NAT (5 Chains & MASQUERADE)",
      summary: "Trong nhân Linux, iptables xử lý gói tin theo các bảng (table như nat, filter, mangle) gắn tại 5 vị trí chuỗi (chain): PREROUTING, INPUT, FORWARD, OUTPUT và POSTROUTING. Để bật cơ chế NAT động (Masquerade) cho gói tin đi ra ngoài qua giao diện eth1, luật được gắn vào bảng nat tại chain POSTROUTING.",
      details: [
        "<strong>5 Chains xử lý gói tin theo sơ đồ:</strong> Gói tin vừa nhận vào card mạng đi qua <code>PREROUTING</code> (mangle → nat) rồi tới bước <em>Routing</em>. Nếu đích là chính máy cục bộ thì rẽ vào <code>INPUT</code>; nếu đi xuyên qua router sang card khác thì qua <code>FORWARD</code> (mangle → filter) rồi tới <code>POSTROUTING</code> (mangle → nat) trước khi ra mạng. Gói tự sinh từ tiến trình cục bộ đi qua <code>OUTPUT → POSTROUTING</code>.",
        "<strong>Lệnh bật NAT động trong Linux:</strong> <code>iptables -t nat -A POSTROUTING -o eth1 -j MASQUERADE</code> — dùng action <code>MASQUERADE</code> tại chain <code>POSTROUTING</code> (sau bước routing, ngay trước khi đẩy gói ra <code>eth1</code>)."
      ],
      exampleOrTip: "Hay thi: Gói tin đi XUYÊN QUA router Linux (từ LAN A sang LAN B) đi qua đúng 3 chain theo thứ tự: <strong>PREROUTING → FORWARD → POSTROUTING</strong> (không đi qua INPUT/OUTPUT).",
      theorySectionId: "c4-nat",
      relatedUids: ["EXT-006"]
    },
    {
      num: 29,
      pdfPage: 15,
      img: "slides/ch4/s29.webp",
      title: "Thực hành: NAT & Port Forwarding",
      summary: "Bài thực hành triển khai mạng riêng 3 LAN (LAN 1: 192.168.1.0/25, LAN 2: 192.168.1.128/25, LAN 3: 192.168.2.0/24) kết nối qua R1, R2 và lấy R3 làm NAT Gateway ra Internet qua adapter NAT của VirtualBox. Sau đó cấu hình Port Forwarding trên R3 để máy host bên ngoài có thể truy nhập dịch vụ trên Server (.2/25) nằm sâu trong LAN 1.",
      details: [
        "<strong>Outbound NAT trên R3:</strong> Bật <code>MASQUERADE</code> trên cổng ngoài của R3 để toàn bộ các máy trạm thuộc LAN 1, LAN 2, LAN 3 (đã có định tuyến nội bộ thông qua R1, R2) đều truy cập được Internet.",
        "<strong>Inbound Port Forwarding trên R3:</strong> Cấu hình luật <code>DNAT</code> tại chain <code>PREROUTING</code> (bảng <code>nat</code>) trên R3 chuyển tiếp kết nối từ cổng mặt ngoài về máy Server <code>192.168.1.2/25</code> trong LAN 1."
      ],
      exampleOrTip: "Nhớ mẹo: Khi kiểm tra NAT ở bước thực hành, máy R3 bắt buộc phải có tuyến tĩnh/động trỏ về <code>192.168.1.0/25</code> và <code>192.168.1.128/25</code> qua R2, nếu không gói tin trả lời từ Internet về tới R3 sẽ không biết đường quay lại LAN 1!",
      theorySectionId: "c4-nat",
      relatedUids: ["Q-167", "Q-189", "EXT-036"]
    },
    {
      num: 30,
      pdfPage: 15,
      img: "slides/ch4/s30.webp",
      title: "Mạng riêng ảo (Virtual Private Network)",
      summary: "Slide chuyển tiếp mở đầu Phần 2 của Chương 4 về Mạng riêng ảo (VPN), giải pháp sử dụng hạ tầng Internet công cộng để kết nối người dùng từ xa hoặc nhiều mạng riêng phân tán một cách bảo mật.",
      details: [
        "<strong>Vị trí trong chương:</strong> Tiếp nối phần tổ chức mạng riêng (LAN/VLAN/NAT), phần VPN giải quyết bài toán mở rộng phạm vi mạng riêng vượt qua ranh giới địa lý thông qua Internet.",
        "<strong>Nội dung trọng tâm:</strong> Ba tiêu chí an toàn thông tin của VPN, cơ chế đường hầm IP cho Host-to-Net và Net-to-Net, cùng kiến trúc triển khai PPVPN."
      ],
      exampleOrTip: "",
      theorySectionId: "c4-vpn-models",
      relatedUids: []
    },
    {
      num: 31,
      pdfPage: 16,
      img: "slides/ch4/s31.webp",
      title: "Nội dung Phần 2 — VPN",
      summary: "Giới thiệu 5 nội dung chính của phần Mạng riêng ảo: nhu cầu thực tế, mô hình khái quát VPN, hai kiến trúc Host-to-Net và Net-to-Net, cùng hệ thống các công nghệ triển khai VPN.",
      details: [
        "<strong>Mô hình &amp; Cơ chế:</strong> Nhu cầu từ thực tế sử dụng Internet, Mô hình VPN (3 tiêu chí an toàn), Host-to-Net VPN và Net-to-Net VPN.",
        "<strong>Triển khai:</strong> Phân loại các công nghệ triển khai VPN (Customer Provisioned vs. Provider Provisioned VPN)."
      ],
      exampleOrTip: "",
      theorySectionId: "c4-vpn-models",
      relatedUids: []
    },
    {
      num: 32,
      pdfPage: 16,
      img: "slides/ch4/s32.webp",
      title: "Virtual Private Network (VPN) & 3 Tiêu chí bảo mật",
      summary: "VPN cho phép người dùng làm việc mọi lúc mọi nơi hoặc các chi nhánh ở xa kết nối về mạng riêng của tổ chức thông qua hạ tầng mạng công cộng Internet. Để đảm bảo an toàn trên môi trường công cộng, hệ thống VPN bắt buộc đáp ứng 3 tiêu chí: Bảo mật (Confidentiality), Xác thực (Authentication) và Toàn vẹn (Integrity).",
      details: [
        "<strong>Bảo mật (Confidentiality):</strong> Dữ liệu của mạng riêng khi truyền qua Internet phải được mã hóa nhằm chống nghe trộm và giải mã đánh cắp.",
        "<strong>Xác thực (Authentication):</strong> Xác minh danh tính và quyền truy cập hợp pháp của người dùng/thiết bị, ngăn chặn giả mạo xâm nhập tài nguyên nội bộ.",
        "<strong>Toàn vẹn (Integrity):</strong> Đảm bảo dữ liệu không bị sửa đổi, chèn giả hay làm sai lệch trên đường truyền qua mạng công cộng."
      ],
      exampleOrTip: "Nhớ kỹ bộ 3 tiêu chí của VPN trong slide: <strong>Bảo mật (Confidentiality) — Xác thực (Authentication) — Toàn vẹn (Integrity)</strong>.",
      theorySectionId: "c4-vpn-models",
      relatedUids: ["Q-197", "EXT-038"]
    },
    {
      num: 33,
      pdfPage: 17,
      img: "slides/ch4/s33.webp",
      title: "Mô hình Host-to-Net VPN (Remote Access VPN)",
      summary: "Host-to-Net VPN phục vụ một người dùng đơn lẻ ở xa (Remote Client) truy cập tài nguyên nội bộ qua Internet bằng cách thiết lập một đường hầm (tunnel) tới Gateway. Khi đăng nhập thành công, Gateway tạo ra một \"Virtual Client\" đại diện nằm trong dải mạng ảo phía trong, khiến server nội bộ giao tiếp với máy ở xa như một máy trạm cục bộ.",
      details: [
        "<strong>Cơ chế Virtual Client:</strong> Gateway đóng vai trò Remote Access Server tạo ra một mạng VPN ảo phía trong và cấp phát cho Remote Client một địa chỉ IP nội bộ (VPN IP), đồng thời sinh một <em>Virtual Client</em> đại diện phía trong Gateway.",
        "<strong>Trong suốt với máy chủ nội bộ:</strong> Các server nội bộ (như <code>192.168.1.0/24</code>) thấy lưu lượng xuất phát từ Virtual Client phía trong Gateway nên không phân biệt giữa Local Client và VPN Client."
      ],
      exampleOrTip: "Gặp câu hỏi tình huống nhân viên đi công tác ngồi ở sân bay/quán cà phê kết nối về mạng công ty: đó là mô hình <strong>Host-to-Net VPN</strong> (Remote Access).",
      theorySectionId: "c4-vpn-models",
      relatedUids: ["Q-160", "Q-205"]
    },
    {
      num: 34,
      pdfPage: 17,
      img: "slides/ch4/s34.webp",
      title: "Host-to-Net VPN Demo: Luồng gửi từ Remote Client → Server",
      summary: "Minh họa chi tiết 10 bước hoạt động khi Remote Client (IP public 205.192.25.17, được cấp VPN IP 192.168.1.200) gửi yêu cầu tới Server nội bộ (192.168.1.10) qua Gateway (203.162.11.25). Gói tin IP gốc nội bộ được mã hóa và bọc làm phần dữ liệu của một gói tin IP ngoài đi qua đường hầm Internet.",
      details: [
        "<strong>Cấp phát &amp; Mở đường hầm (Bước 1–4):</strong> Sau khi login vào VPN trên Gateway <code>203.162.11.25</code>, Remote Client nhận thêm <strong>VPN IP <code>192.168.1.200</code></strong> (từ dải <code>192.168.1.200–210</code>); Gateway tạo Virtual Client tương ứng và dựng đường hầm IP.",
        "<strong>Đóng gói đường hầm (Bước 5–7):</strong> Remote Client tạo gói IP gốc <code>[S: 192.168.1.200 | D: 192.168.1.10]</code>, mã hóa rồi bọc vào payload của gói IP ngoài <code>[S: 205.192.25.17 | D: 203.162.11.25]</code> để truyền qua Internet.",
        "<strong>Mở gói tại Gateway (Bước 8–10):</strong> Gateway nhận gói ngoài, giải mã lấy lại gói gốc <code>[S: 192.168.1.200 | D: 192.168.1.10]</code> và đẩy vào mạng LAN cho Server xử lý như yêu cầu từ mạng nội bộ."
      ],
      exampleOrTip: "Cực kỳ hay thi về địa chỉ: Khi VPN Host-to-Net bật, máy client có <strong>2 địa chỉ IP</strong> — một IP vật lý/Internet của nơi đang ngồi (<code>205.192.25.17</code>) và một <strong>VPN IP</strong> (<code>192.168.1.200</code>) trên card mạng ảo.",
      theorySectionId: "c4-vpn-models",
      relatedUids: ["Q-174", "Q-205"]
    },
    {
      num: 35,
      pdfPage: 18,
      img: "slides/ch4/s35.webp",
      title: "Host-to-Net VPN Demo (tiếp): Luồng trả lời từ Server → Remote Client",
      summary: "Trình bày 6 bước của chiều trả lời từ Server nội bộ (192.168.1.10) về lại Remote Client qua đường hầm VPN. Server chỉ gửi gói IP nội bộ về địa chỉ VPN IP (192.168.1.200); Virtual Client trên Gateway sẽ chặn nhận, mã hóa và bọc lại vào gói IP công cộng gửi về 205.192.25.17.",
      details: [
        "<strong>Trong mạng nội bộ (Bước 1–2):</strong> Server trả lời bằng gói tin nội bộ <code>[S: 192.168.1.10 | D: 192.168.1.200]</code>; gói tin đến Virtual Client trên Gateway.",
        "<strong>Bọc gói qua Internet (Bước 3–4):</strong> Virtual Client mã hóa gói gốc và bọc vào gói IP ngoài <code>[S: 203.162.11.25 | D: 205.192.25.17]</code> để đi qua đường hầm Internet.",
        "<strong>Giải mã tại Client (Bước 5–6):</strong> Remote Client mở lớp vỏ ngoài, giải mã lấy gói tin gốc và trả dữ liệu cho ứng dụng đang chờ."
      ],
      exampleOrTip: "Chú ý câu hỏi bẫy: Nếu trên đường hầm VPN bị mất kết nối, Server gửi tới <code>192.168.1.200</code> sẽ thất bại vì <code>192.168.1.200</code> thực chất chỉ là IP ảo tồn tại nhờ đường hầm tới Gateway.",
      theorySectionId: "c4-vpn-models",
      relatedUids: ["Q-174", "Q-179"]
    },
    {
      num: 36,
      pdfPage: 18,
      img: "slides/ch4/s36.webp",
      title: "Thực hành: Host-to-Net VPN với OpenVPN",
      summary: "Bài lab giả lập mạng Internet (Internet router 203.162.x.x) nối giữa máy Gateway (cài OpenVPN server) và máy Internet user (203.162.2.15 cài OpenVPN client). Sau khi thiết lập tunnel mạng ảo 10.8.0.0/24 bằng file chứng thực, Internet user có thể ping/truy cập trực tiếp Local user (192.168.1.20) và bắt gói trên Internet router để thấy dữ liệu đã bị mã hóa.",
      details: [
        "<strong>Cấu trúc địa chỉ lab:</strong> Private Net dùng <code>192.168.1.0/24</code> (Gateway mặt trong <code>.1</code>, Local user <code>.20</code>); Gateway mặt ngoài <code>203.162.0.1</code> nối qua Internet router tới Internet user <code>203.162.2.15</code>; mạng VPN dùng dải <code>10.8.0.0/24</code>.",
        "<strong>Kiểm chứng đường hầm:</strong> Bắt gói tin tại Internet router chỉ thấy gói OpenVPN (UDP/TCP) giữa <code>203.162.2.15</code> và <code>203.162.0.1</code> mang payload mã hóa, hoàn toàn ẩn địa chỉ nội bộ <code>192.168.1.20</code>."
      ],
      exampleOrTip: "Trong OpenVPN thực hành, mạng ảo cấp cho client thường là một dải riêng như <code>10.8.0.0/24</code> (khác với dải <code>192.168.1.0/24</code> của LAN nội bộ) kèm lệnh đẩy route về LAN.",
      theorySectionId: "c4-vpn-models",
      relatedUids: ["Q-160", "Q-205"]
    },
    {
      num: 37,
      pdfPage: 19,
      img: "slides/ch4/s37.webp",
      title: "Mô hình Net-to-Net VPN (Site-to-Site VPN)",
      summary: "Net-to-Net VPN kết nối nhiều mạng riêng (chi nhánh) nằm phân tán qua hạ tầng Internet công cộng để gộp thành một mạng riêng thống nhất. Khác với Host-to-Net, người dùng ở hai chi nhánh có thể liên lạc trực tiếp bằng địa chỉ IP private mà không cần tự cài phần mềm hay đăng nhập VPN trên từng máy trạm.",
      details: [
        "<strong>Lợi ích kiến trúc:</strong> Các tổ chức nhiều chi nhánh không cần thuê đường truyền riêng (leased line) đắt đỏ mà vẫn chia sẻ được tài nguyên nội bộ giữa các site.",
        "<strong>Trong suốt với người dùng cuối:</strong> Đường hầm IP được duy trì cố định giữa <strong>Gateway #1</strong> và <strong>Gateway #2</strong>; Local client #1 và #2 giao tiếp với nhau như nằm trong cùng một mạng nội bộ."
      ],
      exampleOrTip: "So sánh nhanh: Host-to-Net = 1 máy lẻ đăng nhập qua phần mềm VPN; Net-to-Net = 2 Gateway tự động giữ tunnel nối 2 mạng LAN/chi nhánh, người dùng cuối không cần login VPN.",
      theorySectionId: "c4-vpn-models",
      relatedUids: ["Q-177", "Q-206"]
    },
    {
      num: 38,
      pdfPage: 19,
      img: "slides/ch4/s38.webp",
      title: "Net-to-Net VPN Demo: Định tuyến qua Tunnel & Đóng gói IP-in-IP",
      summary: "Mô tả 8 bước chuyển tiếp gói tin giữa Private Net #1 (192.168.3.0/24) và Private Net #2 (192.168.4.0/24) thông qua đường hầm VPN nối hai địa chỉ mặt ngoài của Gateway #1 (203.162.5.11) và Gateway #2 (205.192.25.12). Để gói tin đi vào đường hầm, bảng định tuyến trên mỗi Gateway phải trỏ tuyến tới mạng bên kia qua giao diện tunnel.",
      details: [
        "<strong>Bảng định tuyến đặc biệt tại hai Gateway:</strong> Gateway #1 trỏ <code>192.168.3.0 → f1 (0.0.0.0)</code> và <code>192.168.4.0 → tunnel (f0)</code>; Gateway #2 trỏ <code>192.168.4.0 → f1 (0.0.0.0)</code> và <code>192.168.3.0 → tunnel (f0)</code>.",
        "<strong>Quá trình đóng gói bởi VPN agent:</strong> Client #1 gửi gói gốc <code>[S: 192.168.3.20 | D: 192.168.4.25]</code> tới Gateway #1; VPN agent bọc gói gốc vào gói IP ngoài <code>[S: 203.162.5.11 | D: 205.192.25.12]</code> đẩy qua Internet. Tại Gateway #2, VPN agent bóc lớp vỏ ngoài và chuyển gói gốc qua cổng <code>f1</code> vào Client #2."
      ],
      exampleOrTip: "Câu hỏi hay thi: Nếu hai văn phòng dùng TRÙNG dải IP nội bộ (vd đều dùng <code>192.168.1.0/24</code>), có ghép Net-to-Net VPN trực tiếp được không? Không thể định tuyến thẳng qua tunnel nếu không NAT/đổi dải vì sẽ xung đột routing!",
      theorySectionId: "c4-vpn-models",
      relatedUids: ["Q-178", "Q-187", "Q-188"]
    },
    {
      num: 39,
      pdfPage: 20,
      img: "slides/ch4/s39.webp",
      title: "Thực hành: Net-to-Net VPN với OpenVPN (tun0 & tracepath)",
      summary: "Bài lab nối Private Network 1 (192.168.1.0/24) và Private Network 2 (192.168.2.0/24) qua đường hầm OpenVPN tạo giao diện ảo tun0 (10.9.0.1). Kết quả tracepath từ 192.168.2.15 tới 192.168.1.20 chỉ hiển thị đúng 3 bước nhảy (Gateway 2 → đầu hầm 10.9.0.1 → đích 192.168.1.20), ẩn hoàn toàn các router Internet ở giữa.",
      details: [
        "<strong>Bảng định tuyến <code>route -n</code> trên Gateway 2 (<code>203.162.1.2</code>):</strong> Xuất hiện tuyến <code>192.168.1.0</code> đi qua Gateway <code>10.9.0.1</code> trên giao diện ảo <strong><code>tun0</code></strong>.",
        "<strong>Kết quả <code>tracepath -n 192.168.1.20</code> từ máy <code>192.168.2.15</code>:</strong> Hop 1 là Gateway 2 (<code>192.168.2.1</code>); Hop 2 nhảy thẳng sang đầu kia đường hầm (<code>10.9.0.1</code>); Hop 3 tới máy đích (<code>192.168.1.20</code>) — không hề lộ địa chỉ <code>203.162.0.2</code> hay Internet router."
      ],
      exampleOrTip: "Câu hỏi xác suất cao: Tại sao <code>tracepath</code> xuyên qua Net-to-Net VPN lại KHÔNG thấy các router Internet ở giữa? Vì toàn bộ gói tin gốc đã bị bọc kín bên trong đường hầm IP từ đầu hầm này tới đầu hầm kia (IP-in-IP/OpenVPN), các router Internet chỉ xử lý TTL của gói tin ngoài.",
      theorySectionId: "c4-vpn-models",
      relatedUids: ["Q-187", "EXT-039"]
    },
    {
      num: 40,
      pdfPage: 20,
      img: "slides/ch4/s40.webp",
      title: "Các công nghệ triển khai VPN (Phân loại theo quản trị & tầng)",
      summary: "VPN không chỉ giới hạn ở đường hầm tầng IP mà có thể triển khai ở nhiều tầng (tầng 1, 2 hoặc 3), chia theo hai mô hình quản trị lớn: Customer Provisioned VPN (khách hàng tự dựng) và Provider Provisioned VPN — PPVPN (nhà cung cấp dịch vụ dựng). Sơ đồ cây phân loại liệt kê đầy đủ các giao thức tiêu biểu cho từng nhánh.",
      details: [
        "<strong>Customer Provisioned VPNs:</strong> Phía khách hàng tự thiết lập &amp; vận hành: <em>Site-to-Site</em> (<code>IPsec</code>, <code>GRE</code>, <code>IP-in-IP</code>) và <em>Remote Access — Voluntary Tunnel / Client-Initiated</em> (<code>PPTP</code>, <code>L2TPv2/v3</code>, <code>IPsec</code>, <code>SSL/TLS</code>).",
        "<strong>Provider Provisioned VPNs (PPVPNs):</strong> Phía nhà cung cấp vận hành: <em>Remote Access — Compulsory Tunnel / NAS-Initiated</em> (<code>L2F</code>, <code>PPTP</code>, <code>L2TPv2/v3</code>) và <em>Site-to-Site</em> chia làm 3 tầng: <strong>L1VPN</strong> (<code>GMPLS</code>), <strong>L2VPN</strong> (P2P/VPWS như <code>L2TPv3</code>, <code>AToM</code>; M2M như <code>VPLS</code>, <code>IPLS</code>, <code>802.1Q Q-in-Q</code>) và <strong>L3VPN</strong> (PE-based: <code>BGP/MPLS</code>, <code>VR Based</code>; CE-based: <code>IPsec</code>, <code>GRE</code>, <code>IP-in-IP</code>)."
      ],
      exampleOrTip: "Lưu ý bẫy phân biệt: Ở nhánh Remote Access, <strong>Voluntary Tunnel</strong> (Client tự khởi tạo) dùng được cho cả Customer và Provider, còn <strong>Compulsory Tunnel</strong> (NAS khởi tạo, dùng L2F/PPTP/L2TP) chỉ nằm ở nhánh Provider Provisioned.",
      theorySectionId: "c4-vpn-arch",
      relatedUids: ["Q-161", "Q-169", "Q-170"]
    },
    {
      num: 41,
      pdfPage: 21,
      img: "slides/ch4/s41.webp",
      title: "Triển khai VPN phía nhà cung cấp (PPVPN: C, CE, PE, P)",
      summary: "Trong mô hình Provider Provisioned VPN (PPVPN), nhà cung cấp dịch vụ xây dựng sẵn một hạ tầng VPN backbone dựa trên nền Internet rồi bán dịch vụ kết nối cho các doanh nghiệp phân tán. Mạng riêng của doanh nghiệp kết nối vào VPN backbone thông qua cặp thiết bị biên chuẩn là CE (Customer Edge) và PE (Provider Edge).",
      details: [
        "<strong>4 thành phần thiết bị chuẩn trên sơ đồ PPVPN:</strong> (1) <strong>C (Customer device)</strong>: thiết bị nằm sâu trong site mạng khách hàng; (2) <strong>CE (Customer Edge device)</strong>: thiết bị biên của khách hàng; (3) <strong>PE (Provider Edge device)</strong>: thiết bị biên của nhà cung cấp nối trực tiếp với CE; (4) <strong>P (Provider device)</strong>: router lõi trong VPN backbone của nhà cung cấp.",
        "<strong>Lợi thế triển khai:</strong> Doanh nghiệp không cần tự quản trị phức tạp các tunnel điểm-điểm giữa từng chi nhánh mà ủy thác hạ tầng đường trục VPN cho nhà cung cấp dịch vụ."
      ],
      exampleOrTip: "Nhớ thứ tự 4 thiết bị từ trong mạng khách hàng đi vào lõi nhà mạng: <strong>C → CE → PE → P</strong> (đây là kiến trúc nền tảng cho BGP/MPLS L3VPN ở Chương 7).",
      theorySectionId: "c4-vpn-arch",
      relatedUids: ["Q-170", "EXT-037"]
    }
  ]
});

// =========================================================================
// CHƯƠNG 5: DỊCH VỤ IP CƠ BẢN, FIREWALL & IDS/IPS (20 SLIDES)
// =========================================================================
window.SLIDES_CHAPTERS.push({
  chapter: 5,
  title: "Chương 5: Dịch vụ IP cơ bản, Firewall & IDS/IPS",
  shortTitle: "Ch.5 Services & FW",
  pdfFile: "../IT5651 handout_Chương 5_Kết nối dịch vụ mạng riêng & Internet.pdf",
  slides: [
    {
      num: 1,
      pdfPage: 1,
      img: "slides/ch5/s01.webp",
      title: "Kết nối dịch vụ mạng riêng với Internet",
      summary: "Slide mở đầu Chương 5 về chủ đề đưa các dịch vụ IP cơ bản trong mạng riêng (DNS, Email, Web, FTP) kết nối với Internet và thiết lập các lớp phòng thủ bảo vệ mạng nội bộ (phân vùng an toàn, Firewall, IDS/IPS).",
      details: [
        "<strong>Hai trụ cột của chương:</strong> (1) Kết nối và quy hoạch các dịch vụ tầng ứng dụng (DNS, Email, FTP, Public server); (2) Bảo đảm an toàn thông tin cho mạng nội bộ bằng kiến trúc vùng an toàn, tường lửa và phát hiện/chống xâm nhập.",
        "<strong>Mục tiêu thực tế:</strong> Giúp mạng doanh nghiệp vừa cung cấp được dịch vụ ra Internet vừa bảo vệ chặt chẽ máy trạm nội bộ trước các mối đe dọa từ bên ngoài và bên trong."
      ],
      exampleOrTip: "",
      theorySectionId: "c5-dns",
      relatedUids: []
    },
    {
      num: 2,
      pdfPage: 1,
      img: "slides/ch5/s02.webp",
      title: "Nội dung Chương 5",
      summary: "Liệt kê 4 chủ đề chính trong phần kết nối dịch vụ cơ bản giữa Private Network và Internet, từ tầng giao vận, quy hoạch vùng máy chủ đến từng dịch vụ cụ thể.",
      details: [
        "<strong>Kiến trúc dịch vụ:</strong> Kết nối tầng giao vận &amp; các dịch vụ, Quy hoạch public server trong mạng private và Quy hoạch vùng máy chủ trong mạng riêng.",
        "<strong>Các dịch vụ IP cơ bản:</strong> DNS, Mail (SMTP/POP/IMAP) và FTP."
      ],
      exampleOrTip: "",
      theorySectionId: "c5-dns",
      relatedUids: []
    },
    {
      num: 3,
      pdfPage: 2,
      img: "slides/ch5/s03.webp",
      title: "Dịch vụ IP cơ bản & Giao thức tầng giao vận",
      summary: "Bảng tổng hợp ánh xạ giữa các dịch vụ mạng phổ biến với giao thức tầng ứng dụng và giao thức tầng giao vận (TCP hoặc UDP). Các dịch vụ cần độ tin cậy toàn vẹn dữ liệu như Email (SMTP), Telnet, Web (HTTP), truyền file (FTP) dùng TCP, trong khi DNS và điện thoại Internet thường dùng UDP để giảm độ trễ.",
      details: [
        "<strong>Nhóm dùng TCP:</strong> E-mail (<code>SMTP</code>), Remote terminal access (<code>Telnet</code>), Web (<code>HTTP</code>), File transfer (<code>FTP</code>).",
        "<strong>Nhóm dùng UDP / Linh hoạt:</strong> Domain name (<code>DNS</code> dùng <code>UDP</code> cho truy vấn thông thường), Internet telephony (thường dùng <code>UDP</code>), Streaming multimedia (giao thức riêng, dùng <code>TCP hoặc UDP</code>)."
      ],
      exampleOrTip: "Lưu ý thi trắc nghiệm: Theo bảng slide 3, DNS được liệt kê chạy trên <strong>UDP</strong> (mặc dù trong thực tế DNS cũng dùng TCP port 53 cho zone transfer hoặc gói lớn &gt; 512B).",
      theorySectionId: "c5-dns",
      relatedUids: ["Q-213", "EXT-049"]
    },
    {
      num: 4,
      pdfPage: 2,
      img: "slides/ch5/s04.webp",
      title: "Nhắc lại các khái niệm dịch vụ DNS",
      summary: "Tên miền là định danh thân thiện ở tầng ứng dụng cho các nút mạng trên Internet, được quản lý tập trung toàn cầu bởi ICANN và tại Việt Nam bởi VNNIC. Vì máy tính chỉ giao tiếp qua địa chỉ IP ở tầng mạng, hệ thống DNS (Domain Name System) đóng vai trò phân giải tên miền sang địa chỉ IP tương ứng.",
      details: [
        "<strong>Quản lý tập trung tên miền:</strong> Ở quy mô quốc tế là <strong>ICANN</strong>; tại Việt Nam là <strong>VNNIC</strong> (Trung tâm Internet Việt Nam).",
        "<strong>Bài toán phân giải:</strong> Con người dễ nhớ tên miền (vd <code>soict.hust.edu.vn</code>) nhưng bộ định tuyến và stack mạng truyền gói tin bằng địa chỉ IP → cần mạng lưới máy chủ DNS thực hiện tra cứu ánh xạ."
      ],
      exampleOrTip: "Liên hệ giữa các chương: VNNIC vừa quản lý phân bổ tài nguyên IP tại Việt Nam (Chương 4) vừa quản lý tên miền quốc gia <code>.vn</code> (Chương 5).",
      theorySectionId: "c5-dns",
      relatedUids: ["Q-214"]
    },
    {
      num: 5,
      pdfPage: 3,
      img: "slides/ch5/s05.webp",
      title: "Không gian tên miền (Domain Name Space)",
      summary: "Không gian tên miền được tổ chức theo kiến trúc hình cây bắt đầu từ nút gốc (Root) và phân chia thành các vùng thẩm quyền (zone) do từng name server quản lý. Mỗi nút lưu tập hợp các bản ghi tài nguyên (Resource Records) như SOA, NS, A, ngoài ra hiện nay xuất hiện nhiều tên miền cấp cao mới như .ai, .me.",
      details: [
        "<strong>Cây &amp; Zone (RFC 1034 Sec 4.2):</strong> Bắt đầu từ Root, cây tên miền được chia thành các <em>zone of authority</em> quản lý bởi một name server. Một zone có thể <em>ủy quyền (zone delegation)</em> phần cây con (subzone) cho name server khác bằng bản ghi <code>NS</code>.",
        "<strong>Các bản ghi DNS tiêu biểu:</strong> <strong>SOA</strong> (Start of Authority — khởi đầu thẩm quyền zone, chứa thông số đồng bộ primary/secondary), <strong>NS</strong> (Name Server — chỉ định máy chủ tên miền), <strong>A</strong> (ánh xạ tên miền → IPv4), cùng các bản ghi hay gặp trong câu hỏi như <code>CNAME</code> (alias), <code>MX</code> (mail server), <code>PTR</code> (reverse DNS).",
        "<strong>Tên miền cấp cao (TLD) mới:</strong> Ví dụ trong slide gồm <code>daotao.ai</code>, <code>zalo.me</code>."
      ],
      exampleOrTip: "Bộ 4 từ khóa bản ghi DNS cực hay ra thi: <code>A</code> (tên → IP), <code>PTR</code> (Reverse DNS: IP → tên), <code>CNAME</code> (alias), <code>MX</code> (Mail server), <code>NS</code> (khai báo tại TLD/ủy quyền zone), <code>SOA</code> (chứa thông số refresh/retry cho secondary DNS).",
      theorySectionId: "c5-dns",
      relatedUids: ["Q-208", "Q-209", "Q-217"]
    },
    {
      num: 6,
      pdfPage: 3,
      img: "slides/ch5/s06.webp",
      title: "Internet DNS servers & Private DNS server (Forward & Delegation)",
      summary: "Khi mạng nội bộ triển khai Private DNS server để quản lý tên miền riêng, server này tương tác với hệ thống DNS công cộng theo hai chiều: Forward (chuyển tiếp truy vấn tên miền Internet ra ngoài lên cấp trên) và Delegation (xin cấp trên ủy quyền quản lý subzone nội bộ). Giữa Private DNS server và DNS server cấp trên bắt buộc phải có cơ chế xác thực.",
      details: [
        "<strong>Chuyển tiếp (Forward):</strong> Private DNS server khai báo <code>forward</code> để đẩy các truy vấn tên miền Internet (mà nó không lưu dữ liệu) lên DNS server cấp trên phân giải hộ.",
        "<strong>Ủy quyền (Delegation):</strong> DNS server cấp trên ủy quyền xử lý một zone riêng (subzone của tổ chức) về cho Private DNS server nội bộ chịu trách nhiệm.",
        "<strong>An toàn kết nối:</strong> Cần cơ chế xác thực giữa Private DNS server với server cấp trên trực tiếp để tránh giả mạo dữ liệu vùng (zone poisoning/spoofing)."
      ],
      exampleOrTip: "Bẫy thi hay hỏi: Để ép nhân viên trong mạng riêng PHẢI dùng Private DNS server nội bộ (không tự đổi sang <code>8.8.8.8</code>), admin dùng <strong>Firewall chặn gói tin UDP/TCP port 53</strong> từ vùng nội bộ ra ngoài (chỉ cho phép chính Private DNS server gửi ra).",
      theorySectionId: "c5-dns",
      relatedUids: ["Q-207", "Q-211", "EXT-041"]
    },
    {
      num: 7,
      pdfPage: 4,
      img: "slides/ch5/s07.webp",
      title: "Dịch vụ thư điện tử (Email: MUA, MTA, SMTP, POP/IMAP)",
      summary: "Kiến trúc Email gồm hai thành phần chính là MUA (Mail User Agent — phần mềm người dùng như Outlook, Thunderbird) và MTA (Mail Transfer Agent — máy chủ chứa Mailbox và Message Queue như Sendmail, MS Exchange). Giao thức SMTP dùng để gửi và chuyển thư giữa MUA–MTA và giữa các MTA, còn POP hoặc IMAP dùng để MUA tải thư về đọc.",
      details: [
        "<strong>Vai trò các thành phần:</strong> <strong>MUA</strong> soạn/gửi thư lên server và lấy thư về đọc; <strong>MTA</strong> quản lý hộp thư đến (<code>Mailbox</code>) và hàng đợi gửi thư đi (<code>Message queue</code>).",
        "<strong>Luồng giao thức chuẩn:</strong> MUA gửi → (<code>SMTP</code>) → MTA gửi → (<code>SMTP</code>) → MTA nhận → (<code>POP</code> hoặc <code>IMAP</code>) → MUA nhận.",
        "<strong>Phân biệt chức năng:</strong> <strong>SMTP</strong> chuyên dùng đẩy/chuyển thư (push, cổng truyền thống 25); <strong>POP / IMAP</strong> chuyên dùng kéo/nhận thư từ Mailbox về máy khách."
      ],
      exampleOrTip: "Câu bẫy kinh điển: Chặn cổng <code>25</code> trên firewall có chặn được người dùng truy cập Gmail trên trình duyệt không? <strong>KHÔNG</strong>, vì webmail chạy qua HTTP/HTTPS (cổng 80/443)!",
      theorySectionId: "c5-email",
      relatedUids: ["Q-213", "Q-215", "EXT-049"]
    },
    {
      num: 8,
      pdfPage: 4,
      img: "slides/ch5/s08.webp",
      title: "Dịch vụ truyền file: FTP (Out-of-band, Port 20 & 21)",
      summary: "FTP (File Transfer Protocol) hoạt động theo mô hình Client–Server trên giao thức TCP với cơ chế điều khiển ngoài băng (Out-of-band), sử dụng hai kết nối TCP tách biệt: cổng 21 cho lệnh điều khiển và cổng 20 cho truyền dữ liệu file. Người dùng cần đăng nhập trước khi truyền file (hoặc dùng tài khoản công khai anonymous nếu server hỗ trợ).",
      details: [
        "<strong>Cơ chế Out-of-band:</strong> Kênh điều khiển (<code>TCP port 21</code>) chỉ mang lệnh FTP và thông tin xác thực; dữ liệu file thực tế truyền trên kênh dữ liệu tách biệt (<code>TCP port 20</code>).",
        "<strong>Xác thực:</strong> Phải đăng nhập username/password hợp lệ trước khi tải lên/tải xuống; một số server mở truy cập công khai với tên đăng nhập <code>anonymous</code>.",
        "<strong>Lưu ý xung đột NAT (liên kết Chương 4):</strong> Vì FTP chế độ Active gửi thông tin IP/Port mở kênh dữ liệu nằm trong phần payload gói lệnh port 21 và server chủ động kết nối ngược về client, nên chạy FTP qua NAT Gateway hay bị lỗi trừ khi chuyển sang Passive mode hoặc có FTP ALG."
      ],
      exampleOrTip: "Nhớ chính xác chức năng 2 cổng FTP: <code>Port 21</code> = Control (lệnh), <code>Port 20</code> = Data (dữ liệu); và hiểu vì sao NAT/Firewall dễ làm hỏng FTP Active mode.",
      theorySectionId: "c5-ftp",
      relatedUids: ["Q-216", "Q-218", "EXT-048"]
    },
    {
      num: 9,
      pdfPage: 5,
      img: "slides/ch5/s09.webp",
      title: "Quy hoạch Public Server trong mạng Private (Server Zone)",
      summary: "Các máy chủ nội bộ cần cung cấp dịch vụ ra bên ngoài (Web, Mail, DNS) được tách riêng vào một vùng gọi là Server Zone (DMZ) nhằm cô lập khỏi vùng làm việc của nhân viên (Private working zone). Tại đây cần kiểm soát rạch ròi 2 luồng truy nhập: từ Internet vào Server Zone (không tin cậy) và từ Private Zone ra.",
      details: [
        "<strong>Tách biệt 2 vùng nội bộ:</strong> <strong>Server zone</strong> chứa máy chủ phục vụ cả nhân viên nội bộ lẫn khách bên ngoài; <strong>Private (working) zone</strong> chứa máy trạm nhân viên cần bảo vệ tối đa.",
        "<strong>Phân loại mức độ tin cậy luồng truy nhập:</strong> Truy nhập vào Private servers gồm 3 nguồn: từ người dùng nội bộ (an toàn), từ các server trên Internet (tin cậy theo giao thức) và từ Internet users (<strong>không an toàn, không tin cậy</strong>)."
      ],
      exampleOrTip: "Mục đích sống còn của việc tách Server Zone (DMZ): Nếu hacker chiếm quyền Web server từ Internet, chúng vẫn bị tường lửa chặn lại, không thể nhảy thẳng vào máy tính kế toán/nhân sự ở Working Zone.",
      theorySectionId: "c5-firewall",
      relatedUids: ["Q-223"]
    },
    {
      num: 10,
      pdfPage: 5,
      img: "slides/ch5/s10.webp",
      title: "Đảm bảo an toàn mạng nội bộ",
      summary: "Slide chuyển mục giới thiệu mô hình phòng thủ chiều sâu gồm 3 lớp bảo vệ mạng nội bộ: quy hoạch các vùng an toàn, triển khai tường lửa (Firewall) kiểm soát lưu lượng giữa các vùng và hệ thống phát hiện/chống xâm nhập (IDS/IPS).",
      details: [
        "<strong>3 lớp phòng thủ chuẩn:</strong> (1) Quy hoạch vùng an toàn (Zone); (2) Tường lửa (Firewall); (3) Hệ thống phát hiện &amp; chống xâm nhập (IDS, IPS).",
        "<strong>Nguyên tắc phối hợp:</strong> Phân vùng cô lập rủi ro theo nhóm thiết bị, dùng Firewall lọc lưu lượng ở ranh giới các vùng và dùng IDS/IPS giám sát sâu hành vi tấn công."
      ],
      exampleOrTip: "",
      theorySectionId: "c5-firewall",
      relatedUids: []
    },
    {
      num: 11,
      pdfPage: 6,
      img: "slides/ch5/s11.webp",
      title: "Quy hoạch 4 vùng an toàn mạng nội bộ (Green, Orange, Blue, Red)",
      summary: "Mạng doanh nghiệp được phân nhóm thành 4 vùng màu dựa trên mức độ rủi ro bảo mật tương đồng để áp dụng chính sách kiểm soát tập trung: Green (Intranet tin cậy), Orange (DMZ đặt server), Blue (Wi-Fi tin cậy thấp) và Red (Internet công cộng không tin cậy).",
      details: [
        "<strong>Green (Intranet zone):</strong> Các máy trạm làm việc <strong>tin cậy</strong> kết nối có dây, được admin kiểm soát tối đa (cài đặt phần mềm, diệt virus, quyền ra/vào mạng).",
        "<strong>Orange (DMZ zone):</strong> Vùng tranh chấp trung lập giữa private và public, nơi đặt các máy chủ dịch vụ (Web, Mail, DNS) vừa mở cho bên ngoài truy nhập vừa cần được bảo vệ.",
        "<strong>Blue (Wifi zone):</strong> Vùng mạng không dây (Wifi users), mức <strong>tin cậy thấp</strong> vì không kiểm soát chặt được kết nối vật lý (ai mang thiết bị vào cũng có thể bắt sóng).",
        "<strong>Red (Public / Internet):</strong> Vùng công cộng hoàn toàn <strong>không tin cậy</strong>, bao gồm Internet users và Remote users."
      ],
      exampleOrTip: "Câu hay hỏi: Tại sao vùng Wi-Fi (<strong>Blue</strong>) lại xếp vào mức tin cậy thấp? Vì sóng vô tuyến khó kiểm soát truy nhập vật lý như cáp mạng LAN trong vùng Green!",
      theorySectionId: "c5-firewall",
      relatedUids: ["Q-223", "EXT-042", "EXT-050"]
    },
    {
      num: 12,
      pdfPage: 6,
      img: "slides/ch5/s12.webp",
      title: "Tường lửa (Firewall): Vị trí đặt & Nguyên tắc hoạt động",
      summary: "Tường lửa được đặt tại các điểm nút kiểm soát giao thông giữa các vùng an toàn (đặc biệt bảo vệ ranh giới giữa vùng Green với Red và với DMZ). Hoạt động cốt lõi của tường lửa là đối chiếu gói tin theo tập luật Cho phép (Grant) hoặc Cấm (Deny) theo chiến lược mặc định cấm hoặc mặc định cho phép.",
      details: [
        "<strong>Vị trí đặt chiến lược:</strong> Phía ngoài Gateway (giữa Red/Internet và hệ thống nội bộ) và giữa vùng Green với vùng DMZ (Orange) — bảo vệ tối đa cho vùng Green.",
        "<strong>2 chiến lược lập luật:</strong> (1) <strong>Mặc định cấm + các luật cho phép</strong> (Default Deny / Whitelist — an toàn hơn); (2) <strong>Mặc định cho phép + các luật cấm</strong> (Default Allow / Blacklist)."
      ],
      exampleOrTip: "Trong quản trị an toàn mạng chuẩn (như bảng ma trận ở slide 14), triết lý mặc định luôn là <strong>Default Deny (Closed)</strong> với các vùng kém tin cậy (Red, Blue, Orange) và chỉ mở lỗ cụ thể khi cần thiết.",
      theorySectionId: "c5-firewall",
      relatedUids: ["Q-221", "EXT-050"]
    },
    {
      num: 13,
      pdfPage: 7,
      img: "slides/ch5/s13.webp",
      title: "4 Loại tường lửa (Packet Filtering, Stateful, Guard, Personal)",
      summary: "Phân loại 4 kiểu tường lửa từ mức cơ bản đến chuyên sâu: Packet Filtering Gateway (lọc theo header, nhanh nhưng không xem payload), Stateful Inspection (theo dõi trạng thái/ngữ cảnh dòng để chống quét cổng), Guard/Application Proxy (kiểm soát sâu tầng ứng dụng) và Personal Firewall (chạy trên máy trạm).",
      details: [
        "<strong>1. Packet Filtering Gateway:</strong> Phổ biến và đơn giản nhất; lọc dựa trên trường header (IP nguồn/đích, giao thức, port). Không đọc payload để giữ hiệu năng → dễ bị lạm dụng giao thức (chứa mã độc hoặc tunnel qua port mở).",
        "<strong>2. Stateful Inspection Firewall:</strong> Theo dõi <strong>trạng thái (state) và ngữ cảnh (context)</strong> của cả luồng kết nối; đếm tần suất và chuỗi kết nối từ một IP → giải quyết bài toán <strong>chống quét cổng (port scan / trinh sát)</strong>.",
        "<strong>3. Application Proxy Firewall (Guard):</strong> Đóng vai trò proxy trung gian ở tầng ứng dụng (nhận gói → phân tích nội dung → dựng gói mới gửi đi → nhận kết quả → tạo gói mới trả về), loại bỏ hầu hết rủi ro (vd: Great Firewall of China).",
        "<strong>4. Personal Firewall:</strong> Phần mềm tường lửa cài trực tiếp trên từng máy trạm (thường tích hợp sẵn trong hệ điều hành)."
      ],
      exampleOrTip: "Rất hay ra thi: Packet Filtering Firewall là loại hoạt động ở tầng mạng (khả năng bảo vệ kém hơn Guard/Stateful); Stateful Firewall nổi bật ở khả năng <strong>chống quét cổng</strong> nhờ ghi nhớ trạng thái dòng.",
      theorySectionId: "c5-firewall",
      relatedUids: ["Q-221", "Q-222", "EXT-044"]
    },
    {
      num: 14,
      pdfPage: 7,
      img: "slides/ch5/s14.webp",
      title: "Ma trận 16 luật Firewall giữa 4 vùng (Red, Orange, Blue, Green)",
      summary: "Slide cung cấp ma trận chuẩn 16 chiều lưu lượng giữa 4 vùng an toàn và Firewall (dựa trên mô hình IPFire). Quy tắc tổng quát là vùng Green được mở (Open) đi tới mọi nơi, trong khi mọi chiều từ Red, Blue đi vào hoặc từ Orange quay vào nội bộ đều mặc định bị đóng (Closed) và phải đi qua cơ chế mở có kiểm soát.",
      details: [
        "<strong>Chiều xuất phát từ Green (4 chiều):</strong> <code>Green → Firewall</code>, <code>Green → Red</code>, <code>Green → Orange</code>, <code>Green → Blue</code> đều mặc định là <strong>Open</strong>.",
        "<strong>Chiều xuất phát từ Orange / DMZ (4 chiều):</strong> <code>Orange → Red</code> là <strong>Open</strong>; <code>Orange → Firewall</code> là <code>Closed, No DNS nor DHCP for Orange</code>; <code>Orange → Blue</code> và <code>Orange → Green</code> là <code>Closed, use DMZ pinholes</code>.",
        "<strong>Chiều xuất phát từ Red (4 chiều):</strong> Đều <strong>Closed</strong> — vào <code>Firewall</code> dùng <em>external access</em>; vào <code>Orange</code> dùng <em>port forwarding</em>; vào <code>Blue/Green</code> dùng <em>port forwarding or VPN</em>.",
        "<strong>Chiều xuất phát từ Blue (4 chiều):</strong> <code>Blue → Firewall</code>, <code>Blue → Red</code>, <code>Blue → Orange</code> là <code>Closed, no access for Blue</code>; riêng <code>Blue → Green</code> là <code>Closed, use DMZ pinholes or VPN</code>."
      ],
      exampleOrTip: "Mẹo thuộc lòng 16 ô trong 10 giây: Chỉ có <strong>5 ô Open</strong> (4 ô từ Green đi + ô <code>Orange → Red</code>), toàn bộ <strong>11 ô còn lại đều Closed</strong>! Đặc biệt nhớ cụm từ <code>No DNS nor DHCP</code> cho <code>Orange → Firewall</code> và <code>DMZ pinholes</code> cho <code>Orange → Green/Blue</code>.",
      theorySectionId: "c5-firewall",
      relatedUids: ["Q-224", "Q-225", "EXT-043"]
    },
    {
      num: 15,
      pdfPage: 8,
      img: "slides/ch5/s15.webp",
      title: "Hệ thống phát hiện & chống xâm nhập (IDS / IPS)",
      summary: "Tường lửa truyền thống không thể ngăn triệt để các tấn công ẩn bên trong cổng dịch vụ hợp lệ hoặc xuất phát từ chính các máy trạm nội bộ (vùng Blue, Green). IDS giám sát phát hiện và cảnh báo hành vi khả nghi (như máy báo khói), còn IPS (IDS phản ứng nhanh) bổ sung khả năng tự động ngăn chặn và cách ly tức thì.",
      details: [
        "<strong>Hạn chế của Firewall:</strong> Gây cảm giác an toàn giả tạo nhưng bất lực trước tấn công nội bộ (vùng Blue/Green nhiễm độc) hoặc tấn công tầng ứng dụng đi qua cổng cho phép.",
        "<strong>Phân biệt IDS và IPS:</strong> <strong>IDS (Detection)</strong> chỉ theo dõi và phát hiện dấu hiệu/hành vi bất thường (không tự xử lý ngăn chặn); <strong>IPS (Protection)</strong> nâng cấp từ IDS bằng cơ chế phản ứng nhanh tự động chặn luồng tấn công và cô lập thiết bị nhiễm độc."
      ],
      exampleOrTip: "Ví von kinh điển trong slide: IDS giống như <strong>hệ thống báo khói</strong> trong tòa nhà (chỉ kêu còi báo động), còn IPS vừa báo vừa tự động phun nước dập lửa (Protection).",
      theorySectionId: "c5-ids-ips",
      relatedUids: ["EXT-045", "EXT-050"]
    },
    {
      num: 16,
      pdfPage: 8,
      img: "slides/ch5/s16.webp",
      title: "Kiến trúc hệ thống IDS (5 thành phần & 2 cơ chế)",
      summary: "Sơ đồ kiến trúc IDS gồm 5 khối phối hợp khép kín: Data gathering (sensors) thu thập dữ liệu thô, Detector (ID Engine) phân tích đối chiếu với Knowledge base và Configuration để phát hiện xâm nhập và xuất cảnh báo cho Response Component hành động. Hai cơ chế phát hiện cốt lõi là Signature-based và Anomaly-based.",
      details: [
        "<strong>Luồng dữ liệu qua 5 khối:</strong> <code>Information Source</code> → (Raw data) → <strong>Data gathering (sensors)</strong> → (Events) → <strong>Detector – ID Engine</strong> (nhận dữ liệu từ <strong>Knowledge base</strong> và trạng thái <strong>Configuration</strong>) → (Alarms) → <strong>Response Component</strong> → (Actions tác động ngược lại hệ thống).",
        "<strong>2 cơ chế phát hiện:</strong> <strong>Signature-based</strong> (dựa trên tập dấu hiệu nhận biết đã biết trước) và <strong>Abnormal/Anomaly-based</strong> (dựa trên phát hiện hành vi bất thường)."
      ],
      exampleOrTip: "Nắm chắc tên và vai trò của 2 cơ sở phụ trợ cho ID Engine: <strong>Knowledge base</strong> (kho tri thức/luật nhận diện) và <strong>Configuration</strong> (cấu hình thay đổi theo System State).",
      theorySectionId: "c5-ids-ips",
      relatedUids: ["EXT-045"]
    },
    {
      num: 17,
      pdfPage: 9,
      img: "slides/ch5/s17.webp",
      title: "Phân loại IDS theo 5 tiêu chí",
      summary: "Hệ thống IDS được phân loại theo 5 khía cạnh kỹ thuật: nguồn thu thập thông tin (Information source), chiến lược phân tích (Analysis strategy), thời gian xử lý (Time aspects), kiến trúc triển khai (Architecture) và cơ chế phản ứng (Response).",
      details: [
        "<strong>1. Information source:</strong> Host-based (HIDS), Network-based (NIDS), Application Logs, Wireless networks, Sensor Alerts.",
        "<strong>2. Analysis strategy:</strong> <em>Anomaly Detection</em> (phát hiện bất thường) và <em>Misuse Detection</em> (phát hiện lạm dụng theo dấu hiệu).",
        "<strong>3. Time Aspects &amp; 4. Architecture:</strong> Thời gian gồm <em>Real-time</em> và <em>Off-line</em>; Kiến trúc gồm <em>Centralized</em> (tập trung) và <em>Distributed &amp; heterogeneous</em> (phân tán không đồng nhất).",
        "<strong>5. Response:</strong> <em>Passive reaction</em> (phản ứng bị động — ghi log/cảnh báo) và <em>Active response</em> (phản ứng chủ động — chặn kết nối như IPS)."
      ],
      exampleOrTip: "Lưu ý cặp thuật ngữ đồng nghĩa: <em>Misuse Detection</em> tương ứng với <em>Signature-based</em>, còn <em>Active response</em> chính là cơ chế hoạt động của <strong>IPS</strong>.",
      theorySectionId: "c5-ids-ips",
      relatedUids: ["EXT-045", "EXT-047"]
    },
    {
      num: 18,
      pdfPage: 9,
      img: "slides/ch5/s18.webp",
      title: "IDS dựa trên dấu hiệu nhận biết (Signature-based & Luật Snort)",
      summary: "Signature-based IDS phát hiện tấn công bằng cách so khớp gói tin với các luật mô tả dấu hiệu cố định ở phần header (cờ SYN, số cổng) hoặc phần nội dung (payload). Vì việc viết luật khai thác lỗ hổng phức tạp, các hệ thống như Snort dựa vào các bộ luật do cộng đồng chia sẻ.",
      details: [
        "<strong>Luật bắt theo header (<code>sid:10000</code>):</strong> <code>alert tcp $EXTERNAL_NET any -&gt; $HOME_NET 22 (msg:\"incoming SSH connection!\"; flags:S; sid:10000;)</code> — phát hiện gói TCP có cờ SYN (<code>flags:S</code>) từ ngoài gọi vào cổng 22 (SSH).",
        "<strong>Luật bắt theo nội dung payload (<code>sid:10003</code>):</strong> <code>alert tcp $HOME_NET any -&gt; $EXTERNAL_NET 80 (msg:\"terrorism contact!\"; content:\"terrorism\"; nocase; sid:10003;)</code> — phát hiện máy trong mạng gửi nội dung chứa chuỗi \"terrorism\" (không phân biệt hoa thường <code>nocase</code>) ra cổng HTTP 80.",
        "<strong>Luật cộng đồng phát hiện tràn bộ đệm SSH CRC32 (<code>sid:1325</code>):</strong> Kết hợp kiểm tra luồng <code>flow:to_server,established</code>, chuỗi byte hex <code>|00 00 ...|</code> và chính sách <code>max-detect-ips drop</code> gắn với các mã lỗ hổng CVE."
      ],
      exampleOrTip: "Kỹ năng đọc nhanh luật Snort khi đi thi: chú ý hướng mũi tên <code>$HOME_NET -&gt; $EXTERNAL_NET</code> (chiều đi ra) hay ngược lại, cổng đích (<code>22</code>, <code>80</code>), và từ khóa <code>flags:S</code> (header) vs <code>content:\"...\"</code> (payload).",
      theorySectionId: "c5-ids-ips",
      relatedUids: ["EXT-046"]
    },
    {
      num: 19,
      pdfPage: 10,
      img: "slides/ch5/s19.webp",
      title: "IDS dựa trên hành vi bất thường (Anomaly-based)",
      summary: "Signature-based IDS chỉ bắt được các mẫu tấn công đã biết và có dấu hiệu cố định, hoàn toàn bó tay trước tấn công mới (Zero-day) hoặc tấn công biến đổi mẫu. Anomaly-based IDS khắc phục điều này bằng cách xây dựng mô hình thống kê trạng thái bình thường và báo động khi các chỉ số tài nguyên như DISK I/O, CPU, NET I/O lệch khỏi ngưỡng chuẩn.",
      details: [
        "<strong>Hạn chế của Signature-based:</strong> Bị động trước các kiểu tấn công mới chưa có luật hoặc kỹ thuật làm nhiễu/thay đổi dấu hiệu gói tin.",
        "<strong>Cơ chế của Anomaly-based &amp; Sơ đồ tác động:</strong> So sánh dữ liệu sensor thực tế với mô hình thống kê bình thường. Sơ đồ chỉ ra một cuộc xâm nhập (<code>INTRUSION</code>) tác động đồng thời lên cả 3 chỉ số <strong>DISK I/O</strong>, <strong>CPU</strong> và <strong>NET I/O</strong>, tương tự nhưng khác mẫu phân bố so với các tác vụ hợp lệ (nhiều người dùng, phân mảnh ổ đĩa, chạy job nặng)."
      ],
      exampleOrTip: "Câu hỏi so sánh hay gặp: Muốn phát hiện tấn công mới chưa từng có trong cơ sở dữ liệu mẫu (Zero-day) phải dùng <strong>Anomaly-based IDS</strong> (đổi lại dễ có cảnh báo giả — false positive hơn Signature-based).",
      theorySectionId: "c5-ids-ips",
      relatedUids: ["EXT-047"]
    },
    {
      num: 20,
      pdfPage: 10,
      img: "slides/ch5/s20.webp",
      title: "Tham khảo thực hành IDS/IPS (Snort & IPFire)",
      summary: "Slide kết thúc Chương 5 cung cấp hai bài hướng dẫn thực hành trọng tâm trên hệ thống lab: triển khai Snort làm hệ thống phát hiện xâm nhập (IDS) dựa trên dấu hiệu nhận biết, và tích hợp Snort với tường lửa IPFire để vận hành hệ thống phòng chống xâm nhập chủ động (IPS).",
      details: [
        "<strong>Thực hành IDS với Snort:</strong> Cài đặt Snort lắng nghe lưu lượng mạng, viết và kiểm thử các luật <code>alert</code> theo header/content.",
        "<strong>Thực hành IPS với Snort + IPFire:</strong> Kết hợp bộ lọc vùng của IPFire (4 vùng Green/Orange/Blue/Red) cùng bộ máy phân tích của Snort để tự động chặn (<code>drop</code>) các gói tin vi phạm."
      ],
      exampleOrTip: "Liên hệ câu hỏi chẩn đoán sự cố thực tế (như laptop kết nối Wi-Fi nhưng không mở được web): kiểm tra tuần tự từ IP/DHCP, Gateway, DNS cho tới luật Firewall/Proxy chặn truy cập.",
      theorySectionId: "c5-ids-ips",
      relatedUids: ["Q-172", "EXT-046"]
    }
  ]
});

window.SLIDES_CHAPTERS = window.SLIDES_CHAPTERS || [];

window.SLIDES_CHAPTERS.push({
  chapter: 6,
  title: "Chương 6: IP Multicast, IGMP & Định tuyến PIM",
  shortTitle: "Ch.6 Multicast",
  pdfFile: "../IT5651 handout_Chương 6_Multicast.pdf",
  slides: [
    {
      num: 1,
      pdfPage: 1,
      img: "slides/ch6/s01.webp",
      title: "Trang bìa — Chương 6: IP Multicast",
      summary: "Giới thiệu chuyên đề IP Multicast trong môn Thiết kế & Triển khai Mạng IP (IT5651), bao phủ từ địa chỉ lớp D, bảng định tuyến multicast (mroute), giao thức quản lý nhóm IGMP đến các thuật toán và giao thức định tuyến PIM.",
      details: [
        "<strong>Mục tiêu chương:</strong> Hiểu bản chất truyền tin 1-đến-nhiều (1-to-many / many-to-many) ở tầng IP, cách tách biệt pha đăng ký thành viên (Join) và pha chuyển tiếp lưu lượng (Multicast Forwarding).",
        "<strong>Kiến trúc tổng thể:</strong> Lớp ứng dụng dùng địa chỉ Class D (<code>224.0.0.0/4</code>); liên kết cục bộ (host ↔ router biên) dùng <strong>IGMP</strong>; lõi liên mạng (router ↔ router) dùng <strong>PIM</strong> (DM, SM, SSM) kết hợp kiểm tra <strong>RPF</strong> để dựng cây không lặp."
      ],
      exampleOrTip: "Khi ôn thi Chương 6, hãy luôn tách bạch 2 lớp: <strong>IGMP</strong> chỉ chạy trên liên kết cục bộ (Local Link) để host báo muốn nghe nhóm nào, còn <strong>PIM</strong> chạy giữa các router để kéo luồng dữ liệu từ nguồn (hoặc RP) về tới router biên đó.",
      theorySectionId: "c6-basics",
      relatedUids: []
    },
    {
      num: 2,
      pdfPage: 2,
      img: "slides/ch6/s02.webp",
      title: "Tổng quan nội dung Chương 6: IP Multicast",
      summary: "Liệt kê lộ trình 4 chủ đề cốt lõi của Chương 6: so sánh Unicast & Multicast, không gian địa chỉ multicast & giao thức 2 pha, demo dựng cây thủ công (static), và lý thuyết cây multicast cùng cơ chế join host.",
      details: [
        "<strong>Unicast &amp; Multicast (và Broadcast):</strong> Đặt bài toán vì sao Unicast (1-1) gây quá tải nguồn khi phát cho nhiều người nhận, còn Broadcast (1-tất cả) lại làm ngập mọi máy kể cả máy không có nhu cầu và không vượt qua được router.",
        "<strong>Địa chỉ Multicast &amp; Giao thức 2 pha:</strong> Giới thiệu dải địa chỉ lớp D, bảng địa chỉ Link-Local <code>224.0.0.x</code>, cùng 2 pha độc lập: <em>Join</em> (đăng ký nhận) và <em>Broadcast/Multicast</em> (lan truyền gói tin).",
        "<strong>Demo &amp; Multicast Tree:</strong> Thực nghiệm với <code>iperf</code> và lệnh <code>ip mroute</code> tĩnh trên Linux/FRR, từ đó rút ra nhu cầu tự động hóa bằng IGMP và PIM."
      ],
      exampleOrTip: "Câu hỏi trắc nghiệm rất hay kiểm tra bản chất 2 pha: <strong>Join</strong> và <strong>Broadcast</strong> hoạt động độc lập (tương tự subscribe/publish), pha Join không bắt buộc phải hoàn tất trước pha phát thì hệ thống mới chạy được.",
      theorySectionId: "c6-basics",
      relatedUids: ["Q-252"]
    },
    {
      num: 3,
      pdfPage: 3,
      img: "slides/ch6/s03.webp",
      title: "So sánh Unicast vs. Multicast & Vấn đề An toàn thông tin",
      summary: "Minh họa sự khác biệt giữa Unicast (nguồn phải nhân bản thành 3 luồng riêng cho (1), (2), (3)) và Multicast (nguồn chỉ gửi 1 luồng duy nhất, router tự nhân bản tại các điểm rẽ nhánh trong Multicast zone).",
      details: [
        "<strong>Sơ đồ Unicast (trên):</strong> Host nguồn phải gửi 3 bản sao gói tin riêng biệt (mũi tên đen, xanh lá, cam) ngay từ đường truyền đầu tiên tới router đầu tiên, gây lãng phí băng thông <code>N × lưu lượng</code> tại nút gốc và các link chung.",
        "<strong>Sơ đồ Multicast (dưới):</strong> Host nguồn chỉ phát <strong>1 luồng duy nhất</strong> (mũi tên cam). Router thứ nhất nhân bản ra 2 nhánh lên trên (tới host (1)) và xuống dưới; router phía dưới tiếp tục nhân bản tới host (2) và host (3). Vùng nét đứt cam biểu diễn <em>Multicast zone (tree)</em>.",
        "<strong>So sánh với Broadcast:</strong> Broadcast đẩy gói tin tới toàn bộ subnet (kể cả thiết bị không muốn nhận) và bị router chặn ở biên subnet; Multicast chỉ đưa gói tin tới đúng các nhánh có thành viên đăng ký và xuyên qua nhiều router.",
        "<strong>An toàn thông tin trên sơ đồ:</strong> Máy lạ <code>X</code> cố gửi gói vào cây hoặc kẻ tấn công nghe lén/chèn luồng từ ngoài vào sẽ bị chặn (biểu tượng cấm đỏ) nhờ <strong>Multicast filter</strong>: <em>none but include Host</em> (chỉ nhận từ nguồn hợp lệ) hoặc <em>all but exclude X</em> (chặn nguồn X)."
      ],
      exampleOrTip: "Ứng dụng điển hình của Multicast: Video/Audio conferencing, IPTV, chứng khoán thời gian thực, quảng cáo trực tuyến. Đặc biệt lưu ý: <strong>mọi router dọc đường đều phải hỗ trợ multicast routing</strong> thì cây mới hoạt động được.",
      theorySectionId: "c6-basics",
      relatedUids: ["Q-231", "Q-232", "Q-234"]
    },
    {
      num: 4,
      pdfPage: 4,
      img: "slides/ch6/s04.webp",
      title: "Địa chỉ IP Multicast (Class D), Link-Local & Ánh xạ MAC",
      summary: "Trình bày cấu trúc nhị phân của IPv4 Class D (224.0.0.0/4, 4 bit đầu 1110), dải Link-Local 224.0.0.0/24 (TTL = 1, không route liên mạng) và bảng các địa chỉ multicast nổi tiếng của IANA.",
      details: [
        "<strong>Cấu trúc IPv4 Class D (<code>224.0.0.0/4</code>):</strong> So sánh với Class A (<code>0...</code>), B (<code>10...</code>), C (<code>110...</code>), địa chỉ Class D có <strong>4 bit đầu cố định là <code>1110</code></strong> và <strong>28 bit còn lại là Group Identifier</strong> → dải từ <code>224.0.0.0</code> đến <code>239.255.255.255</code>.",
        "<strong>Dải Link-Local (<code>224.0.0.0/24</code>):</strong> Dành riêng cho giao thức điều khiển/định tuyến trong mạng cục bộ. Gói tin luôn có <strong><code>TTL = 1</code></strong> và <strong>không bao giờ được router chuyển tiếp liên mạng</strong>.",
        "<strong>Ánh xạ sang MAC Ethernet Multicast (<code>01:00:5e:...</code>):</strong> Khi truyền trên Ethernet, địa chỉ IP lớp D được ánh xạ trực tiếp sang địa chỉ MAC multicast có 25 bit đầu cố định là <code>01:00:5e</code> (bit thứ 25 bằng 0), còn <strong>23 bit thấp của IP multicast</strong> được chép vào 23 bit thấp của địa chỉ MAC (từ <code>01:00:5e:00:00:00</code> đến <code>01:00:5e:7f:ff:ff</code>). Vì 5 bit giữa (bit 4..8 sau tiền tố <code>1110</code>) bị bỏ qua khi ánh xạ nên tối đa 32 IP multicast khác nhau có thể dùng chung 1 MAC.",
        "<strong>Các địa chỉ Link-Local cần thuộc lòng:</strong> <code>224.0.0.1</code> (tất cả host multicast), <code>224.0.0.2</code> (tất cả router), <code>224.0.0.5</code> (OSPF routers; <code>.6</code> là OSPF DR), <code>224.0.0.12</code> (DHCP Server), <code>224.0.0.13</code> (PIM routers), <code>224.0.0.22</code> (IGMPv3 routers), <code>224.0.0.251</code> (mDNS - RFC 6762)."
      ],
      exampleOrTip: "Bẫy đề thi rất hay gặp: hỏi router OSPF kết nối backbone sẽ tự động lắng nghe những địa chỉ multicast nào (<code>224.0.0.1</code>, <code>224.0.0.2</code>, <code>224.0.0.5</code>, và <code>224.0.0.6</code> nếu là DR), hoặc hỏi 4 bit đầu của Class D (<code>1110</code>).",
      theorySectionId: "c6-basics",
      relatedUids: ["Q-235", "EXT-051", "EXT-052"]
    },
    {
      num: 5,
      pdfPage: 5,
      img: "slides/ch6/s05.webp",
      title: "Đăng ký địa chỉ IP Unicast vào Nhóm Multicast & Giao thức 2 pha",
      summary: "Giải thích nguyên tắc host không dùng địa chỉ lớp D làm IP tĩnh của card mạng mà 'join' vào nhóm, đồng thời minh họa 2 pha (Join & Broadcast) và lệnh kiểm tra trên Linux/Windows.",
      details: [
        "<strong>Nguyên tắc hoạt động:</strong> Mỗi địa chỉ lớp D định danh một nhóm trạm nhận. Router xử lý nhân bản tại các điểm rẽ nhánh thay vì nhân bản <code>n × unicast</code> tại nguồn.",
        "<strong>Giao thức 2 pha:</strong> (1) <strong>Join:</strong> host đăng ký với router để tham gia địa chỉ lớp D. Gồm <em>Join tự động</em> (tự động join các địa chỉ <code>224.0.0.x</code> tùy dịch vụ; ví dụ trên slide khi chạy <code>sudo systemctl start pimd</code> trên Linux, interface <code>enp0s9</code> và <code>enp0s10</code> tự động join vào <code>224.0.0.13</code> và <code>224.0.0.22</code>) và <em>Join chủ động</em> (ứng dụng đăng ký nhận luồng multicast cụ thể). (2) <strong>Broadcast (Multicast forwarding):</strong> lan truyền gói tin đến các trạm đã join.",
        "<strong>Lệnh kiểm tra thực tế trên slide:</strong> Trên Linux dùng <code>netstat -4 -g -n</code> (hoặc <code>ip -4 maddress</code>) xem cột <code>Interface</code>, <code>RefCnt</code>, <code>Group</code>. Trên Windows dùng <code>netsh</code> → <code>int ip</code> → <code>show joins</code> (thấy các nhóm như <code>224.0.0.1</code>, <code>224.0.0.251</code> mDNS, <code>224.0.0.252</code> LLMNR, <code>239.255.255.250</code> SSDP)."
      ],
      exampleOrTip: "Bẫy thi kinh điển: <em>\"Để gán địa chỉ IP multicast cho một trạm, ta dùng ifconfig, ip addr hoặc DHCP\"</em> → <strong>SAI!</strong> Host vẫn cấu hình IP Unicast bình thường, sau đó mới Join vào nhóm Class D.",
      theorySectionId: "c6-basics",
      relatedUids: ["Q-229", "Q-236", "Q-237"]
    },
    {
      num: 6,
      pdfPage: 6,
      img: "slides/ch6/s06.webp",
      title: "Xử lý địa chỉ nhóm Multicast trong Router & Bảng mroute",
      summary: "Phân tích cách router đối chiếu header gói tin IP multicast (Source = IP_S, Destination = IP_M) với bảng multicast routing để nhân bản gói tin theo từng nhánh thay vì tra bảng unicast thông thường.",
      details: [
        "<strong>Cấu trúc gói tin IP Multicast (hình góc trên phải):</strong> Vẫn là gói tin IPv4 chuẩn (không có cờ đặc biệt nào trong IP header), chỉ khác ở chỗ <code>Source IP = IP_S</code> (địa chỉ unicast của nguồn S) và <code>Destination IP = IP_M</code> (địa chỉ nhóm lớp D).",
        "<strong>So sánh bảng Unicast vs. Multicast tại R1 (sơ đồ):</strong> Trong khi <code>unicast routing table</code> của R1 chỉ ánh xạ từng mạng đích <code>netX → R2</code>, <code>netY → R3</code>, <code>netZ → R3</code>, thì <code>multicast r.table</code> của R1 cho phép <strong>1 địa chỉ nhóm <code>IP_M</code> trỏ tới nhiều next-hop</strong> (<code>IP_M → R2</code> và <code>IP_M → R3</code>). Nhờ vậy R1 nhận 1 gói từ S và nhân bản gửi song song sang R2 (tới X) và R3 (R3 tiếp tục nhân bản sang R4→Y và R5→Z).",
        "<strong>Cú pháp cây phân phối:</strong> <strong>Source-Specific Tree <code>(S, G)</code></strong> (biết trước nguồn, ví dụ <code>(192.168.1.120, 226.96.1.1)</code>) và <strong>Shared/Any-Source Tree <code>(*, G)</code></strong> (chưa xác định nguồn, ví dụ <code>(*, 226.96.1.1)</code>)."
      ],
      exampleOrTip: "Hãy nhớ: Một gói tin Multicast <strong>vẫn là gói IP chuẩn</strong> mang <code>TTL</code> bình thường, <code>Src IP</code> là unicast của nguồn phát và <code>Dst IP</code> là địa chỉ lớp D của nhóm.",
      theorySectionId: "c6-mroute",
      relatedUids: ["Q-228", "Q-238", "Q-245"]
    },
    {
      num: 7,
      pdfPage: 7,
      img: "slides/ch6/s07.webp",
      title: "Multicast Demo (1): Khởi tạo nguồn phát iperf & Bắt gói tại R1",
      summary: "Bắt đầu bài demo với mô hình 3 router R1–R2–R3 và 3 host A–B–C: Host A phát UDP multicast tới nhóm 226.96.1.1 và R1 bắt được gói tin trên cổng vào enp0s3.",
      details: [
        "<strong>Mô hình mạng Demo (bên phải):</strong> Host <code>A</code> (<code>enp0s3: 192.168.1.120</code>) nối với <code>R1</code> (<code>192.168.1.1</code>). <code>R1</code> nối <code>R2</code> qua mạng <code>10.10.1.0/24</code> (<code>R1.enp0s8: 10.10.1.1</code> ↔ <code>R2.enp0s8: 10.10.1.2</code>). <code>R2</code> nối host <code>B</code> (<code>192.168.2.123</code> qua <code>192.168.2.1</code>) và nối <code>R3</code> qua <code>10.10.2.0/24</code> (<code>R2.enp0s9: 10.10.2.1</code> ↔ <code>R3.enp0s8: 10.10.2.2</code>). <code>R3</code> nối host <code>C</code> (<code>192.168.3.115</code>).",
        "<strong>Lệnh phát trên A:</strong> <code>iperf -c 226.96.1.1 -u</code> gửi các gói UDP 1470 byte tới cổng 5001 của nhóm <code>226.96.1.1</code>. Mũi tên xanh lá lớn chỉ luồng gói tin từ A đi tới <code>R1.enp0s3</code>.",
        "<strong>Lưu ý quan trọng về TTL:</strong> Output của <code>iperf</code> ghi rõ <em><code>Setting multicast TTL to 1</code></em>. Mặc định multicast UDP chỉ đi 1 hop; để đi qua nhiều router (A → R1 → R2 → R3), về sau phải dùng tham số <code>-T 10</code> (gán TTL = 10)."
      ],
      exampleOrTip: "Rất hay ra thi: Khi thiếu tham số tăng TTL (mặc định <code>TTL = 1</code>), gói tin multicast chỉ tới được router đầu tiên (R1) rồi bị hủy vì giảm TTL xuống 0 (R1 gửi ICMP Time Exceeded về nguồn).",
      theorySectionId: "c6-basics",
      relatedUids: ["Q-230", "Q-251"]
    },
    {
      num: 8,
      pdfPage: 8,
      img: "slides/ch6/s08.webp",
      title: "Multicast Demo (2): Cấu hình Static mroute trên R1",
      summary: "R1 mặc định không chuyển tiếp gói multicast từ enp0s3 sang enp0s8; ta phải cấu hình luật ip mroute tĩnh cho cặp (192.168.1.120, 226.96.1.1) để R1 forward sang R2.",
      details: [
        "<strong>Hiện trạng ban đầu:</strong> Chạy <code>tcpdump -i enp0s8 | grep 226.96.1.1</code> trên R1 không thấy gói nào vì chưa có luật multicast routing.",
        "<strong>Cấu hình trên R1:</strong> Vào interface nhận gói <code>interface enp0s3</code> và gõ <code>ip mroute enp0s8 226.96.1.1 192.168.1.120</code> (tức là gói từ nguồn <code>192.168.1.120</code> gửi tới nhóm <code>226.96.1.1</code> đi vào <code>enp0s3</code> sẽ được đẩy ra <code>enp0s8</code>).",
        "<strong>Kiểm tra <code>show ip mroute</code>:</strong> Bảng hiển thị cột <code>Source = 192.168.1.120</code>, <code>Group = 226.96.1.1</code>, <code>Proto = S</code> (STATIC), <code>Input = enp0s3</code>, <code>Output = enp0s8</code>. Ngay sau đó <code>tcpdump -i enp0s8</code> ghi nhận luồng gói tin được R1 chuyển tiếp sang R2."
      ],
      exampleOrTip: "Chú ý 3 thông tin cốt lõi của 1 dòng <code>mroute</code>: <strong>Source</strong>, <strong>Group</strong>, và <strong>Input interface</strong> (cổng vào). Chỉ cần gói đi sai cổng Input là router sẽ loại bỏ ngay!",
      theorySectionId: "c6-mroute",
      relatedUids: ["Q-228", "Q-233"]
    },
    {
      num: 9,
      pdfPage: 9,
      img: "slides/ch6/s09.webp",
      title: "Multicast Demo (3): Nhân bản gói tin trên R2 với luật (*, G)",
      summary: "R2 nhận gói trên enp0s8 nhưng chưa forward; ta tạo hai luật static mroute dạng (*, 226.96.1.1) trên R2 để nhân bản luồng ra cả enp0s3 (tới B) và enp0s9 (tới R3).",
      details: [
        "<strong>Cấu hình đa nhánh trên R2:</strong> Trên interface đầu vào <code>enp0s8</code>, khai báo 2 luật không chỉ định nguồn (<code>*</code>): <code>mroute enp0s3 226.96.1.1</code> (ra host B) và <code>mroute enp0s9 226.96.1.1</code> (sang router R3).",
        "<strong>Đọc bảng <code>show ip mroute</code> trên R2:</strong> Có 2 dòng đều mang <code>Source = *</code>, <code>Group = 226.96.1.1</code>, <code>Proto = S</code>, <code>Input = enp0s8</code>, nhưng <code>Output</code> lần lượt là <code>enp0s3</code> và <code>enp0s9</code>.",
        "<strong>Ý nghĩa:</strong> Khi nhận 1 gói multicast vào <code>enp0s8</code>, R2 tự động <strong>nhân bản (duplicate)</strong> thành 2 bản sao gửi đồng thời sang mạng chứa host B và sang kết nối tới R3."
      ],
      exampleOrTip: "Đề thi có dạng câu hỏi cho bảng <code>mroute</code> có nhiều dòng cùng <code>Input</code> (ví dụ vào <code>enp0s10</code>, ra <code>enp0s9</code> và <code>enp0s3</code>): gói đi vào <code>enp0s10</code> sẽ được <strong>nhân bản ra cả 2 cổng Output tương ứng</strong>, tuyệt đối không đi ra cổng Output của dòng có <code>Input</code> khác!",
      theorySectionId: "c6-mroute",
      relatedUids: ["Q-250", "Q-256"]
    },
    {
      num: 10,
      pdfPage: 10,
      img: "slides/ch6/s10.webp",
      title: "Multicast Demo (4): Host B nhận luồng & R3 nhận gói từ R2",
      summary: "Host B chạy iperf -s -u -B 226.96.1.1 để join nhóm và nhận thành công dữ liệu từ A (0% mất gói); đồng thời R3 bắt được luồng gói tin tại giao diện nối với R2.",
      details: [
        "<strong>Phía trạm nhận B:</strong> Lệnh <code>iperf -s -u -B 226.96.1.1 -i 1</code> thực hiện bind vào địa chỉ nhóm <code>226.96.1.1</code> (<code>Joining multicast group 226.96.1.1</code>) và nhận ổn định ~1.05 Mbits/sec từ nguồn <code>192.168.1.120</code> với jitter ~0.05 ms, 0/89 gói mất.",
        "<strong>Phía router R3:</strong> Chạy <code>tcpdump</code> trên cổng nối R2 (<code>enp0s8</code> trong sơ đồ; dòng command hiển thị <code>listening on enp0s9</code> tùy cách gán card) xác nhận R3 đã nhận được gói tin multicast do R2 nhân bản chuyển sang.",
        "<strong>Trạng thái hiện tại:</strong> Cây phân phối đã vươn tới <code>A → R1 → R2 → B</code> và tới đầu vào của <code>R3</code>, nhưng C chưa nhận được vì R3 chưa có luật forward xuống <code>enp0s3</code>."
      ],
      exampleOrTip: "Khi dùng <code>iperf</code> làm trạm nghe multicast <code>(*, G)</code>, cú pháp là <code>iperf -s -u -B &lt;Group_IP&gt;</code>; nếu muốn nghe theo nguồn xác định <code>(S, G)</code> (SSM), thêm cờ <code>-H &lt;Source_IP&gt;</code>.",
      theorySectionId: "c6-mroute",
      relatedUids: ["Q-228"]
    },
    {
      num: 11,
      pdfPage: 11,
      img: "slides/ch6/s11.webp",
      title: "Multicast Demo (5): Hoàn thiện nhánh R3 → Host C",
      summary: "Bổ sung luật static mroute (192.168.1.120, 226.96.1.1) từ enp0s8 sang enp0s3 trên R3, giúp Host C nhận trọn vẹn luồng multicast từ A qua chuỗi R1 → R2 → R3.",
      details: [
        "<strong>Luật trên R3:</strong> Bảng <code>show ip mroute</code> của R3 ghi nhận <code>Source = 192.168.1.120</code>, <code>Group = 226.96.1.1</code>, <code>Proto = S</code>, <code>Input = enp0s8</code>, <code>Output = enp0s3</code>.",
        "<strong>Kiểm chứng đầu cuối:</strong> <code>tcpdump -i enp0s3</code> trên R3 thấy gói tin xuất ra mạng LAN của C, và <code>iperf -s -u -B 226.96.1.1 -i 1</code> trên C nhận đầy đủ ~1.05 Mbits/sec (0% packet loss).",
        "<strong>Bức tranh hoàn chỉnh:</strong> Toàn bộ tuyến <code>A → R1 → R2 (nhân bản tới B) → R3 → C</code> đã thông suốt hoàn toàn bằng định tuyến tĩnh."
      ],
      exampleOrTip: "Quan sát cách đánh số cổng trong <code>show ip mroute</code>: <code>iVifI</code> (Input Virtual Interface Index) và <code>oVifI</code> (Output Virtual Interface Index) là chỉ số giao diện ảo multicast trong nhân router.",
      theorySectionId: "c6-mroute",
      relatedUids: ["Q-249", "Q-250"]
    },
    {
      num: 12,
      pdfPage: 12,
      img: "slides/ch6/s12.webp",
      title: "Tổng kết Demo: So sánh Bảng Unicast (route -n) & Bảng Multicast (mroute)",
      summary: "Đối chiếu bảng định tuyến nhân (route -n) với bảng multicast (show ip mroute) trên R2 và minh họa trực quan trên sơ đồ cây đường đi màu cam/đỏ từ A qua R1 → R2 (rẽ B) → R3 → C.",
      details: [
        "<strong>Ý nghĩa từng nhóm cột trong <code>show ip mroute</code> (các khung chú thích):</strong> (1) <code>Source &amp; Group</code> là thông tin đối chiếu với trường IP nguồn và IP đích trong gói tin đến; (2) <code>Proto</code> cho biết cơ chế tạo luật (<code>S</code>=Static, <code>I</code>=IGMP, <code>P</code>=PIM); (3) <code>Input</code> &amp; <code>Output</code> xác định chiều chảy của gói tin trên cây.",
        "<strong>So sánh trước và sau khi thêm C trên R2:</strong> Ban đầu khi A chỉ phát tới B, R2 có 1 dòng <code>enp0s9 → enp0s3</code>. Khi thêm C, R2 có thêm dòng thứ 2 <code>enp0s9 → enp0s10</code> (chú ý tên interface trên ảnh R2 là <code>enp0s9</code> nối R1, <code>enp0s10</code> nối R3).",
        "<strong>Hình minh họa bên phải:</strong> Vòng nét đứt cam bao quanh <em>Multicast zone (tree)</em> gồm R1, R2, R3; các mũi tên đỏ cong bên trong mỗi router thể hiện hành vi nhận ở cổng Input và nhân bản ra các cổng Output."
      ],
      exampleOrTip: "Đi thi gặp câu hỏi trích xuất bảng <code>show ip mroute</code> của R2: nhớ kiểm tra <strong>đúng cả 3 cột Source, Group và Input</strong> trước khi kết luận gói tin có được forward sang Output hay bị drop!",
      theorySectionId: "c6-mroute",
      relatedUids: ["Q-233", "Q-249", "Q-256"]
    },
    {
      num: 13,
      pdfPage: 13,
      img: "slides/ch6/s13.webp",
      title: "Tổng kết Demo (2): Gắn nút lá vào cây Multicast",
      summary: "Giải thích cách card mạng của host join địa chỉ multicast như gắn thêm IP phụ (xem qua ip -4 maddress) và phân biệt xử lý khi nguồn phát xác định trước (S, G) vs chưa xác định (*, G).",
      details: [
        "<strong>Lệnh <code>ip -4 maddress</code> trên Host B:</strong> Trước khi chạy <code>iperf -s</code>, card <code>enp0s10</code> chỉ join mặc định <code>224.0.0.1</code>. Sau khi chạy <code>iperf -s -u -B 226.96.1.1</code>, card mạng xuất hiện thêm dòng <code>inet 226.96.1.1</code> (đóng vai trò nút lá nhận gói tin IP có đích <code>226.96.1.1</code> như nhận gói unicast thông thường).",
        "<strong>Trường hợp 1 — Nguồn phát xác định trước (Source-Specific):</strong> Ngay trong pha <em>Join</em>, các giao thức (IGMPv3 + PIM) biết ngay gốc S để cập nhật bảng routing của các router trong multicast zone và nối lá vào cây.",
        "<strong>Trường hợp 2 — Nguồn phát chưa xác định khi Join (<code>*, G</code>):</strong> Router biên chỉ có thể lưu thông tin đăng ký lại (hoặc nối vào Shared Tree tại RP), rồi đợi khi nguồn phát bắt đầu gửi tin mới dựng hoàn chỉnh cây phân phối."
      ],
      exampleOrTip: "Host không cần xin phép hay gán IP multicast bằng <code>ip addr add</code>; chỉ cần ứng dụng mở socket join nhóm (hoặc kernel tự động join các địa chỉ <code>224.0.0.x</code>) là lệnh <code>ip -4 maddress</code> sẽ hiển thị ngay.",
      theorySectionId: "c6-basics",
      relatedUids: ["Q-236", "Q-237"]
    },
    {
      num: 14,
      pdfPage: 14,
      img: "slides/ch6/s14.webp",
      title: "Bài thực hành: Dựng cây Static Multicast",
      summary: "Đề bài thực hành lab Static Multicast trên topology 3 router R1–R2–R3 và 3 host A–B–C: dựng nhánh R1 → R2 cho B nghe, sau đó mở rộng R1 → R2 → R3 cho C nghe và kiểm chứng bằng tcpdump/iperf.",
      details: [
        "<strong>Bước 1 (Nhánh R1 → R2 → B):</strong> Cấu hình tĩnh <code>ip mroute</code> trên R1 và R2; phát luồng UDP trên A bằng <code>iperf -c</code> (nhớ nâng TTL nếu qua nhiều hop) và mở trạm nghe trên B bằng <code>iperf -s</code>.",
        "<strong>Bước 2 (Mở rộng R2 → R3 → C):</strong> Bổ sung nhánh output trên R2 sang R3 và cấu hình luật static trên R3 để chuyển tiếp xuống C; theo dõi luồng gói tin ở từng hop."
      ],
      exampleOrTip: "Khi làm lab thực tế trên Linux/FRR, luôn kiểm tra <code>sysctl net.ipv4.ip_forward=1</code> và đảm bảo tham số <code>-T</code> (TTL) của <code>iperf -c</code> lớn hơn số hop từ A đến C (mặc định bằng 1 sẽ dừng ngay ở R1).",
      theorySectionId: "c6-mroute",
      relatedUids: ["Q-228"]
    },
    {
      num: 15,
      pdfPage: 15,
      img: "slides/ch6/s15.webp",
      title: "Phần 2: Internet Group Management Protocol (IGMP)",
      summary: "Slide mở đầu phần tìm hiểu giao thức IGMP — cơ chế giao tiếp trên liên kết cục bộ giữa Host và Router để đăng ký tham gia hoặc rời khỏi nhóm Multicast tự động.",
      details: [
        "<strong>Vị trí trong kiến trúc Multicast:</strong> Static <code>mroute</code> chỉ phù hợp bài lab nhỏ vì không tự co giãn khi người nghe vào/ra. <strong>IGMP</strong> ra đời để giải quyết khâu giao tiếp giữa trạm nhận (Host) và router biên (Last-Hop Router) trong pha Join/Leave.",
        "<strong>Nội dung phần này:</strong> Tổng quan các phiên bản IGMPv1/v2/v3 (và MLD trên IPv6), cấu trúc gói tin IGMPv3 Query &amp; Report, bảng chuyển trạng thái INCLUDE/EXCLUDE, cơ chế Leave ngầm định và thực hành phân tích log <code>tcpdump</code>."
      ],
      exampleOrTip: "Nhớ kỹ: IGMP hoạt động ở <strong>phạm vi Local Link</strong> (trực tiếp giữa host và router cùng subnet, hoặc giữa router downstream và upstream trong một số cấu hình proxy/lab), khác với PIM chạy xuyên toàn mạng liên kết các router.",
      theorySectionId: "c6-igmp",
      relatedUids: ["EXT-057"]
    },
    {
      num: 16,
      pdfPage: 16,
      img: "slides/ch6/s16.webp",
      title: "Hạn chế của Static Multicast & Yêu cầu thực tế",
      summary: "Phân tích điểm yếu chí mạng của Static Multicast (không tự cắt nhánh khi người nghe rời đi gây lãng phí băng thông) và liệt kê các bài toán thực tế cần giao thức động giải quyết.",
      details: [
        "<strong>Nhược điểm của Static Multicast:</strong> Cây <code>(S, G)</code> phải quy hoạch thủ công trên từng router. Khi tất cả trạm thu rời khỏi một cành (ví dụ C tắt <code>iperf</code>), cây <strong>không tự cập nhật</strong> → dòng multimedia vẫn tiếp tục đổ xuống cành không có lá, gây nghẽn mạng vô ích.",
        "<strong>4 yêu cầu thực tế đặt ra:</strong> (1) Thích nghi với mật độ trạm nhận <em>dày đặc (dense)</em> lẫn <em>thưa thớt (sparse)</em>; (2) Hỗ trợ nguồn xác định trước <em>(Source-Specific)</em>; (3) Hỗ trợ nguồn chưa xác định <code>(*, G)</code> qua giải pháp <em>Rendezvous Point (RP)</em>; (4) Hỗ trợ nhiều nguồn phát đồng thời <code>([a, b, c], G)</code>."
      ],
      exampleOrTip: "Từ slide này, ta thấy ngay lý do ra đời của bộ đôi: <strong>IGMP</strong> (quản lý lá tự động join/leave) + <strong>PIM</strong> (dựng và tỉa cành cây tự động theo mật độ Dense/Sparse).",
      theorySectionId: "c6-igmp",
      relatedUids: ["Q-228", "Q-243"]
    },
    {
      num: 17,
      pdfPage: 17,
      img: "slides/ch6/s17.webp",
      title: "Tổng quan Giao thức IGMP (v1, v2, v3) & MLD trên IPv6",
      summary: "Trình bày vai trò của IGMP (chạy trực tiếp trên IP với Protocol Number = 2), các phiên bản v1/v2/v3, bản tương đương MLD trên IPv6 và sơ đồ trao đổi Query/Report trên topology A–R1–R2–R3–B–C.",
      details: [
        "<strong>Đóng gói &amp; Protocol Number:</strong> IGMP đóng gói trực tiếp trong gói IP (không qua UDP/TCP) với <strong><code>Protocol Number = 2</code></strong> (so với ICMP = 1, TCP = 6, UDP = 17).",
        "<strong>Tiến hóa phiên bản &amp; IPv6:</strong> IGMPv1 (RFC 1112 — hình góc dưới minh họa gói IGMPv1 8 byte gồm <code>Ver(1) | Type(1=Query, 2=Report) | Unused | Checksum | Group address</code>), IGMPv2 (RFC 2236 — thêm Leave &amp; Group-Specific Query), IGMPv3 (RFC 3376 — thêm Source Filtering). Trên IPv6, ICMPv6 tích hợp chức năng <strong>MLD (Multicast Listener Discovery)</strong> với <code>MLDv1 ≈ IGMPv2</code> và <code>MLDv2 ≈ IGMPv3</code>.",
        "<strong>Sơ đồ mũi tên bên phải:</strong> <strong>IGMP Query</strong> (mũi tên đỏ từ R3 hướng ra mạng LAN của C) gửi tới <code>224.0.0.1</code> hoặc địa chỉ group để router hỏi thăm các host. <strong>IGMP Report</strong> (mũi tên xanh lá từ B tới R2) gửi tới <code>224.0.0.22</code> để host báo cáo/đăng ký nhóm. Ngoài ra trong một số cấu hình, router downstream (R2) có thể gửi báo cáo cập nhật ngược lên router upstream (R1 — mũi tên cam <em>IGMP routing update</em>)."
      ],
      exampleOrTip: "Ghi nhớ các con số thi hay hỏi: <strong>IGMP Protocol = 2</strong>; IGMPv3 Report luôn gửi tới địa chỉ đích <strong><code>224.0.0.22</code></strong>; MLDv1 tương đương IGMPv2, MLDv2 tương đương IGMPv3.",
      theorySectionId: "c6-igmp",
      relatedUids: ["Q-254", "Q-257", "EXT-057"]
    },
    {
      num: 18,
      pdfPage: 18,
      img: "slides/ch6/s18.webp",
      title: "Cấu trúc bản tin IGMPv3: Membership Query (Type = 0x11)",
      summary: "Phân tích định dạng gói tin IGMPv3 Query (Type 0x11) và 3 biến thể Query: General Query (Group = 0 gửi tới 224.0.0.1), Group-Specific Query và Group-and-Source-Specific Query.",
      details: [
        "<strong>Định dạng gói IGMPv3 Query (Type = <code>0x11</code>):</strong> Gồm <code>Type = 0x11</code> (8 bit), <code>Max Resp Code</code> (8 bit — thời gian chờ tối đa trước khi host trả lời), <code>Checksum</code> (16 bit), <code>Group Address</code> (32 bit), cờ <code>S</code> (Suppress Router-side Processing), <code>QRV</code>, <code>QQIC</code>, <code>Number of Sources (N)</code> và danh sách <code>Source Address [1..N]</code> (các IP unicast của nguồn phát).",
        "<strong>General Query (<code>Group Address = 0.0.0.0</code>):</strong> Router gửi định kỳ tới <code>224.0.0.1</code> (tất cả host hỗ trợ multicast) để thu thập trạng thái toàn bộ các nhóm trên subnet (hoặc tới <code>224.0.0.22</code> cho thông tin IGMP).",
        "<strong>Group-Specific Query &amp; Group-and-Source-Specific Query:</strong> Khi <code>Group Address = G</code> (khác 0), router gửi Query tới chính địa chỉ nhóm <code>G</code> để kiểm tra còn host nào nghe nhóm đó (hoặc nghe từ danh sách nguồn <code>Source Address [1..N]</code>) sau khi có một host gửi yêu cầu rời nhóm."
      ],
      exampleOrTip: "Khi đọc log <code>tcpdump</code> thấy <code>Router &gt; 224.0.0.1: igmp query v3</code> (hoặc thấy <code>R1 &gt; 224.0.0.1</code>), mục đích của gói Query là <strong>kiểm tra xem còn host hay router downstream nào đang tham gia cây multicast không</strong>.",
      theorySectionId: "c6-igmp",
      relatedUids: ["Q-258", "EXT-058"]
    },
    {
      num: 19,
      pdfPage: 19,
      img: "slides/ch6/s19.webp",
      title: "Cấu trúc bản tin IGMPv3: Membership Report (Type = 0x22)",
      summary: "Giải thích cấu trúc gói IGMPv3 Report (Type 0x22) chứa nhiều Group Record và 6 loại Record Type chia thành 3 nhóm: Current-State, Filter-Mode-Change và Source-List-Change.",
      details: [
        "<strong>Cấu trúc gói IGMP Report (Type = <code>0x22</code>):</strong> Chứa <code>Number of Group Records (M)</code> và mảng <code>Group Record [1..M]</code> (mũi tên đỏ trỏ sang cấu trúc chi tiết một Group Record gồm <code>Record Type</code>, <code>Aux Data Len</code>, <code>Number of Sources (N)</code>, <code>Multicast Address</code>, <code>Source Address [1..N]</code>, <code>Auxiliary Data</code>).",
        "<strong>Nhóm 1 — Current-State Record (trả lời khi nhận Query):</strong> <code>MODE_IS_INCLUDE</code> (<code>is_in</code>: chỉ nhận các nguồn trong list) và <code>MODE_IS_EXCLUDE</code> (<code>is_ex</code>: nhận mọi nguồn trừ các nguồn trong list).",
        "<strong>Nhóm 2 — Filter-Mode-Change Record (đổi chế độ lọc):</strong> <code>CHANGE_TO_INCLUDE_MODE</code> (<code>to_in</code>) và <code>CHANGE_TO_EXCLUDE_MODE</code> (<code>to_ex</code>).",
        "<strong>Nhóm 3 — Source-List-Change Record (thêm/bớt nguồn khi giữ nguyên chế độ):</strong> <code>ALLOW_NEW_SOURCES</code> (<code>allow</code>) và <code>BLOCK_OLD_SOURCES</code> (<code>block</code>)."
      ],
      exampleOrTip: "Hai chế độ cốt lõi của IGMPv3 quản lý thành viên là <strong><code>INCLUDE</code></strong> và <strong><code>EXCLUDE</code></strong>. Nếu đáp án trắc nghiệm hỏi về thông điệp báo cáo hiện trạng khi trả lời Query, hãy nhớ cặp <code>MODE_IS_INCLUDE</code> / <code>MODE_IS_EXCLUDE</code>.",
      theorySectionId: "c6-igmp",
      relatedUids: ["Q-239", "Q-254", "Q-260"]
    },
    {
      num: 20,
      pdfPage: 20,
      img: "slides/ch6/s20.webp",
      title: "Bảng chuyển trạng thái State-Change Record trong IGMPv3",
      summary: "Trình bày bảng quy tắc chuyển đổi giữa Old State và New State (INCLUDE/EXCLUDE) để quyết định gửi ALLOW, BLOCK, TO_EX hay TO_IN, kèm ví dụ bắt gói tcpdump thực tế.",
      details: [
        "<strong>Khi giữ nguyên chế độ <code>INCLUDE (A) → INCLUDE (B)</code>:</strong> Gửi <code>ALLOW (B - A)</code> cho các nguồn mới thêm và <code>BLOCK (A - B)</code> cho các nguồn bỏ bớt.",
        "<strong>Khi giữ nguyên chế độ <code>EXCLUDE (A) → EXCLUDE (B)</code>:</strong> Chú ý đảo ngược tập hợp! Gửi <code>ALLOW (A - B)</code> (bỏ chặn các nguồn không còn bị loại trừ) và <code>BLOCK (B - A)</code> (chặn thêm các nguồn mới đưa vào danh sách loại trừ).",
        "<strong>Khi đổi chế độ lọc:</strong> <code>INCLUDE (A) → EXCLUDE (B)</code> gửi <code>TO_EX (B)</code>; ngược lại <code>EXCLUDE (A) → INCLUDE (B)</code> gửi <code>TO_IN (B)</code>.",
        "<strong>Đọc log <code>tcpdump</code> minh họa:</strong> Khi tham gia nghe <code>(S=192.168.1.120, G=226.96.1.1)</code>, máy <code>10.10.1.2</code> gửi Report tới <code>224.0.0.22</code> chứa <code>[gaddr 226.96.1.1 allow { 192.168.1.120 }]</code>. Khi dừng nghe, gửi <code>[gaddr 226.96.1.1 block { 192.168.1.120 }]</code>."
      ],
      exampleOrTip: "Mẹo cực dễ nhớ khi điền/đọc log <code>tcpdump</code>: <code>allow { S }</code> = bắt đầu nghe nguồn S (SSM); <code>block { S }</code> = ngừng nghe nguồn S; <code>is_in { S1, S2 }</code> = đang ở chế độ INCLUDE các nguồn S1, S2.",
      theorySectionId: "c6-igmp",
      relatedUids: ["Q-253", "Q-259", "Q-260"]
    },
    {
      num: 21,
      pdfPage: 21,
      img: "slides/ch6/s21.webp",
      title: "Cơ chế Leave & Join đặc biệt trong IGMPv3",
      summary: "IGMPv3 không thiết kế gói tin Leave riêng mà dùng State-Change Report với tập nguồn rỗng: to_in { } để rời nhóm (Leave) và to_ex { } để tham gia nhóm bất kỳ nguồn (*, G).",
      details: [
        "<strong>Rời khỏi nhóm (Leave):</strong> Gửi <code>CHANGE_TO_INCLUDE_MODE</code> với <code>SOURCE = []</code> (log tcpdump: <code>[gaddr 226.96.1.1 to_in { }]</code>). Ý nghĩa: chuyển sang chỉ nhận các nguồn trong tập rỗng = <strong>không nhận nguồn nào nữa → Leave</strong>.",
        "<strong>Tham gia nhóm chưa biết nguồn <code>(*, G)</code>:</strong> Gửi <code>CHANGE_TO_EXCLUDE_MODE</code> với <code>SOURCE = []</code> (log tcpdump: <code>[gaddr 226.96.1.1 to_ex { }]</code>). Ý nghĩa: loại trừ tập rỗng = <strong>nhận từ mọi nguồn phát</strong>.",
        "<strong>Tham gia nhóm có nguồn xác định <code>(S, G)</code>:</strong> Gửi <code>CHANGE_TO_INCLUDE_MODE</code> với <code>SOURCE &lt;&gt; []</code> (hoặc <code>ALLOW_NEW_SOURCES</code> kèm IP nguồn)."
      ],
      exampleOrTip: "Câu tủ cực hay gặp (Q-259 &amp; Leave): <strong><code>to_ex { }</code></strong> = xin tham gia cây không xác định nguồn phát <code>(*, G)</code>; <strong><code>to_in { }</code></strong> = kết thúc tham gia / rời khỏi nhóm (Leave)!",
      theorySectionId: "c6-igmp",
      relatedUids: ["Q-240", "Q-241", "Q-259"]
    },
    {
      num: 22,
      pdfPage: 22,
      img: "slides/ch6/s22.webp",
      title: "IGMP Demo (1): Host C gửi IGMPv3 Report Join SSM tới R3",
      summary: "Host C chạy iperf chỉ định nguồn A (-H 192.168.1.120); R3 nhận IGMPv3 Report, ghi nhận trạng thái INCL trong show ip igmp groups và tự tạo luật mroute có Proto = I (IGMP).",
      details: [
        "<strong>Thao tác trên Host C:</strong> Chạy <code>iperf -s -u -B 226.96.1.1 -H 192.168.1.120 -i 1</code> (mũi tên xanh lá nhỏ từ C gửi IGMP Report lên R3: <em>Join G: 226.96.1.1, accept from C</em>).",
        "<strong>Kiểm tra trên R3:</strong> Lệnh <code>show ip igmp groups</code> cho thấy trên cổng <code>enp0s10</code> (nối C) đã có nhóm <code>226.96.1.1</code> ở chế độ <code>INCL</code> với <code>Srcs = 1</code>, version <code>3</code>; lệnh <code>show ip igmp sources</code> hiện rõ nguồn <code>192.168.1.120</code> với <code>Fwd = Y</code>.",
        "<strong>Bảng <code>show ip mroute</code> trên R3:</strong> Tự động sinh ra luật <code>(192.168.1.120, 226.96.1.1)</code> với <code>Proto = I</code> (IGMP), <code>Input = enp0s9</code>, <code>Output = enp0s10</code> (mũi tên đỏ cong trên R3 chuyển tiếp sang mũi tên xanh lá xuống C)."
      ],
      exampleOrTip: "Lưu ý cột <code>Proto</code> trong <code>show ip mroute</code>: khi router biên trực tiếp nhận IGMP Join từ host trên LAN, luật đi xuống LAN đó có <code>Proto = I (IGMP)</code>, không còn là <code>S (STATIC)</code> nữa.",
      theorySectionId: "c6-igmp",
      relatedUids: ["Q-239", "Q-254"]
    },
    {
      num: 23,
      pdfPage: 23,
      img: "slides/ch6/s23.webp",
      title: "IGMP Demo (2): R3 kích hoạt PIM dựng cây tự động về R1",
      summary: "Sau khi R3 biết C cần nghe nguồn A (192.168.1.120), giao thức PIM tự động tạo luật mroute (Proto = PIM) ngược lên R2 và R1 để thiết lập hoàn chỉnh đường truyền A → R1 → R2 → R3 → C.",
      details: [
        "<strong>Phối hợp IGMP + PIM trên 3 router:</strong> Kiểm tra <code>show ip mroute</code> thấy: <strong>R3</strong> có <code>Proto = IGMP</code> (<code>enp0s8 → enp0s3</code> tới C); còn <strong>R2</strong> (<code>enp0s8 → enp0s9</code>) và <strong>R1</strong> (<code>enp0s3 → enp0s8</code>) đều có <code>Proto = PIM</code>.",
        "<strong>Truyền dữ liệu thực tế:</strong> Host A phát bằng <code>iperf -c 226.96.1.1 -u -T 10 -i 1</code> (lưu ý <code>-T 10</code> để gói đi qua được 3 router). Host C nhận đủ ~1.05 Mbits/sec với 0% mất gói.",
        "<strong>Mũi tên trên sơ đồ:</strong> Đường dẫn màu xanh/cam liên hoàn từ A → R1 → R2 → R3 → C hoàn toàn tự động mà không cần gõ bất kỳ lệnh <code>ip mroute</code> tĩnh nào."
      ],
      exampleOrTip: "Đây là minh họa trực quan nhất cho sự phân công vai trò: <strong>IGMP</strong> lo đoạn cuối (R3 ↔ C), còn <strong>PIM</strong> lo đoạn lõi giữa các router (R3 ↔ R2 ↔ R1).",
      theorySectionId: "c6-igmp",
      relatedUids: ["Q-230", "Q-242"]
    },
    {
      num: 24,
      pdfPage: 24,
      img: "slides/ch6/s24.webp",
      title: "IGMP Demo (3): Host B tham gia cây đang hoạt động qua R2",
      summary: "Host B chạy iperf join nhóm (192.168.1.120, 226.96.1.1); R2 nhận IGMP Report từ B và tự động nối thêm nhánh Output enp0s3 vào bảng mroute để B nhận luồng song song với C.",
      details: [
        "<strong>Host B join nhóm:</strong> B gửi IGMPv3 Report tới R2 (mũi tên xanh nhỏ từ B hướng về R2). Vì R2 đã nằm sẵn trên cây phân phối từ R1 xuống R3 nên không cần kéo luồng mới từ R1 nữa.",
        "<strong>Cập nhật <code>show ip mroute</code> trên R2:</strong> Dòng <code>(192.168.1.120, 226.96.1.1)</code> có <code>Input = enp0s8</code> giờ có <strong>2 cổng Output</strong>: <code>enp0s3</code> (xuống B, gắn nhãn <code>IGMP</code>) và <code>enp0s9</code> (xuống R3).",
        "<strong>Kết quả:</strong> B nhận ngay dòng multicast ~1.05 Mbits/sec từ A song song với C."
      ],
      exampleOrTip: "Khi một trạm mới tham gia vào nhánh router đã có sẵn luồng trên cây (như R2), router đó chỉ việc thêm cổng Output mới vào bảng <code>mroute</code> mà không làm ảnh hưởng đến các nhánh khác.",
      theorySectionId: "c6-igmp",
      relatedUids: ["Q-240", "Q-241"]
    },
    {
      num: 25,
      pdfPage: 25,
      img: "slides/ch6/s25.webp",
      title: "IGMP Demo (4): Host C rời nhóm & R3 gửi IGMPv3 Query kiểm tra",
      summary: "Khi C kết thúc iperf, C gửi IGMPv3 Report block {192.168.1.120} tới 224.0.0.22; R3 lập tức gửi Group-and-Source-Specific Query (Max Resp Time 1.0s) để xác minh không còn ai nghe trên LAN trước khi cắt nhánh.",
      details: [
        "<strong>Log <code>tcpdump</code> giữa C và R3:</strong> (1) C (<code>192.168.3.115</code>) gửi tới <code>224.0.0.22</code> bản tin <code>igmp v3 report [gaddr 226.96.1.1 block { 192.168.1.120 }]</code> xin ngừng nhận từ nguồn A. (2) R3 (<code>192.168.3.1</code>) gửi ngay tới <code>226.96.1.1</code> bản tin <code>igmp query v3 [max resp time 1.0s] [gaddr 226.96.1.1 { 192.168.1.120 }]</code>.",
        "<strong>Ý nghĩa của Query 1.0s:</strong> R3 không cắt luồng ngay lập tức vì có thể trên cùng subnet <code>192.168.3.0/24</code> còn máy khác đang nghe; R3 đợi 1 giây xem có host nào trả lời Report hay không, nếu không mới cắt nhánh R2 → R3.",
        "<strong>Ghi chú nội dung slide:</strong> Phần văn bản bullet thứ 2 và ảnh output <code>R2# show ip mroute</code> trên slide bị lưu nhầm từ Slide 24; trên thực tế điểm nhấn của Slide 25 là 2 dòng log <code>tcpdump</code> minh họa quá trình C rời cây và B vẫn tiếp tục nhận bình thường."
      ],
      exampleOrTip: "Kinh nghiệm làm bài tập tình huống (Q-240, Q-241): Khi 1 trong 2 host trên cùng LAN rời nhóm, router biên gửi <strong>Group-Specific / Group-and-Source-Specific Query</strong> xuống LAN; host còn lại phải gửi Report xác nhận vẫn đang nghe thì router mới tiếp tục chuyển tiếp.",
      theorySectionId: "c6-igmp",
      relatedUids: ["Q-240", "Q-241", "Q-258"]
    },
    {
      num: 26,
      pdfPage: 26,
      img: "slides/ch6/s26.webp",
      title: "Bài thực hành IGMP: Theo dõi IGMPv3 giữa Host & Router",
      summary: "Hướng dẫn bài lab 3 router R1–R2–R3 và 3 host H1–H2–H3: dùng iperf trên H3 join SSM nguồn H1, kiểm tra IGMP Report/Query và bảng mroute tự động qua từng chặng.",
      details: [
        "<strong>Các bước thực hành chính:</strong> (1) Chạy <code>iperf</code> trên H3 join nhóm với nguồn H1; (2) Kiểm tra bảng IGMP và <code>mroute</code> trên R3 được tạo tự động; (3) Cấu hình join trên các liên kết R3–R2 và R2–R1 (khi thử nghiệm IGMP proxy/join giữa router) và kiểm tra R2, R1; (4) Phát UDP từ H1, kiểm chứng H3 nhận gói và bắt gói <code>tcpdump</code> phân tích các bản tin IGMPv3."
      ],
      exampleOrTip: "Khi dùng <code>tcpdump</code> bắt gói IGMP trên Linux, dùng bộ lọc <code>sudo tcpdump -n -i &lt;iface&gt; -vv proto \\igmp</code> (hoặc <code>igmp</code>) để đọc đầy đủ các trường <code>allow</code>, <code>block</code>, <code>to_in</code>, <code>to_ex</code>, <code>is_in</code>.",
      theorySectionId: "c6-igmp",
      relatedUids: ["Q-253", "Q-257"]
    },
    {
      num: 27,
      pdfPage: 27,
      img: "slides/ch6/s27.webp",
      title: "Phần 3: Lý thuyết Multicast Zone & Multicast Tree",
      summary: "Slide chuyển mục giới thiệu cơ sở lý thuyết đồ thị và các thuật toán dựng cây Multicast không chu trình: Flooding, Spanning Tree, Reverse Path Broadcasting (RPB) và Core-Based Trees (CBT).",
      details: [
        "<strong>Tại sao cần học lý thuyết cây:</strong> Để hiểu cơ chế hoạt động đằng sau các giao thức định tuyến multicast thực tế như MOSPF, DVMRP, và đặc biệt là họ PIM (PIM-DM, PIM-SM, PIM-SSM).",
        "<strong>Bài toán cốt lõi:</strong> Tìm cây phân phối tối ưu nối 1 hoặc nhiều nguồn tới tập trạm nghe nằm rải rác trên đồ thị mạng có chu trình mà không gây lặp gói tin và không quá tải bộ nhớ router."
      ],
      exampleOrTip: "Hãy nắm chắc 2 khái niệm nền tảng của phần này: <strong>SPT (Shortest Path Tree)</strong> và <strong>RPF (Reverse-Path Forwarding)</strong> — chìa khóa giải thích mọi sơ đồ ở phần PIM phía sau.",
      theorySectionId: "c6-trees",
      relatedUids: []
    },
    {
      num: 28,
      pdfPage: 28,
      img: "slides/ch6/s28.webp",
      title: "Khái niệm Multicast Zone & Multicast Tree",
      summary: "Định nghĩa Multicast Zone (vùng lan tỏa gắn với 1 địa chỉ group) và Multicast Tree (cấu trúc cây với Host là gốc/lá, Router là nút trong), đồng thời đặt bài toán xác định nút gốc và cây tối ưu.",
      details: [
        "<strong>Multicast Zone &amp; Multicast Tree (hình bên phải):</strong> Vòng nét đứt lớn bao quanh <code>R1, R2, R3, R4</code> là <em>Multicast tree</em>; các vùng xanh lá có vòng tròn đứt đoạn bao quanh các LAN của H1, H2, H3, H4 là vùng chạy <strong>IGMP</strong>. Toàn bộ vùng lan tỏa của group hợp thành <em>Multicast zone</em>. Lưu ý mũi tên đỏ từ host lạ bên trái R2 bị chặn ngoài cây.",
        "<strong>Cấu trúc nút của cây:</strong> <strong>Host</strong> đóng vai trò nút gốc (source) hoặc nút lá (receiver); <strong>Router</strong> là các nút bên trong.",
        "<strong>3 cách dựng cây &amp; bài toán nút gốc:</strong> Thủ công (<code>static</code>), IGMP (trên local link), và tự động bằng <em>multicast routing protocol</em>. Đặt câu hỏi: xác định gốc khi nào (lúc receiver chạy <code>iperf -H</code> hay lúc source chạy <code>iperf -c</code>) và xử lý ra sao khi có nhiều gốc?"
      ],
      exampleOrTip: "Trong đề thi hay hỏi nhận định: <em>\"Multicast Tree không được phép có chu trình\"</em> → <strong>Đúng!</strong> Nếu có chu trình, gói multicast được nhân bản liên tục sẽ tạo thành bão multicast (multicast storm) làm sập mạng ngay lập tức.",
      theorySectionId: "c6-trees",
      relatedUids: ["Q-228"]
    },
    {
      num: 29,
      pdfPage: 29,
      img: "slides/ch6/s29.webp",
      title: "Nguyên lý xây dựng cây: SPT & Reverse-Path Forwarding (RPF)",
      summary: "Giải thích cách cây hình thành dần dần khi có receiver mới join và giới thiệu 2 khái niệm trụ cột: Shortest Path Tree (SPT) và Reverse-Path Forwarding (RPF) để nối nhánh tối ưu về nguồn.",
      details: [
        "<strong>Hình thành cây theo từng yêu cầu Join:</strong> Khi H4 gửi IGMP Join (nhận group <code>226.96.1.1</code>, nguồn <code>H1</code>) tới router biên <code>R4</code>, <code>R4</code> phải chọn đường nối ngược lên cây multicast đang có (mũi tên màu cam trên sơ đồ cho thấy có nhiều đường khả dĩ từ R1/R2 qua R3 hoặc đi thẳng tới R4).",
        "<strong>Shortest Path Tree (SPT):</strong> Cây con có gốc tại nguồn (hoặc một nút thuộc cây) lan tỏa tới các trạm nghe theo đường đi tối ưu nhất.",
        "<strong>Reverse-Path Forwarding (RPF — mũi tên đỏ lớn):</strong> Thay vì tính xuôi từ nguồn, router lá (<code>R4</code>) tra bảng unicast routing để tìm <strong>đường đi ngược tối ưu quay về Source (H1)</strong> nhằm xác định đúng nút cha (upstream router) và tự gắn cành vào cây. Trên hình, mũi tên đỏ chạy thẳng theo tuyến tối ưu R1 → R4, còn hướng đi vòng từ R3 sang R4 bị loại."
      ],
      exampleOrTip: "Bản chất của <strong>RPF Check</strong>: Router nhận gói multicast từ nguồn S trên cổng I; nó tra bảng unicast xem để đi tới S thì phải ra cổng nào. Nếu cổng đó <strong>trùng với I</strong> → RPF Pass (nhận); nếu khác I → RPF Fail (hủy gói để chống lặp!).",
      theorySectionId: "c6-trees",
      relatedUids: ["Q-242", "Q-244"]
    },
    {
      num: 30,
      pdfPage: 30,
      img: "slides/ch6/s30.webp",
      title: "Thuật toán Tràn (Flooding)",
      summary: "Phân tích kỹ thuật đơn giản nhất: chuyển tiếp gói multicast ra mọi router láng giềng trừ cổng nhận vào và chặn gói đã xử lý để tránh lặp vòng; phù hợp AS nhỏ nhưng không mở rộng được ra Internet.",
      details: [
        "<strong>Cơ chế trên sơ đồ (H1 → R1 → R3 → R2 → R1):</strong> H1 gửi gói vào R1; R1 chuyển sang R3; R3 chuyển xuống H3 và sang R2; R2 chuyển xuống H2 đồng thời đẩy ngược về R1. Tại R1, vì gói tin này <strong>đã được xử lý trước đó</strong> nên bị hủy bỏ (biểu tượng cấm đỏ) nhằm cắt vòng lặp <code>R1-R3-R2-R1</code>.",
        "<strong>Ưu điểm:</strong> Cực kỳ đơn giản, không đòi hỏi giao thức định tuyến multicast phức tạp.",
        "<strong>Nhược điểm:</strong> Router phải lưu cache/vết tất cả gói đã xử lý để kiểm tra chống lặp → tốn CPU và bộ nhớ; lưu lượng lan tràn khắp nơi nên <strong>không thể áp dụng cho Internet</strong>."
      ],
      exampleOrTip: "Ghi nhớ: Nhược điểm lớn nhất của Flooding thuần túy là <strong>tốn tài nguyên lưu vết chống lặp</strong> và chỉ dùng được trong phạm vi liên mạng nhỏ (AS).",
      theorySectionId: "c6-trees",
      relatedUids: ["EXT-053"]
    },
    {
      num: 31,
      pdfPage: 31,
      img: "slides/ch6/s31.webp",
      title: "Thuật toán Cây khung (Spanning Tree)",
      summary: "Cải tiến từ Flooding bằng cách rút trích một cây khung không chu trình phủ hết các nút từ đồ thị mạng đầy đủ và chỉ flood trên các nhánh thuộc cây khung, nhưng lại gây dồn ứ lưu lượng.",
      details: [
        "<strong>Cách làm trên sơ đồ:</strong> Từ đồ thị kết nối chằng chịt ở trên (có nhiều chu trình), thuật toán chọn ra một tập con liên kết tạo thành <strong>Cây khung (Spanning Tree)</strong> có gốc R ở dưới (mũi tên xanh dương). Router chỉ flood gói tin qua các giao diện tham gia cây khung.",
        "<strong>Ưu điểm:</strong> Triệt tiêu hoàn toàn vòng lặp ở tầng kiến trúc, không cần lưu bảng vết từng gói như Flooding.",
        "<strong>Hạn chế:</strong> Tất cả mọi nhóm multicast đều chạy chung trên 1 cây khung duy nhất → lưu lượng bị dồn ép vào các liên kết của cây khung gây <strong>tắc nghẽn</strong>, trong khi các liên kết ngoài cây bị bỏ không."
      ],
      exampleOrTip: "Spanning Tree loại bỏ được vòng lặp nhưng lại tạo ra <strong>nút thắt cổ chai</strong> và không tìm được đường đi tối ưu riêng cho từng nguồn.",
      theorySectionId: "c6-trees",
      relatedUids: ["EXT-053"]
    },
    {
      num: 32,
      pdfPage: 32,
      img: "slides/ch6/s32.webp",
      title: "Thuật toán Quảng bá ngược (RPB — Reverse Path Broadcasting)",
      summary: "Xây dựng cây khung riêng theo từng cặp (Source, Group) bằng cách kiểm tra liên kết nhận tin có nằm trên đường SPT quay ngược về nguồn hay không; triển khai thực tế qua MOSPF và DVMRP.",
      details: [
        "<strong>Nguyên lý RPB trên sơ đồ:</strong> H4 join nhóm <code>232.43.211.234</code> (dải SSM) nhận từ nguồn H1. Router kiểm tra liên kết nhận gói so với đường đi tối ưu <code>SPT (H1–R4)</code> (đường cam từ R1 → R3 → R4). Nhánh đi thẳng tới R4 từ R1 và từ R2 sang R4 <strong>không thuộc SPT</strong> nên bị chặn (2 biểu tượng cấm đỏ); chỉ nhánh qua R3 thuộc SPT mới được gắn vào cây.",
        "<strong>2 cách triển khai RPB:</strong> (1) Duy trì toàn bộ thông tin đồ thị/cây trên mọi router → <strong>MOSPF (RFC 1584)</strong> mở rộng từ OSPF; (2) Không lưu toàn bộ cây, mỗi router chỉ biết cha và con trực tiếp, lần ngược SPT gặp nút thuộc cây (như R3) thì gắn vào → <strong>DVMRP (RFC 1075)</strong> mở rộng từ Distance Vector (RIP)."
      ],
      exampleOrTip: "Lưu ý bẫy thi (EXT-060): <strong>MOSPF</strong> và <strong>DVMRP</strong> đều dùng thuật toán <strong>RPB</strong> (Source-Based Tree) nhưng bị ràng buộc chặt vào 1 giao thức IGP duy nhất (OSPF hoặc RIP), kém linh hoạt hơn PIM!",
      theorySectionId: "c6-trees",
      relatedUids: ["EXT-060"]
    },
    {
      num: 33,
      pdfPage: 33,
      img: "slides/ch6/s33.webp",
      title: "Thuật toán Core-Based Trees (CBT — RFC 2210)",
      summary: "Giải quyết vấn đề hiệu năng khi tính SPT trên mạng lớn bằng cách dựng sẵn một cây lõi (Core Tree) làm xương sống dùng chung; mọi nhóm nối vào Core Tree thay vì tìm về tận từng nguồn.",
      details: [
        "<strong>Giải pháp trên sơ đồ bên phải:</strong> Các nút đen (<em>Core router</em>) nối với nhau bằng các đoạn nét liền đậm tạo thành <strong>CBT backbone (cây lõi)</strong>; các nút trắng là <em>Non-core router</em>. Gói tin multicast đến từ một nhánh (mũi tên đứt nét <em>Incoming multicast packet</em>) đi vào cây lõi rồi tỏa ra tất cả các nhánh thành viên khác.",
        "<strong>Cơ chế Join &amp; Gửi tin:</strong> Host muốn vào nhóm chỉ cần tìm SPT nối vào một nút thuộc cây lõi. Nếu <strong>source nằm trong nhóm</strong>, nó gửi thẳng gói theo cây; nếu <strong>source nằm ngoài nhóm</strong>, nó gửi gói <em>unicast</em> tới một thành viên của cây (hoặc tới cây lõi) để bắt đầu phát tán trên cây.",
        "<strong>Thiết lập Core Router:</strong> Thường thực hiện thủ công dựa trên băng thông vật lý và thống kê lưu lượng mạng."
      ],
      exampleOrTip: "<strong>CBT</strong> chính là tiền thân trực tiếp của giao thức <strong>PIM Sparse Mode (PIM-SM)</strong>, trong đó khái niệm <em>Core</em> phát triển thành <strong>Rendezvous Point (RP)</strong>.",
      theorySectionId: "c6-trees",
      relatedUids: ["Q-245", "EXT-053"]
    },
    {
      num: 34,
      pdfPage: 34,
      img: "slides/ch6/s34.webp",
      title: "Tổng kết so sánh Source-Based Tree (S, G) vs. Shared Tree (*, G)",
      summary: "Đối chiếu hai họ thuật toán dựng cây multicast: Source-Based Tree tối ưu đường đi nhưng độ phức tạp O(S × G), còn Shared Tree dùng điểm hẹn RP giảm trạng thái router xuống O(G) nhưng đường đi chưa tối ưu.",
      details: [
        "<strong>1. Source-Based Tree <code>(S, G)</code>:</strong> Tính SPT trực tiếp tới từng nguồn phát S → <strong>đường truyền tối ưu nhất</strong> (trễ thấp). Tuy nhiên, mỗi router phải lưu trạng thái cho mọi cặp nguồn-nhóm → độ phức tạp bộ nhớ <strong><code>O(S × G)</code></strong>.",
        "<strong>2. Shared Tree <code>(*, G)</code>:</strong> Dùng chung một nút gốc gọi là <strong>Rendezvous Point (RP)</strong> cho mọi nguồn của nhóm G → độ phức tạp giảm mạnh chỉ còn <strong><code>O(G)</code></strong>, mở rộng tốt trên mạng lớn.",
        "<strong>Đánh đổi của Shared Tree:</strong> Đường đi từ nguồn qua RP tới người nhận thường dài hơn (không tối ưu), và việc đặt/chọn RP phụ thuộc vào quy hoạch của quản trị viên."
      ],
      exampleOrTip: "Câu so sánh kinh điển rất hay hỏi: Source-Based Tree tốn <strong><code>O(S × G)</code></strong> trạng thái nhưng đường truyền tối ưu; Shared Tree tốn <strong><code>O(G)</code></strong> trạng thái (dùng RP) nhưng đường đi vòng qua RP kém tối ưu.",
      theorySectionId: "c6-trees",
      relatedUids: ["Q-245", "EXT-053"]
    },
    {
      num: 35,
      pdfPage: 35,
      img: "slides/ch6/s35.webp",
      title: "Phần 4: Giao thức Định tuyến Multicast (Multicast Routing Protocol)",
      summary: "Slide chuyển mục bước vào các giao thức định tuyến Multicast thực tế trên mạng IP, trọng tâm là bộ giao thức PIM (Protocol-Independent Multicast).",
      details: [
        "<strong>Chuyển từ lý thuyết sang giao thức:</strong> Sau khi nắm được RPB và CBT, phần này trình bày cách đóng gói các thuật toán đó thành giao thức chạy trên router thực tế: MOSPF, DVMRP và đặc biệt là <strong>PIM-DM</strong>, <strong>PIM-SM</strong>, <strong>PIM-SSM</strong>.",
        "<strong>Trọng tâm ôn thi:</strong> Nắm vững từng bước bắt tay/tỉa cành bằng hình vẽ của PIM-DM (Flood, Prune, Assert, Join Override, Graft) và PIM-SM (RP, Register, Register-Stop, SPT Switchover)."
      ],
      exampleOrTip: "Hãy chú ý theo dõi màu sắc mũi tên trên các sơ đồ từ Slide 38 đến Slide 50: <strong>Tím = Data</strong>, <strong>Xanh lá / Vàng = Control</strong>.",
      theorySectionId: "c6-pim",
      relatedUids: []
    },
    {
      num: 36,
      pdfPage: 36,
      img: "slides/ch6/s36.webp",
      title: "Tổng quan về Multicast Routing Protocol & Phân loại",
      summary: "Phân biệt nhóm giao thức phụ thuộc IGP (MOSPF, DVMRP) với PIM (độc lập unicast routing) và 2 chế độ hoạt động theo mật độ người nghe: PIM-DM (dày đặc) và PIM-SM (thưa thớt).",
      details: [
        "<strong>Vai trò trong mô hình 2 pha:</strong> Giao thức định tuyến multicast kết nối các router để dựng cây (pha 1); sau đó pha 2 chuyển tiếp &amp; nhân bản gói tin dựa trên bảng multicast routing vừa dựng.",
        "<strong>Nhóm phụ thuộc Unicast Routing Protocol:</strong> Mở rộng trên OSPF có <strong>MOSPF (RFC 1584)</strong>; mở rộng trên RIP/Distance Vector có <strong>DVMRP (RFC 1075)</strong>.",
        "<strong>Nhóm độc lập Unicast Routing Protocol — PIM:</strong> Không cần quan tâm bên dưới đang chạy OSPF, RIP, BGP hay Static Route. Chia làm 2 chế độ theo bài toán mở rộng (scalability): <strong>PIM Dense Mode (PIM-DM)</strong> cho vùng trạm nhận dày đặc và <strong>PIM Sparse Mode (PIM-SM)</strong> cho vùng thưa thớt."
      ],
      exampleOrTip: "Tại sao PIM phổ biến nhất thực tế? Vì các AS khác nhau trên Internet dùng các giao thức unicast khác nhau (OSPF, IS-IS, RIP, BGP), chỉ có <strong>PIM</strong> mới độc lập và chạy xuyên nhiều AS được.",
      theorySectionId: "c6-pim",
      relatedUids: ["Q-244", "EXT-060"]
    },
    {
      num: 37,
      pdfPage: 37,
      img: "slides/ch6/s37.webp",
      title: "Kiến trúc Protocol-Independent Multicast (PIM)",
      summary: "Tóm tắt bản chất của PIM (độc lập giao thức unicast, lấy thông tin đường đi từ bất kỳ bảng unicast nào) và 3 biến thể vận hành: PIM-DM (intra-AS), PIM-SM (inter-AS) và PIM-SSM (tập con của PIM-SM).",
      details: [
        "<strong>Độc lập giao thức Unicast:</strong> PIM không tự trao đổi thông tin topology mới mà <em>trích xuất trực tiếp đường đi ngắn nhất từ bảng định tuyến unicast hiện có</em> để thực hiện RPF check — nhờ đó hoạt động được xuyên qua nhiều AS.",
        "<strong>Chiến lược:</strong> Trên mạng diện rộng thưa thớt (sparse internet), flooding cực kỳ lãng phí và khó dựng cây khung chung toàn cầu, nên PIM tập trung dùng các tuyến unicast ngắn nhất.",
        "<strong>3 chế độ hoạt động:</strong> <strong>Dense Mode (PIM-DM)</strong> cho mạng nội bộ (intra-AS); <strong>Sparse Mode (PIM-SM)</strong> cho liên mạng rộng (inter-AS); và <strong>PIM-SSM (Source-Specific Multicast)</strong> là một <strong>tập con của PIM-SM</strong> (dùng dải <code>232.0.0.0/8</code>, nối thẳng cây <code>(S, G)</code> không cần RP)."
      ],
      exampleOrTip: "Câu hỏi cực dễ dính bẫy (Q-248): <em>PIM-SSM là tập con của chế độ nào?</em> → Luôn chọn <strong>PIM Sparse Mode (PIM-SM)</strong> (không phải PIM-DM!).",
      theorySectionId: "c6-pim",
      relatedUids: ["Q-242", "Q-244", "Q-248"]
    },
    {
      num: 38,
      pdfPage: 38,
      img: "slides/ch6/s38.webp",
      title: "Nguyên lý PIM Dense Mode (PIM-DM): Flood & Prune",
      summary: "Giới thiệu 4 giai đoạn dựng và duy trì cây của PIM-DM trên mô hình mạng dày đặc H1–R1..R9–H2,H3,H4: Flooding toàn mạng, tỉa nhánh sai RPF, bầu Assert trên LAN chung và tỉa/nối nhánh lá.",
      details: [
        "<strong>Môi trường phù hợp:</strong> Mạng nội bộ (intra-AS) nơi có rất nhiều trạm nhận phân bố dày đặc (ví dụ phát livestream hội thảo tới toàn bộ máy trong trường đại học).",
        "<strong>Cơ chế cốt lõi (Flood &amp; Prune):</strong> Ban đầu tràn luồng dữ liệu ra toàn bộ mạng, sau đó cắt tỉa các nhánh thừa theo 3 hướng: (1) <strong>Tỉa upstream:</strong> loại bỏ nhánh không nằm trên đường RPF về nguồn; (2) <strong>Tỉa downstream:</strong> cắt nhánh không có trạm nhận (host/router); (3) <strong>Tỉa nút cha thừa (Assert):</strong> khi ≥2 router cùng đổ gói xuống 1 LAN chung, bầu chọn 1 router duy nhất.",
        "<strong>Chu kỳ làm mới &amp; nối nhánh mới:</strong> Nhánh bị cắt tỉa sẽ hết hạn định kỳ (chu kỳ <em>Flood &amp; Prune</em> lặp lại khoảng 3 phút/lần hoặc duy trì bằng thông điệp <em>State Refresh</em>), hoặc được nối lại ngay lập tức bằng bản tin <strong>Graft</strong> khi có trạm nghe mới (như H4)."
      ],
      exampleOrTip: "Tình huống thực tế kinh điển (Q-247): Trường ĐH BKHN truyền hình trực tuyến từ hội trường C2 tới toàn bộ máy tính trong khuôn viên trường → trạm nhận dày đặc, nội bộ 1 AS → dùng <strong>PIM-DM</strong>!",
      theorySectionId: "c6-pim",
      relatedUids: ["Q-247", "EXT-054", "EXT-055"]
    },
    {
      num: 39,
      pdfPage: 39,
      img: "slides/ch6/s39.webp",
      title: "PIM-DM Demo (1): Pha Flooding ban đầu từ H1",
      summary: "Khi nguồn H1 bắt đầu phát tin, dữ liệu (mũi tên tím) được tràn qua R1, R2 xuống mọi router láng giềng R3..R9 trừ cổng nhận vào; tại R8 không có host đăng ký IGMP nên chưa đổ xuống LAN dưới.",
      details: [
        "<strong>Diễn biến đường đi mũi tên tím (Data) trên hình:</strong> H1 phát vào LAN trên cùng tới cả <code>R1</code> và <code>R2</code>. <code>R1</code> đẩy xuống <code>R3</code>; <code>R2</code> đẩy sang cả <code>R3</code> lẫn <code>R4</code>.",
        "<strong>Tại LAN giữa R3, R4 và R7:</strong> Cả <code>R3</code> và <code>R4</code> đều đổ data xuống cùng segment LAN này → <code>H2</code> nhận được data và <code>R7</code> nhận data đẩy tiếp sang <code>R8</code> (lưu ý R8 kiểm tra không có host nào join IGMP trên LAN bên dưới nên dừng lại không flood xuống LAN đó).",
        "<strong>Nhánh phải (R4 → R5 → R6, R9):</strong> <code>R4</code> đẩy sang <code>R5</code>; <code>R5</code> đẩy vào segment nối <code>R6</code> và <code>R9</code>. <code>R9</code> thấy có <code>H3</code> đang nghe nên chuyển tiếp xuống <code>H3</code>; <code>R6</code> không có người nghe ở nhánh phải."
      ],
      exampleOrTip: "Quan sát kỹ ở Slide 39 đang có 2 vấn đề lãng phí cần xử lý ở các bước sau: (1) <code>R3</code> nhận trùng data từ cả <code>R1</code> và <code>R2</code>; (2) <code>R3</code> và <code>R4</code> cùng phát song song vào chung 1 LAN chứa <code>H2</code> và <code>R7</code>!",
      theorySectionId: "c6-pim",
      relatedUids: ["Q-247"]
    },
    {
      num: 40,
      pdfPage: 40,
      img: "slides/ch6/s40.webp",
      title: "PIM-DM Demo (2): Tỉa cành Upstream bằng RPF & Prune",
      summary: "Router R3 nhận trùng data từ cả R1 và R2; R3 thực hiện RPF check về H1 (đường đứt nét đỏ qua R1), xác định R2 không nằm trên RPF nên gửi thông điệp Prune cắt đường từ R2.",
      details: [
        "<strong>Kiểm tra RPF tại R3:</strong> Đường đứt nét đỏ đánh dấu <code>RPF</code> chỉ từ <code>R3 → R1 → H1</code> (cổng nối R1 là RPF interface hợp lệ để quay về nguồn H1).",
        "<strong>Hành động cắt nhánh:</strong> Vì luồng data tím từ <code>R2 → R3</code> đi vào cổng không phải RPF interface, <code>R3</code> hủy gói đến từ R2 và gửi thông điệp điều khiển <strong><code>Prune</code></strong> (mũi tên xanh lá) ngược lên <code>R2</code>.",
        "<strong>Kết quả:</strong> <code>R2</code> nhận <code>Prune</code> và ngừng chuyển tiếp luồng multicast trên liên kết <code>R2–R3</code>."
      ],
      exampleOrTip: "Nhớ phân biệt 2 loại tỉa bằng <code>Prune</code> trong PIM-DM: Slide 40 là <strong>tỉa do sai RPF</strong> (nhận trùng từ 2 upstream); Slide 42 mới là <strong>tỉa do không có người nghe downstream</strong>.",
      theorySectionId: "c6-pim",
      relatedUids: ["Q-244"]
    },
    {
      num: 41,
      pdfPage: 41,
      img: "slides/ch6/s41.webp",
      title: "PIM-DM Demo (3): Bầu chọn Router chuyển tiếp bằng Assert",
      summary: "Trên đoạn LAN dùng chung giữa R3, R4, R7 và H2, cả R3 và R4 đều đang đẩy multicast data xuống; chúng trao đổi thông điệp PIM Assert để bầu duy nhất R3 chuyển tiếp, còn R4 ngừng lại.",
      details: [
        "<strong>Vấn đề trùng lặp trên LAN (Multi-access):</strong> Sau bước 2, <code>R3</code> nhận data từ R1 và đẩy xuống LAN chung; cùng lúc <code>R4</code> nhận data từ R2 và cũng đẩy xuống chính LAN đó (2 mũi tên tím song song đâm vào LAN). Nếu giữ cả hai, <code>H2</code> và <code>R7</code> sẽ nhận mọi gói tin bị nhân đôi!",
        "<strong>Cơ chế <code>Assert</code> (2 mũi tên xanh lá từ R3 và R4):</strong> Cả <code>R3</code> và <code>R4</code> cùng gửi bản tin <strong>PIM Assert</strong> vào LAN chung để so sánh thông số định tuyến về nguồn H1 (ưu tiên theo thứ tự: Administrative Distance nhỏ nhất → Unicast Metric nhỏ nhất về S → IP lớn nhất nếu hòa).",
        "<strong>Kết quả:</strong> <code>R3</code> thắng bầu chọn và tiếp tục đẩy data xuống LAN cho <code>H2</code> và <code>R7</code>; <code>R4</code> thua và chuyển cổng nối LAN đó sang trạng thái ngừng chuyển tiếp (Pruned/Assert Loser), nhưng R4 vẫn tiếp tục chuyển tiếp nhánh sang <code>R5</code>."
      ],
      exampleOrTip: "Câu tủ EXT-054: Khi 2 router (R3 và R4) cùng chuyển tiếp multicast vào chung một mạng LAN downstream → dùng thủ tục <strong>PIM Assert</strong> để bầu duy nhất 1 router phục vụ LAN đó.",
      theorySectionId: "c6-pim",
      relatedUids: ["EXT-054"]
    },
    {
      num: 42,
      pdfPage: 42,
      img: "slides/ch6/s42.webp",
      title: "PIM-DM Demo (4): Tỉa cành Downstream (Prune) & Join Override",
      summary: "R6 và R8 không có người nghe nên gửi Prune lên R5 và R7; tuy nhiên trên liên kết dùng chung của R5–R6–R9, R9 gửi Join (Override) để giữ luồng cho H3, còn R7 vẫn giữ luồng từ R3 vì có H2 nghe chung LAN.",
      details: [
        "<strong>Tỉa ở nhánh R8 → R7:</strong> <code>R8</code> không có trạm nhận downstream nên gửi <code>Prune</code> (mũi tên xanh lá) về <code>R7</code>, làm <code>R7</code> ngừng đẩy data sang <code>R8</code>. Lưu ý: trên LAN phía trên giữa R3 và R7 còn có <code>H2</code> đang nghe, nên R7 không gửi Prune cắt R3 (hoặc nếu gửi thì R3 vẫn giữ vì H2; slide lưu ý R7 tiếp tục giữ nhận từ R3).",
        "<strong>Tình huống <code>Join (override)</code> giữa R5, R6 và R9:</strong> <code>R5</code> đẩy data ra một segment LAN nối chung tới cả <code>R6</code> và <code>R9</code>. <code>R6</code> không có người nghe nên gửi <code>Prune</code> (mũi tên xanh lá) về <code>R5</code>. Ngay khi nghe thấy bản tin Prune này trên link chung, <code>R9</code> (đang phục vụ <code>H3</code>) lập tức gửi bản tin <strong><code>Join (override)</code></strong> (mũi tên vàng) lên <code>R5</code> để hủy hiệu lực Prune của R6 → <code>R5</code> bỏ qua Prune và tiếp tục phát cho R9 → H3."
      ],
      exampleOrTip: "<strong>Join Override</strong> là cơ chế cực thông minh trên mạng chia sẻ (LAN/Ethernet): chỉ cần 1 router (R9) còn cần dữ liệu trên link chung, nó có khoảng thời gian ngắn (override interval) để phát <code>Join</code> chặn lệnh <code>Prune</code> của router hàng xóm (R6).",
      theorySectionId: "c6-pim",
      relatedUids: ["EXT-054"]
    },
    {
      num: 43,
      pdfPage: 43,
      img: "slides/ch6/s43.webp",
      title: "PIM-DM Demo (5): Nối lại cành bị tỉa tức thời bằng Graft",
      summary: "Khi trạm nghe mới H4 xuất hiện và gửi IGMP Join tới R8, R8 không cần đợi chu kỳ flood tiếp theo mà gửi ngay thông điệp PIM Graft tới R7 để xin nối lại luồng multicast xuống cho H4.",
      details: [
        "<strong>Kích hoạt từ trạm lá H4:</strong> <code>H4</code> gửi <code>IGMP Join</code> (mũi tên vàng hướng lên) cho router biên <code>R8</code>.",
        "<strong>Gửi thông điệp <code>Graft</code> (mũi tên xanh lá từ R8 → R7):</strong> Vì nhánh <code>R7–R8</code> vừa bị tỉa ở bước trước, <code>R8</code> chủ động gửi bản tin <strong>PIM Graft</strong> ngược lên nút cha <code>R7</code> để yêu cầu nối lại nhánh.",
        "<strong>Khôi phục luồng tức thời:</strong> <code>R7</code> kiểm tra thấy mình vẫn đang nhận multicast data từ <code>R3</code> → chấp nhận yêu cầu Graft (gửi lại Graft-Ack) và mở lại luồng data tím sang <code>R8 → H4</code> ngay lập tức."
      ],
      exampleOrTip: "Câu tủ EXT-055: Trong PIM-DM, để khôi phục ngay một nhánh đã bị tỉa (Pruned) khi xuất hiện host mới join IGMP (không phải chờ chu kỳ Flood &amp; Prune 3 phút), router dùng thông điệp <strong><code>Graft</code></strong>!",
      theorySectionId: "c6-pim",
      relatedUids: ["EXT-055"]
    },
    {
      num: 44,
      pdfPage: 44,
      img: "slides/ch6/s44.webp",
      title: "Kiến trúc PIM Sparse Mode (PIM-SM) & Điểm hẹn RP",
      summary: "Giới thiệu PIM-SM dựa trên thuật toán CBT với điểm hẹn Rendezvous Point (RP) cho mạng rộng thưa thớt (multi-AS), phân định vai trò FHR (R1), LHR (R4, R5) và nhu cầu tối ưu cây.",
      details: [
        "<strong>Tại sao cần PIM-SM:</strong> Phù hợp với mạng diện rộng (multi-AS) nơi người nghe thưa thớt — không thể dùng flooding như PIM-DM.",
        "<strong>3 vai trò router trên sơ đồ:</strong> (1) <strong>FHR (First Hop Router — <code>R1</code>, vòng xanh lá):</strong> nối trực tiếp tới mạng có Source; (2) <strong>LHR (Last Hop Router — <code>R4, R5</code>, vòng đỏ):</strong> nối trực tiếp tới mạng có Receiver; (3) <strong>RP (Rendezvous Point):</strong> điểm hẹn trung tâm giúp nguồn phát và trạm nhận tìm thấy nhau.",
        "<strong>2 giai đoạn vận hành:</strong> Ban đầu nối 2 cây lại với nhau — <em>Source Tree</em> (từ Source đến RP, đường tím đứt) và <em>Shared Tree</em> (từ RP đến các Receiver qua R4, R5, đường đỏ đứt). Sau khi LHR biết nguồn thật, thực hiện khâu <strong>tối ưu cây</strong> (mũi tên xanh lá đậm nối thẳng <code>R1 → R4</code>, bỏ qua đường vòng qua RP)."
      ],
      exampleOrTip: "Ghi nhớ: PIM-SM dùng mô hình <strong>Explicit Join</strong> (chỉ router nào chủ động gửi Join mới được kéo dữ liệu về), trái ngược hoàn toàn với mô hình <em>Flood &amp; Prune</em> của PIM-DM.",
      theorySectionId: "c6-pim",
      relatedUids: ["Q-243", "EXT-056"]
    },
    {
      num: 45,
      pdfPage: 45,
      img: "slides/ch6/s45.webp",
      title: "Vai trò của Rendezvous Point (RP) trong PIM-SM",
      summary: "Làm rõ cách RP giúp dựng cây (*, G) khi nguồn phát chưa xuất hiện, cách nguồn mới đăng ký (Register) với RP và cách tối ưu cây bằng RPF về nguồn khi đã biết IP nguồn (H, G).",
      details: [
        "<strong>Chú giải 2 đường đứt nét trên sơ đồ:</strong> Đường màu đỏ biểu diễn cây chung <strong><code>(*, G)</code></strong> (RP ↔ R4 ↔ R5 ↔ Receivers); đường màu tím biểu diễn cây riêng theo nguồn <strong><code>(H, G)</code></strong> (Source → R1 → R2 → RP → R4 → Receivers và nhánh tối ưu thẳng <code>R1 → R4</code>).",
        "<strong>Quy trình tổng quát:</strong> Trước khi nguồn phát xuất hiện, các LHR dựng trước cây <code>(*, G)</code> hướng về RP. Khi có nguồn phát (hoặc thêm <em>New Source</em> nối ở R3), FHR đăng ký nguồn với RP để nối cây gốc nguồn vào RP. Sau khi biết nguồn cụ thể, LHR chạy RPF thẳng về nguồn để tối ưu đường truyền."
      ],
      exampleOrTip: "Nhớ kỹ Q-245: Ở bước đầu tiên khi RP đóng vai trò đại diện cho nguồn phát chưa xác định, cú pháp mô tả cây multicast là <strong><code>(*, G)</code></strong>.",
      theorySectionId: "c6-trees",
      relatedUids: ["Q-245", "Q-243"]
    },
    {
      num: 46,
      pdfPage: 46,
      img: "slides/ch6/s46.webp",
      title: "PIM-SM Demo (1): H2 Join Shared Tree (*, G) về RP",
      summary: "Receiver H2 gửi IGMP Join nhóm (*, G) tới LHR R4; R4 tra RPF về RP và gửi PIM (*, G) Join tới RP để khởi tạo trạng thái (*, G) dọc theo đường từ R4 đến RP.",
      details: [
        "<strong>Bước 1 (Host → LHR):</strong> Host <code>H2</code> muốn nghe nhóm <code>G</code> (chưa biết nguồn) nên gửi <code>IGMP Join</code> (mũi tên vàng) tới router biên <code>R4</code>.",
        "<strong>Bước 2 (LHR → RP):</strong> <code>R4</code> khởi tạo trạng thái <code>(*, G) State</code>, xác định đường RPF về <code>RP</code> và gửi thông điệp điều khiển <strong><code>(*, G) Join</code></strong> (mũi tên xanh lá) hướng thẳng về RP.",
        "<strong>Bước 3 (Tại RP):</strong> <code>RP</code> nhận được <code>(*, G) Join</code> và khởi tạo trạng thái <code>(*, G) State</code> ghi nhận cổng hướng về R4 vào danh sách chuyển tiếp."
      ],
      exampleOrTip: "Trong Shared Tree <code>(*, G)</code>, mọi thao tác kiểm tra <strong>RPF check</strong> của LHR đều tính đường quay về địa chỉ của <strong>RP</strong> (chưa dùng địa chỉ nguồn S).",
      theorySectionId: "c6-pim",
      relatedUids: ["Q-243", "Q-245", "EXT-056"]
    },
    {
      num: 47,
      pdfPage: 47,
      img: "slides/ch6/s47.webp",
      title: "PIM-SM Demo (2): FHR gửi PIM-Register & RP kéo (S, G) Join",
      summary: "Khi nguồn H1 bắt đầu phát tin, FHR R1 đóng gói dữ liệu vào thông điệp PIM-Register (unicast) gửi tới RP; RP nhận được liền kéo PIM (S, G) Join ngược qua R2 về R1 để nhận luồng gốc.",
      details: [
        "<strong>Gửi <code>PIM-Register</code>:</strong> Nguồn <code>H1</code> phát dữ liệu tím tới <code>R1</code> (FHR). <code>R1</code> tạo trạng thái <code>(H1, G) State</code> và gửi bản tin <strong><code>Register</code></strong> (đóng gói unicast, mũi tên xanh lá phía trên nối R1 → RP) để thông báo cho RP biết sự tồn tại của nguồn H1 (kèm gói tin dữ liệu đầu tiên để RP chuyển tạm qua đường đứt tím xuống R4 → H2).",
        "<strong>RP dựng Source Tree về FHR:</strong> Khi nhận được Register, <code>RP</code> xác định đường RPF ngược về <code>R1</code> (qua <code>R2</code>) và lần lượt gửi các bản tin <strong><code>PIM (S, G) Join</code></strong> (2 mũi tên xanh lá <code>RP → R2 → R1</code>) để dựng cành cây gốc nguồn <code>R1 → R2 → RP</code>."
      ],
      exampleOrTip: "Đi thi nhớ đúng cặp thông điệp tại FHR và RP: FHR (R1) chủ động gửi <strong><code>PIM-Register</code></strong> dạng <strong>unicast</strong> tới RP; còn RP phản hồi bằng cách gửi <strong><code>PIM (S, G) Join</code></strong> ngược về R1.",
      theorySectionId: "c6-pim",
      relatedUids: ["EXT-056"]
    },
    {
      num: 48,
      pdfPage: 48,
      img: "slides/ch6/s48.webp",
      title: "PIM-SM Demo (3): RP gửi Register-Stop & Chuyển tiếp qua RP",
      summary: "Khi luồng multicast gốc chảy đều đặn theo đường R1 → R2 → RP, RP gửi Register-Stop về R1 để dừng đóng gói unicast; toàn bộ dữ liệu đi qua đường nối H1 → R1 → R2 → RP → R4 → H2.",
      details: [
        "<strong>Thông điệp <code>Register-Stop</code> (mũi tên xanh lá RP → R1):</strong> Báo cho <code>R1</code> biết RP đã nhận được luồng multicast gốc trực tiếp trên Source Tree (mũi tên tím liền <code>R1 → R2 → RP</code>), nên R1 không cần tốn công đóng gói gói tin Register unicast nữa.",
        "<strong>Đường truyền hiện tại:</strong> Dữ liệu chảy liên tục <code>H1 → R1 → R2 → RP → R4 → H2</code> (nối Source Tree tới RP với Shared Tree từ RP xuống H2).",
        "<strong>Nhược điểm cần khắc phục:</strong> Cây chưa tối ưu (đường thẳng <code>R1 → R4</code> ngắn hơn nhiều so với đi vòng qua <code>R2 → RP → R4</code>) và <code>RP</code> dễ bị quá tải nếu phải gánh toàn bộ lưu lượng của mọi nhóm multicast."
      ],
      exampleOrTip: "Cơ chế <code>Register</code> → <code>(S, G) Join</code> → <code>Register-Stop</code> giúp chuyển luồng từ dạng đóng gói unicast sang chuyển tiếp multicast thuần túy về RP trước khi thực hiện SPT Switchover.",
      theorySectionId: "c6-pim",
      relatedUids: ["EXT-056"]
    },
    {
      num: 49,
      pdfPage: 49,
      img: "slides/ch6/s49.webp",
      title: "PIM-SM Demo (4): Tối ưu cây — SPT Switchover & Cắt bỏ RP",
      summary: "LHR R4 đã biết nguồn phát H1 nên gửi (S, G) Join thẳng về R1 theo RPF; ngay khi nhận được data trực tiếp từ R1, R4 gửi (S, G) RP Prune cắt đường vòng qua RP và RP gửi (S, G) Prune cắt R2–R1.",
      details: [
        "<strong>Bước 1 — Kéo nhánh ngắn nhất (<code>(S, G) Join</code>):</strong> <code>R4</code> đã biết nguồn là <code>H1</code> nên kiểm tra đường <code>RPF</code> (đứt nét đỏ chỉ thẳng <code>R4 → R1 → H1</code>) và gửi <strong><code>(S, G) Join</code></strong> (mũi tên xanh lá) trực tiếp tới <code>R1</code>. <code>R1</code> bổ sung cổng nối R4 vào luật <code>(H1, G)</code> và đổ data tím thẳng sang <code>R4 → H2</code>.",
        "<strong>Bước 2 — Cắt nhánh qua RP (<code>(S, G) RP Prune</code>):</strong> Ngay khi nhận được luồng dữ liệu trực tiếp từ <code>R1</code>, <code>R4</code> gửi <strong><code>(S, G) RP Prun</code></strong> (mũi tên xanh lá ngược lên RP) để yêu cầu RP ngừng gửi luồng của nguồn H1 xuống cho R4 trên Shared Tree.",
        "<strong>Bước 3 — Dọn dẹp nhánh R1 → R2 → RP (<code>(S, G) Prune</code>):</strong> <code>RP</code> thấy không còn ai nhận nguồn H1 qua mình nữa nên xóa trạng thái <code>(S, G)</code> và gửi tiếp <strong><code>(S, G) Prun</code></strong> ngược qua <code>R2 → R1</code>. Vai trò trung chuyển của RP được giải phóng hoàn toàn!"
      ],
      exampleOrTip: "<strong>SPT Switchover</strong> là điểm sáng tạo nhất của PIM-SM: kết hợp khả năng mở rộng của Shared Tree lúc khởi đầu (<code>O(G)</code>) với đường truyền tối ưu của Source-Based Tree khi lưu lượng ổn định!",
      theorySectionId: "c6-pim",
      relatedUids: ["Q-243", "EXT-056"]
    },
    {
      num: 50,
      pdfPage: 50,
      img: "slides/ch6/s50.webp",
      title: "PIM-SM Demo (5): Trạm nghe mới H3 tham gia qua R5",
      summary: "Khi trạm H3 gửi IGMP Join tới R5 (chưa biết nguồn), R5 tra RPF về RP rồi gửi (*, G) Join; quá trình dừng ngay tại R4 (nút đầu tiên đã thuộc cây), R4 chuyển tiếp luồng (H1, G) sang R5 → H3.",
      details: [
        "<strong>H3 → R5:</strong> Host <code>H3</code> gửi <code>IGMP Join</code> (mũi tên vàng; chữ trên slide ghi nhầm là H4) lên router biên <code>R5</code>.",
        "<strong>R5 lần RPF về RP:</strong> Vì <code>R5</code> chưa biết IP nguồn phát nên tính đường <code>RPF (RP)</code> (đứt nét đỏ từ R5 đi qua R4 lên RP) và gửi <strong><code>(*, G) Join</code></strong> (mũi tên xanh lá) hướng về RP.",
        "<strong>Gặp nút thuộc cây tại R4:</strong> Vì <code>R4</code> đã có sẵn luồng <code>(H1, G)</code> nên quá trình Join dừng ngay tại <code>R4</code>. <code>R4</code> thêm luật chuyển tiếp luồng tím sang <code>R5 → H3</code>. Sau khi nhận gói và biết nguồn là <code>H1</code>, R5 kiểm tra RPF về H1 (đường qua R4 đã là đường ngắn nhất rồi nên không cần đổi nhánh)."
      ],
      exampleOrTip: "Nhờ tính chất dừng ngay khi chạm bất kỳ nút nào đang có luồng trên cây (ở đây là R4), việc mở rộng cây cho người nghe mới cực kỳ nhanh và không làm phiền tới tận RP.",
      theorySectionId: "c6-pim",
      relatedUids: ["Q-243"]
    },
    {
      num: 51,
      pdfPage: 51,
      img: "slides/ch6/s51.webp",
      title: "Bài thực hành PIM-SM: Cấu hình RP trên mô hình 3 Router",
      summary: "Hướng dẫn bài lab PIM-SM trên topology R1–R2–R3 và H1–H2–H3: chỉ định R2 (192.168.2.1) làm RP, chạy iperf trên H3 join (*, G), phát từ H1 và theo dõi bảng trạng thái PIM.",
      details: [
        "<strong>Thiết lập lab:</strong> Chỉ định <code>R2</code> (IP <code>192.168.2.1</code>) làm Rendezvous Point (RP) cho toàn miền. Trên H3 chạy <code>iperf -s -u -B 226.96.1.1 -i 1</code> (không có cờ <code>-H</code>, tức là join dạng <code>(*, G)</code>).",
        "<strong>Kiểm chứng:</strong> Quan sát R3 tự gửi PIM Join về RP (R2), kiểm tra bảng multicast routing trên R3, R2, R1 thay đổi khi H1 bắt đầu phát gói tin <code>iperf -c</code>."
      ],
      exampleOrTip: "Phân biệt 2 bài lab trong chương: bài lab IGMP (Slide 26) dùng <code>iperf -H &lt;source&gt;</code> cho SSM <code>(S, G)</code>; bài lab PIM-SM (Slide 51) bỏ <code>-H</code> để chạy chế độ nguồn không xác định <code>(*, G)</code> qua RP R2.",
      theorySectionId: "c6-pim",
      relatedUids: ["Q-243", "Q-248"]
    },
    {
      num: 52,
      pdfPage: 52,
      img: "slides/ch6/s52.webp",
      title: "Các khái niệm chuẩn trong PIM Sparse Mode",
      summary: "Định nghĩa chuẩn bằng tiếng Anh ba khái niệm nền tảng của PIM-SM: Sparse group, Group Destination Router (LHR) và Group Source Router (FHR).",
      details: [
        "<strong>Sparse group:</strong> Nhóm multicast có số lượng mạng/domain chứa thành viên <em>nhỏ hơn rất nhiều</em> so với tổng số mạng trên Internet, và tài nguyên mạng không đủ dư dả để chịu overhead của flooding.",
        "<strong>Group Destination Router (LHR):</strong> Router có thành viên cục bộ của nhóm; một router trở thành destination router khi có ít nhất 1 host join nhóm qua IGMP hoặc giao thức tương đương.",
        "<strong>Group Source Router (FHR):</strong> Router gắn trực tiếp với mạng có ít nhất 1 host đang phát dữ liệu vào địa chỉ multicast thông qua router đó."
      ],
      exampleOrTip: "Đọc kỹ các thuật ngữ tiếng Anh trên slide này vì nhiều câu hỏi trắc nghiệm giữ nguyên cụm từ như <em>Group Destination Router</em>, <em>Group Source Router</em> hay <em>Sparse group</em>.",
      theorySectionId: "c6-pim",
      relatedUids: ["Q-243"]
    },
    {
      num: 53,
      pdfPage: 53,
      img: "slides/ch6/s53.webp",
      title: "Tóm tắt nguyên lý hoạt động PIM Sparse Mode (1)",
      summary: "Tổng kết 4 nguyên tắc cốt lõi của PIM-SM: chỉ định 1 RP cho mỗi nhóm, receiver gửi Join về RP theo đường unicast ngắn nhất, nguồn gửi về RP, và LHR có thể chuyển sang SPT về thẳng nguồn.",
      details: [
        "<strong>1. Một RP cho mỗi nhóm:</strong> Với mỗi nhóm multicast, chọn một router làm Rendezvous Point (RP).",
        "<strong>2. Đường từ Receiver về RP:</strong> Group destination router gửi bản tin Join hướng về RP theo đường unicast ngắn nhất; đường đi ngược lại (reverse path) chính là nhánh cây phân phối từ RP tới các trạm nghe.",
        "<strong>3. Đường từ Nguồn về RP &amp; Tối ưu SPT:</strong> Trạm gửi đẩy tin về RP theo đường unicast ngắn nhất; sau đó destination router có thể thay thế group-shared tree bằng shortest path tree (SPT) nối thẳng tới từng nguồn bằng cách gửi Join ngược về source router.",
        "<strong>4. Chọn RP động:</strong> Quá trình bầu chọn RP linh hoạt, không quá khắt khe (not critical) nhờ hỗ trợ các giao thức học RP tự động."
      ],
      exampleOrTip: "Nếu câu trắc nghiệm hỏi: <em>PIM-SM luôn bắt buộc giữ đường truyền qua RP mãi mãi đúng hay sai?</em> → <strong>Sai</strong>, LHR có thể chủ động chuyển sang SPT nối thẳng về nguồn (SPT Switchover) khi lưu lượng đủ lớn.",
      theorySectionId: "c6-pim",
      relatedUids: ["Q-243", "Q-246"]
    },
    {
      num: 54,
      pdfPage: 54,
      img: "slides/ch6/s54.webp",
      title: "Tóm tắt PIM-SM (2): Explicit Join, Auto-RP vs. BSR & Quy tắc tra (S, G)/(*, G)",
      summary: "Tổng hợp quy tắc vàng trong PIM-SM: Explicit Join Model, RPF dùng RP cho Shared Tree và dùng Source cho Source Tree, cách học RP (Static, Auto-RP 224.0.1.39/224.0.1.40, BSR) và thứ tự ưu tiên tra bảng (S, G) trước (*, G).",
      details: [
        "<strong>Explicit Join Model &amp; Quy tắc RPF:</strong> Receiver join vào RP, Sender đăng ký với RP, dữ liệu chỉ chảy tới nơi có yêu cầu. Khi kiểm tra RPF: <strong>Shared Tree dùng địa chỉ RP</strong>, còn <strong>Source Tree dùng địa chỉ Source</strong>.",
        "<strong>Cấu hình &amp; Học RP (1 RP duy nhất cho mỗi group):</strong> Có thể cấu hình tĩnh (Static RP) hoặc học động qua 2 cơ chế: (1) <strong>Auto-RP (độc quyền Cisco)</strong> dùng 2 địa chỉ multicast nổi tiếng <code>224.0.1.39</code> (Cisco-RP-Announce) và <code>224.0.1.40</code> (Cisco-RP-Discovery); (2) <strong>BSR (Bootstrap Router — chuẩn mở PIMv2, không phụ thuộc hãng)</strong> dùng các bản tin Candidate-RP advertisements.",
        "<strong>Quy tắc ưu tiên chuyển tiếp (Cực quan trọng!):</strong> Khi chuyển tiếp gói tin cho một nhóm, router <strong>luôn dùng trạng thái <code>(S, G)</code> nếu tồn tại; nếu không có mới dùng trạng thái chung <code>(*, G)</code></strong>.",
        "<strong>Liên hệ PIM-SSM (<code>232.0.0.0/8</code>):</strong> Dải <code>232.0.0.0/8</code> được IANA dành riêng cho Source-Specific Multicast (PIM-SSM); khi bật PIM-SM kết hợp IGMPv3 và prefix-list cho dải SSM, router dựng thẳng cây <code>(S, G)</code> mà không cần cấu hình RP."
      ],
      exampleOrTip: "Slide 54 chứa ít nhất 4 câu tủ thi cuối kỳ: (1) Chuẩn mở trao đổi RP không phụ thuộc hãng = <strong>BSR</strong> (Q-246); (2) Độc quyền Cisco = <strong>Auto-RP</strong> với địa chỉ <code>224.0.1.40</code> / <code>224.0.1.39</code> (Q-255); (3) Ưu tiên tra cứu <strong><code>(S, G)</code> trước <code>(*, G)</code></strong> (EXT-059); (4) PIM-SSM dùng dải <code>232.0.0.0/8</code> trên nền PIM-SM (Q-248).",
      theorySectionId: "c6-pim",
      relatedUids: ["Q-246", "Q-255", "EXT-059"]
    },
    {
      num: 55,
      pdfPage: 55,
      img: "slides/ch6/s55.webp",
      title: "Tổng kết Chương 6: Vai trò của First Hop Router (FHR) và Last Hop Router (LHR)",
      summary: "Nhắc lại phân vai FHR (R1) và LHR (R4, R5) trên sơ đồ PIM-SM hoàn chỉnh, khép lại toàn bộ bức tranh định tuyến IP Multicast.",
      details: [
        "<strong>First Hop Router (FHR — <code>R1</code>, vòng xanh lá; trên slide ghi nhầm chữ viết tắt RHR):</strong> Router đầu tiên gắn với mạng nguồn phát; chịu trách nhiệm gửi <code>PIM-Register</code> tới RP khi nguồn bắt đầu phát và làm gốc phân nhánh khi chuyển sang SPT <code>(S, G)</code>.",
        "<strong>Last Hop Router (LHR — <code>R4</code> và <code>R5</code>, vòng đỏ):</strong> Router biên gắn với mạng chứa các trạm nhận; chịu trách nhiệm nhận <code>IGMP Join</code> từ host, gửi <code>(*, G) Join</code> về RP, rồi gửi <code>(S, G) Join</code> thẳng về FHR để thực hiện SPT Switchover (đường tím thẳng <code>R1 → R4 → R5</code>)."
      ],
      exampleOrTip: "Tổng kết nhanh toàn Chương 6 trước khi sang Chương 7: <strong>Class D (<code>224.0.0.0/4</code>)</strong> định danh nhóm → <strong>IGMP (Protocol 2, <code>224.0.0.22</code>)</strong> kết nối Host với LHR → <strong>PIM (<code>224.0.0.13</code>)</strong> dùng <strong>RPF check</strong> nối LHR với FHR (hoặc qua RP) tạo cây không chu trình!",
      theorySectionId: "c6-pim",
      relatedUids: ["Q-243", "EXT-056"]
    }
  ]
});

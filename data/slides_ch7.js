window.SLIDES_CHAPTERS = window.SLIDES_CHAPTERS || [];
window.SLIDES_CHAPTERS.push({
  chapter: 7,
  title: "Chương 7: Chất lượng dịch vụ (IP QoS) & MPLS",
  shortTitle: "Ch.7 QoS & MPLS",
  pdfFile: "../IT5651 handout_Chương 7_IP QoS.pdf",
  slides: [
    {
      num: 1,
      pdfPage: 1,
      img: "slides/ch7/s01.webp",
      title: "Mở đầu Chương 7: IP QoS & MPLS",
      summary: "Trang bìa Chương 7 môn Thiết kế & Triển khai Mạng IP (IT5651) — giảng viên TS. Phạm Huy Hoàng (SoICT/HUST), giới thiệu chủ đề Chất lượng dịch vụ trên mạng IP (IP QoS) và chuyển mạch nhãn MPLS.",
      details: [
        "<strong>Trọng tâm chương:</strong> Giải quyết bài toán đảm bảo chất lượng dịch vụ trên nền tảng mạng IP vốn chỉ cung cấp chuyển phát nỗ lực tối đa (<em>Best Effort</em>).",
        "<strong>Phạm vi nội dung:</strong> Từ các mô hình kiến trúc QoS kinh điển (IntServ, DiffServ), triển khai thực tế trên nhân Linux (Traffic Control <code>tc</code>) đến công nghệ chuyển mạch nhãn tốc độ cao MPLS và giao thức phân phối nhãn LDP."
      ],
      exampleOrTip: "Chương 7 chiếm lượng lớn câu hỏi lý thuyết lẫn điền từ trong đề thi cuối kỳ (đặc biệt là 4 module IntServ, mã DSCP của DiffServ, Token Bucket và kiến trúc MPLS/LDP).",
      theorySectionId: "c7-qos-basics",
      relatedUids: ["Q-274"]
    },
    {
      num: 2,
      pdfPage: 1,
      img: "slides/ch7/s02.webp",
      title: "Lộ trình nội dung Chương 7 (Plan)",
      summary: "Đề cương 7 phần chính của Chương 7, đi từ tổng quan IP QoS đến hai kiến trúc IntServ/DiffServ, thực hành Linux Traffic Control và cuối cùng là MPLS cùng các ứng dụng VPN/QoS.",
      details: [
        "<strong>Phần 1–4 (QoS thuần IP):</strong> <code>IP QoS Overview</code> → <code>IntServ</code> &amp; giao thức báo hiệu <code>RSVP</code> → <code>DiffServ</code> (DSCP, PHB) → <code>Linux Traffic Control</code> (<code>qdisc</code>, <code>class</code>, <code>filter</code>).",
        "<strong>Phần 5–7 (Chuyển mạch nhãn):</strong> <code>MPLS</code> (tầng 2.5, header 32-bit, LSP, FEC) → Giao thức phân phối nhãn <code>LDP</code> → <code>MPLS Applications &amp; QoS Support</code> (MPLS L3VPN, MPLS + DiffServ)."
      ],
      exampleOrTip: "Nên học theo trục tiến hóa: Best Effort (không đảm bảo) → IntServ (quá nặng vì per-flow) → DiffServ (nhẹ, theo lớp CoS, phổ biến nhất) → MPLS (tăng tốc lõi mạng &amp; tạo đường ống VPN/TE).",
      theorySectionId: "c7-qos-basics",
      relatedUids: ["Q-265"]
    },
    {
      num: 3,
      pdfPage: 2,
      img: "slides/ch7/s03.webp",
      title: "Phần 1: Tổng quan về IP QoS (IP QoS Overview)",
      summary: "Slide mở đầu Phần 1, đặt nền móng cho khái niệm Chất lượng dịch vụ (Quality of Service) trong mạng TCP/IP.",
      details: [
        "<strong>Nội dung chính của phần này:</strong> Lịch sử phát triển QoS, nhu cầu của các ứng dụng thời gian thực, 3 chỉ số đo lường QoS, các vấn đề truyền tải của IP Best Effort và 'Huyền thoại băng thông'."
      ],
      exampleOrTip: "Hãy nắm chắc câu hỏi: 'QoS giải quyết vấn đề gì?' — QoS không tự sinh ra thêm băng thông vật lý mà phân bổ và ưu tiên tài nguyên hợp lý khi mạng có nhiều luồng tranh chấp.",
      theorySectionId: "c7-qos-basics",
      relatedUids: ["Q-271", "Q-274"]
    },
    {
      num: 4,
      pdfPage: 2,
      img: "slides/ch7/s04.webp",
      title: "Lịch sử hình thành & các mốc chuẩn hóa QoS / MPLS",
      summary: "Internet ban đầu chỉ phục vụ Best Effort cho Bộ Quốc phòng Mỹ; từ thập kỷ 1990, thương mại hóa và dịch vụ đa phương tiện buộc IETF phải chuẩn hóa lần lượt IntServ, DiffServ và MPLS.",
      details: [
        "<strong>Khởi nguồn Best Effort:</strong> Thiết kế ban đầu không đảm bảo thời gian truyền lẫn khả năng tới đích; một số thiết kế hướng QoS sớm không được sử dụng.",
        "<strong>Động lực thập niên 1990:</strong> Các mạng riêng dùng Internet làm hạ tầng truyền dẫn, người dùng trả phí và bùng nổ dịch vụ mới (streaming, thoại) đòi hỏi cạnh tranh trải nghiệm khách hàng.",
        "<strong>Các mốc RFC quan trọng:</strong> <code>IntServ (1994)</code> &amp; <code>RSVP (1997)</code> → <code>DiffServ (1998)</code> &amp; <code>PHB (AF: 1999, EF: 2003)</code> → <code>MPLS (2001)</code>, <code>MPLS + DiffServ (2002)</code>, <code>LDP (2007)</code>, <code>EXP/CoS (2009)</code>.",
        "<strong>Hỗ trợ trên Linux hiện đại:</strong> Ubuntu Server 18.04 bắt đầu hỗ trợ MPLS; bản 21.04 mở rộng hỗ trợ qua <code>tc-mpls(8)</code>."
      ],
      exampleOrTip: "Nhớ thứ tự thời gian: IntServ (1994) ra đời trước nhưng thất bại ở lõi mạng, nên DiffServ (1998) ra đời thay thế và trở thành chuẩn phổ biến nhất.",
      theorySectionId: "c7-qos-basics",
      relatedUids: ["Q-265"]
    },
    {
      num: 5,
      pdfPage: 3,
      img: "slides/ch7/s05.webp",
      title: "Nhu cầu 'Internet mới' với QoS & Hợp đồng lưu lượng (Traffic Contract)",
      summary: "Các ứng dụng doanh nghiệp và thời gian thực (thoại, video, điều khiển từ xa) đòi hỏi mạng phải cam kết hợp đồng lưu lượng về hiệu năng, thông lượng và độ trễ.",
      details: [
        "<strong>3 cam kết trong Traffic Contract:</strong> Hiệu năng (<em>Performance</em>), Thông lượng (<em>Throughput</em>) và Độ trễ (<em>Latency</em>).",
        "<strong>Yêu cầu theo từng loại ứng dụng:</strong> <em>Streaming multimedia</em> cần đảm bảo thông lượng (guaranteed throughput); <em>IP Telephony (VoIP)</em> yêu cầu giới hạn cực chặt về jitter và delay.",
        "<strong>Ứng dụng đặc biệt &amp; Hard QoS:</strong> <em>Giả lập kênh thuê riêng (Dedicated link emulation)</em> đòi hỏi cả thông lượng lẫn trần delay tối đa; <em>Ứng dụng an toàn tối quan trọng (như phẫu thuật từ xa)</em> yêu cầu mức sẵn sàng tuyệt đối — gọi là <strong>Hard QoS</strong>."
      ],
      exampleOrTip: "Do yêu cầu cực khắt khe về độ trễ và không chấp nhận chờ truyền lại gói mất, dịch vụ thoại (VoIP) ở tầng Transport luôn ưu tiên dùng <code>UDP</code> thay cho <code>TCP</code>.",
      theorySectionId: "c7-qos-basics",
      relatedUids: ["Q-269", "Q-271", "Q-272"]
    },
    {
      num: 6,
      pdfPage: 3,
      img: "slides/ch7/s06.webp",
      title: "3 Chỉ số đo lường QoS & Demo đo thực tế bằng iperf UDP",
      summary: "Chất lượng dịch vụ được đo lường qua 3 tham số cốt lõi: Tỷ lệ mất gói (Dropped packets), Biến thiên độ trễ (Jitter) và Độ trễ (Latency).",
      details: [
        "<strong>1. Dropped packets (Packet Loss):</strong> Phần trăm gói tin bị rơi mất trên đường truyền từ đầu cuối đến đầu cuối (do tràn bộ đệm router).",
        "<strong>2. Jitter:</strong> Sự biến thiên không dự đoán trước của độ trễ giữa các gói tin, chủ yếu gây ra bởi tình trạng tắc nghẽn hàng đợi.",
        "<strong>3. Latency (Delay):</strong> Thời gian để tín hiệu/gói tin đi qua hệ thống kiểm thử; độ trễ thấp phải được thiết kế ngay từ kiến trúc mạng ban đầu chứ không thể vá sau.",
        "<strong>Kết quả <code>iperf -s -u -i 1</code> minh họa:</strong> Báo cáo từng giây hiển thị đầy đủ 3 chỉ số đo: Bandwidth (<code>490 Kbits/sec</code>), Jitter (<code>2.964 ms</code>) và Lost/Total Datagrams (<code>140/268 = 52%</code>)."
      ],
      exampleOrTip: "Câu hỏi thi cực hay gặp: 'Những bộ chỉ số nào được áp dụng cho QoS?' → Đáp án chuẩn: <strong>Jitter, Delay (Latency), Packet-loss</strong> (tốc độ trung bình, % drop, độ lệch xử lý jitter).",
      theorySectionId: "c7-qos-basics",
      relatedUids: ["Q-263", "Q-272"]
    },
    {
      num: 7,
      pdfPage: 4,
      img: "slides/ch7/s07.webp",
      title: "Vấn đề QoS của kết nối liên mạng IP Best Effort",
      summary: "Cơ chế chuyển tiếp IP vốn không đáng tin cậy và không được thiết kế cho thời gian thực; byte ToS có sẵn trong IPv4/IPv6 nhưng trước đây bị bỏ qua.",
      details: [
        "<strong>4 sự cố cố hữu trên đường truyền IP:</strong>",
        "<strong>1. Dropped (Mất gói):</strong> Bộ đệm (buffer) tại router bị đầy khi gói tin đến, phụ thuộc hoàn toàn vào trạng thái tức thời của mạng.",
        "<strong>2. Delayed (Trễ):</strong> Gói tin phải xếp hàng dài trong router trung gian hoặc bị đẩy đi đường vòng dài hơn để tránh điểm nghẽn.",
        "<strong>3. Out of order (Sai thứ tự):</strong> Các gói cùng luồng đi theo các tuyến đường khác nhau có độ trễ khác nhau.",
        "<strong>4. Error (Lỗi):</strong> Gói tin bị chuyển nhầm hướng, ghép lẫn hoặc hỏng bit trên đường truyền."
      ],
      exampleOrTip: "Nguyên nhân chính tạo ra các vấn đề QoS cần nhớ khi làm trắc nghiệm: <em>Lack of bandwidth</em> (thiếu băng thông), <em>Latency and jitter</em> (trễ &amp; biến thiên trễ), và <em>Packet loss</em> (mất gói).",
      theorySectionId: "c7-qos-basics",
      relatedUids: ["Q-276"]
    },
    {
      num: 8,
      pdfPage: 4,
      img: "slides/ch7/s08.webp",
      title: "'Huyền thoại băng thông' (Bandwidth Myth)",
      summary: "Mua dư 200% băng thông từng giúp Internet vận hành ổn suốt 50 năm, nhưng chỉ là giải pháp tạm thời vì lưu lượng ứng dụng luôn phình to theo băng thông mới.",
      details: [
        "<strong>Quan điểm phổ biến:</strong> Nhiều nhà mạng cho rằng mua dư gấp đôi (200%) băng thông rẻ và nhàn hơn triển khai QoS — thực tế lịch sử 50 năm Internet vận hành khá tốt theo cách này.",
        "<strong>Vì sao chỉ là giải pháp tạm thời:</strong> Internet vẫn liên tục tăng trưởng và hiện tượng <em>'If you build it, they will come'</em> (hễ hạ tầng nhanh hơn, ứng dụng lại sinh ra lưu lượng nặng hơn, như 4K/8K, cloud) khiến tình trạng nghẽn cục bộ vẫn tái diễn.",
        "<strong>Ý nghĩa thực tế (bài toán ISP):</strong> Nâng gói cước hộ gia đình từ 10 Mbps lên 20 Mbps chỉ tăng tốc độ trên chặng truy nhập trong nước (<code>speedtest.vn</code> tăng gấp đôi), chứ không đảm bảo không bao giờ nghẽn hay đảm bảo tốc độ khi truy cập server ngoài nước."
      ],
      exampleOrTip: "Mẹo giải câu tình huống nâng cấp gói cước 10 Mbps → 20 Mbps: Chọn 2 ý đúng là <strong>speedtest.vn thấy tăng gấp đôi</strong> và <strong>server ngoài Việt Nam không được đảm bảo</strong>; loại bỏ các lời hứa 'không bao giờ nghẽn nữa'.",
      theorySectionId: "c7-qos-basics",
      relatedUids: ["Q-262"]
    },
    {
      num: 9,
      pdfPage: 5,
      img: "slides/ch7/s09.webp",
      title: "Phân biệt các khái niệm: QoS, CoS & Policy-Based Networking",
      summary: "Làm rõ sự khác nhau giữa kiểm soát QoS chi tiết theo từng luồng, phân lớp dịch vụ đơn giản hơn (CoS) và quản trị chính sách tập trung (Policy-Based Networking).",
      details: [
        "<strong>Quality of Service (QoS):</strong> Phân loại lưu lượng và đảm bảo xử lý ưu tiên; có thể theo dõi riêng từng luồng dữ liệu (<code>sender:receiver</code>) để giảm tỷ lệ lỗi, hạ độ trễ và giảm jitter.",
        "<strong>Differentiated Class of Service (CoS):</strong> Giải pháp đơn giản hơn QoS — không phân biệt từng luồng riêng lẻ mà gom gói tin vào một số ít hạng mục (categories); mọi gói trong cùng hạng mục được xử lý với tham số chất lượng như nhau.",
        "<strong>Policy-Based Networking:</strong> Cung cấp cơ chế kiểm soát đầu cuối (end-to-end) thông qua các tập luật truy cập và quản lý tài nguyên lưu trữ tập trung tại Policy Server."
      ],
      exampleOrTip: "Nhớ sự đối lập: IntServ đi theo hướng QoS từng luồng (per-flow), còn DiffServ chính là hiện thực hóa tư tưởng <strong>Class of Service (CoS)</strong> phân nhóm lưu lượng.",
      theorySectionId: "c7-qos-basics",
      relatedUids: ["Q-274"]
    },
    {
      num: 10,
      pdfPage: 5,
      img: "slides/ch7/s10.webp",
      title: "4 Phương pháp/Công nghệ đạt được QoS trên mạng",
      summary: "Tổng hợp 4 cơ chế triển khai QoS từ tầng liên kết không dây đến mạng lõi IP: IntServ, DiffServ, MPLS và IEEE 802.11e.",
      details: [
        "<strong>1. Integrated Services (IntServ):</strong> Mọi ứng dụng cần đảm bảo chất lượng phải thực hiện đặt trước tài nguyên riêng (individual reservation).",
        "<strong>2. Differentiated Services (DiffServ):</strong> Phân loại lưu lượng thành các lớp dịch vụ (CoS) và áp dụng tham số QoS lên từng lớp đó.",
        "<strong>3. Multiprotocol Label Switching (MPLS):</strong> Gắn nhãn (tag) cho mỗi gói tin để xác định đường chuyển mạch và mức độ ưu tiên.",
        "<strong>4. IEEE 802.11e:</strong> Gói tin mang mã ưu tiên ở tầng liên kết cho chặng truy nhập cuối không dây (<em>wireless last mile</em>)."
      ],
      exampleOrTip: "Ngoài 4 công nghệ trên slide, trong câu hỏi trắc nghiệm về các yếu tố tham gia đánh dấu QoS còn có <code>DSCP</code> (L3), <code>MPLS EXP</code> (L2.5) và <code>802.1p</code> (L2 VLAN); còn <code>802.1X</code> là xác thực truy cập cổng, KHÔNG dùng cho QoS!",
      theorySectionId: "c7-qos-basics",
      relatedUids: ["Q-267"]
    },
    {
      num: 11,
      pdfPage: 6,
      img: "slides/ch7/s11.webp",
      title: "Phần 2: Mô hình Integrated Services (IntServ)",
      summary: "Slide tiêu đề chuyển sang Phần 2, giới thiệu kiến trúc QoS đặt trước tài nguyên theo từng luồng (per-flow) đầu tiên của IETF.",
      details: [
        "<strong>Mục tiêu phần này:</strong> Hiểu mô hình tham chiếu RFC 1633, 4 thành phần bắt buộc trên mọi router IntServ, cơ chế báo hiệu RSVP, 3 kiểu đặt trước (FF, SE, WF) và nguyên nhân mô hình này thất bại trên Internet."
      ],
      exampleOrTip: "Khi nhắc đến IntServ, hãy liên tưởng ngay đến 3 từ khóa: <strong>Hard QoS cao nhất</strong>, <strong>Per-flow state (trạng thái nặng)</strong> và <strong>RSVP</strong>.",
      theorySectionId: "c7-intserv",
      relatedUids: ["Q-270"]
    },
    {
      num: 12,
      pdfPage: 6,
      img: "slides/ch7/s12.webp",
      title: "Tổng quan IntServ (RFC 1633) & Kiến trúc tham chiếu Router",
      summary: "IntServ (1994) là mô hình tham chiếu nhằm đảm bảo QoS bằng cách đặt trước tài nguyên dọc đường đi cho từng luồng ứng dụng riêng lẻ (per-flow).",
      details: [
        "<strong>Bản chất mô hình (RFC 1633):</strong> Không phải đặc tả kỹ thuật cụ thể mà là mô hình tham chiếu cho router; yêu cầu <strong>mọi router</strong> trong hệ thống đều phải cài đặt đầy đủ các thành phần IntServ.",
        "<strong>Cơ chế Per-flow Reservation:</strong> Mỗi ứng dụng cần đảm bảo chất lượng phải khai báo đặc trưng lưu lượng (traffic characterization) và đặt trước tài nguyên tạo kết nối QoS end-to-end → router phải giữ trạng thái <strong>'nặng' theo từng luồng</strong>.",
        "<strong>Phân tích sơ đồ Reference Model (RFC 1633):</strong> Nửa trên là mặt phẳng điều khiển gồm <code>Routing Agent</code> (cập nhật <em>Routing Database</em>), <code>Reservation Setup Agent</code> và <code>Management Agent</code> đi qua <code>Admission Control</code> xuống <em>Traffic Control Database</em>; nửa dưới là mặt phẳng dữ liệu gồm <code>Input Driver</code> → <code>Classifier</code> → <code>Packet Scheduler</code> → <code>Output Driver</code>."
      ],
      exampleOrTip: "Một luồng (flow) trong IntServ được nhận diện qua thông tin IP gói tin (như IP nguồn/đích, và theo chuẩn đầy đủ là 5-tuple kèm cổng TCP/UDP và Protocol).",
      theorySectionId: "c7-intserv",
      relatedUids: ["Q-268", "Q-270"]
    },
    {
      num: 13,
      pdfPage: 7,
      img: "slides/ch7/s13.webp",
      title: "4 Thành phần IntServ trên Router (1): Packet Scheduler & Classifier",
      summary: "Hai module nằm trên mặt phẳng chuyển tiếp dữ liệu của mỗi router IntServ: Classifier phân loại gói vào lớp/hàng đợi và Packet Scheduler điều phối thứ tự truyền gói.",
      details: [
        "<strong>Yêu cầu bắt buộc:</strong> Tất cả các thành phần IntServ đều phải được cài đặt trên <strong>mọi router</strong> dọc đường đi.",
        "<strong>1. Packet Scheduler (Bộ lập lịch gói):</strong> Quản lý việc chuyển tiếp nhiều luồng khác nhau dựa trên tập hợp hàng đợi và bộ định thời (timers); ví dụ điển hình là giải thuật <strong>Weighted Fair Queuing (WFQ)</strong>.",
        "<strong>2. Classifier (Bộ phân loại):</strong> Ánh xạ từng gói tin IP đến vào một lớp (class) dựa trên địa chỉ/cổng nguồn-đích; các gói thuộc cùng lớp được đối xử giống nhau (ví dụ: lớp riêng cho từng flow hoặc lớp video)."
      ],
      exampleOrTip: "Nhớ mẹo phân biệt nhanh trong câu hỏi 4 module IntServ: <strong>Classifier</strong> = xác định gói IP để đưa vào hàng đợi; <strong>Scheduler</strong> = xử lý/gửi gói theo các hàng đợi khác nhau.",
      theorySectionId: "c7-intserv",
      relatedUids: ["Q-273", "Q-279", "Q-280"]
    },
    {
      num: 14,
      pdfPage: 7,
      img: "slides/ch7/s14.webp",
      title: "4 Thành phần IntServ trên Router (2): Admission Controller & RSVP",
      summary: "Hai module trên mặt phẳng điều khiển: Admission Controller kiểm tra đủ tài nguyên chấp nhận luồng mới và Reservation Setup Protocol (RSVP) thiết lập trạng thái phân tán.",
      details: [
        "<strong>3. Admission Controller (Kiểm soát chấp nhận):</strong> Quyết định cho phép hoặc từ chối một luồng mới (từ chối khi tài nguyên router không đủ hoặc sai chính sách). Đòi hỏi nắm rõ tài nguyên hiện có và mô hình tiêu thụ tài nguyên bảo thủ (ví dụ <strong>Leaky Bucket</strong>). Điểm khó nhất là buộc ứng dụng phải tự đặc tả chính xác lưu lượng của nó.",
        "<strong>4. Reservation Setup Protocol (RSVP):</strong> Giao thức thiết lập và duy trì việc sử dụng tài nguyên phân tán — thương lượng giữa các Admission Controller dọc đường và cài đặt quy tắc cho Classifier tại các router."
      ],
      exampleOrTip: "Cực kỳ lưu ý cho bài thi Daotao.ai: tên 4 module IntServ hay hỏi điền từ ngắn là: Module 1 = <code>RSVP</code>, Module 2 = <code>Scheduler</code>, Module 3 = <code>Classifier</code>, Module 4 = <code>Admin</code> (hoặc <code>Admission Control</code>).",
      theorySectionId: "c7-intserv",
      relatedUids: ["Q-278", "Q-281"]
    },
    {
      num: 15,
      pdfPage: 8,
      img: "slides/ch7/s15.webp",
      title: "Giao thức báo hiệu RSVP (ReSerVation Protocol)",
      summary: "RSVP thiết lập cơ chế hướng kết nối ở tầng IP bằng cách gửi yêu cầu đặt trước một chiều từ phía người nhận (Receiver) ngược lên phía người gửi (Sender).",
      details: [
        "<strong>Đặc điểm cốt lõi:</strong> Thiết lập và duy trì trạng thái QoS dọc đường đi (tạo tính chất <em>connection-oriented</em> ở mức IP); được thiết kế chủ yếu cho <strong>multicast</strong> (unicast chỉ là trường hợp đặc biệt).",
        "<strong>Đặt trước một chiều (One-way reservation):</strong> Khởi phát từ <strong>Receiver đi ngược dòng (upstream) về Sender</strong>.",
        "<strong>2 module quyết định cục bộ giao tiếp với RSVP daemon:</strong> <em>Admission control</em> (kiểm tra đủ tài nguyên đáp ứng QoS không) và <em>Policy control</em> (kiểm tra người dùng có quyền quản trị đặt trước không).",
        "<strong>Xử lý kết quả kiểm tra:</strong> Nếu một trong hai thất bại → báo lỗi cho ứng dụng; nếu cả hai thành công → RSVP daemon cấu hình tham số vào <em>Packet classifier</em> và <em>Packet scheduler</em>."
      ],
      exampleOrTip: "Tại sao RSVP lại đặt chỗ từ Receiver đi ngược về Sender? Vì trong truyền thông Multicast, chính các Receiver mới biết mình cần chất lượng/băng thông bao nhiêu (mỗi nhánh có thể yêu cầu mức khác nhau).",
      theorySectionId: "c7-intserv",
      relatedUids: ["Q-278", "EXT-062"]
    },
    {
      num: 16,
      pdfPage: 8,
      img: "slides/ch7/s16.webp",
      title: "Cơ chế trao đổi thông điệp Path & Resv trong RSVP",
      summary: "Sender gửi thông điệp Path xuôi chiều xuống các Receiver để lưu vết đường đi; Receiver gửi thông điệp Resv ngược chiều lên để giữ băng thông trên từng liên kết ra.",
      details: [
        "<strong>Thông điệp <code>Path</code> (mũi tên xanh từ S → R1, R2):</strong> Gửi từ Sender về phía các Receiver để các router trung gian ghi nhớ trạng thái đường đi (<em>RSVP state info</em>), biết phải chuyển tiếp yêu cầu đặt chỗ ngược về hướng nào.",
        "<strong>Thông điệp <code>Resv</code> (mũi tên xanh lá ngược về S):</strong> Receiver gửi yêu cầu đặt chỗ ngược lên upstream. Nếu đủ tài nguyên, router đặt chỗ trên mỗi <em>outgoing interface (link)</em> và chuyển tiếp yêu cầu lên upstream; nếu thiếu tài nguyên, router gửi thông điệp lỗi <code>ResvError</code> về phía downstream.",
        "<strong>Bài toán phát sinh:</strong> Khi nhiều Receiver trên cùng cây multicast yêu cầu các mức tài nguyên khác nhau cho cùng một hoặc nhiều Sender, router cần quy tắc tính toán lượng tài nguyên thực tế phải đặt trước."
      ],
      exampleOrTip: "Ghi nhớ chiều đi: <code>Path</code> đi xuôi (Sender → Receiver), <code>Resv</code> đi ngược (Receiver → Sender), lỗi trả về downstream là <code>ResvError</code>.",
      theorySectionId: "c7-intserv",
      relatedUids: ["EXT-062"]
    },
    {
      num: 17,
      pdfPage: 9,
      img: "slides/ch7/s17.webp",
      title: "Tính toán đặt trước tài nguyên: Fixed-Filter (FF)",
      summary: "Kiểu Fixed-Filter đặt trước tài nguyên riêng biệt cho từng Sender xác định; các Sender không chia sẻ băng thông với nhau (ví dụ: nhận đồng thời luồng âm thanh S1 và hình ảnh S2).",
      details: [
        "<strong>Nguyên tắc Fixed-Filter (FF):</strong> Đặt chỗ riêng theo từng Sender, không dùng chung băng thông giữa các Sender; cùng một Sender gửi tới nhiều Receiver trên một nhánh sẽ lấy giá trị <code>MAX</code> trên nhánh đó.",
        "<strong>Tính toán theo sơ đồ minh họa:</strong> Yêu cầu từ các trạm nhận: <code>R1(S1:10, S2:2)</code>, <code>R2(S1:5, S2:7)</code>, <code>R3(S1:7)</code>.",
        "<strong>Trên các nhánh ra (downstream):</strong> Nhánh tới R1 cần <code>(S1:10, S2:2)</code>; nhánh chung tới R2 &amp; R3 cần <code>S1: max(5, 7) = 7</code> và <code>S2: 7</code>.",
        "<strong>Trên các nhánh về nguồn (upstream):</strong> Nhánh về S1 cần <code>max(10, 7) = 10</code>; nhánh về S2 cần <code>max(2, 7) = 7</code>."
      ],
      exampleOrTip: "Mẹo giải bài tập FF cực nhanh: Tách riêng từng Sender S1 và S2! Tính <code>max</code> cho S1 riêng, tính <code>max</code> cho S2 riêng ở mỗi cổng giao tiếp — tuyệt đối không cộng hay gộp S1 với S2.",
      theorySectionId: "c7-intserv",
      relatedUids: ["EXT-063"]
    },
    {
      num: 18,
      pdfPage: 9,
      img: "slides/ch7/s18.webp",
      title: "Tính toán đặt trước tài nguyên: Shared-Explicit (SE)",
      summary: "Kiểu Shared-Explicit đặt một phần băng thông dùng chung cho một danh sách Sender được chỉ định rõ (ví dụ: hội thảo có 2 diễn giả S1, S2 thay phiên nhau phát biểu).",
      details: [
        "<strong>Nguyên tắc Shared-Explicit (SE):</strong> Một tập hợp cố định các Sender được liệt kê sẽ <strong>chia sẻ chung</strong> băng thông đặt trước; Receiver có thể thêm/bớt Sender hoặc đổi mức băng thông nhóm.",
        "<strong>Tính toán theo sơ đồ minh họa:</strong> Yêu cầu: <code>R1(S1:10, S2:10)</code>, <code>R2(S1:5, S2:5)</code>, <code>R3(S1:7)</code>.",
        "<strong>Trên các nhánh ra:</strong> Nhánh tới R1 gộp chung nhóm là <code>(S1,S2: 10)</code>; nhánh chung tới R2 &amp; R3 lấy max mọi yêu cầu trong nhóm <code>(S1,S2: max(5, 5, 7) = 7)</code>.",
        "<strong>Trên các nhánh về nguồn:</strong> Cả nhánh về S1 và nhánh về S2 đều đặt <code>(S1,S2: max(10, 7) = 10)</code> vì bất kỳ ai trong danh sách đều có thể sử dụng tối đa 10."
      ],
      exampleOrTip: "So sánh FF vs SE: FF dùng khi S1 và S2 phát đồng thời (audio + video); SE dùng khi S1 và S2 có tên cụ thể nhưng thay nhau dùng (tranh luận 2 diễn giả).",
      theorySectionId: "c7-intserv",
      relatedUids: ["EXT-063"]
    },
    {
      num: 19,
      pdfPage: 10,
      img: "slides/ch7/s19.webp",
      title: "Tính toán đặt trước tài nguyên: Wildcard-Filter (WF)",
      summary: "Kiểu Wildcard-Filter không chỉ định danh sách Sender; mọi Sender đều chia sẻ chung một mức băng thông đặt trước (ví dụ: hội nghị công cộng town meeting).",
      details: [
        "<strong>Nguyên tắc Wildcard-Filter (WF):</strong> Không chỉ định Sender trong yêu cầu đặt chỗ; bất kỳ nguồn phát nào cũng dùng chung lượng băng thông đã giữ.",
        "<strong>Tính toán theo sơ đồ minh họa:</strong> Yêu cầu không kèm tên Sender: <code>R1: 10</code>, <code>R2: 5</code>, <code>R3: 7</code>.",
        "<strong>Phân bổ trên router:</strong> Nhánh ra R1 đặt <code>10</code>; nhánh ra R2 &amp; R3 đặt <code>max(5, 7) = 7</code>; cả hai nhánh ngược về S1 và S2 đều đặt <code>max(10, 7) = 10</code>."
      ],
      exampleOrTip: "Tổng kết 3 kiểu RSVP: <strong>FF</strong> (riêng từng Sender), <strong>SE</strong> (chung theo danh sách Sender chỉ định), <strong>WF</strong> (chung cho mọi Sender không chỉ định — dấu sao <code>*</code>).",
      theorySectionId: "c7-intserv",
      relatedUids: []
    },
    {
      num: 20,
      pdfPage: 10,
      img: "slides/ch7/s20.webp",
      title: "Những vấn đề khiến IntServ thất bại trên Internet",
      summary: "Mặc dù hứa hẹn đảm bảo QoS cao nhất, IntServ thất bại khi triển khai rộng vì gánh nặng lưu trạng thái per-flow trên các Core Router và chi phí kinh tế không tương xứng.",
      details: [
        "<strong>Độ phức tạp giao thức:</strong> Trao đổi quá nhiều thông điệp báo hiệu RSVP và bài toán phối hợp đa router rất phức tạp.",
        "<strong>Nút cổ chai tại Core Router (Scalability):</strong> Mọi router đều phải lưu trạng thái per-flow. Tại các router lõi backbone có hàng triệu luồng đi qua đồng thời, bộ nhớ bị cạn kiệt, xử lý thông điệp RSVP làm chậm tốc độ chuyển tiếp, còn Classifier và Scheduler quá tải.",
        "<strong>Yếu tố kinh tế &amp; thiết kế:</strong> Chi phí nâng cấp toàn mạng lớn hơn lợi ích mang lại; mô hình thiết kế quá thiên về multicast thay vì lưu lượng unicast chủ đạo trên Internet."
      ],
      exampleOrTip: "Câu hỏi thi chắc chắn gặp: Tại sao IntServ thất bại dù đảm bảo QoS cao nhất? → Do <strong>không có khả năng mở rộng (Scalability)</strong> khi bắt mọi Core Router lưu trạng thái per-flow.",
      theorySectionId: "c7-intserv",
      relatedUids: ["Q-264", "EXT-061"]
    },
    {
      num: 21,
      pdfPage: 11,
      img: "slides/ch7/s21.webp",
      title: "Phần 3: Mô hình Differentiated Services (DiffServ)",
      summary: "Slide tiêu đề chuyển sang Phần 3, giới thiệu kiến trúc QoS nhẹ, linh hoạt và phổ biến nhất hiện nay: Differentiated Services (DiffServ).",
      details: [
        "<strong>Tư tưởng đột phá:</strong> Kế thừa IntServ nhưng <strong>loại bỏ RSVP và lưu trạng thái per-flow</strong>; chỉ giữ lại 2 module là <strong>Classifier</strong> và <strong>Scheduler</strong>, xử lý gói tin độc lập tại từng router dựa trên trường ToS/DSCP."
      ],
      exampleOrTip: "Nếu IntServ giống việc đặt bàn riêng cho từng cá nhân ở mọi trạm dừng, thì DiffServ giống phân làn xe VIP/xe thường ngay trên biển số (DSCP) — trạm nào cũng nhìn biển số mà xử lý ngay (PHB).",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["Q-264", "Q-265"]
    },
    {
      num: 22,
      pdfPage: 11,
      img: "slides/ch7/s22.webp",
      title: "Khởi điểm của IP QoS: Trường Type of Service (ToS Byte)",
      summary: "Byte Type of Service (8 bit) trong IPv4 Header được định nghĩa từ RFC 791 (1981) nhằm đánh dấu độ ưu tiên và yêu cầu chất lượng đường truyền (trễ, thông lượng, độ tin cậy).",
      details: [
        "<strong>Ý tưởng ban đầu (RFC 791 - 1981):</strong> Cho phép gói tin chỉ định độ ưu tiên và yêu cầu tuyến đường có thông lượng cao, độ trễ thấp hoặc độ tin cậy cao.",
        "<strong>Cấu trúc ToS byte 8-bit ban đầu:</strong> Gồm <strong>Precedence (3 bit)</strong> — giá trị càng cao gói càng quan trọng, khi nghẽn router hủy gói ưu tiên thấp trước — và <strong>ToS (5 bit)</strong> chỉ định loại trễ, thông lượng, độ tin cậy mong muốn."
      ],
      exampleOrTip: "Hãy nhớ vị trí của trường QoS trong IPv4 Header: đó là byte thứ 2 (offset 1 byte) — chính là <strong>ToS byte (8 bit)</strong>, tiền thân trực tiếp của DSCP trong DiffServ.",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["Q-264"]
    },
    {
      num: 23,
      pdfPage: 12,
      img: "slides/ch7/s23.webp",
      title: "Tiến hóa của ToS Byte: RFC 791 (1981) → RFC 1349 (1992)",
      summary: "Chi tiết cấu trúc bit của trường Precedence (3 bit) và các cờ Type of Service trong hai chuẩn lịch sử RFC 791 và RFC 1349 trước khi chuyển sang DiffServ.",
      details: [
        "<strong>3 bit Precedence (bit 0–2):</strong> Chia 8 mức tăng dần: <code>000</code> Routine, <code>001</code> Priority, <code>010</code> Immediate, <code>011</code> Flash, <code>100</code> Flash Override, <code>101</code> Critic/Critical, <code>110</code> Internetwork Control, <code>111</code> Network Control.",
        "<strong>RFC 791 (5 bit sau):</strong> Bit 3 (<code>1</code> = low delay), Bit 4 (<code>1</code> = high throughput), Bit 5 (<code>1</code> = high reliability), Bit 6–7 dự phòng.",
        "<strong>RFC 1349 (1992):</strong> Sắp xếp lại thành Precedence (3 bit: 0–2) + <strong>Type of Service (4 bit: 3–6)</strong> gồm <code>1000</code> (minimize delay), <code>0100</code> (maximize throughput), <code>0010</code> (maximize reliability), <code>0001</code> (minimize monetary cost), <code>0000</code> (normal service) + <strong>1 bit MBZ (Must Be Zero)</strong> ở bit 7."
      ],
      exampleOrTip: "Điểm chuyển tiếp cần nhớ: <code>RFC 791</code> dùng 5 bit ToS → <code>RFC 1349</code> thu về 4 bit ToS + 1 bit <code>MBZ</code> → <code>RFC 2474</code> thay toàn bộ 6 bit đầu bằng <code>DSCP</code>.",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["Q-264"]
    },
    {
      num: 24,
      pdfPage: 12,
      img: "slides/ch7/s24.webp",
      title: "DSCP 6-bit cho DiffServ (RFC 2474) & Bảng mã Assured Forwarding (AF)",
      summary: "RFC 2474 (1998) định nghĩa lại byte ToS thành 6-bit DSCP (quyết định hành vi PHB) và 2-bit CU; bảng mã AF chia thành 4 Class × 3 mức ưu tiên hủy gói.",
      details: [
        "<strong>Cấu trúc ToS Byte theo RFC 2474:</strong> 6 bit đầu là <strong>DSCP (DiffServ CodePoint)</strong> tạo ra 2<sup>6</sup> = <strong>64</strong> nhóm dịch vụ khả dĩ; 2 bit cuối là <strong>CU (Currently Unused)</strong> (về sau dùng cho ECN).",
        "<strong>Công thức quy đổi mã AFxy:</strong> <code>DSCP(AFxy) = 8x + 2y</code> với Class <code>x ∈ {1,2,3,4}</code> và Drop Precedence <code>y ∈ {1:Low, 2:Medium, 3:High}</code>.",
        "<strong>Giá trị thập phân &amp; nhị phân chuẩn:</strong> Class 1 (<code>AF11=10</code>, <code>AF12=12</code>, <code>AF13=14</code>); Class 2 (<code>AF21=18</code>, <code>AF22=20</code>, <code>AF23=22</code>); Class 3 (<code>AF31=26</code>, <code>AF32=28</code>, <code>AF33=30</code>); Class 4 (<code>AF41=34</code>, <code>AF42=36</code>, <code>AF43=38</code>).",
        "<strong>Quy tắc hủy gói (Drop Precedence):</strong> Trong cùng một Class (ví dụ Class 2), khi cần hủy gói do nghẽn, router hủy <strong>AF23 trước → rồi AF22 → cuối cùng mới đến AF21</strong>."
      ],
      exampleOrTip: "Công thức vàng đi thi: <code>DSCP(AFxy) = 8x + 2y</code>! Ví dụ hỏi AF32: <code>8×3 + 2×2 = 28</code> (nhị phân <code>011100</code>), và trong Class 3 thì <code>AF33</code> bị drop đầu tiên.",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["Q-275", "EXT-064"]
    },
    {
      num: 25,
      pdfPage: 13,
      img: "slides/ch7/s25.webp",
      title: "Khuyến nghị các lớp dịch vụ DiffServ (RFC 4594)",
      summary: "RFC 4594 (2006) chuẩn hóa ánh xạ từng loại lưu lượng thực tế (VoIP, Video, Signaling, OAM, Standard) vào mã DSCP, cơ chế lập lịch (Priority vs. Rate) và AQM.",
      details: [
        "<strong>Các lớp quan trọng trong bảng RFC 4594:</strong> <em>Network Control</em> = <code>CS6 (48)</code>; <em>Telephony (VoIP)</em> = <code>EF (46)</code> dùng <strong>Priority Queuing</strong> (không AQM); <em>Multimedia Conferencing</em> = <code>AF41/42/43 (34/36/38)</code>; <em>Multimedia Streaming</em> = <code>AF31/32/33 (26/28/30)</code>; <em>Low-latency Data</em> = <code>AF21/22/23</code>; <em>High-throughput Data</em> = <code>AF11/12/13</code>; <em>Standard</em> = <code>DF (0)</code>; <em>Low-priority Data</em> = <code>CS1 (8)</code>.",
        "<strong>Phân biệt 2 kiểu Queuing theo ví dụ giao thông:</strong> <strong>Priority</strong> giống làn xe ưu tiên (hễ có xe ưu tiên thì mọi làn khác phải dừng nhường đường — dùng cho Telephony EF); <strong>Rate</strong> giống đèn giao thông tại ngã tư (chia nhịp xanh/đỏ theo tỷ lệ băng thông cho từng tuyến).",
        "<strong>AQM (Active Queue Management):</strong> Thuật toán quản lý hàng đợi chủ động kiểm soát độ trễ (ví dụ CoDel), áp dụng cho hầu hết các lớp Rate trừ dữ liệu điều khiển thời gian thực/signaling và EF."
      ],
      exampleOrTip: "Nhớ kỹ con số kinh điển cho VoIP/Telephony theo RFC 4594: <strong>EF (DSCP = 46, nhị phân 101110)</strong> với cơ chế <strong>Priority Queuing</strong> (làn xe ưu tiên tuyệt đối).",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["Q-261", "EXT-065"]
    },
    {
      num: 26,
      pdfPage: 13,
      img: "slides/ch7/s26.webp",
      title: "PHB: Quy trình xử lý DiffServ bên trong Router",
      summary: "Minh họa đường đi của một gói tin (ví dụ mang nhãn AF11) bên trong router DiffServ qua 4 khối: Classification → Conditioning → Buffer Management → Packet Scheduling.",
      details: [
        "<strong>Per-Hop Behavior (PHB):</strong> Hành vi xử lý độc lập tại mỗi router dựa trên mã DSCP của gói tin, không cần duy trì trạng thái kết nối toàn mạng.",
        "<strong>Mặc định &amp; Ưu tiên cao nhất:</strong> Mặc định là <strong>Best Effort (BE / DF)</strong> với mã DS <code>000000</code> (0) vào hàng đợi BE; ưu tiên cao nhất là <strong>Expedited Forwarding (EF)</strong> cung cấp dịch vụ đảm bảo băng thông/trễ thấp.",
        "<strong>Luồng xử lý trong sơ đồ (ví dụ gói <code>AF11</code>):</strong> (1) <em>Classification</em> đọc trường ToS/DSCP đẩy vào nhánh <code>AF1</code> → (2) <em>Conditioning</em> (kiểm soát lưu lượng) → (3) <em>Buffer Management</em> xếp vào hàng đợi riêng <code>AF1</code> (áp dụng drop theo precedence priority nếu đầy) → (4) <em>Packet Scheduling</em>: hàng đợi <code>EF</code> được <em>high strict priority</em>, còn <code>AF1..AF4</code> và <code>BE</code> chia sẻ cổng ra theo trọng số <code>w2..w6</code>."
      ],
      exampleOrTip: "Câu hỏi hay gặp: Chức năng nào của module QoS được thực hiện <strong>đầu tiên</strong> mỗi khi router nhận được một gói tin? → <strong>Packet Classification</strong>!",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["Q-264", "Q-266"]
    },
    {
      num: 27,
      pdfPage: 14,
      img: "slides/ch7/s27.webp",
      title: "Hai PHB tiêu chuẩn chính: Expedited Forwarding (EF) & Assured Forwarding (AF)",
      summary: "Phân tích kỹ thuật cài đặt của hai nhóm PHB quan trọng nhất trong DiffServ: EF (RFC 2598) cho dịch vụ ưu tiên tuyệt đối và AF (RFC 2597) cho dịch vụ phân tầng 4×3.",
      details: [
        "<strong>1. Expedited Forwarding (EF — RFC 2598 / RFC 3246):</strong> Router phải đảm bảo tốc độ cấu hình cho lớp EF bằng cách cấp một phần cố định năng lực xử lý trong mỗi đơn vị thời gian, ví dụ dùng <em>Class-based Queuing (CBQ)</em> ưu tiên tuyệt đối hàng đợi EF hoặc <em>Weighted Fair Queuing (WFQ)</em>.",
        "<strong>2. Assured Forwarding (AF — RFC 2597):</strong> Chuẩn hóa <code>N = 4</code> lớp độc lập, mỗi lớp có <code>M = 3</code> mức độ ưu tiên hủy gói (Drop Precedence); lưu lượng từng lớp được xử lý riêng biệt và xác suất rơi gói tăng dần theo mức drop preference.",
        "<strong>4 nhóm PHB chuẩn của DiffServ (cần thuộc lòng):</strong> <code>Default Forwarding (DF)</code>, <code>Class Selector (CS)</code>, <code>Assured Forwarding (AF)</code>, và <code>Expedited Forwarding (EF)</code>."
      ],
      exampleOrTip: "Bẫy trắc nghiệm kinh điển: 'Đâu KHÔNG phải là một QoS PHB?' → Chọn <strong>Best Effort (BE)</strong>! Dù ý nghĩa tương đương DF, tên chuẩn PHB trong RFC là <code>DF (Default Forwarding)</code> chứ không phải BE.",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["Q-261", "EXT-064", "EXT-065"]
    },
    {
      num: 28,
      pdfPage: 14,
      img: "slides/ch7/s28.webp",
      title: "Phần 4: Linux Traffic Control (TC)",
      summary: "Slide tiêu đề chuyển sang Phần 4, đi sâu vào cách hệ điều hành Linux hiện thực hóa DiffServ và quản lý hàng đợi thông qua phân hệ Traffic Control (TC).",
      details: [
        "<strong>Mục tiêu phần này:</strong> Nắm vị trí của TC trong nhân Linux (sau Netfilter/iptables), kiến trúc <code>qdisc / class / filter</code>, các giải thuật hàng đợi (<code>fq_codel</code>, <code>pfifo_fast</code>, <code>sfq</code>, <code>prio</code>, <code>tbf</code>, <code>htb</code>) và bài demo thực tế với <code>iperf</code>."
      ],
      exampleOrTip: "Phần Linux TC vừa xuất hiện trong câu hỏi lý thuyết (Token Bucket, vị trí sau POSTROUTING) vừa là trọng tâm của bài thực hành Lab DiffServ.",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["Q-277", "EXT-066"]
    },
    {
      num: 29,
      pdfPage: 15,
      img: "slides/ch7/s29.webp",
      title: "Vị trí của Traffic Control (TC) trong Linux Kernel",
      summary: "Liên kết luồng đi gói tin qua iptables/Netfilter với phân hệ Traffic Control: TC nằm ngay sau bước Forwarding (chuỗi POSTROUTING), tại khâu hàng đợi đầu ra (Output queuing).",
      details: [
        "<strong>Luồng gói tin trong nhân Linux:</strong> Gói tin đi vào qua bước giải tách <em>Input demultiplexing (1)</em>; nếu đích là trạm cục bộ thì đưa lên tầng trên (2); nếu chuyển tiếp qua router thì đi qua module <em>Forwarding</em>.",
        "<strong>Đối chiếu với chuỗi <code>iptables</code>:</strong> Gói tin đi qua router lần lượt qua <code>PREROUTING</code> → Routing → <code>FORWARD</code> → <code>POSTROUTING</code> (từ Network A sang Network B); gói sinh ra từ máy đi qua <code>OUTPUT</code> → <code>POSTROUTING</code>.",
        "<strong>Vị trí chính xác của TC:</strong> Nằm ngay <strong>sau module Forwarding / chuỗi <code>POSTROUTING</code></strong>, điều khiển khâu <em>Output queuing</em> trước khi card mạng vật lý phát gói tin đi."
      ],
      exampleOrTip: "Vì TC nằm SAU <code>POSTROUTING</code>, ta hoàn toàn có thể dùng <code>iptables</code> ở router biên (Ingress) để đánh dấu trường ToS/DSCP, rồi để TC ở khâu đầu ra phân loại và xếp hàng đợi theo mã DSCP đó!",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["EXT-066"]
    },
    {
      num: 30,
      pdfPage: 15,
      img: "slides/ch7/s30.webp",
      title: "Cài đặt DiffServ trong Linux bằng Traffic Control (TC) & qdisc",
      summary: "Linux Kernel triển khai DiffServ thông qua các Queueing Discipline (qdisc) có sẵn (mặc định thường là fq_codel hoặc pfifo_fast), kiểm tra được bằng lệnh tc qdisc show.",
      details: [
        "<strong>Queueing Discipline (<code>qdisc</code>):</strong> Hệ thống hàng đợi xử lý gói tin theo từng lớp (class) đã phân loại trong Linux TC; các module DiffServ có thể tích hợp khi biên dịch kernel hoặc nạp động lúc run-time.",
        "<strong><code>qdisc fq_codel</code> / <code>codel</code>:</strong> Mặc định gắn vào mỗi card mạng trên các bản Linux/Ubuntu hiện đại, cài đặt thuật toán <em>Controlled-Delay Active Queue Management (AQM)</em> giúp chống phình hàng đợi (bufferbloat).",
        "<strong>Minh họa lệnh <code>tc qdisc show</code>:</strong> Giao diện loopback <code>lo</code> dùng <code>noqueue</code>; các giao diện mạng <code>enp0s3/8/9</code> dùng <code>fq_codel</code> (<code>limit 10240p</code>, <code>flows 1024</code>, <code>target 5.0ms</code>, <code>interval 100.0ms</code>, <code>ecn</code>); giao diện <code>enp0s10</code> dùng <code>pfifo_fast</code> (<code>bands 3</code>)."
      ],
      exampleOrTip: "Lệnh đầu tiên luôn dùng khi debug QoS trên router Linux là <code>tc qdisc show</code> để xem card mạng đang chạy <code>fq_codel</code> hay <code>pfifo_fast</code>.",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["EXT-066"]
    },
    {
      num: 31,
      pdfPage: 16,
      img: "slides/ch7/s31.webp",
      title: "Kiến trúc 3 tầng của TC: filter, class & queueing discipline",
      summary: "Một qdisc phân lớp hoạt động gồm 3 thành phần: các filter kiểm tra tuần tự để ánh xạ gói tin vào class phù hợp (không khớp vào default Best Effort), mỗi class lại áp dụng một qdisc con.",
      details: [
        "<strong>Cơ chế phân loại tuần tự:</strong> Khi gói tin đi vào hàng đợi, từng <code>filter</code> được kiểm tra lần lượt cho tới khi khớp với một <code>class</code>; nếu không khớp filter nào → gói đi vào hàng đợi mặc định (<em>Default queuing discipline — Best Effort</em>).",
        "<strong>Vai trò của <code>class</code> &amp; Đệ quy:</strong> Mỗi <code>class</code> định nghĩa các tham số xử lý (tốc độ min/max <code>rate</code>/<code>ceil</code>, mức ưu tiên <code>prio</code>). Hỗ trợ <em>Recursive queuing discipline</em>: bên trong một qdisc có thể chứa nhiều class, mỗi class lại gắn một qdisc con (ví dụ <code>fq_codel</code>).",
        "<strong>Policing:</strong> Thành phần giám sát chống quá tải hàng đợi — có thể từ chối không cho gói mới vào hàng đợi hoặc hủy gói đang xử lý.",
        "<strong>Ví dụ lệnh HTB trên slide:</strong> Tạo root <code>htb default 30</code> (<code>handle 1:</code>) → tạo class <code>1:10</code> (<code>rate 1mbit ceil 20mbit prio 1</code>) → gắn qdisc lá <code>fq_codel</code> vào <code>parent 1:10</code> → tạo filter <code>basic match 'meta(priority eq 6)' classid 1:10</code>."
      ],
      exampleOrTip: "Lưu ý cú pháp phân cấp trong <code>tc</code>: root qdisc có handle dạng <code>1:</code>, các class con có classid dạng <code>1:10</code>, <code>1:20</code>, và qdisc con gắn vào class dùng <code>parent 1:10</code>.",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["Q-273", "Q-277"]
    },
    {
      num: 32,
      pdfPage: 16,
      img: "slides/ch7/s32.webp",
      title: "Cascade qdisc — Cấu trúc hàng đợi phân tầng đệ quy",
      summary: "Sơ đồ minh họa khả năng lồng ghép nhiều tầng qdisc (Cascade qdisc): đầu ra của một class trong qdisc cha chính là đầu vào của một qdisc con phức tạp khác.",
      details: [
        "<strong>Nguyên lý Cascade (xếp tầng):</strong> Một classful qdisc (như <code>HTB</code> hoặc <code>PRIO</code>) không nhất thiết chỉ chứa hàng đợi FIFO đơn giản ở lá, mà bên trong mỗi <code>Class</code> (hoặc nhánh <code>Default</code>) lại có thể gắn tiếp một qdisc phân lớp khác (có bộ Filter → Class → Queuing discipline riêng).",
        "<strong>Đường đi gói tin (nét đứt đỏ trên hình):</strong> Gói tin vào qdisc gốc → khớp <code>Filter</code> đầu tiên → vào <code>Class</code> tầng 1 → đi tiếp vào qdisc tầng 2 (nhánh default) → đi tiếp vào qdisc tầng 3 rồi mới ra khỏi hệ thống hàng đợi.",
        "<strong>Lợi ích thiết kế:</strong> Cho phép tách chính sách QoS nhiều tầng (ví dụ tầng 1 chia băng thông theo phòng ban/khách hàng bằng <code>HTB</code>, tầng 2 ưu tiên thoại/dữ liệu trong từng phòng ban bằng <code>PRIO</code> hoặc <code>fq_codel</code>)."
      ],
      exampleOrTip: "Trong bài Demo PHB tiếp theo (Slide 38–40), ta thấy ngay một Cascade qdisc 2 tầng đơn giản: tầng 1 là <code>prio</code> (handle <code>1:</code>), tầng 2 là hai qdisc <code>tbf</code> (handle <code>20:</code> và <code>30:</code>) gắn vào class <code>1:2</code> và <code>1:3</code>.",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["EXT-066"]
    },
    {
      num: 33,
      pdfPage: 17,
      img: "slides/ch7/s33.webp",
      title: "Luồng xử lý Traffic Control trong mã nguồn Linux Kernel [Self-study]",
      summary: "Theo dõi chi tiết hành trình của cấu trúc sk_buff qua các hàm nhân Linux: từ POSTROUTING → dev_queue_xmit() → qdisc_run() → hard_start_xmit().",
      details: [
        "<strong>Bước 1–2 (<code>sk_buff</code>):</strong> TC bắt đầu ngay sau điểm <code>POSTROUTING</code>; nhân Linux dùng cấu trúc <code>sk_buff</code> đại diện cho gói tin kèm con trỏ giao diện đích <code>skb-&gt;dev</code>.",
        "<strong>Bước 3–5 (<code>dev_queue_xmit()</code> trong <code>net/core/dev.c</code>):</strong> Kiểm tra tính sẵn sàng (tương thích MTU, checksum...) rồi đưa <code>sk_buff</code> vào hàng đợi của <code>skb-&gt;dev</code>. Nếu hàng đợi đầy, hàm áp dụng policy (thường là drop gói và báo cho cơ chế điều khiển luồng TCP).",
        "<strong>Bước 6–7 (Truyền xuống NIC):</strong> Triệu gọi <code>qdisc_run()</code> để rút gói tin theo thuật toán lập lịch của qdisc, cuối cùng gọi <code>hard_start_xmit()</code> đẩy gói tin ra driver card mạng vật lý."
      ],
      exampleOrTip: "Chuỗi 4 tên cần nhớ nếu gặp câu hỏi sâu về Linux Kernel TC: <code>POSTROUTING</code> → <code>dev_queue_xmit()</code> → <code>qdisc_run()</code> → <code>hard_start_xmit()</code>.",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["EXT-066"]
    },
    {
      num: 34,
      pdfPage: 17,
      img: "slides/ch7/s34.webp",
      title: "Giải thuật hàng đợi pfifo_fast [Self-study]",
      summary: "pfifo_fast (net/sched/sch_generic.c) là qdisc tiêu chuẩn cổ điển trên Linux, chia làm 3 dải ưu tiên (band 0, 1, 2) dựa trên trường ToS và xử lý theo FIFO trong từng band.",
      details: [
        "<strong>Cơ chế 3 band ưu tiên:</strong> Hàm <code>hard_start_xmit()</code> luôn lấy hết gói tin ở band có mức ưu tiên cao nhất trước, rồi mới lần lượt sang các band thấp hơn (ví dụ hết band ưu tiên cao mới tới band thấp; trong cùng band chạy FIFO thuần).",
        "<strong>Ánh xạ theo ToS (<code>priomap</code>):</strong> Dựa vào trường ToS byte (DSCP) trong header IP, bộ lọc nội bộ xác định gói tin được đẩy vào band nào trong 3 band.",
        "<strong>Giới hạn hàng đợi &amp; TCP Flow Control:</strong> Khi số gói trong hàng đợi đạt giới hạn độ dài, TC drop các gói mới đến (<em>Tail Drop</em>) — điều này kích hoạt TCP flow control thu hẹp cửa sổ trượt (sliding window) để tránh tràn queue."
      ],
      exampleOrTip: "Lưu ý trong output Slide 30: <code>qdisc pfifo_fast ... bands 3 priomap 1 2 2 2 1 2 0 0 ...</code> — band 0 có độ ưu tiên cao nhất trong Linux kernel (0 → 1 → 2).",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["EXT-066"]
    },
    {
      num: 35,
      pdfPage: 18,
      img: "slides/ch7/s35.webp",
      title: "Stochastic Fairness Queuing — SFQ [Self-study]",
      summary: "SFQ chia sẻ băng thông công bằng giữa các luồng ứng dụng bằng cách băm header gói tin vào 1024 thùng chứa (bucket) và phục vụ xoay vòng Round-Robin.",
      details: [
        "<strong>Tư tưởng công bằng ngẫu nhiên:</strong> Không ưu tiên đặc quyền cho luồng nào; dùng hàm băm (hash) trên header gói tin để phân phối gói vào 1 trong <strong>1024 buckets</strong>.",
        "<strong>Cơ chế rút gói:</strong> Các bucket được lấy gói truyền đi lần lượt theo quy tắc xoay vòng <strong>Round-Robin</strong>, ngăn một luồng TCP chiếm toàn bộ hàng đợi.",
        "<strong>3 tham số dòng lệnh <code>tc qdisc add ... sfq</code>:</strong> <code>limit</code> (kích thước tối đa của hàng đợi/thùng chứa), <code>perturb SECS</code> (chu kỳ giây đổi khóa hàm băm để tránh đụng độ cố định) và <code>quantum BYTES</code> (số byte tối đa được phép lấy ra khỏi mỗi bucket trong một lượt Round-Robin)."
      ],
      exampleOrTip: "Con số đặc trưng của SFQ: <strong>1024 buckets</strong> + <strong>Round-Robin</strong> + tham số <code>perturb</code> chống hash collision kéo dài.",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["EXT-066"]
    },
    {
      num: 36,
      pdfPage: 18,
      img: "slides/ch7/s36.webp",
      title: "Phân loại các qdisc Classless & Classful trong Linux Kernel",
      summary: "Bảng tổng hợp các queueing discipline có sẵn trong lệnh tc của Linux: phân biệt nhóm Classless (không chứa lớp con) và Classful (cho phép phân lớp & lồng ghép).",
      details: [
        "<strong>Classless qdiscs (không phân lớp):</strong> <code>fq_codel</code> (Fair Queuing Controlled Delay — AQM mặc định hiện đại), <code>coDel</code>, <code>[p|b]fifo</code>, <code>pfifo_fast</code>, <code>sfq</code> (Stochastic Fairness Queueing), <code>tbf</code> (<strong>Token Bucket Filter</strong>), <code>ingress</code> (chỉ gắn cho lưu lượng đi vào), <code>netem</code> (giả lập trễ/mất gói), <code>gred</code>, <code>choke</code>, <code>fq</code>, <code>hhf</code>, <code>mqprio</code>, <code>multiq</code>, <code>sfb</code>.",
        "<strong>Classful qdiscs (phân lớp):</strong> <code>HTB</code> (Hierarchy Token Bucket), <code>PRIO</code> (bộ chứa phân ưu tiên không bóp băng thông), <code>CBQ</code> (Class Based Queueing), <code>DRR</code> (Deficit Round Robin), <code>DSMARK</code> (phân loại theo ToS), <code>HFSC</code>, <code>QFQ</code>, <code>ATM</code>."
      ],
      exampleOrTip: "Câu hỏi thi cực kỳ hay hỏi: 'Mô hình toán học nào được cài đặt như một phần của qdisc trong nhân Linux để điều khiển lưu lượng?' → Đáp án chuẩn là <strong>Token bucket</strong> (chính là <code>tbf</code> và <code>htb</code>).",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["Q-277"]
    },
    {
      num: 37,
      pdfPage: 19,
      img: "slides/ch7/s37.webp",
      title: "Demo PHB với Linux TC (1): Bài toán tranh chấp băng thông trên cổ chai 10 Mbps",
      summary: "Thiết lập mô hình 4 router với liên kết cổ chai R2–R3 chỉ 10 Mbps; khi xuất hiện các luồng cạnh tranh H1–H3 và R2–R3, luồng H2–H4 sụt từ gần 10 Mbps xuống chỉ còn ~100 Kbps.",
      details: [
        "<strong>Topology thí nghiệm:</strong> <code>H1 (192.168.1.120)</code>, <code>H2 (192.168.2.123)</code> nối qua <code>R1, R2</code>; liên kết <code>R2–R3</code> bị giới hạn <strong>10 Mbps</strong> (các liên kết khác 500 Mbps); đầu thu gồm <code>H3 (192.168.3.115)</code> và <code>H4 (192.168.4.130)</code>.",
        "<strong>Diễn biến sụt giảm băng thông <code>H2 → H4</code> qua <code>iperf</code>:</strong> Chạy một mình đạt <code>9.96 Mbits/sec</code> → thêm luồng <code>H1–H3</code> tụt xuống ~<code>1 Mbps</code> (<code>1.27 Mbits/sec</code>) → thêm luồng <code>R2–R3</code> tụt thảm hại xuống ~<code>100 Kbps</code> (<code>92.7–162 Kbits/sec</code>).",
        "<strong>Mục tiêu Demo:</strong> Cấu hình QoS/PHB trên router cổ chai <code>R2</code> để bảo vệ luồng <code>H2–H4</code> không bị các luồng cạnh tranh chèn ép."
      ],
      exampleOrTip: "Nguyên tắc thiết kế QoS: Luôn đặt bộ lập lịch/giới hạn băng thông ở <strong>điểm nghẽn cổ chai (bottleneck link)</strong> — ở đây là cổng ra của <code>R2</code> hướng về <code>R3</code>.",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["Q-271", "Q-276"]
    },
    {
      num: 38,
      pdfPage: 19,
      img: "slides/ch7/s38.webp",
      title: "Demo PHB với Linux TC (2): Gắn root qdisc prio tạo 3 class ưu tiên",
      summary: "Thay thế qdisc mặc định fq_codel trên cổng ra enp0s10 của R2 bằng classful qdisc prio, tự động sinh ra 3 lớp hàng đợi ưu tiên 1:1, 1:2 và 1:3.",
      details: [
        "<strong>Trạng thái ban đầu:</strong> <code>tc qdisc show dev enp0s10</code> cho thấy đang chạy <code>fq_codel</code> ở root.",
        "<strong>Lệnh cấu hình root <code>prio</code>:</strong> <code>tc qdisc add dev enp0s10 root handle 1: prio</code> (thực tế khi thay thế qdisc gốc đang có có thể dùng <code>replace</code> hoặc xóa trước).",
        "<strong>Kết quả tự động tạo 3 class:</strong> Kiểm tra bằng <code>tc class show dev enp0s10</code> thấy xuất hiện 3 class con trực thuộc <code>1:</code> là <code>prio 1:1</code> (ưu tiên cao nhất), <code>prio 1:2</code> và <code>prio 1:3</code> (band 3, priomap mặc định)."
      ],
      exampleOrTip: "Chú ý: Bản thân <code>prio</code> là <em>Non-shaping container</em> — nếu không giới hạn băng thông ở <code>1:2</code> và <code>1:3</code> thì các luồng vẫn ưu tiên <code>1:1</code> nhưng dễ gây đói tài nguyên hoặc mất kiểm soát burst; sang bước sau ta gắn thêm <code>tbf</code>.",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["Q-277"]
    },
    {
      num: 39,
      pdfPage: 20,
      img: "slides/ch7/s39.webp",
      title: "Demo PHB với Linux TC (3): Gắn qdisc TBF bóp băng thông cho class 1:2 & 1:3",
      summary: "Giữ class 1:1 không giới hạn cho luồng ưu tiên cao nhất; gắn Token Bucket Filter (tbf) vào class 1:2 (500 Kbps) và class 1:3 (1 Mbps) để kìm các luồng nền.",
      details: [
        "<strong>Giới hạn class <code>1:2</code> xuống 500 Kbps:</strong> <code>tc qdisc add dev enp0s10 parent 1:2 handle 20: tbf rate 500kbit burst 3000 limit 5000</code>.",
        "<strong>Giới hạn class <code>1:3</code> xuống 1 Mbps:</strong> <code>tc qdisc add dev enp0s10 parent 1:3 handle 30: tbf rate 1mbit burst 3000 limit 9000</code>.",
        "<strong>Ý nghĩa tham số <code>tbf</code>:</strong> <code>rate</code> là tốc độ trung bình đổ token vào thùng; <code>burst</code> là kích thước thùng thẻ bài (cho phép bùng nổ tức thời); <code>limit</code> là số byte tối đa được chờ trong hàng đợi trước khi drop.",
        "<strong>Cấu trúc cây sau khi gắn:</strong> Kiểm tra <code>tc class show</code> thấy <code>class prio 1:2</code> có <code>leaf 20:</code> (và class nội bộ <code>tbf 20:1</code>), còn <code>class prio 1:3</code> có <code>leaf 30:</code> (<code>tbf 30:1</code>)."
      ],
      exampleOrTip: "Token Bucket Filter (<code>tbf</code>) là minh họa trực tiếp nhất cho câu hỏi thi về 'mô hình toán học cài đặt trong qdisc Linux để điều khiển lưu lượng'.",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["Q-277"]
    },
    {
      num: 40,
      pdfPage: 20,
      img: "slides/ch7/s40.webp",
      title: "Demo PHB với Linux TC (4): Lọc lưu lượng bằng tc filter u32 theo IP & ToS",
      summary: "Gắn các bộ lọc u32 trên root qdisc 1: để phân loại 3 luồng vào đúng 3 class (1:1, 1:2, 1:3), hoặc lọc trực tiếp theo byte ToS/DSCP để triển khai DiffServ PHB chuẩn.",
      details: [
        "<strong>Lọc theo địa chỉ IP nguồn/đích:</strong>",
        "• Luồng <code>H2–H4</code> (<code>src 192.168.2.123</code>) → đẩy vào <code>flowid 1:1</code> (ưu tiên cao nhất).",
        "• Luồng <code>H1–H3</code> (<code>src 192.168.1.120</code>) → đẩy vào <code>flowid 1:2</code> (giới hạn 500 Kbps).",
        "• Luồng <code>R2–R3</code> (<code>dst 10.10.2.2</code>) → đẩy vào <code>flowid 1:3</code> (giới hạn 1 Mbps).",
        "<strong>Lọc chuẩn DiffServ theo trường ToS/DSCP:</strong> Thay vì khớp IP cứng, dùng <code>tc filter add dev enp0s10 parent 1: protocol ip u32 match ip tos 0x12 0xff flowid 1:1</code> để triển khai PHB đúng chuẩn RFC theo DSCP codepoint."
      ],
      exampleOrTip: "Nhớ mẹo chuyển đổi hex cho trường ToS: với mặt nạ <code>0xff</code>, giá trị <code>ip tos</code> tính trên cả 8 bit (gồm 6 bit DSCP dịch trái 2 bit + 2 bit ECN). Ví dụ trên slide dùng <code>0x12</code> để khớp giá trị ToS đánh dấu riêng.",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["Q-264", "Q-273"]
    },
    {
      num: 41,
      pdfPage: 21,
      img: "slides/ch7/s41.webp",
      title: "Demo PHB với Linux TC (5): Kết quả thực nghiệm bảo vệ băng thông",
      summary: "Chạy đồng thời cả 3 luồng iperf sau khi cấu hình TC trên R2: luồng ưu tiên H2–H4 duy trì ổn định trên 9 Mbps, trong khi hai luồng kia bị kìm đúng theo ngưỡng TBF.",
      details: [
        "<strong>Luồng ưu tiên <code>H2–H4</code> (class <code>1:1</code>):</strong> Đạt ổn định <code>9.00 – 9.42 Mbits/sec</code> ngay cả khi 2 luồng nền chạy hết công suất.",
        "<strong>Luồng <code>H1–H3</code> (class <code>1:2</code>, trần 500 Kbps):</strong> Bị giới hạn hiệu dụng ở mức <code>462 Kbits/sec</code>.",
        "<strong>Luồng <code>R2–R3</code> (class <code>1:3</code>, trần 1 Mbps):</strong> Bị giới hạn hiệu dụng ở mức <code>921 Kbits/sec</code>.",
        "<strong>Ý nghĩa:</strong> Chứng minh sự kết hợp <code>prio</code> + <code>tbf</code> + <code>u32</code> giải quyết triệt để bài toán tranh chấp băng thông trên cổ chai mạng."
      ],
      exampleOrTip: "Tại sao <code>tbf rate 500kbit</code> đo trên <code>iperf</code> lại ra <code>462 Kbits/sec</code>? Vì <code>tbf</code> giới hạn tốc độ tính cả header L2/IP/TCP, còn <code>iperf</code> đo thông lượng payload ở tầng ứng dụng!",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["Q-271"]
    },
    {
      num: 42,
      pdfPage: 21,
      img: "slides/ch7/s42.webp",
      title: "Bài tập Thực hành DiffServ hoàn chỉnh (Ingress R1 – Core R2 – Egress R3)",
      summary: "Yêu cầu thực hành nâng cấp từ phân loại theo địa chỉ IP sang kiến trúc DiffServ chuẩn: Ingress router R1 dùng iptables gắn DSCP, Core router R2 lọc và thực thi PHB theo DSCP.",
      details: [
        "<strong>Giai đoạn 1 (Nghẽn &amp; Lọc theo IP):</strong> Thiết lập liên kết R2–R3 10 Mbps (các link khác 500 Mbps), kiểm chứng sụt giảm tốc độ khi chạy 3 luồng đồng thời rồi dùng <code>qdisc prio</code> + IP filter trên R2 để bảo vệ luồng ưu tiên.",
        "<strong>Giai đoạn 2 (Chuyển sang DSCP PHB):</strong> Đổi <code>tc filter</code> trên R2 từ khớp IP nguồn/đích sang khớp trường <code>ToS / DSCP codepoint</code>.",
        "<strong>Giai đoạn 3 (Kiến trúc DiffServ domain hoàn chỉnh):</strong> Phân vai <code>R1</code> là <strong>Ingress</strong> (dùng <code>iptables</code> — bảng <code>mangle</code> — gắn mã DSCP vào byte ToS của gói IP), <code>R2</code> là <strong>Core</strong> (áp dụng PHB theo DSCP), và <code>R3</code> là <strong>Egress</strong>."
      ],
      exampleOrTip: "Trong mô hình DiffServ thực tế: <strong>Edge/Ingress Router (R1)</strong> làm phần việc nặng (phân loại phức tạp theo IP/port &amp; đánh dấu DSCP), còn <strong>Core Router (R2)</strong> chỉ nhìn đúng 6-bit DSCP để xếp hàng đợi cực nhanh!",
      theorySectionId: "c7-diffserv-tc",
      relatedUids: ["Q-264", "Q-275"]
    },
    {
      num: 43,
      pdfPage: 22,
      img: "slides/ch7/s43.webp",
      title: "Phần 5: Multiprotocol Label Switching (MPLS)",
      summary: "Slide tiêu đề chuyển sang Phần 5, giới thiệu công nghệ chuyển mạch nhãn MPLS gồm 4 chủ đề lớn: Tổng quan, Cơ chế Label Switching, Kiến trúc MPLS và Giao thức LDP.",
      details: [
        "<strong>Nội dung sắp trình bày:</strong> Động lực ra đời MPLS, bản chất giao thức tầng 2.5, cơ chế Push/Swap/Pop tại LER/LSR, đóng gói header 32-bit, ngăn xếp nhãn, LDP và các ứng dụng VPN/QoS."
      ],
      exampleOrTip: "MPLS là cầu nối hoàn hảo giữa tốc độ chuyển mạch phần cứng tầng 2 và sự linh hoạt mở rộng của định tuyến IP tầng 3.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-067"]
    },
    {
      num: 44,
      pdfPage: 22,
      img: "slides/ch7/s44.webp",
      title: "Động lực ra đời của MPLS: Routing vs. Switching",
      summary: "Định tuyến IP truyền thống phải vét cạn bảng định tuyến để tìm Longest Prefix Match cho mọi gói tin; MPLS đưa tốc độ chuyển mạch nhãn độ dài cố định của L2 lên L3.",
      details: [
        "<strong>Hạn chế hiệu năng của IP Routing:</strong> Bảng định tuyến Internet chứa hàng trăm nghìn mạng đích; do định tuyến không phân lớp (<em>classless/CIDR</em>), không thể tra cứu trực tiếp theo chỉ mục mà phải áp dụng lần lượt từng netmask để tìm <strong>Longest Prefix Match</strong> cho mỗi gói tin.",
        "<strong>Ý tưởng MPLS:</strong> Kết hợp độ linh hoạt phạm vi toàn cầu của Routing (IGP/EGP) với giá thành/tốc độ của Switching — ra quyết định chuyển tiếp L3 chỉ dựa trên <strong>một trường nhãn độ dài cố định</strong>, bỏ qua thuật toán định tuyến ở lõi → siêu nhanh.",
        "<strong>Hệ thống chuẩn IETF MPLS:</strong> <code>RFC 3031 (2001)</code> kiến trúc MPLS; <code>RFC 3036/3037 (2001)</code>, <code>RFC 5036 (2007)</code>, <code>RFC 7552 (2015)</code> về giao thức LDP."
      ],
      exampleOrTip: "Từ khóa giải thích lý do MPLS nhanh hơn IP routing truyền thống: Tra cứu nhãn cố định (Exact Match) nhanh hơn nhiều so với vét cạn <strong>Longest Prefix Match</strong>.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-067", "EXT-068"]
    },
    {
      num: 45,
      pdfPage: 23,
      img: "slides/ch7/s45.webp",
      title: "MPLS là giao thức tầng 2.5 (Ethertype 0x8847)",
      summary: "MPLS chèn thêm một lớp giữa Layer 2 (Ethernet, PPP, Frame Relay, ATM) và Layer 3 (IP) mà không cần sửa đổi giao thức IP hay ứng dụng phía trên.",
      details: [
        "<strong>Tiền thân &amp; Chuẩn hóa IETF:</strong> Kế thừa từ <em>IP over ATM</em>, <em>Ipsilon IP Switching</em>, <em>Toshiba CSR</em>, <em>Cisco Tag Switching</em> và <em>IBM ARIS</em>.",
        "<strong>Vị trí trong chồng giao thức:</strong> Nằm giữa Layer 2 (PPP/FR/ATM/Ethernet) và Layer 3 (IP) → được gọi là <strong>giao thức tầng 2.5</strong>. Có thể chạy trên cả thiết bị quang DWDM/MPλS.",
        "<strong>Yêu cầu triển khai:</strong> Phần mềm/thiết bị IP truyền thống không hiểu header MPLS nên cần hỗ trợ MPLS trên thiết bị L2 hoặc trong hệ điều hành router.",
        "<strong>Nhận diện trong <code>tcpdump</code>:</strong> Khung Ethernet mang gói MPLS có <code>ethertype MPLS unicast (0x8847)</code> (thay vì <code>0x0800</code> của IPv4), hiển thị <code>MPLS (label 123, exp 0, [S], ttl 255)</code> bọc ngoài gói tin IP/ICMP."
      ],
      exampleOrTip: "Nhớ kỹ con số <code>0x8847</code> (MPLS Unicast Ethertype) và vị trí <strong>tầng 2.5</strong> nằm giữa L2 và L3!",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-067"]
    },
    {
      num: 46,
      pdfPage: 23,
      img: "slides/ch7/s46.webp",
      title: "Nguyên lý hoạt động của MPLS & Label Switched Path (LSP)",
      summary: "Thay vì định tuyến theo IP đích, các router MPLS chuyển mạch gói tin theo luật ánh xạ nhãn định trước (input label → output label/interface) dọc theo đường LSP.",
      details: [
        "<strong>Bảng luật chuyển mạch nhãn:</strong> Thay thế tra cứu bảng định tuyến IP bằng bảng quy tắc: <code>nhãn vào (cổng upstream) → nhãn ra (cổng downstream)</code>.",
        "<strong>Label Switch Path (LSP):</strong> Đường dẫn cố định đi qua mạng MPLS, được quản trị viên (hoặc giao thức báo hiệu) thiết lập trước trên các router tham gia.",
        "<strong>Ví dụ trên sơ đồ 4 router (R1, R2, R3, R4):</strong> Tại <code>R1</code>, cả 3 nhãn <code>#1, #2, #3</code> đều chuyển từ cổng <code>f1 → f2</code> sang R2; tại <code>R2</code>, nhãn <code>#1</code> ra <code>f2</code> (tới H2), nhãn <code>#2</code> ra <code>f3</code> (tới R3 → H3), nhãn <code>#3</code> ra <code>f4</code> (tới R4 → H4)."
      ],
      exampleOrTip: "Điểm giống chuyển mạch kênh của LSP: Đường đi của gói tin được ấn định trước thành đường hầm logic từ điểm đầu đến điểm cuối, tạo thuận lợi cực lớn cho Traffic Engineering và QoS.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-068"]
    },
    {
      num: 47,
      pdfPage: 24,
      img: "slides/ch7/s47.webp",
      title: "Triển khai MPLS liên kết mạng IP: LER (Push/Pop) & LSR (Swap)",
      summary: "Mạng MPLS giao tiếp với mạng IP truyền thống qua các router biên LER (Ingress Push nhãn, Egress Pop nhãn), còn bên trong các LSR chỉ chuyển mạch hoàn toàn dựa trên lớp MPLS.",
      details: [
        "<strong>LER (Label Edge Router):</strong> Router nằm ở biên kết nối giữa mạng MPLS và mạng định tuyến IP truyền thống: <strong>Ingress LER</strong> thực hiện <strong>Push</strong> (chèn thêm lớp nhãn MPLS vào gói IP); <strong>Egress LER</strong> thực hiện <strong>Pop</strong> (gỡ bỏ lớp MPLS) và chuyển tiếp lại bằng IP routing.",
        "<strong>LSR (Label Switch Router):</strong> Router lõi bên trong mạng MPLS; chỉ đọc/đổi lớp nhãn MPLS để chuyển gói dọc theo LSP (<strong>không dùng đến IP routing</strong> — lớp IP chỉ được giữ nguyên vẹn để giao tiếp ở tầng trên khi ra khỏi mạng MPLS).",
        "<strong>Bản chất đường LSP:</strong> Hoạt động tương tự mạch ảo hướng kết nối (circuit-switched / connection-oriented) phục vụ mục tiêu tốc độ và QoS."
      ],
      exampleOrTip: "Bộ ba thao tác kinh điển bắt buộc phải thuộc: <strong>Push</strong> tại <em>Ingress LER</em> → <strong>Swap</strong> tại <em>LSR lõi</em> → <strong>Pop</strong> tại <em>Egress LER</em>.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-068"]
    },
    {
      num: 48,
      pdfPage: 24,
      img: "slides/ch7/s48.webp",
      title: "MPLS Insight (1): Khởi tạo qdisc ingress trên Router R1",
      summary: "Bắt đầu chuỗi 6 slide thực nghiệm dựng MPLS thủ công bằng Linux Traffic Control trên 4 router, bước 1 là gắn qdisc ingress (handle ffff:) lên cổng vào enp0s10 của R1.",
      details: [
        "<strong>Mục tiêu Lab:</strong> Dựng 3 đường LSP xuất phát từ <code>H1 (192.168.1.120)</code> qua Ingress LER <code>R1</code> tới <code>H2</code> (egress <code>R2</code>), <code>H3</code> (egress <code>R3</code>) và <code>H4</code> (egress <code>R4</code>).",
        "<strong>Kiểm tra ban đầu trên R1:</strong> Mặc định <code>enp0s9</code> và <code>enp0s10</code> chỉ có root qdisc <code>fq_codel</code> ở chiều ra (egress) và chưa có filter nào.",
        "<strong>Gắn qdisc <code>ingress</code> trên cổng đón gói từ H1:</strong> Chạy <code>sudo tc qdisc add dev enp0s10 handle ffff: ingress</code> để cho phép chặn và gắn nhãn MPLS ngay khi gói IP vừa đi vào R1."
      ],
      exampleOrTip: "Trong Linux <code>tc</code>, mọi qdisc chiều vào (<code>ingress</code>) luôn dùng handle đặc biệt cố định là <code>ffff:</code>.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-066", "EXT-068"]
    },
    {
      num: 49,
      pdfPage: 25,
      img: "slides/ch7/s49.webp",
      title: "MPLS Insight (2): Gắn filter mpls push trên R1 & Bẫy sai địa chỉ MAC đích",
      summary: "Cấu hình filter flower đẩy nhãn #123 và chuyển hướng (mirred egress redirect) sang enp0s9; tuy nhiên R2 không nhận được frame vì TC redirect giữ nguyên địa chỉ MAC đích cũ.",
      details: [
        "<strong>Lệnh tạo Ingress LER trên R1:</strong> <code>tc filter add dev enp0s10 protocol ip parent ffff: flower dst_ip 192.168.2.0/24 action mpls push protocol mpls_uc label 123 action mirred egress redirect dev enp0s9</code>.",
        "<strong>Quan sát <code>tcpdump</code> trên <code>R1 enp0s9</code>:</strong> Gói tin đã được chèn đúng header MPLS (<code>ethertype 0x8847</code>, <code>label 123</code>, <code>exp 0</code>, <code>[S]</code>, <code>ttl 255</code>) bọc ngoài gói ICMP Echo Request.",
        "<strong>Sự cố trên R2:</strong> Bắt gói trên <code>R2 enp0s9</code> không thấy gì! Lý do: <code>mirred redirect</code> chuyển thẳng frame từ <code>enp0s10</code> sang <code>enp0s9</code> bỏ qua tầng IP routing/ARP nên trường <strong>Destination MAC</strong> vẫn mang MAC của cổng <code>R1</code> (<code>xx:xx:xx:xx:xx:xx</code>), khiến card mạng <code>R2</code> vứt bỏ frame."
      ],
      exampleOrTip: "Bài học thực hành rất đắt giá: Khi chuyển hướng gói trực tiếp bằng <code>tc mirred redirect</code> ở tầng 2/2.5, ta phải tự ghi đè lại MAC đích của hop kế tiếp!",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-068"]
    },
    {
      num: 50,
      pdfPage: 25,
      img: "slides/ch7/s50.webp",
      title: "MPLS Insight (3): Bổ sung skbmod set dmac để gửi frame tới R2",
      summary: "Thêm action skbmod set dmac (gán MAC cổng enp0s9 của R2) trước khi redirect giúp R2 nhận được khung Ethernet MPLS, nhưng R2 chưa chuyển sang enp0s3 vì chưa có luật xử lý nhãn MPLS.",
      details: [
        "<strong>Bổ sung action sửa MAC đích trên R1:</strong> Chèn <code>action skbmod set dmac 08:00:27:61:de:17</code> vào giữa <code>action mpls push</code> và <code>action mirred egress redirect dev enp0s9</code>.",
        "<strong>Kết quả bắt gói trên <code>R2 enp0s9</code>:</strong> Đã nhận được khung Ethernet <code>08:00:27:1c:c2:15 &gt; 08:00:27:61:de:17</code> mang <code>ethertype MPLS unicast (0x8847)</code>, <code>label 123</code>.",
        "<strong>Nguyên nhân gói dừng lại ở R2:</strong> R2 chưa được cấu hình luật MPLS cho cổng vào <code>enp0s9</code>, mà nhân IP thông thường không tự định tuyến gói có ethertype <code>0x8847</code> → gói chưa thể đi sang <code>enp0s3</code> tới H2."
      ],
      exampleOrTip: "Thứ tự các action trong <code>tc filter</code> rất quan trọng: (1) <code>mpls push</code> → (2) <code>skbmod set dmac</code> (đổi MAC hop sau) → (3) <code>mirred egress redirect</code> (đẩy ra cổng đích).",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-068"]
    },
    {
      num: 51,
      pdfPage: 26,
      img: "slides/ch7/s51.webp",
      title: "MPLS Insight (4): Cấu hình R2 chuyển tiếp MPLS #123 & Lỗi quên Pop nhãn",
      summary: "Cài đặt filter khớp mpls_label 123 trên R2 để chuyển sang enp0s3 tới H2; gói đến được H2 nhưng ping vẫn thất bại vì H2 không hiểu gói tin còn bọc lớp MPLS.",
      details: [
        "<strong>Cấu hình trên R2:</strong> Gắn <code>ingress</code> lên <code>enp0s9</code>, thêm <code>flower mpls_label 123 action skbmod set dmac 08:00:27:75:25:d1 action mirred egress redirect dev enp0s3</code>.",
        "<strong>Quan sát <code>tcpdump</code> trên <code>H2 enp0s10</code>:</strong> Thấy rõ khung chứa ICMP Echo Request đã tới được H2, nhưng hoàn toàn <strong>không có ICMP Echo Reply</strong> gửi về.",
        "<strong>Nguyên nhân:</strong> H2 là máy trạm IP thông thường; khi nhận khung Ethernet có <code>ethertype 0x8847</code> (bị bọc lớp MPLS ở tầng 2.5) thay vì <code>0x0800</code> (IPv4), tầng mạng của H2 từ chối xử lý. Egress LER R2 bắt buộc phải <strong>Pop</strong> bỏ lớp MPLS trước khi giao cho H2."
      ],
      exampleOrTip: "Nhìn <code>tcpdump</code> ở H2: chiều dài khung là <code>length 102</code> (gồm 14B Ethernet + 4B MPLS + 84B IP/ICMP) với <code>ethertype 0x8847</code> — đây là dấu hiệu nhận biết ngay gói tin bị quên Pop nhãn tại Egress LER.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-068"]
    },
    {
      num: 52,
      pdfPage: 26,
      img: "slides/ch7/s52.webp",
      title: "MPLS Insight (5): Bổ sung mpls pop trên R2 & Phân tích bất đối xứng 2 chiều",
      summary: "Thêm action mpls pop protocol ipv4 trên Egress LER R2 giúp lệnh ping H1 → H2 thông suốt; phân tích tcpdump cho thấy chiều đi chạy MPLS còn chiều về chạy IP routing.",
      details: [
        "<strong>Hoàn thiện Egress LER trên R2:</strong> Bổ sung <code>action mpls pop protocol ipv4</code> trước <code>skbmod set dmac</code> và <code>mirred egress redirect dev enp0s3</code>.",
        "<strong>Kết quả <code>ping</code> từ H1 tới H2:</strong> Thành công mỹ mãn (<code>ttl=62</code>, <code>time=2.03–2.26 ms</code>).",
        "<strong>Phân tích gói tin giữa R1 và R2 (<code>R2 enp0s9</code>):</strong>",
        "• <strong>Chiều đi (<code>192.168.1.120 &gt; 192.168.2.123</code>):</strong> ICMP Echo Request mang <code>ethertype MPLS unicast (0x8847)</code>, <code>length 102</code>, nhãn <code>123</code> → chuyển mạch bằng <strong>MPLS switching</strong>.",
        "• <strong>Chiều về (<code>192.168.2.123 &gt; 192.168.1.120</code>):</strong> ICMP Echo Reply mang <code>ethertype IPv4 (0x0800)</code>, <code>length 98</code> (nhỏ hơn đúng 4 byte header MPLS!) → quay về bằng <strong>IP routing</strong> truyền thống vì ta mới dựng LSP 1 chiều."
      ],
      exampleOrTip: "LSP của MPLS bản chất là <strong>đơn hướng (unidirectional)</strong>! Để cả hai chiều đi và về đều chạy MPLS thì phải cấu hình thêm một LSP ngược lại từ R2 → R1.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-067", "EXT-068"]
    },
    {
      num: 53,
      pdfPage: 27,
      img: "slides/ch7/s53.webp",
      title: "MPLS Insight (6): Mở rộng LSP đa chặng qua LSR trung gian R2 (Nhãn #456)",
      summary: "Minh họa đầy đủ vai trò của 3 loại nút trong cùng một LSP H1 → R1 → R2 → R3 → H3 với nhãn #456: R1 là Ingress LER (Push), R2 là LSR (chuyển tiếp thuần nhãn), R3 là Egress LER (Pop).",
      details: [
        "<strong>Tại Ingress LER R1:</strong> Thêm luật thứ 2 cho đích H3 (<code>192.168.3.115</code>): <code>push MPLS #456</code>, đổi MAC đích sang R2 và đẩy ra <code>enp0s9</code>.",
        "<strong>Tại LSR lõi R2:</strong> Thêm luật thứ 2 cho <code>MPLS #456</code>: chuyển thẳng sang cổng <code>f3</code> hướng về R3 và đổi MAC đích sang R3 (giữ nguyên nhãn MPLS, không đụng tới IP header!).",
        "<strong>Tại Egress LER R3:</strong> Nhận <code>MPLS #456</code> ở cổng <code>f1</code> → <code>pop MPLS</code> trả về IPv4, đổi MAC đích sang H3 và đẩy ra cổng <code>f2</code>.",
        "<strong>Xác nhận qua <code>tcpdump</code>:</strong> Request tới H3 đi qua <code>R2 enp0s9</code> dạng <code>0x8847 (label 456, length 102)</code>; Reply từ H3 về lại dạng <code>0x0800 (length 98)</code>."
      ],
      exampleOrTip: "Tương tự với nhánh <code>H1 → R1 → R2 → R4 → H4</code>. Đây chính là hiện thực hóa cụ thể trên Linux của mô hình lý thuyết LER/LSR ở Slide 46–47.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-068"]
    },
    {
      num: 54,
      pdfPage: 27,
      img: "slides/ch7/s54.webp",
      title: "Bài tập Thực hành MPLS bằng Linux Traffic Control",
      summary: "Tổng hợp các bước bài thực hành dựng 3 đường LSP tĩnh trên hệ thống 4 router (R1–R4) và kiểm chứng bằng tcpdump.",
      details: [
        "<strong>Bài 1:</strong> Khởi tạo hệ thống và dựng LSP <code>H1 → R1 → R2 → H2</code> (Ingress LSR trên R1, filter trên R1/R2, Pop trên R2), test <code>ping H1 → H2</code> và đối chiếu <code>tcpdump</code> Echo Request (MPLS) vs. Echo Reply (IP routing).",
        "<strong>Bài 2 &amp; 3:</strong> Mở rộng thiết lập tiếp LSP <code>H1 → R1 → R2 → R3 → H3</code> và LSP <code>H1 → R1 → R2 → R4 → H4</code> với R2 đóng vai trò LSR trung gian."
      ],
      exampleOrTip: "Khi tự dựng lab trên VirtualBox/VM, luôn kiểm tra địa chỉ MAC các cổng đích bằng <code>ip link</code> hoặc <code>arp -n</code> trước khi điền vào <code>skbmod set dmac</code>.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-068"]
    },
    {
      num: 55,
      pdfPage: 28,
      img: "slides/ch7/s55.webp",
      title: "Phần 6: Kiến trúc MPLS (MPLS Architecture)",
      summary: "Slide tiêu đề chuyển sang Phần 6, trình bày đặc tả kỹ thuật chuẩn hóa của MPLS: cấu trúc gói tin, ngăn xếp đa nhãn, xử lý TTL, FEC và không gian nhãn.",
      details: [
        "<strong>Trọng tâm phần này:</strong> Cấu trúc từng bit trong 32-bit MPLS Header, cơ chế Multi-Label Stack (MPLS VPN, SR-MPLS), quy tắc bảo toàn TTL qua mạng MPLS, khái niệm FEC và Per-Interface vs. Per-Platform Label Space."
      ],
      exampleOrTip: "Đây là phần chứa nhiều chi tiết cấu trúc bit nhất về MPLS (20-3-1-8 bit) — cực kỳ quan trọng cho câu hỏi trắc nghiệm!",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-067"]
    },
    {
      num: 56,
      pdfPage: 28,
      img: "slides/ch7/s56.webp",
      title: "Cấu trúc đóng gói MPLS Header (32-bit = 4 bytes)",
      summary: "Header MPLS dài đúng 32 bit chèn giữa L2 Header và IP Header, gồm 4 trường theo thứ tự: Label (20 bit), EXP (3 bit), S (1 bit) và TTL (8 bit).",
      details: [
        "<strong>1. Label (20 bits):</strong> Giá trị nhãn dùng để tra bảng chuyển mạch (các nhãn từ <code>0</code> đến <code>15</code> được dành riêng cho mục đích đặc biệt).",
        "<strong>2. Exp — Experimental Use (3 bits):</strong> Còn gọi là trường CoS/TC, dùng để định nghĩa mức ưu tiên <strong>QoS (DiffServ PHB)</strong>; ví dụ Cisco IOS sao chép 3 bit cao nhất của DSCP vào trường EXP.",
        "<strong>3. S — Bottom of Stack (1 bit):</strong> Đặt bằng <code>1</code> nếu đây là nhãn cuối cùng (dưới cùng) trong ngăn xếp nhãn (trước IP header); đặt bằng <code>0</code> nếu còn nhãn khác bên dưới.",
        "<strong>4. TTL — Time To Live (8 bits):</strong> Hoạt động tương tự IP TTL, bị trừ đi <code>1</code> tại mỗi LSR; nếu về <code>0</code> thì gói bị hủy và gửi thông điệp ICMP <em>Time Exceeded</em> về nguồn."
      ],
      exampleOrTip: "Công thức nhớ nhanh 32 bit MPLS Header: <strong>20 (Label) + 3 (EXP) + 1 (S) + 8 (TTL) = 32 bits</strong>. Giá trị nhãn <code>0–15</code> là dành riêng!",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["Q-267", "EXT-067"]
    },
    {
      num: 57,
      pdfPage: 29,
      img: "slides/ch7/s57.webp",
      title: "MPLS Multi-Label Stack (Ngăn xếp nhiều nhãn) & MPLS VPN",
      summary: "MPLS hỗ trợ xếp chồng nhiều nhãn 32-bit liên tiếp (chỉ nhãn dưới cùng có S=1); các LSR luôn chuyển mạch dựa trên nhãn trên cùng (Top of Stack) — nền tảng của MPLS VPN.",
      details: [
        "<strong>Cơ chế Label Stack:</strong> Có thể gắn 2, 3 hoặc nhiều nhãn nối tiếp nhau (<code>S=0</code> cho các nhãn trên, <code>S=1</code> cho nhãn đáy). LSR chỉ luôn kiểm tra và chuyển mạch theo <strong>nhãn trên cùng (Top of Stack)</strong>.",
        "<strong>Ứng dụng kinh điển — MPLS VPN:</strong> Kết nối từ thiết bị khách hàng (<code>CE</code>) vào thiết bị biên nhà mạng (<code>PE</code>) dùng ngăn xếp 2 nhãn:",
        "• <strong>Nhãn trên cùng (Outer / IGP Label, <code>S=0</code>):</strong> Dẫn gói tin đi xuyên qua mạng lõi đến đúng router biên ra (egress <code>PE</code>).",
        "• <strong>Nhãn thứ hai (Inner / VPN Label, <code>S=1</code>):</strong> Định danh VPN/khách hàng cụ thể tại egress PE.",
        "<strong>Minh họa <code>tcpdump</code> (length 106 = 98 + 2×4 byte):</strong> Hiển thị 2 lớp nhãn lồng nhau: <code>(label 106, exp 0, ttl 61)</code> ở trên và <code>(label 203, exp 0, [S], ttl 64)</code> ở đáy."
      ],
      exampleOrTip: "Nhớ kỹ vai trò 2 nhãn trong MPLS L3VPN: Nhãn ngoài (<strong>IGP Label, S=0</strong>) dẫn tới Egress PE; Nhãn trong (<strong>VPN Label, S=1</strong>) phân biệt VRF/khách hàng tại PE.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-070"]
    },
    {
      num: 58,
      pdfPage: 29,
      img: "slides/ch7/s58.webp",
      title: "Ví dụ Multi-Label Stack hiện đại: Segment Routing (SR-MPLS)",
      summary: "Trong SR-MPLS, nút nguồn (hoặc Controller) đẩy sẵn danh sách nhãn đoạn đường vào header gói tin theo mô hình Source Routing; một segment label có thể được mở rộng thành cả một ngăn xếp nhãn con.",
      details: [
        "<strong>Nguyên lý Segment Routing:</strong> Dựa trên mô hình định tuyến từ nguồn (<em>Source Routing</em>) — nút nguồn chọn trước toàn bộ tuyến đường và mã hóa thành một danh sách các phân đoạn (segments) có thứ tự ngay trong header gói tin.",
        "<strong>Cơ chế SR-MPLS trên sơ đồ:</strong> Controller (qua <code>PCEP</code>) cấp stack <code>1003 / 1006 / 100</code> cho nút nguồn <code>A</code>. Gói đi qua <code>A → B</code> (pop 1003) → <code>C</code> (nhận 1006, thấy <em>segment label</em> <code>100</code> ở trên cùng → tự động thay thế <code>100</code> bằng cả stack con <code>1005 / 1009 / 1010</code>) → đi qua <code>D → E → F</code>.",
        "<strong>Ưu điểm lớn:</strong> Lõi mạng không cần giữ trạng thái theo từng tunnel phức tạp mà vẫn điều khiển chính xác tuyến đường (Traffic Engineering)."
      ],
      exampleOrTip: "SR-MPLS minh họa sức mạnh của Label Stack: 1 nhãn đại diện (<code>100</code>) có thể được bung ra thành chuỗi nhãn chi tiết (<code>1005/1009/1010</code>) ngay trên đường đi.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-067"]
    },
    {
      num: 59,
      pdfPage: 30,
      img: "slides/ch7/s59.webp",
      title: "Quy tắc xử lý trường TTL trong MPLS (TTL Behavior)",
      summary: "MPLS sao chép và đồng bộ giá trị TTL giữa IP header và MPLS label stack để đảm bảo gói tin đi qua mạng MPLS bị giảm TTL chính xác từng hop như đi qua mạng IP thường.",
      details: [
        "<strong>Nguyên tắc bất biến:</strong> TTL của gói IP sau khi đi vào rồi đi ra khỏi mạng MPLS phải giảm đúng bằng số hop đã đi qua bên trong mạng MPLS.",
        "<strong>Tại Ingress LSR (trên sơ đồ: IP TTL 253 → MPLS TTL 252):</strong> Giá trị IP TTL bị giảm đi 1 rồi được sao chép vào trường TTL của nhãn MPLS vừa push.",
        "<strong>Tại các LSR trung gian:</strong> Mỗi hop giảm MPLS TTL trên cùng đi 1 (<code>252 → 251 → 250</code>), còn IP TTL bên trong giữ nguyên. Với các thao tác <code>SWAP</code>, <code>PUSH</code>, <code>POP</code> trên stack đa nhãn, TTL của nhãn trên cùng được truyền/cập nhật tương ứng (<code>249 → 248</code>).",
        "<strong>Tại Egress LSR:</strong> Khi gỡ nhãn (<code>250 → 249</code>), MPLS TTL sau khi giảm 1 được sao chép ngược lại vào IP TTL (rồi giảm tiếp <code>248</code> khi chuyển ra ngoài)."
      ],
      exampleOrTip: "Nhờ cơ chế TTL Propagation này, công cụ <code>traceroute</code> vẫn nhìn thấy được các hop LSR bên trong đám mây MPLS!",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-067"]
    },
    {
      num: 60,
      pdfPage: 30,
      img: "slides/ch7/s60.webp",
      title: "Forwarding Equivalence Class (FEC) trong MPLS",
      summary: "FEC là một nhóm gói tin được router đối xử và chuyển tiếp giống nhau; trong MPLS, việc phân loại gói vào FEC chỉ thực hiện đúng một lần duy nhất tại Ingress LER.",
      details: [
        "<strong>Định nghĩa FEC:</strong> Tập hợp các gói tin có chung cách thức chuyển tiếp. Tiêu chí phân loại rất đa dạng: IP đích, IP nguồn, cổng TCP/UDP, CoS/ToS, ứng dụng, hoặc tổ hợp nhiều tiêu chí.",
        "<strong>So sánh IP Routing vs. MPLS:</strong> Trong định tuyến IP truyền thống, mọi router phải tự phân tích lại gói tin; còn trong MPLS, FEC gắn với một LSP (tập các nhãn ánh xạ tới network prefix trên từng LSR).",
        "<strong>Điểm tối ưu hiệu năng:</strong> Bộ lọc kiểm tra khớp FEC (như lệnh <code>tc filter ... flower dst_ip 192.168.2.0/24</code>) <strong>chỉ thực hiện 1 lần tại Ingress LER</strong> để push nhãn <code>123</code>; mọi LSR phía sau chỉ chuyển mạch theo nhãn."
      ],
      exampleOrTip: "Câu hỏi hay gặp: Việc phân loại gói IP vào FEC (nhìn sâu vào IP/Port/ToS) diễn ra ở đâu? → Chỉ <strong>1 lần duy nhất tại Ingress LER</strong>!",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-068"]
    },
    {
      num: 61,
      pdfPage: 31,
      img: "slides/ch7/s61.webp",
      title: "Hai không gian nhãn MPLS: Per-Interface vs. Per-Platform Label Space",
      summary: "Phân biệt hai cách cấp phát và tra cứu nhãn tại một LSR: theo từng giao diện mạng (Per-Interface) hoặc dùng chung toàn bộ router (Per-Platform).",
      details: [
        "<strong>1. Per-Interface Label Space:</strong> Giá trị nhãn chỉ duy nhất trên từng cổng kết nối với mỗi láng giềng (trên hình: LSR1 cấp <code>L1:FEC1, L2:FEC2</code> cho LSR2, nhưng lại cấp <code>L2:FEC1, L1:FEC2</code> cho LSR3). Khi chuyển tiếp, LSR bắt buộc phải căn cứ vào <strong>cả cổng vào (incoming interface) lẫn giá trị nhãn</strong>.",
        "<strong>2. Per-Platform Label Space:</strong> Nhãn có tính duy nhất trên toàn bộ LSR cấp phát (trên hình: cả LSR2 và LSR3 đều nhận chung ánh xạ <code>L1:FEC1</code> hoặc <code>L2:FEC2</code>). Khi chuyển tiếp, LSR <strong>chỉ cần tra theo giá trị nhãn</strong>, độc lập với giao diện vào."
      ],
      exampleOrTip: "Trên các router Ethernet/IP hiện đại (như Cisco IOS hay FRR mặc định), <strong>Per-Platform Label Space</strong> là chuẩn phổ biến vì đơn giản hóa bảng LFIB (một nhãn trên toàn router đại diện cho 1 FEC).",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-068"]
    },
    {
      num: 62,
      pdfPage: 31,
      img: "slides/ch7/s62.webp",
      title: "Thực hành MPLS Static Labeling với Kernel Module MPLS",
      summary: "Bài thực hành sử dụng trực tiếp kernel module MPLS của Linux (thay vì chỉ dùng tc) để thiết lập bảng gán nhãn tĩnh cho 3 đường LSP tương tự bài lab trước.",
      details: [
        "<strong>Nội dung thực hành:</strong> Nạp kernel module MPLS trên các router Ubuntu/Linux, cấu hình luật gán/đổi/gỡ nhãn tĩnh cho LSP <code>H1 → R1 → R2 → H2</code>, mở rộng sang <code>H3</code> và <code>H4</code>.",
        "<strong>Kiểm chứng:</strong> Chạy <code>ping</code> và bắt gói phân tích cơ chế hoạt động bất đối xứng giữa chiều đi (MPLS) và chiều về (IP routing)."
      ],
      exampleOrTip: "Gán nhãn tĩnh (Static Labeling) giúp hiểu bản chất Data Plane của MPLS, nhưng trong mạng lớn không thể cấu hình tay từng router → đó là lý do cần <strong>LDP</strong> ở phần tiếp theo.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-068"]
    },
    {
      num: 63,
      pdfPage: 32,
      img: "slides/ch7/s63.webp",
      title: "Phần 7: Giao thức phân phối nhãn LDP (Label Distribution Protocol)",
      summary: "Slide tiêu đề chuyển sang Phần 7, giới thiệu giao thức LDP giúp các LSR tự động trao đổi và đồng bộ ánh xạ nhãn–FEC dựa trên bảng định tuyến IGP.",
      details: [
        "<strong>Nội dung chính:</strong> Phân tách Control Plane / Data Plane trong LSR (RIB/LIB vs. FIB/LFIB), cơ chế Discovery &amp; Session của LDP trên cổng 646, 3 nhóm chế độ làm việc (DU/DoD, Independent/Ordered, Liberal/Conservative) và luồng cập nhật <code>RIB → LIB → LFIB</code>."
      ],
      exampleOrTip: "Câu chốt về LDP: <strong>LDP KHÔNG phải giao thức định tuyến</strong> — nó dựa hoàn toàn vào bảng định tuyến do OSPF/RIP/IS-IS (IGP) tính sẵn để phân phối nhãn!",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-069"]
    },
    {
      num: 64,
      pdfPage: 32,
      img: "slides/ch7/s64.webp",
      title: "Kiến trúc bên trong LSR: Control Plane vs. Data (Forward) Plane",
      summary: "Mặt phẳng điều khiển (Control Plane) chạy Routing Process (xây RIB) và MPLS Process (xây LIB) để chuẩn bị luật; Mặt phẳng dữ liệu (Data Plane) dùng FIB và LFIB để chuyển tiếp gói tin.",
      details: [
        "<strong>Control Plane (Pha chuẩn bị &amp; xây dựng luật):</strong> Chứa <em>Routing Process</em> trao đổi Route Updates để xây dựng <strong>RIB (Routing Information Base)</strong>; và <em>MPLS Process</em> (LDP) đọc RIB kết hợp trao đổi Label Bind Updates với láng giềng để xây dựng <strong>LIB (Label Information Base)</strong>.",
        "<strong>Data / Forward Plane (Pha thực thi chuyển tiếp):</strong> Chứa <strong>FIB (Forwarding Information Base)</strong> trích từ RIB để chuyển tiếp <em>IP Traffic</em>, và <strong>LFIB (Label Forwarding Information Base)</strong> trích từ MPLS Process để chuyển mạch <em>MPLS Traffic</em>."
      ],
      exampleOrTip: "Ghi nhớ cặp bảng đối xứng giữa IP và MPLS: IP có <strong>RIB (Control) → FIB (Data)</strong>; MPLS có <strong>LIB (Control) → LFIB (Data)</strong>.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-068", "EXT-069"]
    },
    {
      num: 65,
      pdfPage: 33,
      img: "slides/ch7/s65.webp",
      title: "Ôn lại IP Routing động: Nền tảng RIB → FIB cho LDP",
      summary: "Nhắc lại cách các giao thức định tuyến động (BGP, OSPF, RIP) cập nhật bảng RIB và chọn tuyến tối ưu đưa xuống FIB trước khi gán thêm cột nhãn MPLS.",
      details: [
        "<strong>Cập nhật RIB động:</strong> Các router láng giềng liên tục quảng bá prefix cho nhau (ví dụ <em>'You can reach 128.89 and 171.69 thru me'</em>).",
        "<strong>Xây dựng FIB từ RIB:</strong> Chọn tuyến tốt nhất (best route) đưa vào bảng chuyển tiếp FIB; giữ các tuyến khác làm dự phòng để kích hoạt khi đường chính sự cố.",
        "<strong>Gắn kết với bảng chuyển mạch MPLS:</strong> Trên sơ đồ, các bảng tại router đã mở rộng thêm cột <code>In Label</code> và <code>Out Label</code> bên cạnh <code>Address Prefix</code> và <code>Out I'face</code>."
      ],
      exampleOrTip: "Vì LDP cần biết next-hop cho từng prefix, trong mạng thực tế luôn phải bật IGP (như OSPF) hội tụ xong trước thì LDP mới dựng được đường LSP.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-069"]
    },
    {
      num: 66,
      pdfPage: 33,
      img: "slides/ch7/s66.webp",
      title: "Tổng quan Label Distribution Protocol (LDP) & Ví dụ bảng Binding",
      summary: "LDP (RFC 5036) sử dụng UDP port 646 để tìm peer và TCP port 646 để trao đổi nhãn cho từng FEC, tạo góc nhìn thống nhất xây dựng chuỗi Swap/Pop từ LSR1 đến LSR4.",
      details: [
        "<strong>Đặc tả chuẩn LDP:</strong> <code>RFC 3036/3037 (2001)</code> → thay thế bởi <code>RFC 5036 (2007)</code> → mở rộng cho IPv6 bởi <code>RFC 7552 (2015)</code>.",
        "<strong>Cổng tầng Giao vận:</strong> <strong>UDP port 646</strong> cho <em>LDP Discovery</em> và <strong>TCP port 646</strong> cho <em>LDP Session</em>. Bản chất LDP <strong>không phải giao thức định tuyến</strong> (không tìm đường, không chọn đường tốt nhất) mà làm việc dựa trên bảng định tuyến của IGP.",
        "<strong>Ví dụ chuỗi gán nhãn cho FEC <code>47.0.0.0/8</code> (<code>LSR1 → LSR2 → LSR3 → LSR4</code>):</strong>",
        "• <code>LSR3</code>: Local Label <code>18</code>, Remote Label <code>imp-null</code> (hoặc null) → thực hiện <strong>label pop</strong> (Penultimate Hop Popping) trước khi đẩy sang LSR4.",
        "• <code>LSR2</code>: Nhận thông điệp LDP từ LSR3 dùng nhãn <code>18</code>, cấp nhãn cục bộ <code>17</code> quảng bá về LSR1 → thực hiện <strong>label swap (17 → 18)</strong>.",
        "• <code>LSR1</code>: Nhận nhãn <code>17</code> từ LSR2, cấp nhãn cục bộ <code>16</code> → thực hiện <strong>label swap (16 → 17)</strong>."
      ],
      exampleOrTip: "Chú ý chiều phân phối nhãn ngược với chiều dữ liệu! Dữ liệu đi <code>LSR1 → LSR2 → LSR3 → LSR4</code>, nhưng thông điệp LDP báo nhãn lại đi ngược từ downstream lên upstream (<code>LSR3 → LSR2 → LSR1</code>).",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-068", "EXT-069"]
    },
    {
      num: 67,
      pdfPage: 34,
      img: "slides/ch7/s67.webp",
      title: "Khởi tạo LDP Adjacency: Discovery (UDP 646) & Session (TCP 646)",
      summary: "Các LSR phát hiện nhau qua gói LDP Hello (multicast 224.0.0.2:646 cho Basic Discovery hoặc unicast cho Extended Discovery), sau đó thiết lập phiên TCP port 646 để trao đổi Label Mapping.",
      details: [
        "<strong>LDP Discovery (UDP port 646):</strong>",
        "• <strong>Basic Discovery:</strong> Tìm các LSR láng giềng nối trực tiếp trên cùng liên kết bằng cách gửi định kỳ <em>LDP Link Hello</em> tới địa chỉ multicast <strong><code>224.0.0.2:646</code></strong> (<code>TTL = 1</code>, MAC đích <code>01:00:5e:00:00:02</code>).",
        "• <strong>Extended Discovery:</strong> Tìm các LSR không nối trực tiếp bằng cách gửi <em>LDP Targeted Hello</em> dạng UDP unicast đến địa chỉ IP đích cụ thể.",
        "<strong>LDP Session (TCP port 646):</strong> Hai LDP peers thiết lập kết nối TCP unicast tin cậy tại cổng <code>646</code> để trao đổi thông điệp <code>Label Mapping</code> gắn <code>Prefix FEC</code> (ví dụ <code>192.168.1.0/24</code>) với <code>Generic Label</code> (ví dụ <code>Label: 16</code>)."
      ],
      exampleOrTip: "Nhớ cặp cổng &amp; địa chỉ kinh điển của LDP: <strong>UDP port 646</strong> gửi Hello tới multicast <strong><code>224.0.0.2</code></strong> (tất cả router trên subnet) để tìm peer; <strong>TCP port 646</strong> để dựng phiên trao đổi nhãn.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-069"]
    },
    {
      num: 68,
      pdfPage: 34,
      img: "slides/ch7/s68.webp",
      title: "4 Nhóm thông điệp trong giao thức LDP",
      summary: "Chuẩn LDP phân loại toàn bộ các bản tin điều khiển thành 4 nhóm chức năng: Discovery, Session, Advertisement và Notification.",
      details: [
        "<strong>1. Discovery Messages:</strong> Công bố và duy trì sự hiện diện của router trong mạng bằng gói tin <em>Hello</em> qua UDP tới địa chỉ multicast trên subnet.",
        "<strong>2. Session Messages:</strong> Thiết lập, duy trì (KeepAlive) và kết thúc phiên làm việc tin cậy giữa hai LDP peers qua giao vận TCP.",
        "<strong>3. Advertisement Messages:</strong> Tạo mới, thay đổi và thu hồi/xóa các ánh xạ nhãn (<em>Label Mapping</em>) cho các FEC giữa các router láng giềng.",
        "<strong>4. Notification Messages:</strong> Truyền thông tin cảnh báo tư vấn (advisory) và báo hiệu lỗi khi xảy ra sự cố trong phiên LDP."
      ],
      exampleOrTip: "4 nhóm bản tin LDP tương ứng đúng với vòng đời hoạt động của giao thức: Tìm nhau (Discovery) → Bắt tay TCP (Session) → Trao đổi nhãn (Advertisement) → Báo lỗi/trạng thái (Notification).",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-069"]
    },
    {
      num: 69,
      pdfPage: 35,
      img: "slides/ch7/s69.webp",
      title: "Các thủ tục & 3 cặp chế độ làm việc của LDP (FRR Default)",
      summary: "LDP chuẩn hóa 3 cặp chế độ phối hợp giữa các LSR về quảng bá nhãn (DU/DoD), điều khiển phân phối (Independent/Ordered) và lưu giữ nhãn (Liberal/Conservative).",
      details: [
        "<strong>1. Label Advertisement (Distribution) Mode:</strong> <em>Downstream Unsolicited (DU)</em> vs. <em>Downstream on Demand (DoD)</em> — bắt buộc hai đầu LSR cấu hình giống nhau.",
        "<strong>2. Label Distribution Control Mode:</strong> <em>Independent</em> vs. <em>Ordered</em> — quyết định thời điểm LSR được phép phát tán ánh xạ nhãn.",
        "<strong>3. Label Retention Mode:</strong> <em>Liberal</em> vs. <em>Conservative</em> — quyết định cách xử lý các nhãn nhận được từ hàng xóm không phải valid next-hop.",
        "<strong>Tổ hợp chuẩn trên FRRouting (FRR 7.2.1):</strong> Cài đặt mặc định theo tổ hợp <strong>Downstream Unsolicited (DU) + Independent Control + Liberal Label Retention</strong>."
      ],
      exampleOrTip: "Câu hỏi thi cực kỳ trọng tâm: Trong FRR (và hầu hết router IP/MPLS), LDP chạy theo tổ hợp 3 chế độ nào? → <strong>Downstream Unsolicited + Independent + Liberal</strong>!",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-069"]
    },
    {
      num: 70,
      pdfPage: 35,
      img: "slides/ch7/s70.webp",
      title: "Chế độ quảng bá nhãn: Downstream Unsolicited vs. Downstream on Demand",
      summary: "So sánh cơ chế chủ động gửi nhãn ngay khi biết FEC (Downstream Unsolicited) với cơ chế chỉ gửi nhãn khi có yêu cầu từ upstream (Downstream on Demand).",
      details: [
        "<strong>Downstream-Unsolicited (DU — Chủ động từ downstream):</strong> LSR downstream (<code>LSR2</code>) phát hiện next-hop cho FEC <code>47.0.0.0/8</code> → tự tạo nhãn <code>123</code> và <strong>chủ động quảng bá</strong> ánh xạ <code>47.0.0.0/8 : 123</code> lên cho <code>LSR1</code>. <code>LSR1</code> lưu vào bảng chuyển tiếp và tiếp tục tạo nhãn <code>456</code> (swap <code>456 → 123</code>) quảng bá ngược lên tiếp.",
        "<strong>Downstream-on-Demand (DoD — Theo yêu cầu từ upstream):</strong> <code>LSR1</code> nhận ra <code>LSR2</code> là next-hop cho FEC → gửi bản tin <em>Request for Binding</em> xuống <code>LSR2</code> → khi đó <code>LSR2</code> mới tạo nhãn và trả lời <em>Label-FEC Binding</em> về cho <code>LSR1</code>."
      ],
      exampleOrTip: "Mẹo nhớ tên: 'Downstream' là router gần đích hơn. <em>Unsolicited</em> = không cần hỏi cũng tự gửi lên; <em>on-Demand</em> = khi nào upstream hỏi mới cấp.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-069"]
    },
    {
      num: 71,
      pdfPage: 36,
      img: "slides/ch7/s71.webp",
      title: "Minh họa dựng cây chuyển mạch SPF theo Downstream Unsolicited (DU)",
      summary: "Sơ đồ minh họa các LSR chủ động gửi nhãn ngược từ phía FEC ra khắp cây SPF (#462 → #311 → #14/#99/#963 → #216/#612/#5) mà không cần gói hỏi FEC?.",
      details: [
        "<strong>Chiều lan truyền nhãn:</strong> Từ router biên sát đám mây <code>FEC</code> (bên phải) chủ động gửi nhãn <code>#462</code> ngược về trái → router tiếp theo quảng bá <code>#311</code> → router ngã ba nhận <code>#311</code> làm nhãn ra và tự sinh các nhãn vào riêng cho từng nhánh upstream (<code>#14</code>, <code>#99</code>, <code>#963</code>).",
        "<strong>Bảng Label Swap tại router ngã ba:</strong> Thiết lập ngay luật <code>#14 → #311</code>, <code>#99 → #311</code>, <code>#963 → #311</code>.",
        "<strong>Đặc trưng trên hình:</strong> Chỉ có mũi tên xanh đậm phân phối nhãn 1 chiều từ downstream lên upstream."
      ],
      exampleOrTip: "DU giúp cây LSP hình thành nhanh vì không tốn thêm một lượt thông điệp hỏi (Request) đi xuôi chiều.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-069"]
    },
    {
      num: 72,
      pdfPage: 36,
      img: "slides/ch7/s72.webp",
      title: "Minh họa dựng cây chuyển mạch SPF theo Downstream on Demand (DoD)",
      summary: "Sơ đồ minh họa chế độ DoD: các LSR upstream phải gửi yêu cầu 'FEC?' xuôi từ trái sang phải dọc cây SPF trước, sau đó các LSR downstream mới cấp nhãn ngược lại.",
      details: [
        "<strong>Pha 1 — Gửi yêu cầu (mũi tên xám <code>FEC?</code>):</strong> Từ nút đầu vào (Ingress), yêu cầu xin nhãn cho <code>FEC</code> lan truyền xuôi theo hướng đường đi tới đích (từng chặng từ trái sang phải).",
        "<strong>Pha 2 — Trả lời cấp nhãn (mũi tên xanh đậm):</strong> Tương ứng với từng yêu cầu nhận được, LSR downstream tạo binding và trả nhãn ngược về upstream (<code>#462</code>, <code>#311</code>, <code>#14/#99/#963</code>...), dựng bảng swap <code>#14/#99/#963 → #311</code>.",
        "<strong>Đánh đổi:</strong> Tiết kiệm nhãn (chỉ cấp cho đường thực sự cần dùng) nhưng thời gian thiết lập LSP lâu hơn DU."
      ],
      exampleOrTip: "So sánh trực quan Slide 71 và 72: Hình nào có thêm mũi tên đen <code>FEC?</code> đi xuôi từ Ingress về đích thì đó là <strong>Downstream on Demand</strong>.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-069"]
    },
    {
      num: 73,
      pdfPage: 37,
      img: "slides/ch7/s73.webp",
      title: "Chế độ điều khiển phân phối: Independent vs. Ordered Control",
      summary: "Independent cho phép mỗi LSR tự cấp và quảng bá nhãn ngay khi biết next-hop (trễ thấp); Ordered buộc LSR phải đợi nhận nhãn từ downstream hoặc là egress thì mới gửi lên (chống loop, nhất quán).",
      details: [
        "<strong>Independent Label Distribution Control:</strong> LSR độc lập quyết định thời điểm tạo nhãn và gửi lên upstream ngay khi nhận ra next-hop cho FEC. <em>Ưu điểm:</em> Độ trễ thấp, không phụ thuộc nút egress có sẵn sàng không. <em>Nhược điểm:</em> Granularity lúc đầu có thể chưa đồng nhất và cần cơ chế phát hiện/chống vòng lặp riêng.",
        "<strong>Ordered Label Distribution Control:</strong> LSR chỉ gửi Label Mapping lên upstream khi (1) chính nó là <strong>egress LSR</strong> của FEC đó hoặc (2) nó đã nhận được label binding từ downstream LSR (quá trình dựng LSP chảy tuần tự từ egress ngược về ingress). <em>Ưu điểm:</em> Độ chi tiết nhất quán và không bị vòng lặp (dùng cho explicit routing &amp; multicast). <em>Nhược điểm:</em> Độ trễ thiết lập lớn hơn và phụ thuộc nút egress."
      ],
      exampleOrTip: "Liên hệ thực tế: Nhờ kết hợp với IGP (OSPF/IS-IS vốn đã chống loop) nên FRR chọn <strong>Independent</strong> để đạt tốc độ hội tụ nhãn nhanh nhất.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-069"]
    },
    {
      num: 74,
      pdfPage: 37,
      img: "slides/ch7/s74.webp",
      title: "Minh họa Independent Label Distribution Control trên cây SPF",
      summary: "Trong chế độ Independent, mọi LSR dọc đường đều có thể đồng thời và độc lập sinh nhãn cục bộ quảng bá lên upstream để ghép nối thành đường LSP.",
      details: [
        "<strong>Cách vận hành trên hình:</strong> Từng router không cần đợi tín hiệu hoàn tất từ nút sát đám mây FEC mà hễ có tuyến trong RIB là lập tức sinh nhãn (<code>#216</code>, <code>#612</code>, <code>#5</code>, <code>#14</code>, <code>#99</code>, <code>#963</code>, <code>#311</code>, <code>#462</code>) và ghép bảng <em>Label swap</em> ngay khi nhận được nhãn từ next-hop.",
        "<strong>Tốc độ hội tụ:</strong> Các nhánh được cấp nhãn song song, giảm tối đa thời gian chờ dựng LSP."
      ],
      exampleOrTip: "Nếu Independent cho phép mọi nút tự phát nhãn song song, thì Ordered bắt buộc phải chờ nút Egress khởi phát trước rồi mới truyền lùi dần từng bước về Ingress.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-069"]
    },
    {
      num: 75,
      pdfPage: 38,
      img: "slides/ch7/s75.webp",
      title: "Chế độ lưu giữ nhãn: Liberal vs. Conservative Label Retention",
      summary: "Khi nhận nhãn cho cùng một FEC từ nhiều láng giềng (gồm cả đường không tối ưu), Liberal giữ lại toàn bộ để dự phòng chuyển hướng tức thì, còn Conservative vứt bỏ để tiết kiệm bộ nhớ.",
      details: [
        "<strong>Bối cảnh:</strong> Trên hình, <code>LSR1</code> nhận binding cho <code>LSR5</code> từ cả 3 hàng xóm <code>LSR2</code>, <code>LSR3</code>, <code>LSR4</code>, nhưng chỉ có <code>LSR4</code> là <em>valid next-hop</em> (đường tốt nhất trong RIB).",
        "<strong>Liberal Label Retention:</strong> <code>LSR1</code> lưu giữ nhãn của cả <code>LSR4</code> (chính) lẫn <code>LSR3, LSR2</code> (dự phòng). Nếu đường qua LSR4 đứt và IGP đổi next-hop, LSR1 dùng ngay nhãn dự phòng → <strong>thích nghi cực nhanh với thay đổi định tuyến</strong>, nhưng tốn RAM lưu nhiều nhãn.",
        "<strong>Conservative Label Retention:</strong> <code>LSR1</code> chỉ giữ nhãn của <code>LSR4</code> (gạch bỏ nhãn LSR2, LSR3). Tiết kiệm bộ nhớ nhãn, nhưng khi đổi next-hop phải xin lại nhãn mới → hội tụ chậm hơn."
      ],
      exampleOrTip: "Mẹo nhớ ý nghĩa từ tiếng Anh: <strong>Liberal</strong> (thoáng/rộng rãi → giữ hết mọi nhãn để failover nhanh); <strong>Conservative</strong> (dè dặt/tiết kiệm → chỉ giữ đúng 1 nhãn của valid next-hop).",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-069"]
    },
    {
      num: 76,
      pdfPage: 38,
      img: "slides/ch7/s76.webp",
      title: "Minh họa Liberal Retention Mode (Giữ nhãn dự phòng khi sự cố)",
      summary: "Trong chế độ Liberal, các nhãn trên đường không tối ưu (#313 và #523 nét đứt) vẫn được giữ lại trong LIB để sẵn sàng sử dụng ngay nếu liên kết chính gặp sự cố.",
      details: [
        "<strong>Phân tích sơ đồ:</strong> Đường đi chính tới FEC đang dùng các nhãn <code>#462 → #311 → #14 → #216</code>.",
        "<strong>Nhãn dự phòng (mũi tên nét đứt):</strong> Hai nhãn <code>#313</code> và <code>#523</code> đi qua nhánh trên không thuộc cây chính vẫn được router lưu giữ nguyên trong LIB (<em>'These labels are kept incase they are needed after a failure'</em>).",
        "<strong>Giá trị thực tế:</strong> Khi một đường trục bị đứt và IGP tính lại đường đi qua nhánh trên, MPLS không cần đợi trao đổi lại LDP."
      ],
      exampleOrTip: "Kết hợp với DU + Independent, chế độ <strong>Liberal</strong> tạo thành bộ ba mặc định tối ưu cho tốc độ khôi phục mạng trên FRR và Cisco IOS.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-069"]
    },
    {
      num: 77,
      pdfPage: 39,
      img: "slides/ch7/s77.webp",
      title: "Minh họa Conservative Retention Mode (Giải phóng nhãn thừa)",
      summary: "Trong chế độ Conservative, các nhãn không thuộc đường đi hợp lệ hiện tại (#313 và #523 đánh dấu X đỏ) bị router giải phóng ngay lập tức sau khi nhận để tiết kiệm bộ nhớ.",
      details: [
        "<strong>Phân tích sơ đồ:</strong> Ngay khi nhận được binding <code>#313</code> và <code>#523</code> từ các láng giềng không phải valid next-hop cho FEC, router hủy/giải phóng ngay (<em>'These labels are released the moment they are received'</em>).",
        "<strong>Đánh đổi:</strong> Giảm kích thước bảng LIB trên các thiết bị có bộ nhớ hạn chế (phù hợp khi dùng chung với DoD), nhưng chậm hơn khi mạng đổi topology."
      ],
      exampleOrTip: "Thông thường, <strong>DU + Liberal</strong> đi cặp với nhau (quảng bá chủ động tất cả &amp; giữ lại hết), còn <strong>DoD + Conservative</strong> thường đi cặp với nhau (cần đường nào mới hỏi &amp; chỉ giữ đường đang dùng).",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-069"]
    },
    {
      num: 78,
      pdfPage: 39,
      img: "slides/ch7/s78.webp",
      title: "Luồng cập nhật đồng bộ LDP: RIB → LIB → LFIB",
      summary: "4 bước kết nối chặt chẽ giữa IGP và LDP để biến một tuyến IP trong RIB thành luật chuyển mạch nhãn tối ưu trong LFIB ở Data Plane.",
      details: [
        "<strong>1. Đồng bộ RIB (từ IGP):</strong> Phát hiện các network prefix kèm <em>Next-hop IP Address</em> trong bảng định tuyến RIB (ví dụ <code>10.200.254.4/32</code> qua <code>10.200.211.2</code>, <code>POS5/0/0</code>) và cập nhật xuống FIB.",
        "<strong>2. Gán Local Label &amp; Trao đổi LDP:</strong> Sinh <code>local binding: label 20</code> cho prefix và quảng bá lên upstream (chế độ DU) hoặc hỏi downstream (chế độ DoD) qua phiên <em>LDP Peers</em>.",
        "<strong>3. Cập nhật LIB:</strong> Ghi nhận vào <code>show mpls ldp bindings</code> cả <em>local label</em> (<code>20</code>) lẫn các <em>remote label</em> học được từ các láng giềng (<code>19</code> từ <code>10.200.254.1</code>, <code>23</code> từ <code>.5</code>, <code>18</code> từ <code>.3</code> trong chế độ Liberal).",
        "<strong>4. Chọn 'Best Label' đẩy xuống LFIB:</strong> Đối chiếu Next-hop IP trong RIB (<code>10.200.211.2</code> là địa chỉ của peer <code>10.200.254.3</code>) để chọn duy nhất nhãn tối ưu <code>18</code> và cài luật <code>Local 20 → Outgoing 18 (POS5/0/0)</code> vào <strong>LFIB</strong> (<code>show mpls forwarding-table</code>)."
      ],
      exampleOrTip: "Sơ đồ này giải thích toàn bộ bản chất hoạt động của một LSR: <strong>RIB</strong> quyết định next-hop đúng → <strong>LIB</strong> lưu tất cả nhãn → <strong>LFIB</strong> chọn đúng nhãn của next-hop tối ưu để switch gói tin!",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-068", "EXT-069"]
    },
    {
      num: 79,
      pdfPage: 40,
      img: "slides/ch7/s79.webp",
      title: "Bài tập Thực hành LDP động với OSPF trên FRRouting (FRR)",
      summary: "Thực hành bật đồng thời OSPF và LDP trên 4 router FRR để quan sát tự động tìm peer (LDP Hello), tự động phân phối nhãn cho các FEC và tự động dựng LSP.",
      details: [
        "<strong>Các bước triển khai Lab:</strong> Dựng hệ thống 4 router (R1–R4) và các host (H1, H3, H4) → bật định tuyến <strong>IGP (OSPF)</strong> và <strong>LDP</strong> trong FRR.",
        "<strong>Kiểm tra Control Plane:</strong> Bắt gói tin <code>LDP Hello</code> (UDP <code>224.0.0.2:646</code>) khi các router tìm kiếm peer; kiểm tra nhãn tự động cập nhật cho từng FEC và các LSP tự động thiết lập giữa H1, H3, H4.",
        "<strong>Kiểm chứng:</strong> Cấu hình thêm Ingress LSR và kiểm tra thông mạng bằng <code>ping</code> giữa H1, H3, H4."
      ],
      exampleOrTip: "Khi làm lab FRR LDP, nhớ cấu hình địa chỉ <code>router-id</code> hoặc IP loopback ổn định và bật <code>mpls ldp</code> trên đúng các interface chạy OSPF.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-069"]
    },
    {
      num: 80,
      pdfPage: 40,
      img: "slides/ch7/s80.webp",
      title: "Phần 8: Ứng dụng của MPLS (VPN & QoS)",
      summary: "Slide tiêu đề chuyển sang Phần 8 (phần cuối Chương 7), giới thiệu hai ứng dụng quan trọng nhất khiến MPLS sống khỏe trong mạng lõi nhà cung cấp dịch vụ: MPLS VPN và MPLS QoS.",
      details: [
        "<strong>Hai trụ cột ứng dụng thực tế:</strong> (1) <strong>MPLS L3VPN</strong> cho phép các nhà mạng ISP cung cấp mạng riêng ảo cho hàng nghìn doanh nghiệp dùng trùng dải IP trên chung một hạ tầng backbone; (2) <strong>MPLS hỗ trợ QoS</strong> kết hợp LSP với DiffServ (RFC 3270)."
      ],
      exampleOrTip: "Ngày nay ít ai dùng MPLS chỉ để tăng tốc tra cứu bảng định tuyến (vì phần cứng TCAM hiện đại đã rất nhanh), mà dùng MPLS chủ yếu vì <strong>MPLS VPN</strong> và <strong>Traffic Engineering / QoS</strong>!",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-070"]
    },
    {
      num: 81,
      pdfPage: 41,
      img: "slides/ch7/s81.webp",
      title: "Phân loại các công nghệ triển khai VPN (Nhắc lại)",
      summary: "Phân biệt hai hướng triển khai VPN lớn: Customer Provisioned VPN (khách hàng tự dựng bằng IPsec/GRE/SSL) và Provider Provisioned VPN — PPVPN (nhà mạng dựng bằng BGP/MPLS).",
      details: [
        "<strong>Customer Provisioned VPNs (vòng tròn vàng):</strong> Quản trị viên mạng riêng tự thiết lập và vận hành trên hạ tầng Internet công cộng (Site-to-Site dùng <code>IPsec</code>, <code>GRE</code>, <code>IP-in-IP</code>; Remote Access dùng <code>PPTP</code>, <code>L2TPv2/v3</code>, <code>IPsec</code>, <code>SSL/TLS</code>).",
        "<strong>Provider Provisioned VPNs — PPVPNs (vòng tròn đỏ):</strong> Nhà cung cấp đường truyền (ISP) trực tiếp thiết lập và vận hành trên mạng lõi của mình, chia làm L1VPN (<code>GMPLS</code>), L2VPN (<code>VPWS</code>, <code>VPLS</code>, <code>AToM</code>) và L3VPN (nổi bật nhất là chuẩn <strong><code>BGP/MPLS</code></strong> thuộc nhóm PE-based)."
      ],
      exampleOrTip: "Nhớ nhánh cây phân loại: <strong>BGP/MPLS</strong> là công nghệ lõi để triển khai <strong>Provider Provisioned Layer 3 VPN (PE-based L3VPN)</strong>.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-070"]
    },
    {
      num: 82,
      pdfPage: 41,
      img: "slides/ch7/s82.webp",
      title: "Kiến trúc thành phần VPN phía nhà cung cấp (PPVPN)",
      summary: "Mô hình kết nối VPN qua backbone nhà mạng gồm 4 loại thiết bị chuẩn: Customer (C) & Customer Edge (CE) ở phía doanh nghiệp; Provider Edge (PE) & Provider Core (P) ở phía ISP.",
      details: [
        "<strong>Phía khách hàng (VPN sites):</strong> Thiết bị nội bộ <strong>C (Customer device)</strong> và bộ định tuyến biên khách hàng <strong>CE (Customer Edge device)</strong> kết nối trực tiếp tới mạng nhà cung cấp.",
        "<strong>Phía nhà cung cấp (Provider backbone):</strong> Bộ định tuyến biên nhà mạng <strong>PE (Provider Edge device)</strong> làm cổng giao tiếp dịch vụ VPN với từng CE, và các router lõi <strong>P (Provider device)</strong> chuyển mạch ở trung tâm backbone.",
        "<strong>Ý nghĩa thực tế:</strong> Các doanh nghiệp phân tán nhiều chi nhánh chỉ cần cắm đường kết nối vào cặp thiết bị CE–PE của nhà mạng viễn thông (tại Việt Nam có Viettel, VNPT, FPT, CMC...) thay vì tự quản trị tunnel phức tạp."
      ],
      exampleOrTip: "Phân biệt nhanh vai trò trong MPLS VPN: Chỉ có <strong>PE</strong> mới biết sự tồn tại của khách hàng và bảng định tuyến VPN (VRF); còn router lõi <strong>P</strong> hoàn toàn không biết tuyến đường của khách hàng, chỉ switch theo nhãn IGP!",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-070"]
    },
    {
      num: 83,
      pdfPage: 42,
      img: "slides/ch7/s83.webp",
      title: "Mô hình kết nối MPLS VPN — Giải bài toán trùng dải IP riêng",
      summary: "Nhiều khách hàng khác nhau (VPN_A và VPN_B) có thể sử dụng hoàn toàn trùng lặp dải địa chỉ IP riêng (ví dụ cùng dùng 10.2.0.0/24) trên cùng một hạ tầng MPLS Core mà vẫn tách biệt tuyệt đối.",
      details: [
        "<strong>Bài toán thực tế trên sơ đồ:</strong> Khách hàng <code>VPN_A</code> sở hữu các mạng <code>10.2.0.0/24</code>, <code>11.6.0.0/24</code>, <code>11.5.0.0/24</code>. Khách hàng <code>VPN_B</code> sở hữu <code>10.2.0.0/24</code>, <code>10.1.0.0/24</code>, <code>10.3.0.0/24</code> — cả hai cùng dùng trùng dải <code>10.2.0.0/24</code>!",
        "<strong>Cách MPLS Core giải quyết:</strong> Các router <em>MPLS Edge (PE)</em> giữ bảng định tuyến ảo riêng (VRF) cho từng VPN và đóng gói 2 tầng nhãn qua <em>MPLS Core (P)</em>: nhãn ngoài dẫn tới đúng PE đích, nhãn trong định danh đúng VPN_A hay VPN_B → lưu lượng không bao giờ lẫn hay xung đột địa chỉ."
      ],
      exampleOrTip: "Đây chính là câu hỏi kiểm tra bản chất MPLS L3VPN: Làm sao hai công ty dùng trùng <code>10.2.0.0/24</code> vẫn dùng chung backbone ISP? → Nhờ tách VRF tại PE và dùng ngăn xếp 2 nhãn (<strong>IGP Label + VPN Label</strong>).",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-070"]
    },
    {
      num: 84,
      pdfPage: 42,
      img: "slides/ch7/s84.webp",
      title: "Ví dụ chi tiết đường chuyển mạch nhãn trong MPLS VPN",
      summary: "Minh họa bảng chuyển mạch nhãn 2 chiều cho 2 khách hàng độc lập (192.168.1.0–2.0 dùng nhãn 10/11 và 192.168.3.0–4.0 dùng nhãn 20/21) đi chung qua một lõi MPLS.",
      details: [
        "<strong>Chiều đi từ trái sang phải (LSP trên):</strong>",
        "• Khách hàng 1 (<code>192.168.1.0 → 192.168.2.0</code>): Vào tại cổng <code>E1</code> của PE trái → gắn nhãn <code>10</code> đẩy ra lõi <code>E3</code> → LSR giữa swap/chuyển <code>10</code> từ <code>E1 → E2</code> → PE phải nhận nhãn <code>10</code> tại <code>E3</code> → gỡ nhãn (<code>--</code>) đẩy ra cổng <code>E1</code> tới <code>192.168.2.0</code>.",
        "• Khách hàng 2 (<code>192.168.3.0 → 192.168.4.0</code>): Vào tại <code>E2</code> → gắn nhãn <code>20</code> qua lõi → PE phải nhận nhãn <code>20</code> tại <code>E3</code> → gỡ nhãn đẩy ra cổng <code>E2</code> tới <code>192.168.4.0</code>.",
        "<strong>Chiều ngược lại từ phải sang trái (LSP dưới):</strong> Dùng cặp nhãn đối ứng <code>11</code> (cho khách hàng 1) và <code>21</code> (cho khách hàng 2) đi từ <code>E1/E2</code> bên phải ngược về <code>E1/E2</code> bên trái."
      ],
      exampleOrTip: "Quan sát bảng trên hình: Ký hiệu <code>-- E1 10 E3</code> nghĩa là đầu vào là gói IP thuần từ cổng <code>E1</code> (không có nhãn <code>--</code>), đầu ra đẩy nhãn <code>10</code> qua cổng <code>E3</code> — tức thao tác <strong>Push</strong>; còn <code>10 E3 -- E1</code> là thao tác <strong>Pop</strong>!",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["EXT-068", "EXT-070"]
    },
    {
      num: 85,
      pdfPage: 43,
      img: "slides/ch7/s85.webp",
      title: "MPLS hỗ trợ QoS qua kiến trúc DiffServ (RFC 3270)",
      summary: "MPLS không phát minh ra một kiến trúc QoS mới hoàn toàn, mà tích hợp chặt chẽ với kiến trúc DiffServ đã chuẩn hóa theo RFC 3270 (2002).",
      details: [
        "<strong>Nguyên tắc thiết kế:</strong> Thay vì xây dựng mô hình QoS riêng, MPLS tận dụng trực tiếp kiến trúc phân lớp và PHB của <strong>DiffServ</strong>.",
        "<strong>Chuẩn RFC 3270 (2002 — MPLS Support of Differentiated Services):</strong> Quy định cách ánh xạ giữa DiffServ PHB/DSCP của gói IP với trường <strong>EXP (3 bit)</strong> hoặc từng đường nhãn LSP riêng biệt bên trong mạng MPLS."
      ],
      exampleOrTip: "Nếu đề thi hỏi về sự kết hợp QoS và MPLS: MPLS mượn kiến trúc <strong>DiffServ</strong> (RFC 3270) và dùng trường <strong>3-bit EXP</strong> trong MPLS header để mang mức ưu tiên!",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["Q-267"]
    },
    {
      num: 86,
      pdfPage: 43,
      img: "slides/ch7/s86.webp",
      title: "Cơ chế kết hợp MPLS LSP và DiffServ PHB trên từng Router",
      summary: "MPLS thiết lập đường ống hướng kết nối LSP từ đầu đến cuối, còn tại mỗi hop LSR áp dụng cơ chế PHB (như qdisc prio + tbf) lên từng luồng/nhãn để đảm bảo QoS.",
      details: [
        "<strong>3 lợi ích cộng hưởng:</strong> (1) Thiết lập đường truyền cố định end-to-end (LSP) từ nguồn tới đích; (2) Tạo dịch vụ hướng kết nối trên hạ tầng IP; (3) Thực thi hành vi PHB tại từng bước nhảy (hop-by-hop).",
        "<strong>Minh họa kết hợp trên sơ đồ router:</strong> Các luồng mang nhãn <code>#1, #2, #3</code> đi vào router được phân loại qua bộ lọc (theo IP hoặc nhãn/EXP) để đi vào 3 hàng đợi ưu tiên của <code>prio</code>: nhánh <code>1:1</code> giữ nguyên băng thông ưu tiên <code>10 Mbps</code> cho <code>Label-o1: #1</code>; nhánh <code>1:2</code> và <code>1:3</code> đi qua <code>tbf</code> giới hạn <code>500 Kbps</code> và <code>1 Mbps</code> trước khi chuyển tiếp nhãn <code>#2, #3</code> ra ngoài."
      ],
      exampleOrTip: "Đây là bức tranh tổng hợp toàn bộ Chương 7: <strong>MPLS</strong> lo phần định hướng đường truyền (LSP) + tốc độ chuyển mạch nhãn, còn <strong>DiffServ / Linux TC</strong> lo phần phân phối băng thông và độ ưu tiên hàng đợi tại từng chặng!",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: ["Q-267", "Q-277"]
    },
    {
      num: 87,
      pdfPage: 44,
      img: "slides/ch7/s87.webp",
      title: "Sơ đồ Topology mạng giả lập thực hành tổng hợp",
      summary: "Sơ đồ hạ tầng lab chuẩn của môn học (4 máy ảo router R1–R4 nối với máy host Windows qua Host-only/NAT và các máy trạm H1, H3, H4) phục vụ triển khai toàn bộ bài tập QoS và MPLS.",
      details: [
        "<strong>Kết nối ra ngoài (trên R1):</strong> Cổng <code>enp0s3 (NAT: 10.0.2.15)</code> đi qua gateway <code>10.0.2.2</code> ra Internet (<code>8.8.8.8</code>); cổng <code>enp0s8 (Host-only: 192.168.156.11)</code> nối trực tiếp tới máy thật Windows để quản trị SSH.",
        "<strong>Mạng nội bộ LAN &amp; Core:</strong> <code>H1 (192.168.1.120)</code> nối cổng <code>R1 enp0s10 (192.168.1.1/24)</code>; <code>R1 enp0s9 (10.10.1.1)</code> nối <code>R2 enp0s9 (10.10.1.2)</code>.",
        "<strong>2 nhánh đầu cuối:</strong> <code>R2</code> nối xuống <code>R3</code> qua dải <code>10.10.2.x</code> (<code>H3: 192.168.3.115</code>) và nối sang <code>R4</code> qua dải <code>10.10.3.x</code> (<code>H4: 192.168.4.130</code>)."
      ],
      exampleOrTip: "Khi cấu hình bài lab QoS/MPLS trên topology này, luôn nhớ tắt firewall mặc định nếu cần hoặc kiểm tra lại bảng định tuyến OSPF/Static giữa các dải <code>192.168.1/3/4.0</code> và <code>10.10.1/2/3.0</code> trước khi gắn <code>tc</code>.",
      theorySectionId: "c7-mpls-ldp",
      relatedUids: []
    }
  ]
});

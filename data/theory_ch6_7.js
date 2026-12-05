window.THEORY_CHAPTERS = window.THEORY_CHAPTERS || [];

window.THEORY_CHAPTERS.push(
  // =========================================================================
  // CHƯƠNG 6
  // =========================================================================
  {
    id: 6,
    code: "Chương 6",
    title: "IP Multicast (Class D, IGMPv3 & PIM)",
    subtitle: "Địa chỉ Class D & Link-Local, Giao thức 2 pha, mroute & TTL, IGMPv3 (Query/Report, Include/Exclude), Thuật toán dựng cây (RPB/CBT), PIM-DM, PIM-SM & PIM-SSM",
    sourcePdf: "IT5651 handout_Chương 6_Multicast.pdf",
    sections: [
      {
        id: "c6-basics",
        title: "1. Bản chất IP Multicast, Địa chỉ Class D & Bảng định tuyến mroute",
        essence: "Thay vì máy chủ phát IPTV phải nhân bản gửi 1 triệu luồng Unicast giống hệt nhau gây nghẽn cổ chai ngay tại cổng máy chủ, Multicast chỉ gửi ĐÚNG 1 luồng gói tin IP có đích là địa chỉ nhóm (Class D), rồi các router trung gian tự động nhân bản (duplicate) tại đúng các ngã ba phân nhánh của cây phân phối!",
        html: `
          <ul>
            <li><strong>Địa chỉ IPv4 Multicast (Class D):</strong> 4 bit đầu cố định <strong><code>1110</code></strong> + 28 bit Group ID → dải <strong><code>224.0.0.0 – 239.255.255.255</code></strong>. Không thể gán địa chỉ Multicast bằng <code>ifconfig</code>, <code>ip addr</code> hay DHCP như IP Unicast; host tham gia nhóm bằng thao tác <strong>Join</strong> (kiểm tra trên Windows bằng <code>netsh int ip show joins</code>, Linux bằng <code>ip -4 maddress</code>).</li>
            <li><strong>Bảng địa chỉ Link-Local cực quan trọng (<code>224.0.0.0/24</code> — luôn <code>TTL = 1</code>, KHÔNG định tuyến liên mạng):</strong>
              <div class="table-wrap">
                <table>
                  <thead><tr><th>Địa chỉ</th><th>Đối tượng</th><th>Địa chỉ</th><th>Đối tượng</th></tr></thead>
                  <tbody>
                    <tr><td><code>224.0.0.1</code></td><td>Tất cả các Host hỗ trợ Multicast</td><td><code>224.0.0.12</code></td><td>Các DHCP Server</td></tr>
                    <tr><td><code>224.0.0.2</code></td><td>Tất cả các Router trong subnet</td><td><code>224.0.0.13</code></td><td>Tất cả các <strong>PIM Router</strong></td></tr>
                    <tr><td><code>224.0.0.5</code></td><td>Tất cả các <strong>OSPF Router</strong></td><td><code>224.0.0.22</code></td><td>Tất cả các <strong>IGMPv3 Router</strong></td></tr>
                    <tr><td><code>224.0.0.9</code></td><td>Tất cả các <strong>RIPv2 Router</strong></td><td><code>224.0.0.251</code></td><td>Multicast DNS (mDNS)</td></tr>
                  </tbody>
                </table>
              </div>
              <p><em>Mẹo tủ:</em> Một router OSPF cắm vào mạng backbone tự động gán các địa chỉ: <code>224.0.0.1</code>, <code>224.0.0.2</code>, <code>224.0.0.5</code>, <code>224.0.0.22</code>.</p>
            </li>
            <li><strong>Giao thức 2 pha (Join & Broadcast) & Bảng <code>mroute</code>:</strong>
              <ul>
                <li>Pha <strong>Join</strong> (trạm nhận đăng ký vào địa chỉ lớp D) và pha <strong>Broadcast</strong> (nguồn phát vào địa chỉ lớp D) hoạt động độc lập — <strong>KHÔNG bắt buộc</strong> Join luôn phải xảy ra trước Broadcast (trạm có thể Join giữa lúc nguồn đang phát!).</li>
                <li>Gói tin Multicast vẫn là <strong>gói tin IP chuẩn</strong> (không có trường <code>multicast=1</code>!), có nguồn là IP Unicast trạm gửi, đích là IP nhóm Class D, có <strong>TTL giảm 1 qua mỗi router giống hệt Unicast</strong> (về 0 gửi ICMP Time Exceeded về nguồn).</li>
                <li>Router chuyển tiếp dựa trên <strong>Multicast Routing Table (<code>mroute</code>)</strong> kiểm tra đồng thời <strong>cả IP nguồn, IP nhóm đích VÀ đúng cổng đầu vào (Input interface)</strong>! Nếu gói đi nhầm cổng vào hoặc sai nguồn so với luật <code>(S, G)</code> thì bị <strong>hủy không chuyển tiếp</strong>.</li>
              </ul>
            </li>
          </ul>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Khi H1 chạy <code>ping 226.92.1.1</code> & Phiên đấu giá online</div>
            <p><strong>1. Ping địa chỉ Multicast:</strong> H1 phát <code>ping 226.92.1.1</code> (H2, H3, H4 đã join). Gói <strong>ICMP Echo Request</strong> đóng trong gói IP Multicast đi theo cây và được các router nhân bản tới H2, H3, H4. Khi trả lời, H2/H3/H4 gửi gói <strong>ICMP Echo Reply</strong> trực tiếp về địa chỉ IP Unicast của H1 theo bảng <strong>Unicast</strong> (nằm ngoài cây multicast)! Nếu H2 chủ động ping H1, H3, H4 thì tất cả đều đi ngoài cây multicast.</p>
            <p><strong>2. Phiên đấu giá online:</strong> Người điều khiển A phát giá mới tới các người chơi X, Y, Z bằng gói <code>(Src: A, Dst: Địa chỉ lớp D)</code>. Ngược lại, khi X, Y, Z trả giá gửi về A, họ gửi gói <strong>Unicast</strong> <code>(Src: X/Y/Z, Dst: A)</code>!</p>
          </div>
        `
      },
      {
        id: "c6-igmp",
        title: "2. Giao thức quản lý thành viên nhóm IGMPv3 (RFC 3376)",
        essence: "IGMP (chạy trực tiếp trên IP với Protocol Number = 2; tương đương trên IPv6 là MLD) hoạt động trên liên kết cục bộ giữa Host và Router biên để thông báo 'tôi muốn nghe / ngừng nghe nhóm G (từ nguồn S nào)'. IGMPv3 nâng cấp đột phá bằng 2 chế độ lọc nguồn INCLUDE/EXCLUDE và KHÔNG cần gói Leave riêng biệt!",
        html: `
          <ul>
            <li><strong>2 loại bản tin IGMPv3:</strong>
              <ol>
                <li><strong>Membership Query (<code>Type = 0x11</code>):</strong> Do <em>Router</em> gửi xuống để kiểm tra còn ai nghe không:
                  <ul>
                    <li><em>General Query</em> (<code>Group = 0</code> → gửi <code>224.0.0.1</code>): hỏi toàn bộ nhóm.</li>
                    <li><em>Group-Specific Query</em> (<code>Group = G</code> → gửi <code>G</code>): hỏi riêng nhóm G.</li>
                    <li><em>Group-and-Source-Specific Query</em>: hỏi riêng cặp <code>(S, G)</code>.</li>
                  </ul>
                </li>
                <li><strong>Membership Report (<code>Type = 0x22</code>):</strong> Do <em>Host (và cả router downstream)</em> gửi lên địa chỉ <strong><code>224.0.0.22</code></strong> mang 6 loại bản ghi: <code>is_in</code>, <code>is_ex</code> (trả lời Query), <code>to_in</code>, <code>to_ex</code> (đổi chế độ lọc), <code>allow</code>, <code>block</code> (thêm/bớt nguồn).</li>
              </ol>
            </li>
            <li><strong>2 chế độ quản lý thành viên:</strong> <strong><code>INCLUDE</code></strong> (chỉ nhận các nguồn trong danh sách) và <strong><code>EXCLUDE</code></strong> (nhận mọi nguồn TRỪ danh sách).</li>
            <li><strong>Cách biểu diễn Join / Leave trong IGMPv3 (Cực hay ra thi!):</strong>
              <ul>
                <li>Tham gia nhận nhóm <strong>không xác định nguồn <code>(*, G)</code></strong> (ASM): gửi <strong><code>to_ex { }</code></strong> (loại trừ rỗng = nhận tất cả!).</li>
                <li>Rời khỏi nhóm (<strong>Leave</strong> theo chuẩn RFC 3376): gửi <strong><code>to_in { }</code></strong> (chỉ nhận tập rỗng = không nhận ai nữa!) hoặc <strong><code>block { S }</code></strong> (chặn nguồn S đang nghe).</li>
                <li>Tham gia nhận nhóm <strong>có nguồn xác định <code>(S, G)</code></strong> (SSM): gửi <strong><code>allow { S }</code></strong> (hoặc <code>to_in { S }</code>) tới <code>224.0.0.22</code>.</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        id: "c6-trees-pim",
        title: "3. Thuật toán dựng cây Multicast & PIM (Dense Mode, Sparse Mode, SSM)",
        essence: "Định tuyến Multicast thực chất là bài toán xây dựng cây phân phối không vòng lặp từ nguồn đến các trạm nhận. PIM (Protocol-Independent Multicast) thống trị thế giới thực nhờ nguyên lý thiên tài: KHÔNG tự chạy giao thức tìm đường riêng mà mượn luôn bảng định tuyến Unicast (RIP/OSPF/BGP) qua cơ chế RPF (Reverse Path Forwarding) để lần ngược đường tối ưu về Nguồn hoặc RP!",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Tiêu chí so sánh</th><th>Source-Based Tree <code>(S, G)</code></th><th>Shared Tree <code>(*, G)</code></th></tr></thead>
              <tbody>
                <tr><td>Gốc cây</td><td>Chính nguồn phát <code>S</code></td><td>Điểm hẹn chung <strong>RP (Rendezvous Point)</strong> / Core</td></tr>
                <tr><td>Tối ưu đường truyền</td><td><strong>Tối ưu</strong> (đường ngắn nhất SPT từ S đến từng trạm nhận)</td><td><strong>Không tối ưu</strong> (đi vòng qua RP, RP dễ nghẽn cổ chai)</td></tr>
                <tr><td>Bộ nhớ trạng thái Router</td><td><strong><code>O(S × G)</code></strong> — nặng khi nhiều nguồn</td><td><strong><code>O(G)</code></strong> — nhẹ, dễ mở rộng toàn mạng lớn</td></tr>
                <tr><td>Giao thức tiêu biểu</td><td>MOSPF (OSPF), DVMRP (RIP), <strong>PIM-DM</strong>, <strong>PIM-SSM</strong></td><td>CBT (RFC 2210), <strong>PIM-SM</strong> (giai đoạn đầu)</td></tr>
              </tbody>
            </table>
          </div>

          <h4>Ba chế độ hoạt động của PIM (Độc lập IGP — dùng <code>PIM Hello</code> lập láng giềng)</h4>
          <ol>
            <li><strong>PIM Dense Mode (PIM-DM — Mạng nội bộ dày đặc, VD phát trực tuyến hội trường C2 BKHN tới toàn trường):</strong>
              <ul>
                <li>Nguyên lý <strong>Flood &amp; Prune</strong> (tràn trước, tỉa sau — lặp lại chu kỳ <strong>3 phút/lần</strong>), <strong>KHÔNG cần RP</strong>.</li>
                <li>4 cơ chế tối ưu cây: <strong>RPF + Prune</strong> (cắt cành sai hướng RPF hoặc không có người nghe), <strong>Assert</strong> (bầu duy nhất 1 router đẩy vào LAN khi có ≥2 router cùng nối), <strong>Join Override</strong> (hủy lệnh Prune trên link chung khi còn router khác cần nghe), <strong>Graft</strong> (xin nối lại nhánh ngay lập tức khi có người nghe mới).</li>
              </ul>
            </li>
            <li><strong>PIM Sparse Mode (PIM-SM — Mạng diện rộng thưa thớt, liên AS):</strong>
              <ul>
                <li>Nguyên lý <strong>Explicit Join</strong> (ai muốn nghe mới gửi Join kéo về, KHÔNG flood!), cần <strong>1 RP duy nhất</strong> cho mỗi nhóm (cấu hình tĩnh Static RP, hoặc tự động bằng chuẩn mở <strong>BSR</strong>, hoặc độc quyền Cisco <strong>Auto-RP</strong> dùng well-known multicast <strong><code>224.0.1.40</code></strong>).</li>
                <li><strong>5 bước vận hành kinh điển:</strong> (1) LHR gửi <code>(*, G) Join</code> hướng về RP dựng Shared Tree → (2) FHR bọc gói dữ liệu đầu tiên gửi unicast <strong><code>PIM-Register</code></strong> lên RP → (3) RP kéo <code>(S, G) Join</code> về FHR rồi gửi <strong><code>Register-Stop</code></strong> → (4) LHR biết IP nguồn S nên chủ động kéo <code>(S, G) Join</code> thẳng về FHR (<strong>SPT Switchover</strong>) và gửi <strong><code>(S, G) RP-bit Prune</code></strong> cắt bỏ nhánh vòng qua RP → (5) Chuyển tiếp luôn ưu tiên trạng thái <code>(S, G)</code> trước <code>(*, G)</code>.</li>
              </ul>
            </li>
            <li><strong>PIM-SSM (Source-Specific Multicast):</strong> Là <strong>tập con của PIM-SM</strong> (cấu hình bật IGMP + bật PIM-SM + prefix-list cho phép SSM, <strong>KHÔNG cần cấu hình RP</strong>!). Trạm nhận đã biết trước nguồn S (qua IGMPv3) nên router dựng thẳng cây tối ưu <code>(S, G)</code> ngược về S theo bảng Unicast (RPF).</li>
          </ol>
        `
      }
    ]
  },

  // =========================================================================
  // CHƯƠNG 7
  // =========================================================================
  {
    id: 7,
    code: "Chương 7",
    title: "IP QoS (IntServ, DiffServ, Linux TC) & MPLS / LDP",
    subtitle: "3 chỉ số QoS & Bandwidth Myth, IntServ/RSVP (FF/SE/WF), DiffServ (DSCP, AFxy, EF, PHB), Linux Traffic Control (qdisc/Token Bucket) & MPLS tầng 2.5 / LDP / MPLS VPN",
    sourcePdf: "IT5651 handout_Chương 7_IP QoS.pdf",
    sections: [
      {
        id: "c7-qos-basics",
        title: "1. Bản chất IP QoS, 3 Chỉ số đo lường & 'Huyền thoại băng thông'",
        essence: "Mạng IP truyền thống chạy kiểu Best-Effort ('tới đâu hay tới đó') nên khi mạng đông người, gói thoại VoIP (dùng UDP) bị chèn ép, rớt cuộc gọi chung số phận với tải file nền. QoS KHÔNG tạo thêm băng thông mới, mà là nghệ thuật PHÂN LOẠI và ĐIỀU PHỐI ưu tiên để đảm bảo mức độ dịch vụ ổn định riêng cho từng loại lưu lượng!",
        html: `
          <ul>
            <li><strong>3 chỉ số đo lường QoS cốt lõi:</strong>
              <ol>
                <li><strong>Latency / Delay (Độ trễ):</strong> Thời gian gói đi từ nguồn đến đích (trễ thấp phải thiết kế từ kiến trúc).</li>
                <li><strong>Jitter (Biến thiên độ trễ):</strong> Độ dao động thời gian đến giữa các gói liên tiếp (kẻ thù số 1 của VoIP & họp trực tuyến).</li>
                <li><strong>Packet Loss (Tỷ lệ mất gói):</strong> % gói bị hủy do tràn hàng đợi (buffer) router khi tắc nghẽn.</li>
              </ol>
            </li>
            <li><strong>Lưu lượng thời gian thực (VoIP / Voice):</strong> Chọn giao thức tầng giao vận <strong>UDP</strong> (vì chậm trễ do truyền lại của TCP còn tệ hơn mất vài mili-giây âm thanh).</li>
            <li><strong>4 yếu tố header dùng để đánh dấu QoS:</strong> <code>DSCP bits</code> (IP L3), <code>802.1p</code> (Ethernet VLAN L2), <code>MPLS EXP bits</code> (MPLS L2.5), <code>802.11e</code> (WiFi). <em>(Chú ý bẫy thi: <strong>802.1X</strong> là giao thức xác thực cổng, KHÔNG phải QoS!).</em></li>
            <li><strong>Thứ tự xử lý đầu tiên tại Router QoS:</strong> Luôn bắt đầu bằng <strong>Packet Classification</strong> (phân loại gói dựa trên IP src/dst, Port src/dst, DSCP) → Conditioning/Marking → Buffer Management → Packet Scheduling.</li>
          </ul>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: 'Bandwidth Myth' & Câu chuyện nâng gói cước Internet 10Mbps → 20Mbps</div>
            <p>Một hộ gia đình dùng gói 10Mbps bị giật khi xem phim buổi tối. Nhân viên nhà mạng khuyên nâng lên 20Mbps. Về bản chất kỹ thuật mạng:</p>
            <ul>
              <li><strong>Đúng:</strong> Đo bằng <code>https://speedtest.vn</code> (server trong nước gần nhà mạng) sẽ thấy tốc độ tăng gấp đôi; và xem phim trên server <strong>nước ngoài</strong> thì ISP <strong>không thể đảm bảo</strong> tốc độ (vì QoS là bài toán end-to-end phụ thuộc cả tuyến quốc tế ngoài tầm kiểm soát của ISP nội địa).</li>
              <li><strong>Sai:</strong> Nâng gói cước KHÔNG đảm bảo hết nghẽn mãi mãi (hiệu ứng <em>"If you build it they will come"</em> — băng thông tăng thì độ phân giải phim 4K/8K và ứng dụng cũng phình theo!).</li>
            </ul>
          </div>
        `
      },
      {
        id: "c7-intserv-diffserv",
        title: "2. So sánh IntServ (RSVP — FF/SE/WF) vs. DiffServ (DSCP & PHB)",
        essence: "IntServ muốn đặt chỗ 'ghế VIP có ghi tên từng hành khách' trên mọi chuyến xe từ đầu đến cuối (per-flow) → cam kết chất lượng cao nhất nhưng làm nổ tung bộ nhớ/CPU của Core Router Internet. DiffServ học theo sân bay: chỉ dán 'nhãn hạng vé' (6-bit DSCP) lên gói tin ở biên, các router lõi cứ nhìn nhãn mà xử lý độc lập từng chặng (PHB) → siêu nhanh, dễ mở rộng và là chuẩn phổ biến nhất hiện nay!",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Tiêu chí</th><th>IntServ (RFC 1633)</th><th>DiffServ (RFC 2474 — Phổ biến nhất)</th></tr></thead>
              <tbody>
                <tr><td>Đơn vị xử lý</td><td><strong>Per-flow</strong> (từng dòng truyền riêng lẻ)</td><td><strong>Per-class (CoS)</strong> — tối đa <code>2^6 = 64</code> nhóm theo 6-bit <strong>DSCP</strong> trong byte ToS</td></tr>
                <tr><td>Mức đảm bảo QoS</td><td><strong>Cao nhất</strong> (Hard QoS, đặt trước tài nguyên end-to-end)</td><td>Soft QoS (xử lý độc lập từng hop — <strong>PHB: Per-Hop Behavior</strong>)</td></tr>
                <tr><td>Thành phần tại Router</td><td>Bắt buộc cả <strong>4 module</strong>: <code>RSVP</code>, <code>Scheduler (WFQ)</code>, <code>Classifier</code>, <code>Admission Control (Admin)</code></td><td><strong>Bỏ RSVP &amp; per-flow</strong>; chỉ giữ lại <strong>Classifier</strong> (đọc ToS/DSCP) và <strong>Scheduler</strong></td></tr>
                <tr><td>Khả năng mở rộng</td><td><strong>Kém</strong> (Core Router quá tải lưu trạng thái hàng triệu flow)</td><td><strong>Rất tốt</strong> (không lưu trạng thái per-flow tại lõi)</td></tr>
              </tbody>
            </table>
          </div>

          <h4>A. Giao thức RSVP & 3 Kiểu đặt trước (FF, SE, WF)</h4>
          <p><strong>Chiều báo hiệu:</strong> Sender gửi <strong><code>Path</code></strong> xuôi xuống Receiver để đánh dấu đường; Receiver gửi <strong><code>Resv</code></strong> ngược lên Sender để đặt chỗ 1 chiều (nếu Admission/Policy Control từ chối → trả về <code>ResvError</code>).</p>
          <ul>
            <li><strong>Fixed-Filter (FF):</strong> Đặt riêng từng nguồn, <strong>KHÔNG chia sẻ</strong> băng thông (VD: luồng Audio S1 + Video S2 chạy song song). Trên mỗi nhánh lấy <code>MAX</code> cho từng nguồn riêng biệt.</li>
            <li><strong>Shared-Explicit (SE):</strong> Chỉ định danh sách nguồn nhưng các nguồn <strong>CHIA SẺ chung</strong> băng thông (VD: hội thảo 2 diễn giả thay phiên nói).</li>
            <li><strong>Wildcard-Filter (WF):</strong> Không chỉ định nguồn, bất kỳ ai cũng <strong>CHIA SẺ chung</strong> băng thông (VD: hội nghị công cộng).</li>
          </ul>

          <h4>B. Chi tiết DiffServ PHB & Bảng mã DSCP (6 bit)</h4>
          <ul>
            <li><strong>4 nhóm PHB chuẩn trong DiffServ:</strong> <strong><code>DF</code></strong> (Default Forwarding — DSCP 0), <strong><code>CS</code></strong> (Class Selector — tương thích ngược Precedence), <strong><code>AF</code></strong> (Assured Forwarding — RFC 2597), và <strong><code>EF</code></strong> (Expedited Forwarding — RFC 3246). <em>(Bẫy thi: "Best Effort (BE)" KHÔNG phải tên một QoS PHB chuẩn!).</em></li>
            <li><strong>EF (Expedited Forwarding — DSCP = <code>46</code> / <code>101110</code>):</strong> Dành cho <strong>Telephony / VoIP</strong>, chạy <strong>Strict Priority Queuing</strong> (như làn xe cứu thương ưu tiên tuyệt đối).</li>
            <li><strong>AF (Assured Forwarding — 4 Class × 3 Drop Precedence):</strong> Công thức tính nhanh giá trị DSCP: <strong><code>DSCP(AFxy) = 8x + 2y</code></strong> (x = 1..4; y = 1: Low, 2: Medium, 3: High).
              <div class="table-wrap">
                <table>
                  <thead><tr><th>Drop Precedence</th><th>Class 1 (High-throughput)</th><th>Class 2 (Low-latency)</th><th>Class 3 (Streaming)</th><th>Class 4 (Conferencing)</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Low (y=1)</strong> — Drop cuối cùng</td><td>AF11 = <strong>10</strong></td><td>AF21 = <strong>18</strong></td><td>AF31 = <strong>26</strong></td><td>AF41 = <strong>34</strong></td></tr>
                    <tr><td><strong>Medium (y=2)</strong></td><td>AF12 = <strong>12</strong></td><td>AF22 = <strong>20</strong></td><td>AF32 = <strong>28</strong></td><td>AF42 = <strong>36</strong></td></tr>
                    <tr><td><strong>High (y=3)</strong> — <strong>Drop đầu tiên!</strong></td><td>AF13 = <strong>14</strong></td><td>AF23 = <strong>22</strong></td><td>AF33 = <strong>30</strong></td><td>AF43 = <strong>38</strong></td></tr>
                  </tbody>
                </table>
              </div>
            </li>
          </ul>
          <p><strong>Linux Traffic Control (TC):</strong> Nằm ngay sau chuỗi <code>POSTROUTING</code> của <code>iptables</code> (<code>sk_buff → dev_queue_xmit() → qdisc_run() → hard_start_xmit()</code>), tổ chức phân tầng <code>qdisc → class → filter</code>. Mô hình toán học cốt lõi cài đặt điều khiển lưu lượng là <strong>Token Bucket</strong> (<code>tbf</code> / <code>htb</code>). Ngoài ra còn có <code>prio</code> (3 hàng đợi ưu tiên), <code>pfifo_fast</code> (3 band FIFO), <code>sfq</code> (băm 1024 bucket xoay vòng Round-Robin), và <code>fq_codel</code> (mặc định trên Linux hiện đại).</p>
        `
      },
      {
        id: "c7-mpls-ldp",
        title: "3. MPLS (Tầng 2.5), LDP & Ứng dụng MPLS VPN / MPLS-DiffServ",
        essence: "MPLS (Multiprotocol Label Switching) giải quyết nút thắt cổ chai tra cứu Longest Prefix Match trên router lõi bằng cách phân loại gói IP đúng 1 lần duy nhất tại router biên (Ingress LER) rồi dán một 'nhãn số cố định 20-bit' (tầng 2.5, Ethertype 0x8847). Các router lõi (LSR) chỉ đổi nhãn (Swap) ở tốc độ phần cứng mà không cần đọc IP Header!",
        html: `
          <div class="bit-bar">
            <span class="bit-seg">L2 Header (0x8847)</span>
            <span class="bit-seg hi">MPLS Label (20 bits)</span>
            <span class="bit-seg hi2">EXP / CoS (3 bits)</span>
            <span class="bit-seg hi2">S: Bottom of Stack (1 bit)</span>
            <span class="bit-seg hi">TTL (8 bits)</span>
            <span class="bit-seg">IP Header + Payload</span>
          </div>
          <ul>
            <li><strong>Thành phần & Thao tác dọc đường LSP (Label Switched Path):</strong>
              <ul>
                <li><strong>Ingress LER (biên vào):</strong> Phân loại gói vào <strong>FEC</strong> (Forwarding Equivalence Class) và <strong>Push</strong> nhãn MPLS (giảm IP TTL đi 1 rồi copy sang MPLS TTL).</li>
                <li><strong>LSR trung gian (lõi):</strong> Tra nhãn trên cùng trong bảng <strong>LFIB</strong> và <strong>Swap</strong> nhãn (giảm MPLS TTL đi 1). Hỗ trợ <em>Per-Interface Label Space</em> (xét cổng vào + nhãn) hoặc <em>Per-Platform Label Space</em> (chỉ xét nhãn).</li>
                <li><strong>Egress LER (biên ra):</strong> <strong>Pop</strong> gỡ nhãn MPLS (copy TTL ngược lại IP Header) và đẩy gói IP ra mạng thường.</li>
              </ul>
            </li>
            <li><strong>Giao thức phân phối nhãn LDP (RFC 5036):</strong> <em>KHÔNG phải giao thức định tuyến</em> — chạy dựa trên bảng IGP (RIB) để xây dựng <strong>LIB → LFIB</strong>.
              <ul>
                <li>Tìm láng giềng bằng <strong>UDP port 646</strong> (Basic Discovery multicast <strong><code>224.0.0.2:646</code></strong> TTL=1; Extended Discovery UDP unicast); trao đổi ánh xạ Label–FEC tin cậy bằng <strong>TCP port 646</strong>.</li>
                <li><strong>3 cặp chế độ LDP:</strong> (1) <em>Downstream Unsolicited (DU)</em> vs <em>Downstream on Demand (DoD)</em>; (2) <em>Independent</em> vs <em>Ordered</em> Control; (3) <em>Liberal</em> (giữ mọi nhãn → chuyển dự phòng nhanh) vs <em>Conservative</em> Retention (tiết kiệm bộ nhớ). → <strong>FRR mặc định chạy: <code>DU + Independent + Liberal</code></strong>!</li>
              </ul>
            </li>
            <li><strong>Hai ứng dụng thực tế đỉnh cao của MPLS:</strong>
              <ul>
                <li><strong>MPLS L3VPN (Multi-Label Stack 2 nhãn):</strong> Nhãn ngoài (<code>S=0</code>, IGP Label) dẫn đường qua lõi P tới Egress PE; nhãn trong (<code>S=1</code>, VPN Label) phân biệt VRF của từng khách hàng → giúp <strong>nhiều khách hàng dùng TRÙNG dải IP riêng</strong> (VD cùng dùng <code>10.2.0.0/24</code>) trên chung hạ tầng ISP mà tách biệt hoàn toàn!</li>
                <li><strong>MPLS + DiffServ (RFC 3270):</strong> Không tạo mô hình QoS mới mà kết hợp đường đi định hướng của MPLS (LSP) với trường <strong>3-bit EXP</strong> để áp dụng DiffServ PHB ngay tại từng chặng LSR!</li>
              </ul>
            </li>
          </ul>
        `
      }
    ]
  }
);

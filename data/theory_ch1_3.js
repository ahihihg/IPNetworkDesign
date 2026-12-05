window.THEORY_CHAPTERS = window.THEORY_CHAPTERS || [];

window.THEORY_CHAPTERS.push(
  // =========================================================================
  // CHƯƠNG 1
  // =========================================================================
  {
    id: 1,
    code: "Chương 1",
    title: "Internet Backbone & Kết nối Liên mạng IP",
    subtitle: "Kiến trúc Tier 1/2/3, Internetworking phẳng, giải thuật chuyển tiếp IP, CIDR/LPM, chồng lấn IP, ICMP & iptables",
    sourcePdf: "IT5651 handout_Chương 1_Internet backbone và kết nối liên mạng IP.pdf",
    sections: [
      {
        id: "c1-backbone",
        title: "1. Kiến trúc phân tầng Internet Backbone (Tier 1 / 2 / 3 & IXP)",
        essence: "Internet không phải một mạng đơn lẻ do ai sở hữu, mà là 'mạng của các mạng' (network of networks) gắn kết bằng quan hệ thương mại (Transit & Peering) và kỹ thuật định tuyến (BGP & IGP). Phân tầng Tier giúp mở rộng toàn cầu mà không cần mọi mạng phải nối dây trực tiếp tới nhau.",
        html: `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Tầng (Tier)</th><th>Vai trò & Đặc điểm kỹ thuật</th><th>Quan hệ thương mại (Transit / Peering)</th><th>Ví dụ thực tế</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Tier 1</strong><br><span class="muted">Lõi toàn cầu</span></td>
                  <td>Các router backbone siêu lớn, đường truyền cáp quang phủ toàn cầu. Bảng định tuyến <strong>Default-free</strong> (biết mọi mạng trên Internet, không cần Default Route).</td>
                  <td><strong>Peering ngang hàng</strong> miễn phí (dựa trên Peering Policy) với mọi Tier 1 khác để vươn tới toàn bộ Internet; <strong>KHÔNG mua Transit</strong> từ ai. Bán buôn lưu lượng xuống Tier 2.</td>
                  <td>AT&T (AS7018), CenturyLink/Level 3 (AS3356), NTT (AS2914), Telia (AS1299), Verizon/UUNET (AS701), Tata (AS6453), Orange (AS5511), PCCW (AS3491).</td>
                </tr>
                <tr>
                  <td><strong>Tier 2</strong><br><span class="muted">Khu vực / Quốc gia</span></td>
                  <td>Mạng backbone khu vực có nhiều điểm hiện diện (PoP).</td>
                  <td><strong>Mua Transit</strong> từ Tier 1 để đi toàn cầu; <strong>Peering</strong> với các Tier 2 khác qua <strong>IXP</strong> để giảm chi phí; bán kết nối xuống Tier 3.</td>
                  <td>Các nhà cung cấp đường truyền khu vực Đông Nam Á / Châu Á - Thái Bình Dương.</td>
                </tr>
                <tr>
                  <td><strong>Tier 3 (ISP)</strong><br><span class="muted">Tiếp cận người dùng</span></td>
                  <td>Nhà cung cấp dịch vụ Internet (ISP) bán đường truyền FTTH, 4G/5G, Leased Line trực tiếp cho doanh nghiệp & hộ gia đình. Có thể <em>Single-homed</em> hoặc <em>Multi-homed</em>.</td>
                  <td><strong>Mua uplink (Transit)</strong> từ Tier 2; <strong>Peering nội địa</strong> với các ISP khác qua IXP để tránh lưu lượng nội địa phải đi vòng ra nước ngoài.</td>
                  <td>FPT Telecom (AS18403), Viettel (AS7552), VNPT (AS7643) kết nối cáp biển (APG, AAG, AAE-1) và peer nội địa qua trạm trung chuyển <strong>VNIX</strong>.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Tại sao đứt cáp quang biển nhưng truy cập báo mạng Việt Nam vẫn nhanh?</div>
            <p>Khi máy tính của bạn dùng mạng <strong>FPT</strong> truy cập máy chủ đặt tại <strong>VNPT</strong> (ví dụ trang báo VnExpress hay cổng dịch vụ công), hai ISP này đã kết nối <strong>Peering qua IXP quốc gia (VNIX)</strong>. Gói tin đi thẳng từ AS của FPT sang AS của VNPT ngay tại Hà Nội/TP.HCM với độ trễ chỉ ~2–5 ms mà không phải đi vòng qua các Tier 2/Tier 1 ở Hong Kong hay Singapore. Ngược lại, khi truy cập máy chủ ở Mỹ/Châu Âu, lưu lượng bắt buộc đi qua đường <em>Transit quốc tế</em> (cáp biển) nên bị ảnh hưởng ngay khi đứt cáp.</p>
          </div>
          <p><strong>Sự tiến hóa Internet (2003 → 2020):</strong> Năm 2003 người dùng chủ yếu quay số <em>Dial-up</em> qua mạng điện thoại (PSTN), POP, NAP cổ điển; đến 2020 đã chuyển sang <em>FTTH (cáp quang tới nhà)</em>, <em>DSL/DSLAM</em>, <em>Cable/CMTS</em>, di động <em>3G/4G/5G</em>, Data Center quy mô lớn và trao đổi lưu lượng ngang hàng tại <em>IXP</em>.</p>
        `
      },
      {
        id: "c1-internetworking",
        title: "2. Bản chất Kết nối Liên mạng (IP Internetworking) & End-to-End",
        essence: "Dù về mặt quản lý tổ chức mang tính 'phân cấp' (Internet → AS → Mạng con → LAN), nhưng ở mặt phẳng chuyển tiếp gói tin thực tế, IP hoạt động theo mô hình 'phẳng' (flat): gói tin đi từng bước nhảy (hop-by-hop) store-and-forward qua các router. Trong suốt hành trình (không có NAT), IP nguồn/đích KHÔNG BAO GIỜ ĐỔI, chỉ địa chỉ MAC tầng 2 thay đổi sau mỗi chặng qua router.",
        html: `
          <ul>
            <li><strong>Đơn vị nhỏ nhất:</strong> Một mạng <strong>LAN</strong> gồm các trạm cuối (PC, Server, IoT) và một <strong>Gateway / Router</strong> (FHR — First-Hop Router ở đầu gửi; LHR — Last-Hop Router ở đầu nhận).</li>
            <li><strong>Quan hệ chồng giao thức TCP/IP:</strong> Kết nối đầu-cuối (<em>End-to-End</em>) ở tầng Application & Transport (TCP/UDP) được hiện thực hóa bằng chuỗi các bước nhảy (<em>hop</em>) ở tầng Network (IP); mỗi hop IP lại được thực hiện bởi một truyền dẫn trực tiếp ở tầng Data Link (Ethernet/MAC) và Physical.</li>
            <li><strong>Vai trò của Switch vs Router:</strong> Switch hoạt động ở <strong>tầng 2</strong> (tra bảng ánh xạ MAC ↔ Port để copy frame, <em>không sửa MAC, không đọc IP</em>). Router hoạt động ở <strong>tầng 3</strong> (tách frame L2 lấy gói IP → tra bảng định tuyến tìm next-hop → đóng gói frame L2 mới với MAC nguồn là cổng ra của router và MAC đích là MAC của next-hop).</li>
          </ul>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Truy vết (Trace) từng địa chỉ MAC & IP khi PC ping Server qua Router</div>
            <p>Cho sơ đồ: <code>PC (192.168.1.10 | MAC: cc-11)</code> — <code>Switch 1</code> — <code>e0 (192.168.1.1 | MAC: cc-e0) [Router] e1 (10.0.0.1 | MAC: bb-e1)</code> — <code>Switch 2</code> — <code>Server (10.0.0.20 | MAC: bb-22)</code>.</p>
            <ol>
              <li><strong>Chặng 1 (PC → Router):</strong> PC tính thấy <code>10.0.0.20</code> khác mạng <code>192.168.1.0/24</code> → dùng ARP lấy MAC của Default Gateway (<code>e0</code>). Frame đi ra khỏi PC có: <code>IP src: 192.168.1.10, IP dst: 10.0.0.20</code> | <code>MAC src: cc-11, MAC dst: cc-e0</code>. Switch 1 giữ nguyên hoàn toàn các địa chỉ này.</li>
              <li><strong>Tại Router:</strong> Bóc vỏ Ethernet frame, đọc <code>IP dst = 10.0.0.20</code>, tra bảng định tuyến thấy thuộc mạng kết nối trực tiếp ở cổng <code>e1</code> → ARP tìm MAC của Server (<code>bb-22</code>).</li>
              <li><strong>Chặng 2 (Router → Server):</strong> Router đóng vỏ Ethernet mới đẩy ra cổng <code>e1</code>: <code>IP src: 192.168.1.10, IP dst: 10.0.0.20</code> (<strong>BẤT BIẾN!</strong>) | <code>MAC src: bb-e1, MAC dst: bb-22</code> (<strong>ĐÃ ĐỔI!</strong>).</li>
            </ol>
          </div>
        `
      },
      {
        id: "c1-forwarding",
        title: "3. Hai giải thuật chuyển tiếp IP, CIDR, Longest Prefix Match & Chồng lấn IP",
        essence: "Gói tin IP KHÔNG hề mang thông tin subnet mask (/24, /25...) bên trong header! Do đó, mỗi trạm nguồn dùng netmask của chính mình để phân biệt đích nội bộ/bên ngoài, còn mỗi router phải tự thử áp dụng netmask của TỪNG DÒNG trong bảng định tuyến (try-all) rồi chọn dòng khớp có tiền tố dài nhất (Longest Prefix Match).",
        html: `
          <h4>A. Giải thuật tại Trạm nguồn (Host)</h4>
          <ol>
            <li>Lấy <code>IP_đích AND Netmask_của_mình</code> so với <code>IP_nguồn AND Netmask_của_mình</code>.</li>
            <li><strong>Nếu trùng nhau (Nội bộ LAN):</strong> Dùng ARP phân giải <code>IP_đích → MAC_đích</code> và gửi thẳng frame trên LAN.</li>
            <li><strong>Nếu khác nhau (Ra ngoài):</strong> Dùng ARP phân giải <code>IP_Default_Gateway → MAC_Gateway</code> rồi đóng gói frame với <code>MAC_dst = MAC_Gateway</code> (IP đích vẫn giữ nguyên là máy đích cuối).</li>
          </ol>

          <h4>B. Giải thuật tại Router trung gian</h4>
          <ol>
            <li><strong>Khớp Directly Connected?</strong> → Có: Tra ARP cache (hoặc gửi ARP) và đẩy thẳng tới host trên subnet gắn trực tiếp.</li>
            <li><strong>Khớp Remote Network (Longest Prefix Match)?</strong> → Có: Nếu có nhiều luật cùng khớp, chọn luật có độ dài mặt nạ <code>/n</code> <strong>lớn nhất</strong> (chi tiết nhất), đóng frame gửi tới <code>Next-Hop</code>.</li>
            <li><strong>Có Gateway of Last Resort (Default Route <code>0.0.0.0/0</code>)?</strong> → Có: Đẩy gói tin ra Default Route.</li>
            <li><strong>Không khớp dòng nào:</strong> Hủy gói tin (<strong>Drop</strong>) và gửi ngược thông điệp <strong>ICMP Destination Unreachable (Type 3)</strong> về IP nguồn.</li>
          </ol>

          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế 1 (Longest Prefix Match — cực hay ra thi):</div>
            <p>Host H2 có IP <code>192.168.128.100/25</code>. Bảng định tuyến R1 có 5 luật: (1) <code>192.168.0.0/16</code>, (2) <code>192.168.128.0/24</code>, (3) <code>192.168.128.0/25</code> (.0–.127), (4) <code>192.168.128.128/25</code> (.128–.255), (5) <code>192.168.128.64/26</code> (.64–.127).</p>
            <ul>
              <li>Hỏi <em>"R1 có thể sử dụng những luật nào?"</em> → <strong>Luật 1, 2, 3, 5</strong> (đều bao phủ <code>.100</code>).</li>
              <li>Hỏi <em>"R1 quyết định sử dụng luật nào?"</em> → <strong>Luật 5</strong> (vì <code>/26</code> dài nhất trong các luật khớp!).</li>
            </ul>
          </div>

          <div class="warning-box">
            <div class="box-title">⚠️ Bẫy thực tế: Chồng lấn địa chỉ IP (IP Address Overlapping)</div>
            <p>Giả sử mạng LAN 1 dùng <code>192.168.1.0/24</code> (có máy A <code>192.168.1.20</code>), còn mạng LAN 3 cấu hình nhầm thành <code>192.168.3.0/22</code> (có máy X <code>192.168.3.100/22</code>). Thực tế <code>/22</code> có bước nhảy 4 ở octet thứ 3 → dải mạng thực của X là <strong><code>192.168.0.0/22</code></strong> (chạy từ <code>192.168.0.0</code> đến <code>192.168.3.255</code>), trùm đè lên cả mạng của A!</p>
            <p><strong>Hệ quả:</strong> Khi X ping A, X lấy <code>192.168.1.20 AND /22 = 192.168.0.0</code>, trùng với Net ID của chính X → X tưởng A ở cùng mạng LAN nên phát ARP tìm A thay vì gửi ra Gateway R3 → <strong>X ping A thất bại hoàn toàn!</strong></p>
          </div>
        `
      },
      {
        id: "c1-icmp-iptables-as",
        title: "4. ICMP, Linux iptables, VLAN cơ bản & Khái niệm Autonomous System (AS)",
        essence: "Vì IP truyền tin không kết nối (connectionless) và không tin cậy (best-effort), ICMP ra đời làm 'người đưa tin báo lỗi' (đóng gói ngay trong payload của IP). Còn khái niệm Autonomous System (AS) phân chia trách nhiệm quản trị — trực tiếp chia giao thức định tuyến thành 2 thế giới: IGP (nội bộ AS) và EGP/BGP (liên AS).",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>ICMP Type</th><th>Code</th><th>Ý nghĩa & Ứng dụng thực tế</th></tr></thead>
              <tbody>
                <tr><td><strong>Type 0</strong></td><td>0</td><td><strong>Echo Reply</strong> — Gói trả lời của lệnh <code>ping</code>.</td></tr>
                <tr><td><strong>Type 3</strong></td><td>0 / 1 / 2 / 3</td><td><strong>Destination Unreachable</strong> — 0: không tìm thấy mạng đích; 1: không tìm thấy máy đích; 2: không có protocol đích; 3: không mở cổng (port) đích.</td></tr>
                <tr><td><strong>Type 8</strong></td><td>0</td><td><strong>Echo Request</strong> — Gói yêu cầu của lệnh <code>ping</code>.</td></tr>
                <tr><td><strong>Type 11</strong></td><td>0 / 1</td><td><strong>Time Exceeded</strong> — 0: hết giá trị <strong>TTL</strong> của gói IP (nền tảng của <code>traceroute/tracepath</code>); 1: hết thời gian ghép mảnh IP.</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Chú ý quan trọng khi debug bằng <code>ping</code>:</strong> Cấu hình định tuyến là độc lập theo từng chiều (unidirectional). Đường đi từ A → B thông suốt <strong>không đảm bảo</strong> chiều về B → A thông! Nếu thiếu route chiều về hoặc gói ICMP Reply bị tường lửa chặn giữa đường, máy A sẽ báo <code>Request timed out</code>.</p>
          <p><strong>Linux <code>iptables</code> (trong nhân Linux):</strong> Xử lý gói tin theo <strong>5 Chains</strong> (<code>PREROUTING</code>, <code>INPUT</code>, <code>FORWARD</code>, <code>OUTPUT</code>, <code>POSTROUTING</code>) gom thành <strong>3 Tables</strong> chính: <code>filter</code> (chặn/cho phép), <code>nat</code> (sửa IP/Port NAT), <code>mangle</code> (sửa trường header, đánh dấu ToS, ghi log debug như <code>iptables -t mangle -A FORWARD -j LOG</code>).</p>
          <p><strong>Autonomous System (AS):</strong> Tập hợp các mạng IP dưới quyền kiểm soát định tuyến của <strong>một thực thể quản trị duy nhất</strong>. Tổ chức quản lý AS này nắm rõ topo bên trong AS mình (chạy <strong>IGP</strong>: RIP, OSPF, IS-IS, EIGRP — dựa trên <em>Metric</em>), nhưng không biết quy hoạch bên trong AS khác (kết nối liên AS bằng <strong>EGP/BGP</strong> — dựa trên <em>Policy</em>).</p>
        `
      }
    ]
  },

  // =========================================================================
  // CHƯƠNG 2
  // =========================================================================
  {
    id: 2,
    code: "Chương 2",
    title: "Triển khai Backbone (AS) với IGP (RIP & OSPF)",
    subtitle: "Control/Data Plane, RIP (Distance Vector & chống Loop), OSPF Single-Area (Link-State, DR/BDR, LSA 1/2), OSPF Multi-Area, External & Stub/TSA",
    sourcePdf: "IT5651 handout_Chương 2_Triển khai backbone (AS) với IGP.pdf",
    sections: [
      {
        id: "c2-planes",
        title: "1. Kiến trúc Router: Control Plane vs. Data Plane",
        essence: "Mọi router 'thông minh' đều tách làm hai mặt phẳng độc lập: Control Plane là 'bộ não' chạy giao thức định tuyến (Routing Protocol như RIP, OSPF, BGP) để xây dựng kho tuyến RIB; Data Plane là 'cơ bắp' dùng bảng chuyển tiếp tối ưu FIB để vận chuyển gói tin IP (Routed Protocol) ở tốc độ cực cao.",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Mặt phẳng</th><th>Chức năng bản chất</th><th>Cấu trúc dữ liệu IP</th><th>Cấu trúc dữ liệu MPLS</th><th>Giao thức tương ứng</th></tr></thead>
              <tbody>
                <tr><td><strong>Control Plane</strong><br>(Điều khiển)</td><td>Trao đổi thông điệp định tuyến, chạy thuật toán tìm đường (Bellman-Ford, Dijkstra), lưu mọi tuyến (cả dự phòng).</td><td><strong>RIB</strong> (Routing Information Base)</td><td><strong>LIB</strong> (Label Information Base)</td><td><strong>Routing Protocol</strong> (RIP, OSPF, BGP, LDP)</td></tr>
                <tr><td><strong>Data Plane</strong><br>(Chuyển tiếp)</td><td>Chỉ chứa các tuyến tốt nhất rút từ RIB; thực thi tra cứu & chuyển tiếp từng gói tin đi qua cổng mạng.</td><td><strong>FIB</strong> (Forwarding Information Base / Routing Table)</td><td><strong>LFIB</strong> (Label Forwarding Information Base)</td><td><strong>Routed Protocol</strong> (IPv4, IPv6, MPLS)</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Thời điểm cập nhật Data Plane trong RIP:</strong> Router KHÔNG đẩy vào Data Plane mỗi khi nhận gói IP, mà chỉ chọn RTE tối ưu từ Control Plane đưa xuống Data Plane <strong>khi các giá trị Metric được cập nhật trong Control Plane</strong>.</p>
        `
      },
      {
        id: "c2-rip",
        title: "2. RIP (Routing Information Protocol) — Distance Vector & 4 Cơ chế chống Loop",
        essence: "RIP sử dụng thuật toán Bellman-Ford (KHÔNG phải Dijkstra!), đo khoảng cách chỉ bằng số router trung gian (Hop Count). Mỗi router 'mù' về toàn cảnh topo mạng — nó chỉ tin vào tin đồn định kỳ (30 giây/lần) từ láng giềng trực tiếp, nên rất dễ mắc bệnh vòng lặp định tuyến (Routing Loop) và hội tụ chậm.",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Tiêu chí</th><th>RIPv1 (1988)</th><th>RIPv2 (1993)</th></tr></thead>
              <tbody>
                <tr><td>Cổng giao vận</td><td colspan="2"><strong>UDP port 520</strong> (Administrative Distance mặc định = <strong>120</strong>)</td></tr>
                <tr><td>Hỗ trợ CIDR / Subnet Mask</td><td>Classful (không gửi subnet mask)</td><td><strong>Classless / CIDR</strong> (mang Subnet Mask, Next-Hop, Route Tag)</td></tr>
                <tr><td>Tìm láng giềng & Lan tỏa</td><td>Broadcast + ICMP <strong>IRDP (RFC 1256)</strong>: <em>ICMP Solicitation</em> & <em>ICMP Advertisement</em></td><td><strong>Multicast <code>224.0.0.9</code></strong> (TTL = 1, ánh xạ MAC <code>01:00:5e:xx:xx:xx</code>)</td></tr>
                <tr><td>Loại bản tin</td><td colspan="2"><strong>Request</strong> (yêu cầu bảng tuyến, toàn bảng dùng metric 16) & <strong>Response</strong> (gửi danh sách RTE — mỗi RTE 20 bytes)</td></tr>
              </tbody>
            </table>
          </div>

          <h4>Bản chất 4 cơ chế chống Routing Loop trong RIP</h4>
          <ol>
            <li><strong>Split Horizon:</strong> <em>"Đừng bao giờ kể lại cho láng giềng A nghe về một tuyến đường mà chính A vừa dạy cho mình"</em>. → Triệt tiêu hoàn toàn <strong>vòng lặp 2 router (Loop bé)</strong>, nhưng <strong>KHÔNG chặn được vòng lặp 3+ router (Big Loop Case: R6 → Rn → R7 → R6)</strong>!</li>
            <li><strong>Max Metric = 16 (∞):</strong> Coi metric = 16 là không tới được (tối đa 15 hop hợp lệ). Giúp chặn đứng vòng lặp "đếm tới vô cùng" (count-to-infinity) và giới hạn thời gian hội tụ, nhưng khiến RIP <strong>chỉ dùng được cho mạng nhỏ</strong> (≤ 15 hop).</li>
            <li><strong>Route Poisoning (Đầu độc tuyến):</strong> Khi link đi tới một mạng bị đứt, router lập tức gán <strong>Metric = 16 (∞)</strong> cho tuyến đó và phát ngay tới láng giềng. <strong>Ngoại lệ cực quan trọng:</strong> Router láng giềng <em>bắt buộc phải cập nhật</em> RTE metric = 16 này vào RIB (ngược với quy tắc thông thường chỉ lấy metric nhỏ hơn!).</li>
            <li><strong>Holddown Timer (180 giây):</strong> Sau khi nhận tuyến bị đầu độc (metric 16), router khóa tuyến đó trong 180 giây, <strong>bỏ qua mọi tin cập nhật</strong> từ các router khác (trừ chính router đã gửi poisoned RTE) để tránh bị lừa học lại tuyến cũ chưa kịp xóa.</li>
          </ol>

          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Nhược điểm chết người của Hop Count & Bài toán đếm số Router trung gian</div>
            <p><strong>Nhược điểm Hop Count:</strong> Giữa Hà Nội và Đà Nẵng có 2 đường: Đường A đi thẳng qua 1 liên kết dự phòng tốc độ <strong>56 Kbps</strong> (1 hop); Đường B đi qua 3 router trung gian bằng cáp quang <strong>10 Gbps</strong> (3 hops). RIP sẽ chọn <strong>Đường A (56 Kbps)</strong> vì 1 &lt; 3, gây nghẽn toàn bộ lưu lượng trong khi cáp quang 10 Gbps bỏ trống!</p>
            <p><strong>Mẹo giải bài tập đếm router trung gian RIP:</strong> Nếu R2 nối trực tiếp mạng <code>192.168.1.0/24</code> (metric = 0 tại R2), còn R1 có <code>(192.168.1.0/24, metric = 9)</code> đi qua trục <code>R1 — R — ... — R — R2</code> → Tổng số hop từ R1 đến R2 là 9 (gồm 1 bước vào R2 và <strong>8 router R trung gian</strong> nằm giữa R1 và R2!). Công thức nhanh: <code>Số router giữa R1 và R2 = metric(R1→net_của_R2) - 1</code>.</p>
          </div>
        `
      },
      {
        id: "c2-ospf-single",
        title: "3. OSPF Single-Area — Link-State, Dijkstra SPF, DR/BDR & LSA Type 1, 2",
        essence: "Khác hoàn toàn với RIP ('nghe tin đồn'), OSPF là giao thức Link-State: mỗi router phát 'bản khai báo kết nối và tốc độ cổng của chính mình' (LSA) tràn khắp vùng (Flooding) để MỌI router đều vẽ được chung một bản đồ đồ thị mạng giống hệt nhau (LSDB), sau đó tự chạy thuật toán Dijkstra (SPF) tìm đường tổng Cost nhỏ nhất → hội tụ cực nhanh và KHÔNG BAO GIỜ có vòng lặp!",
        html: `
          <ul>
            <li><strong>Đóng gói & Địa chỉ:</strong> OSPF chạy <strong>trực tiếp trên IP với Protocol Number = 89</strong> (KHÔNG dùng TCP/UDP!). Giao tiếp multicast tới <strong><code>224.0.0.5</code></strong> (All OSPF Routers) và <strong><code>224.0.0.6</code></strong> (All DR/BDR). Administrative Distance = <strong>110</strong>.</li>
            <li><strong>Công thức tính Cost chuẩn:</strong> <code>Cost = 10^8 / Bandwidth (bps)</code> = <code>100,000 / Bandwidth (kbps)</code>.
              <ul>
                <li>56 kbps = <strong>1785</strong> | 64 kbps = <strong>1562 (≈1563)</strong> | T1 (1.544 Mbps) = <strong>64</strong> | 10 Mbps = <strong>10</strong> | 100 Mbps = <strong>1</strong>.</li>
                <li><em>Vấn đề Gigabit+:</em> Đường 100 Mbps, 1 Gbps và 10 Gbps đều bị làm tròn thành <strong>Cost = 1</strong> nếu không đổi băng thông tham chiếu!</li>
                <li><em>Lưu ý cực hay ra thi:</em> Cost <strong>tỷ lệ nghịch</strong> với băng thông (tốc độ càng cao → Cost càng nhỏ).</li>
              </ul>
            </li>
            <li><strong>5 loại gói tin OSPF:</strong> (1) <strong>Hello</strong> (tìm láng giềng, bầu DR/BDR; Ethernet mặc định Hello = 10s, Dead = 40s), (2) <strong>DBD</strong> (Database Description — tóm tắt LSDB), (3) <strong>LSR</strong> (yêu cầu LSA thiếu), (4) <strong>LSU</strong> (mang nội dung LSA đầy đủ), (5) <strong>LSAck</strong> (xác nhận đã nhận LSA).</li>
            <li><strong>Bầu Designated Router (DR) & BDR trong OSPF Hello:</strong> So sánh <strong>Priority</strong> cao nhất trước (Priority = 0 không tham gia bầu); nếu hòa thì chọn <strong>Router ID</strong> cao nhất.</li>
            <li><strong>Xử lý khi nhận LSA (dựa vào <code>LS Sequence Number</code>, khởi đầu <code>0x80000001</code>):</strong>
              <ul>
                <li>Chưa có trong LSDB hoặc Seq# <em>lớn hơn</em> → Cập nhật LSDB, gửi LSAck, Flood tiếp và <strong>chạy lại SPF cho toàn bộ các mạng trong vùng</strong>.</li>
                <li>Seq# <em>bằng nhau</em> → Bỏ qua (Ignore).</li>
                <li>Seq# <em>nhỏ hơn</em> (láng giềng có bản cũ) → Gửi ngược gói <strong>LSU</strong> chứa bản mới hơn từ LSDB của mình cho láng giềng.</li>
              </ul>
            </li>
          </ul>

          <div class="table-wrap">
            <table>
              <thead><tr><th>Loại LSA nội vùng</th><th>Người phát (Adv. Router)</th><th>Nội dung & Vai trò bản chất</th><th>Có chứa Cost?</th></tr></thead>
              <tbody>
                <tr><td><strong>Router-LSA (Type 1)</strong></td><td><strong>Mọi router</strong> trong Area (mỗi router 1 bản)</td><td>Liệt kê tất cả các interface kết nối của router đó (4 kiểu: Point-to-point, Transit, Stub, Virtual link) và cờ <code>V/E/B</code>.</td><td><strong>Có</strong> (Cost từng link)</td></tr>
                <tr><td><strong>Network-LSA (Type 2)</strong></td><td><strong>DR</strong> của mỗi mạng Transit (mạng có ≥2 router cùng nối)</td><td>Liệt kê <code>Network Mask</code> + danh sách <code>Attached Routers</code> để dựng nút giả (pseudonode) biểu diễn đúng topo mạng chung (tránh vẽ nhầm thành full-mesh).</td><td><strong>KHÔNG</strong> (chỉ dựng đồ thị topo)</td></tr>
              </tbody>
            </table>
          </div>

          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Đếm số Router-LSA và Network-LSA cực chuẩn (Trúng tủ 100%)</div>
            <ul>
              <li><strong>Topo 1:</strong> 4 router R1–R2–R3–R4 nối thành <strong>hình vòng (4 đoạn link Ethernet giữa 4 cặp router)</strong>, mỗi router nối thêm 1 mạng nghiệp vụ (stub). → Có 4 router = <strong>4 Router-LSA</strong>; có 4 đoạn link transit giữa các router = <strong>4 Network-LSA</strong> (4 mạng nghiệp vụ là stub nên không có Network-LSA!).</li>
              <li><strong>Topo 2:</strong> 4 router R1, R2, R3, R4 cùng cắm vào <strong>1 đường trục backbone Ethernet chung</strong>, mỗi router nối 1 mạng nghiệp vụ. → Có 4 router = <strong>4 Router-LSA</strong>; chỉ có duy nhất 1 mạng transit chung = <strong>1 Network-LSA</strong>!</li>
              <li><strong>Sự cố giảm 50% băng thông:</strong> Nếu chỉ 1 chiều từ R4 đi ra giảm 50% (chiều ngược lại không đổi) → chỉ cổng trên R4 đổi cost → chỉ lan truyền <strong>1 Router-LSA</strong> (của R4). Nếu liên kết 2 chiều R3–R4 cùng giảm tốc độ 50% → cổng trên cả R3 và R4 đều đổi cost → lan truyền <strong>2 Router-LSA</strong> (không đổi Network-LSA vì Network-LSA không chứa cost!).</li>
            </ul>
          </div>
        `
      },
      {
        id: "c2-ospf-multi",
        title: "4. OSPF Multi-Area, External Routes (Type 3, 4, 5) & Vùng Stub / Totally Stub",
        essence: "Khi mạng phình to hàng trăm router, một dây mạng chập chờn ở chi nhánh nhỏ sẽ ép MỌI router toàn công ty phải chạy lại Dijkstra SPF (tác vụ đốt CPU nặng nhất!). OSPF Multi-Area sinh ra với mục tiêu tối thượng: CÔ LẬP phạm vi chạy SPF theo từng vùng (Area) qua ranh giới ABR — các router khác vùng chỉ cần cộng số Cost từ Summary-LSA mà KHÔNG chạy lại SPF!",
        html: `
          <ul>
            <li><strong>Cấu trúc phân vùng bắt buộc:</strong> <strong>Area 0 (Backbone Area)</strong> ở trung tâm; mọi Area khác phải kết nối về Area 0 thông qua <strong>ABR (Area Border Router)</strong>. Router nối ra mạng ngoài OSPF (RIP, BGP, Static, Connected) gọi là <strong>ASBR (AS Border Router)</strong>.</li>
            <li><strong>Cơ chế hoạt động Summary-LSA (Type 3):</strong>
              <ul>
                <li>ABR <strong>chặn</strong> Router-LSA (Type 1) và Network-LSA (Type 2) tại ranh giới vùng.</li>
                <li>ABR tính đường ngắn nhất nội vùng rồi phát <strong>Summary-LSA (Type 3)</strong> vào vùng kế bên chứa <code>(Prefix, Cost từ ABR đến Prefix)</code>.</li>
                <li>Router R ở Area 0 khi nhận Summary-LSA <strong>KHÔNG chạy lại SPF</strong> mà tính ngay bằng phép cộng: <code>Cost_mới(R → Prefix) = Cost(R → ABR) + Metric_trong_Summary_LSA</code>! (Nếu có nhiều ABR, chọn tổng nhỏ nhất).</li>
              </ul>
            </li>
            <li><strong>External-LSA (Type 5) & ASBR-Summary-LSA (Type 4):</strong>
              <ul>
                <li>Lệnh <code>redistribute static / connected / rip / bgp</code> trên ASBR bơm các prefix ngoài vào OSPF dưới dạng <strong>External-LSA (Type 5)</strong> tràn toàn AS (trừ vùng Stub).</li>
                <li><strong>Bit E:</strong> <code>E1 (E=0)</code> cộng dồn chi phí nội bộ + ngoài; <code>E2 (E=1, mặc định)</code> chỉ so sánh chi phí ngoài.</li>
                <li><strong>Forwarding Address:</strong> Nếu <code>= 0.0.0.0</code> thì đẩy về ASBR; nếu <code>≠ 0.0.0.0</code> (VD router ngoài Rx nằm cùng switch chung với router OSPF nội bộ) thì đẩy thẳng sang Rx tránh đi vòng qua ASBR!</li>
                <li><strong>Type 4 (ASBR-Summary-LSA):</strong> Do <strong>ABR</strong> tạo ra (không phải ASBR) để chỉ đường tới ASBR cho các router nằm ở Area khác với ASBR.</li>
              </ul>
            </li>
          </ul>

          <div class="table-wrap">
            <table>
              <thead><tr><th>Loại Area</th><th>Cho phép Area 0?</th><th>LSA Type 1 & 2</th><th>LSA Type 3 (Liên vùng)</th><th>LSA Type 4 & 5 (Ngoài AS)</th><th>Default Route 0.0.0.0/0 từ ABR</th><th>Cú pháp FRR/Quagga</th></tr></thead>
              <tbody>
                <tr><td><strong>Normal Area</strong></td><td>Có</td><td>Có</td><td>Có</td><td>Có</td><td>Không tự sinh</td><td>Mặc định</td></tr>
                <tr><td><strong>Stub Area</strong></td><td>Không</td><td>Có</td><td><strong>Có</strong></td><td><strong>CHẶN</strong></td><td>Có (thay cho Type 5)</td><td><code>area X stub</code></td></tr>
                <tr><td><strong>Totally Stubby Area (TSA)</strong></td><td>Không</td><td>Có</td><td><strong>CHẶN</strong></td><td><strong>CHẶN</strong></td><td>Có (thay cho cả Type 3 & 5)</td><td><code>area X stub no-summary</code></td></tr>
              </tbody>
            </table>
          </div>

          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Tính Cost qua 2 ABR & đếm Summary-LSA thay đổi</div>
            <p><strong>1. Tính Cost Multi-Area:</strong> Router R (Area 0) nối tới Prefix N (Area 1) qua 2 biên ABR1 (cost R→ABR1 = 100) và ABR2 (cost R→ABR2 = 80). Khi Area 1 biến động, ABR1 gửi Summary-LSA có <code>sum_N = 55</code> (tổng = 100+55 = 155), ABR2 gửi <code>sum_N = 65</code> (tổng = 80+65 = <strong>145</strong>). R không cần chạy lại SPF mà chọn ngay đường qua ABR2 với tổng Cost = <strong>145</strong>.</p>
            <p><strong>2. Mục đích vùng Stub/TSA:</strong> Giảm đồng thời cả 3 thứ: <em>thời gian LSA flooding</em>, <em>kích thước LSDB</em>, và <em>kích thước bảng định tuyến</em>. Trong TSA, bảng định tuyến router nội vùng chỉ còn mạng nội bộ + đúng 1 dòng <code>0.0.0.0/0</code> (metric mặc định = 1, chỉnh bằng <code>area X default-cost N</code> khi có nhiều ABR để chọn chính/phụ).</p>
          </div>
        `
      }
    ]
  },

  // =========================================================================
  // CHƯƠNG 3
  // =========================================================================
  {
    id: 3,
    code: "Chương 3",
    title: "Liên kết các Backbone (AS) với BGP",
    subtitle: "Policy-based Path Vector, 4 bản tin BGP, 13 bước Decision Process, 6 bước xử lý nội bộ, eBGP vs. iBGP, Synchronization & Cạn kiệt IPv4",
    sourcePdf: "IT5651 handout_Chương 3_Liên kết các backbone (AS) với BGP.pdf",
    sections: [
      {
        id: "c3-overview",
        title: "1. Bản chất BGP — 'Chất keo' định tuyến theo Chính sách (Policy-based Path Vector)",
        essence: "Giữa các tổ chức/nhà mạng độc lập (AS), đường ngắn nhất về kỹ thuật chưa chắc là đường được phép đi (vì yếu tố tiền bạc, hợp đồng Transit/Peering, an ninh quốc gia!). Do đó BGP KHÔNG tối ưu theo Metric kỹ thuật như RIP/OSPF, mà định tuyến theo CHÍNH SÁCH (Policy) với đơn vị là chuỗi AS (AS_PATH) — gọi là Path Vector.",
        html: `
          <ul>
            <li><strong>Chuẩn & Truyền tải:</strong> BGP-4 (RFC 4271), hỗ trợ CIDR, chạy trên <strong>TCP cổng 179</strong> (tin cậy, cho phép kết nối gián tiếp). Administrative Distance mặc định: eBGP = <strong>20</strong>, iBGP = <strong>200</strong>.</li>
            <li><strong>Khám phá láng giềng:</strong> KHÁC hoàn toàn RIP/OSPF — BGP <strong>không tự phát hiện láng giềng</strong> bằng multicast/ICMP; quản trị viên bắt buộc phải <strong>khai báo thủ công địa chỉ IP và AS Number</strong> của từng router láng giềng! Dựa vào AS Number khai báo đó (cùng AS hay khác AS) mà router biết chạy <strong>iBGP</strong> hay <strong>eBGP</strong>.</li>
            <li><strong>Số hiệu AS (ASN 16-bit):</strong> Dải <strong><code>64512–65535</code></strong> dành cho <em>Private ASN</em>. Ví dụ thực tế tại Việt Nam: Viettel <code>AS7552</code>, VNPT <code>AS7643</code>, FPT <code>AS18403</code>, VNU-HN <code>AS45542</code>.</li>
            <li><strong>4 loại bản tin BGP (Header chung 19 bytes):</strong>
              <ol>
                <li><code>OPEN (Type 1)</code>: Mở phiên ngay sau bắt tay TCP (chứa Version, My AS, Hold Time, BGP Identifier).</li>
                <li><code>UPDATE (Type 2)</code>: Rút tuyến hỏng (<em>Withdrawn Routes</em>) và quảng bá mạng mới (<em>NLRI</em>) kèm <em>Path Attributes</em> (AS_PATH, NEXT_HOP, LOCAL_PREF, MED, ORIGIN...).</li>
                <li><code>NOTIFICATION (Type 3)</code>: Báo lỗi và ngắt phiên BGP.</li>
                <li><code>KEEPALIVE (Type 4)</code>: Chỉ có 19 bytes header (không Data), gửi định kỳ trước khi hết Hold Time để giữ kết nối sống.</li>
              </ol>
            </li>
          </ul>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Bài toán tính kích thước Control Plane (RIB) vs Data Plane (FIB) của Router BGP đa kết nối</div>
            <p>Một doanh nghiệp (mạng nội bộ OSPF có <strong>4.000 prefix</strong>) đấu nối Internet dự phòng qua <strong>2 ISP</strong> (mỗi ISP đẩy bảng BGP Internet gồm <strong>80.000 prefix</strong>) và nối <strong>Peering</strong> với một mạng đối tác có <strong>5.000 prefix</strong>:</p>
            <ul>
              <li><strong>Control Plane (RIB):</strong> Lưu toàn bộ đường ứng viên từ mọi nguồn → <code>80.000 × 2 + 5.000 + 4.000 = 169.000 routes</code>.</li>
              <li><strong>Data Plane (FIB / Routing Table):</strong> Mỗi prefix Internet trùng giữa 2 ISP chỉ chọn 1 đường tốt nhất → <code>80.000 + 5.000 + 4.000 = 89.000 routes</code>.</li>
            </ul>
          </div>
        `
      },
      {
        id: "c3-decision",
        title: "2. Tiến trình chọn đường BGP (13 bước Decision Process) & 6 bước xử lý nội bộ",
        essence: "Khi nhận được nhiều đường dẫn đến cùng một prefix, BGP không cộng dồn metric mà đi qua một 'bộ lọc thác nước' 13 bước có thứ tự ưu tiên tuyệt đối: bước trên đã phân định thắng thua thì DỪNG NGAY không xét các bước dưới!",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Thứ tự</th><th>Thuộc tính / Tiêu chí</th><th>Quy tắc ưu tiên</th><th>Phạm vi ảnh hưởng</th></tr></thead>
              <tbody>
                <tr><td><strong>1</strong></td><td><strong>Weight</strong></td><td><strong>Cao hơn</strong> thắng (mặc định 0 cho route học ngoài, 32768 cho route cục bộ)</td><td>Cục bộ trên chính 1 router (không lan truyền)</td></tr>
                <tr><td><strong>2</strong></td><td><strong>Local Preference (LOCAL_PREF)</strong></td><td><strong>Cao hơn</strong> thắng (mặc định 100)</td><td>Toàn bộ bên trong 1 AS (lan qua iBGP) — điều khiển <em>chiều đi ra (Outbound)</em></td></tr>
                <tr><td><strong>3</strong></td><td><strong>Local Route</strong></td><td>Ưu tiên tuyến khởi tạo cục bộ (static/network/aggregate) hơn học từ peer</td><td>Cục bộ</td></tr>
                <tr><td><strong>4</strong></td><td><strong>AS_PATH length</strong></td><td><strong>Ngắn hơn</strong> (ít số AS hơn) thắng</td><td>Toàn cầu (chống loop bằng cách bỏ gói nếu thấy ASN của mình đã có trong AS_PATH)</td></tr>
                <tr><td><strong>5</strong></td><td><strong>ORIGIN</strong></td><td><strong>IGP (<code>i</code>) &gt; EGP (<code>e</code>) &gt; Incomplete (<code>?</code>)</strong></td><td>Toàn cầu</td></tr>
                <tr><td><strong>6</strong></td><td><strong>MED</strong> (Multi-Exit Discriminator)</td><td><strong>Nhỏ hơn</strong> thắng (so sánh khi nhận từ cùng 1 AS láng giềng)</td><td>Giữa 2 AS kề nhau — gợi ý <em>chiều đi vào (Inbound)</em></td></tr>
                <tr><td><strong>7</strong></td><td><strong>eBGP vs iBGP</strong></td><td>Ưu tiên <strong>eBGP</strong> hơn iBGP</td><td>Nội bộ AS</td></tr>
                <tr><td><strong>8–13</strong></td><td>Tie-breakers</td><td>(8) IGP cost tới Next-Hop nhỏ nhất → (9) Multipath check → (10) Tuyến eBGP cũ đã chọn (chống dao động) → (11) Router-ID nhỏ nhất → (12) Cluster-List ngắn nhất → (13) Địa chỉ Peer.</td><td>Phá thế hòa cuối cùng</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Mẹo nhớ thứ tự Policy mặc định cực hay ra thi:</strong> <code>Weight → Local Preference → AS_PATH → Origin → MED</code> (nếu câu hỏi không nhắc Weight thì chọn <strong>Local Preference → AS Path → MED</strong>).</p>
          <p><strong>6 bước xử lý bên trong Router BGP:</strong> (1) Nhận UPDATE vào <code>Adj-RIB-In</code> → (2) Áp <code>Import Policy</code> → (3) Chọn tuyến tốt nhất vào <code>Loc-RIB</code> → (4) Nạp xuống <code>FIB</code> → (5) Lan tỏa vào nội bộ AS qua <code>IGP Redistribute</code> → (6) Áp <code>Export Policy</code> đưa vào <code>Adj-RIB-Out</code> để gửi peer kế tiếp.</p>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Đọc bảng BGP <code>show ip bgp</code> tìm Next-Hop thắng cuộc</div>
            <pre><code>Network          Next Hop       Weight  Path
172.16.0.0/16    192.168.4.2    10      65500 i
                 192.168.1.2    10      65200 65300 65400 i</code></pre>
            <ul>
              <li><strong>Trường hợp A (như bảng trên):</strong> Cả 2 cùng <code>Weight = 10</code>, cùng <code>Local Pref = 100</code> → xét bước 4 (AS_PATH): <code>65500</code> (dài 1) ngắn hơn <code>65200 65300 65400</code> (dài 3) → chọn <strong><code>192.168.4.2</code></strong>!</li>
              <li><strong>Trường hợp B:</strong> Nếu dòng <code>192.168.4.2</code> có <code>Weight = 0</code> còn <code>192.168.1.2</code> có <code>Weight = 10</code> → bước 1 (Weight) thắng áp đảo ngay lập tức, bất chấp AS_PATH dài hơn → chọn <strong><code>192.168.1.2</code></strong>!</li>
            </ul>
          </div>
        `
      },
      {
        id: "c3-ebgp-ibgp-ipv4",
        title: "3. eBGP vs. iBGP, Lỗi Synchronization & Cạn kiệt IPv4 / Route Aggregation",
        essence: "eBGP nối trực tiếp giữa hai AS khác nhau (cập nhật cả AS_PATH và NEXT_HOP), còn iBGP chạy gián tiếp xuyên qua IGP bên trong cùng một AS (giữ nguyên cả AS_PATH lẫn NEXT_HOP). Chính vì iBGP không cập nhật Next-Hop nên đường đi gói tin IP thực tế đi qua các router lõi IGP — KHÔNG phải lúc nào cũng trùng với chuỗi router BGP mà bản tin đi qua!",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Đặc điểm</th><th>eBGP (Exterior BGP)</th><th>iBGP (Interior BGP)</th></tr></thead>
              <tbody>
                <tr><td>Phạm vi</td><td>Giữa 2 AS khác nhau</td><td>Trong cùng 1 AS</td></tr>
                <tr><td>Kết nối vật lý</td><td>Thường kết nối <strong>trực tiếp</strong> (TTL mặc định = 1)</td><td>Có thể kết nối <strong>không trực tiếp</strong> xuyên qua IGP nội bộ</td></tr>
                <tr><td>Cập nhật <code>AS_PATH</code></td><td><strong>Có</strong> (nối thêm ASN của mình vào đầu)</td><td><strong>KHÔNG</strong> (giữ nguyên AS_PATH)</td></tr>
                <tr><td>Cập nhật <code>NEXT_HOP</code></td><td><strong>Có</strong> (đổi thành IP cổng của chính mình; Next-Hop BGP == Next-Hop IP)</td><td><strong>KHÔNG</strong> (giữ nguyên IP của router biên AS ngoài; Next-Hop BGP ≠ Next-Hop IP → phải tra IGP tìm đường)</td></tr>
                <tr><td>Kích hoạt tính lại bảng Routing</td><td>Khi nhận bản ghi <strong>eBGP</strong> (hoặc bản ghi IGP)</td><td>Nhận bản ghi iBGP: ghi nhận & quảng bá sang eBGP kế tiếp</td></tr>
              </tbody>
            </table>
          </div>
          <div class="warning-box">
            <div class="box-title">⚠️ Vấn đề BGP Synchronization (Hố đen mạng — Black-hole)</div>
            <p>Xét AS trung chuyển 65400 gồm: <code>R3(AS65300) —eBGP— R4.3 —[R4.2 — R4.1 chỉ chạy IGP]— R4 —eBGP— R5(AS65500)</code>, với R4.3 và R4 chạy iBGP. Nếu R4 nhận prefix <code>10.0.0.0/8</code> qua iBGP từ R4.3 rồi quảng bá ra eBGP cho R5 <strong>trước khi</strong> các router lõi IGP (R4.1, R4.2) học được đường tới <code>10.0.0.0/8</code>, thì gói tin từ R5 đổ vào AS 65400 sẽ bị R4.1/R4.2 <strong>hủy bỏ (drop)</strong>! Cách khắc phục: đồng bộ hóa (<code>redistribute</code> BGP vào IGP hoặc chạy full-mesh iBGP / MPLS lõi).</p>
          </div>
          <h4>Bùng nổ bảng BGP toàn cầu, Route Aggregation & Lịch sử cạn kiệt IPv4</h4>
          <ul>
            <li><strong>Hệ thống phân cấp IP toàn cầu:</strong> <strong>IANA</strong> → <strong>5 RIR</strong>: <code>APNIC</code> (Châu Á–TBD, có VNNIC Việt Nam), <code>ARIN</code> (Bắc Mỹ), <code>RIPE NCC</code> (Châu Âu/Trung Đông), <code>LACNIC</code> (Mỹ Latinh), <code>AFRINIC</code> (Châu Phi).</li>
            <li><strong>Tối ưu bằng Route Aggregation (Gộp tuyến):</strong> Thay vì quảng bá lẻ tẻ nhiều subnet nhỏ (làm phình bảng FIB BGP toàn cầu vượt <strong>~1 triệu prefix</strong>), ISP gộp thành khối CIDR lớn nhất có thể. <em>Ví dụ:</em> APNIC cấp cho ISP dải <code>221.30.48.0 – 221.30.63.255</code> (16 khối /24) → ISP quảng bá đúng <strong>1 block <code>/20</code></strong>. ISP cấp cho khách hàng dải <code>221.30.48.0 – 221.30.50.255</code> (3 khối /24: .48, .49, .50) → khách hàng quảng bá tối ưu thành <strong>1 block <code>/23</code> (.48–.49) và 1 block <code>/24</code> (.50)</strong>.</li>
            <li><strong>Cạn kiệt IPv4 & Inter-RIR Transfer:</strong> Tháng 2/2011 IANA cạn IPv4; tháng 4/2011 APNIC cạn đầu tiên; tháng 9/2011 APNIC mở chính sách <strong>Inter-RIR Transfer</strong> cho phép mua bán block IPv4 xuyên khu vực → phá vỡ phân vùng địa lý, khiến bảng BGP toàn cầu càng phân mảnh khó gộp tuyến, đẩy giá IPv4 tăng từ ~\$5/IP (2014) lên \$40–\$60/IP (2021–2022).</li>
          </ul>
        `
      }
    ]
  }
);

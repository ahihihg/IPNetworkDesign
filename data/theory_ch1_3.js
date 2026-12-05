window.THEORY_CHAPTERS = window.THEORY_CHAPTERS || [];

window.THEORY_CHAPTERS.push(
  // =========================================================================
  // CHƯƠNG 1
  // =========================================================================
  {
    id: 1,
    code: "Chương 1",
    title: "Internet Backbone & Kết nối Liên mạng IP",
    subtitle: "Kiến trúc Tier 1/2/3 & IXP, Internetworking phẳng vs phân cấp, IP/CIDR & Chồng lấn IP, Giải thuật chuyển tiếp IP & LPM, ICMP / iptables / AS",
    sourcePdf: "IT5651 handout_Chương 1_Internet backbone và kết nối liên mạng IP.pdf",
    sections: [
      {
        id: "c1-backbone",
        title: "1. Kiến trúc phân tầng Internet Backbone (Tier 1 / 2 / 3 & IXP)",
        essence: "Internet không phải một mạng đơn lẻ do ai sở hữu, mà là 'mạng của các mạng' (network of networks) gắn kết bằng quan hệ thương mại (Transit & Peering) và kỹ thuật định tuyến (BGP & IGP). Phân tầng Tier giúp mở rộng toàn cầu mà không cần mọi mạng phải nối dây trực tiếp tới nhau.",
        relatedUids: ["Q-041", "Q-042"],
        relatedExtraUids: ["EXT-001", "EXT-002", "EXT-010"],
        html: `
          <p>Về mặt quản trị và hạ tầng vật lý, Internet toàn cầu vận hành theo cấu trúc phân cấp 3 tầng (Tier 1 → Tier 2 → Tier 3/ISP), kết hợp các điểm trung chuyển lưu lượng (<strong>IXP — Internet Exchange Point</strong>) và điểm hiện diện (<strong>PoP — Point of Presence</strong>):</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Tầng (Tier)</th><th>Vai trò &amp; Đặc điểm kỹ thuật</th><th>Quan hệ thương mại (Transit / Peering)</th><th>Ví dụ thực tế trong Handout</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Tier 1</strong><br><span class="muted">Lõi toàn cầu</span></td>
                  <td>Gồm các backbone router công suất cực lớn nối bằng đường truyền tốc độ siêu cao phủ sóng toàn cầu. Bảng định tuyến <strong>Default-free</strong> (chứa toàn bộ tuyến trên Internet, <em>không dùng Default Route</em>). Mỗi Tier đăng ký là một <strong>AS</strong>.</td>
                  <td><strong>Peering ngang hàng</strong> miễn phí (dựa trên <em>Peering Policy</em>) với mọi Tier 1 khác để vươn tới mọi mạng trên Internet; <strong>KHÔNG mua Transit</strong> từ bất kỳ ai. Bán buôn lưu lượng xuống Tier 2.</td>
                  <td>AT&amp;T (<code>AS7018</code>), CenturyLink/Level 3 (<code>AS3356</code>, <code>AS3549</code>), NTT (<code>AS2914</code>), Telia (<code>AS1299</code>), Verizon/UUNET (<code>AS701</code>), Tata (<code>AS6453</code>), Orange (<code>AS5511</code>), PCCW (<code>AS3491</code>), GTT (<code>AS3257</code>), Sprint (<code>AS1239</code>).</td>
                </tr>
                <tr>
                  <td><strong>Tier 2</strong><br><span class="muted">Khu vực / Quốc gia</span></td>
                  <td>Mạng backbone quy mô khu vực gồm nhiều <strong>PoP</strong> (PoP #1, PoP #2, PoP #3...).</td>
                  <td><strong>Mua Transit</strong> ("bán buôn" traffic) từ Tier 1 (uplink) để đi toàn cầu; <strong>Peering</strong> với các Tier 2 khác qua <strong>IXP</strong> để giảm chi phí; bán lại kết nối xuống Tier 3 (downlink).</td>
                  <td>Các nhà mạng đường trục khu vực Đông Nam Á / Châu Á – Thái Bình Dương.</td>
                </tr>
                <tr>
                  <td><strong>Tier 3 (ISP)</strong><br><span class="muted">Tiếp cận End-User</span></td>
                  <td>Nhà cung cấp dịch vụ Internet (ISP) bán đường truyền Internet trực tiếp cho người dùng cuối &amp; doanh nghiệp (FTTH, Leased Line, 4G/5G). Có thể <em>Single-homed ISP</em> (1 uplink) hoặc <em>Multi-homed ISP</em> (nhiều uplink dự phòng).</td>
                  <td><strong>Mua uplink</strong> từ Tier 2; thiết lập <strong>Peering nội địa</strong> với các ISP khác thông qua <strong>IXP</strong> để giảm thiểu phụ thuộc "bên ngoài".</td>
                  <td>FPT Telecom (cáp biển APG, AAG, AAE-1, cáp đất liền đi Trung Quốc, Lào, Campuchia), Viettel, VNPT kết nối ngang hàng qua trạm trung chuyển quốc gia <strong>VNIX</strong>.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h4>Sự tiến hóa hạ tầng truy nhập (Internet 2003 → Internet 2020)</h4>
          <ul>
            <li><strong>Mô hình 2003 (Tanenbaum 4th ed.):</strong> Người dùng cá nhân nối qua đường dây điện thoại (<em>Telephone system / Dial-up</em>) tới <strong>PoP</strong> của Regional ISP; các mạng lớn trao đổi tại <strong>NAP</strong> (Network Access Point).</li>
            <li><strong>Mô hình 2020 (Tanenbaum 5th ed.):</strong> Thay thế bằng hạ tầng băng rộng: <strong>FTTH</strong> (cáp quang tới nhà), <strong>DSL / DSLAM</strong>, <strong>Cable / CMTS</strong>, mạng di động <strong>3G/4G/5G</strong>, các <strong>Data Center</strong> siêu lớn và điểm trao đổi ngang hàng <strong>IXP</strong>.</li>
          </ul>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Tại sao đứt cáp quang biển nhưng truy cập báo/ngân hàng Việt Nam vẫn cực nhanh?</div>
            <p>Khi máy tính dùng mạng <strong>FPT</strong> truy cập máy chủ đặt tại <strong>VNPT</strong> hoặc <strong>Viettel</strong>, các ISP Việt Nam không đẩy gói tin ra đường Transit quốc tế (Tier 2/Tier 1 ở Hong Kong hay Singapore) mà trao đổi trực tiếp qua <strong>Peering tại IXP (VNIX)</strong> ngay trong nước → độ trễ chỉ ~2–5 ms và không chịu ảnh hưởng khi đứt cáp biển AAG/APG. Ngược lại, khi truy cập YouTube/GitHub/AWS ở nước ngoài, gói tin bắt buộc đi qua uplink quốc tế nên tốc độ giảm rõ rệt khi cáp biển gặp sự cố.</p>
          </div>
        `
      },
      {
        id: "c1-internetworking",
        title: "2. Bản chất Kết nối Liên mạng (IP Internetworking) & End-to-End",
        essence: "Dù về mặt quản lý tổ chức mang tính 'phân cấp' (Internet → AS → Mạng con → LAN), nhưng ở mặt phẳng chuyển tiếp gói tin thực tế, IP hoạt động theo mô hình 'phẳng' (flat): gói tin đi từng bước nhảy (hop-by-hop) store-and-forward qua các router. Trong suốt hành trình (không có NAT), IP nguồn và IP đích KHÔNG BAO GIỜ ĐỔI, chỉ địa chỉ MAC tầng 2 thay đổi sau mỗi bước nhảy qua router.",
        relatedUids: ["Q-001", "Q-006", "Q-043", "Q-044", "Q-045", "Q-051"],
        relatedExtraUids: ["EXT-003"],
        html: `
          <h4>A. Kiến trúc "Zoom out" &amp; Mô hình kết nối IP End-to-End</h4>
          <ul>
            <li><strong>Đơn vị nhỏ nhất:</strong> Một mạng <strong>LAN</strong> gồm các trạm cuối (máy tính, máy chủ, IoT) liên kết trực tiếp qua môi trường vật lý/Switch và một <strong>Gateway Router</strong> (gọi là <strong>FHR</strong> — First-Hop Router ở đầu gửi; <strong>LHR</strong> — Last-Hop Router ở đầu nhận).</li>
            <li><strong>Nội bộ vs Biên:</strong> Bên trong một mạng lớn gồm nhiều mạng con nối bởi <strong>Internal Routers</strong> (chạy IGP); kết nối ra bên ngoài qua <strong>Border Routers</strong> (chạy BGP).</li>
            <li><strong>3 chặng của một kết nối End-to-End:</strong>
              <ol>
                <li><em>LAN Broadcast Connection (đầu gửi):</em> Trạm truyền → Gateway (FHR) trong phạm vi broadcast zone tầng 2.</li>
                <li><em>Internetworking (Store &amp; Forward):</em> Gateway nguồn → các Router trung gian → Gateway mạng đích (LHR).</li>
                <li><em>LAN Broadcast Connection (đầu nhận):</em> Gateway mạng đích → Trạm nhận.</li>
              </ol>
            </li>
            <li><strong>Quan hệ chồng giao thức TCP/IP:</strong> Kết nối đầu-cuối (End-to-End) ở tầng <strong>Application &amp; TCP</strong> được hiện thực hóa bằng chuỗi các bước nhảy (<strong>hop</strong>) ở tầng <strong>IP</strong>; và mỗi hop ở tầng IP lại được thực thi bằng kết nối trực tiếp ở tầng <strong>Data Link (Switch/Ethernet) &amp; Physical</strong>.</li>
          </ul>

          <h4>B. Nguyên lý Switch tầng 2, Broadcast Zone &amp; Giao tiếp giữa 2 LAN qua Router</h4>
          <ul>
            <li><strong>Switch (Tầng 2):</strong> Tổng hợp tín hiệu thành Data Frame, duy trì bảng ánh xạ <strong><code>MAC ↔ Port</code></strong> để copy frame ra đúng cổng đích (nếu gửi broadcast hoặc chưa biết MAC đích thì phát ra các cổng cùng Broadcast Zone). Switch <strong>không sửa MAC, không đọc IP</strong>.</li>
            <li><strong>Router (Tầng 3):</strong> (1) Nhận frame, tách bỏ vỏ Data Link lấy gói IP; (2) Đọc IP đích, tra bảng routing xác định Next-Hop; (3) Đóng gói lại thành frame mới với <code>MAC src = MAC cổng ra của Router</code>, <code>MAC dst = MAC của Next-Hop (hoặc trạm nhận cuối)</code> và đẩy ra đường truyền.</li>
          </ul>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Truy vết (Trace) từng bit địa chỉ MAC &amp; IP từ PC A tới Server B qua Router R</div>
            <p>Cho sơ đồ thực tế (Slide 23–25 &amp; Câu 13 Handout): <code>PC (IP: 192.168.1.10 | MAC: cc-11)</code> — <code>Switch 1</code> — <code>e0 (192.168.1.1 | MAC: cc-e0) [Router] e1 (10.0.0.1 | MAC: bb-e1)</code> — <code>Switch 2</code> — <code>Server (10.0.0.20 | MAC: bb-22)</code>.</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Chặng truyền</th><th>MAC Nguồn</th><th>MAC Đích</th><th>IP Nguồn</th><th>IP Đích</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. PC → Switch 1 → Router (e0)</strong></td><td><code>cc-11</code> (PC)</td><td><code>cc-e0</code> (Gateway e0)</td><td><code>192.168.1.10</code></td><td><code>10.0.0.20</code></td></tr>
                  <tr><td><strong>2. Router (e1) → Switch 2 → Server</strong></td><td><code>bb-e1</code> (Router e1)</td><td><code>bb-22</code> (Server)</td><td><code>192.168.1.10</code> <em>(Không đổi!)</em></td><td><code>10.0.0.20</code> <em>(Không đổi!)</em></td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Chú ý:</strong> Khi PC gửi gói <code>ping</code> cho Server ở mạng khác, địa chỉ <code>MAC đích</code> trong frame rời khỏi PC là MAC của <strong>Default Gateway</strong>, KHÔNG phải MAC của Server; nhưng <code>IP đích</code> luôn là IP của <strong>Server</strong> từ đầu đến cuối (trừ khi có NAT).</p>
          </div>
        `
      },
      {
        id: "c1-ip-cidr",
        title: "3. Địa chỉ IPv4, CIDR, Tính toán Subnet & Hiện tượng Chồng lấn IP",
        essence: "Cú pháp /n (CIDR — Classless Inter-Domain Routing) cho biết chính xác số bit của phần Net ID (n bit đầu) và phần Host ID (32 - n bit cuối). Vì gói tin IP không mang theo thông tin /n bên trong header, mọi phép so sánh mạng phụ thuộc hoàn toàn vào subnet mask cấu hình cục bộ trên từng máy và từng dòng trong bảng định tuyến — cấu hình sai độ dài /n sẽ dẫn đến thảm họa chồng lấn dải IP (IP Overlapping)!",
        relatedUids: ["Q-002", "Q-003", "Q-004", "Q-005", "Q-008", "Q-029", "Q-050"],
        relatedExtraUids: ["EXT-004", "EXT-009"],
        html: `
          <h4>A. Công thức tính nhanh IPv4 &amp; CIDR cho bài thi</h4>
          <ul>
            <li><strong>Cú pháp <code>a.b.c.d/n</code>:</strong> <code>n</code> là <strong>số bit phần Net ID</strong>; số bit phần Host ID là <code>h = 32 - n</code>.</li>
            <li><strong>Số địa chỉ máy trạm (Host) tối đa khả dụng:</strong> <code>2^(32 - n) - 2</code> (trừ 2 địa chỉ đặc biệt là <em>Net ID</em> toàn bit 0 và <em>Broadcast</em> toàn bit 1).</li>
            <li><strong>Quy đổi nhanh Netmask ↔ Prefix <code>/n</code>:</strong>
              <ul>
                <li><code>255.255.255.0</code> = <code>/24</code> (254 host) | <code>255.255.255.128</code> = <code>/25</code> (126 host) | <code>255.255.255.192</code> = <code>/26</code> (62 host) | <code>255.255.255.224</code> = <code>/27</code> (30 host) | <code>255.255.255.240</code> = <code>/28</code> (14 host) | <code>255.255.255.252</code> = <code>/30</code> (2 host).</li>
                <li><code>255.255.240.0</code> = <code>/20</code> (còn 12 bit host → <code>2^12 - 2 = 4094</code> máy trạm!).</li>
              </ul>
            </li>
            <li><strong>Gộp tuyến (Route Summarization / Supernetting):</strong> Hai mạng con liền kề kích thước <code>/n</code> có chung (n-1) bit đầu đi qua cùng một Next-Hop có thể gộp thành 1 dòng <code>/(n-1)</code> để tối ưu bảng routing. <em>Ví dụ:</em> <code>192.168.128.0/25</code> (.0–.127) và <code>192.168.128.128/25</code> (.128–.255) cùng đi qua R3 → gộp thành <code>192.168.128.0/24</code> (hoặc rộng hơn là <code>192.168.0.0/16</code> nếu không xung đột).</li>
          </ul>

          <div class="example-box">
            <div class="box-title">🌍 Ví dụ tính toán thực tế: Tìm Net ID và Broadcast của <code>192.168.242.5/20</code></div>
            <ol>
              <li>Xác định octet bị chia: <code>/20</code> nằm giữa <code>/16</code> và <code>/24</code> → chia ở <strong>octet thứ 3</strong>.</li>
              <li>Tính bước nhảy (block size) ở octet thứ 3: <code>2^(24 - 20) = 2^4 = 16</code>.</li>
              <li>Giá trị octet thứ 3 là <code>242</code>. Chia 242 cho 16: <code>242 = 15 × 16 + 2</code> → khối bắt đầu từ <code>15 × 16 = 240</code> đến <code>240 + 16 - 1 = 255</code>.</li>
              <li>Kết quả: <strong>Net ID = <code>192.168.240.0</code></strong> | <strong>Broadcast = <code>192.168.255.255</code></strong>.</li>
            </ol>
          </div>

          <div class="warning-box">
            <div class="box-title">⚠️ Bẫy thực tế kinh điển: Chồng lấn dải địa chỉ IP (IP Address Overlapping — Slides 29–31 Handout)</div>
            <p>Xét mô hình: Mạng của máy A là <code>192.168.1.0/24</code> (<code>A = 192.168.1.20</code>), nối qua R2 (<code>192.168.2.0/24</code>) sang R3 nối với mạng của máy X cấu hình sai là <code>192.168.3.0/22</code> (<code>X = 192.168.3.100/22</code>):</p>
            <ul>
              <li><strong>Tại sao X không ping được A, nhưng A và R3 lại ping được nhau?</strong> Dải <code>192.168.3.0/22</code> thực chất có Net ID là <strong><code>192.168.0.0/22</code></strong> (trải dài từ <code>192.168.0.0</code> đến <code>192.168.3.255</code>) — bao trùm luôn cả mạng <code>192.168.1.0/24</code> và <code>192.168.2.0/24</code>!</li>
              <li>Khi <strong>X (<code>192.168.3.100/22</code>) ping A (<code>192.168.1.20</code>)</strong>: X áp dụng netmask <code>/22</code> của mình lên cả nguồn và đích → cả hai đều ra Net ID <code>192.168.0.0/22</code> → X tưởng A nằm cùng LAN nên <strong>không gửi gói tin ra Gateway R3</strong> mà phát ARP tìm A → thất bại!</li>
              <li><em>Cách tránh:</em> Quy hoạch địa chỉ IP phải nhất quán, không chồng lấn cho toàn bộ các mạng trong cùng một Autonomous Zone/System.</li>
            </ul>
          </div>
        `
      },
      {
        id: "c1-forwarding",
        title: "4. Giải thuật Chuyển tiếp IP, Longest Prefix Match & ICMP Redirect",
        essence: "Mỗi gói tin IP rời trạm nguồn hoặc đi qua router đều tuân theo lưu đồ quyết định nghiêm ngặt. Khi nhiều dòng trong bảng định tuyến cùng khớp một địa chỉ đích (với các độ dài /n khác nhau), router luôn áp dụng Longest Prefix Match (chọn tiền tố dài nhất — mạng cụ thể nhất). Và nếu Gateway phát hiện trạm nguồn có thể đẩy thẳng cho một router khác cùng LAN với trạm nguồn, nó phát sinh hiện tượng routing vòng và gửi ICMP Redirect.",
        relatedUids: ["Q-007", "Q-010", "Q-011", "Q-009", "Q-013", "Q-014", "Q-018", "Q-030", "Q-035"],
        relatedExtraUids: ["EXT-007"],
        html: `
          <h4>A. Hai giải thuật chuyển tiếp gói tin IP</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Tại Trạm truyền (Host)</th><th>Tại Gateway / Router trung gian (Lưu đồ Slide 18)</th></tr></thead>
              <tbody>
                <tr>
                  <td>
                    1. Lấy <code>IP_dst AND Mask_mình</code> so với <code>IP_src AND Mask_mình</code>.<br>
                    2. <strong>Cùng mạng (Nội bộ):</strong> ARP lấy MAC của trạm nhận → đóng frame gửi trực tiếp.<br>
                    3. <strong>Khác mạng (Ra ngoài):</strong> ARP lấy MAC của <em>Default Gateway</em> → đóng frame với <code>MAC_dst = MAC_Gateway</code>.
                  </td>
                  <td>
                    1. Nhận gói trên interface, kiểm tra IP đích có thuộc subnet gắn trực tiếp (<em>Directly Connected</em>) không? → <strong>Có:</strong> tra ARP cache (ARP nếu cần) và gửi thẳng tới host trên subnet.<br>
                    2. Không trực tiếp → tra toàn bộ Routing Table tìm mạng xa (<em>Remote Network</em>) bằng quy tắc <strong>Longest Prefix Match</strong> → <strong>Có:</strong> đóng frame mới đẩy ra cổng tới Next-Hop.<br>
                    3. Không khớp dòng nào → kiểm tra có <em>Gateway of Last Resort (<code>0.0.0.0/0</code>)</em> không? → <strong>Có:</strong> đẩy ra đó.<br>
                    4. Vẫn không có → <strong>Drop gói tin</strong> và gửi <strong>ICMP Destination Unreachable</strong> về IP nguồn.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế 1: Phân biệt "Những luật CÓ THỂ dùng" vs "Luật QUYẾT ĐỊNH dùng" (Longest Prefix Match)</div>
            <p>Host H2 có IP <code>192.168.128.100/25</code>. Bảng định tuyến trên R1 có 5 luật (đều trỏ <code>next hop: R2</code>):<br>
            (1) <code>192.168.0.0/16</code> | (2) <code>192.168.128.0/24</code> | (3) <code>192.168.128.100/25</code> (tức mạng <code>.0/25</code> chứa <code>.0–.127</code>) | (4) <code>192.168.128.200/25</code> (tức <code>.128/25</code> chứa <code>.128–.255</code>) | (5) <code>192.168.128.64/26</code> (chứa <code>.64–.127</code>).</p>
            <ul>
              <li>Khi H1 ping H2 (<code>192.168.128.100</code>): <strong>Các luật khớp được</strong> là <strong>1, 2, 3, 5</strong> (chú ý <code>.100</code> nằm trong cả <code>.64–.127</code>).</li>
              <li><strong>Luật R1 quyết định sử dụng</strong> để chuyển tiếp là <strong>Luật 5</strong> vì mặt nạ <code>/26</code> dài nhất (chi tiết nhất)!</li>
            </ul>
          </div>

          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế 2: Cơ chế ICMP Redirect khi xuất hiện Routing đi vòng</div>
            <p>Sơ đồ: <code>Host (10.0.0.100/24, Default GW = G1 10.0.0.1)</code> nối qua Switch tới <code>G1 (10.0.0.1/24)</code> và <code>G2 (10.0.0.2/24 nối Network X)</code>. G1 có static route tới Network X qua <code>10.0.0.2</code>. Khi Host chạy <code>ping 203.162.0.11</code> (thuộc Network X):</p>
            <ol>
              <li><strong>Bước 1:</strong> Host gửi gói ICMP Echo Request (<code>Src: 10.0.0.100, Dst: 203.162.0.11</code>) lên Default Gateway G1.</li>
              <li><strong>Bước 2:</strong> G1 tra bảng định tuyến thấy next-hop tới Network X là <code>10.0.0.2</code> (G2) — <em>nằm cùng mạng <code>10.0.0.0/24</code> với máy gửi Host</em>!</li>
              <li><strong>Bước 3:</strong> G1 gửi thông báo <strong>ICMP Redirect</strong> về Host: <code>From 10.0.0.1: Redirect Host (New nexthop: 10.0.0.2)</code> (chú ý <code>a.b.c.d</code> là <strong>10.0.0.2</strong> của G2, KHÔNG phải 10.0.0.1!).</li>
              <li><strong>Bước 4:</strong> G1 <strong>vẫn chuyển tiếp</strong> gói tin đó sang G2 (IP nguồn/đích và dữ liệu giữ nguyên như gói bước 1). Gói trả lời từ Network X về Host đi thẳng qua G2 về Host (không vòng qua G1). Để hết tình trạng vòng, cần khai báo thêm gateway G2 cho Network X trong bảng routing của máy Host.</li>
            </ol>
          </div>
        `
      },
      {
        id: "c1-icmp-iptables-as",
        title: "5. ICMP, Linux iptables, VLAN cơ bản & Autonomous System (AS)",
        essence: "IP là giao thức truyền dữ liệu không kết nối (connectionless) và không tin cậy (unreliable); ICMP hoạt động ngay trên IP (đóng gói vào payload IP) để báo lỗi truyền tải. Linux iptables can thiệp xử lý gói tin ngay trong nhân qua 5 chains/3 tables. Còn Autonomous System (AS) là ranh giới hành chính tách định tuyến thành IGP (nội bộ AS) và EGP/BGP (giữa các AS).",
        relatedUids: ["Q-012", "Q-017", "Q-020", "Q-021", "Q-022", "Q-023"],
        relatedExtraUids: ["EXT-005", "EXT-006", "EXT-008"],
        html: `
          <h4>A. Giao thức ICMP (Type &amp; Code) và Bẫy chẩn đoán <code>ping</code></h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>ICMP Type</th><th>Code</th><th>Mô tả &amp; Ý nghĩa kỹ thuật</th></tr></thead>
              <tbody>
                <tr><td><strong>0: Echo Reply</strong></td><td>0</td><td>Thông điệp trả lời cho lệnh <code>ping</code> (trả lời ICMP Type 8).</td></tr>
                <tr><td><strong>3: Destination Unreachable</strong></td><td>0 / 1 / 2 / 3</td><td><code>0</code>: không tìm thấy mạng đích | <code>1</code>: không tìm thấy máy đích | <code>2</code>: không tìm thấy protocol đích | <code>3</code>: không tìm thấy cổng (port) đích.</td></tr>
                <tr><td><strong>8: Echo Request</strong></td><td>0</td><td>Thông điệp yêu cầu của chương trình <code>ping</code>.</td></tr>
                <tr><td><strong>11: Time Exceeded</strong></td><td>0 / 1</td><td><code>0</code>: <strong>hết thời gian sống TTL</strong> của gói tin IP (nền tảng của <code>traceroute/tracepath</code>) | <code>1</code>: hết thời gian ghép mảnh IP.</td></tr>
              </tbody>
            </table>
          </div>
          <ul>
            <li><strong>Các thông báo lỗi khi chạy <code>ping</code>:</strong> <em>Request timed out</em> (thường do mất đường về hoặc ICMP bị chặn giữa đường), <em>Destination host unreachable</em>, <em>Destination prohibited</em> (do tường lửa iptables chặn mặc định), <em>Transmit failed, error code #</em>.</li>
            <li><strong>Nguyên tắc đường đi 1 chiều:</strong> Do bảng định tuyến cấu hình độc lập trên từng router, <strong>đường đi 1 chiều thông KHÔNG đảm bảo chiều ngược lại thông</strong>! Nhiều trường hợp gói IP tới đích nhưng ICMP Reply gửi về bị mất giữa chừng → máy nguồn không nhận được.</li>
          </ul>

          <h4>B. Linux <code>iptables</code> (Xử lý gói tin trong Kernel Linux)</h4>
          <ul>
            <li><strong>5 Chains (vị trí xử lý theo dòng gói tin):</strong>
              <ul>
                <li>Gói đi xuyên qua router: <code>PREROUTING</code> (vừa vào card mạng) → <em>Routing</em> → <code>FORWARD</code> (vừa xử lý xong routing) → <code>POSTROUTING</code> (chuẩn bị gửi ra mạng).</li>
                <li>Gói cho/từ chính máy cục bộ: <code>PREROUTING</code> → <em>Routing</em> → <code>INPUT</code> → <em>Local Process</em> → <code>OUTPUT</code> → <em>Routing</em> → <code>POSTROUTING</code>.</li>
              </ul>
            </li>
            <li><strong>3 Tables (gom nhóm luật theo mục đích):</strong> <code>filter</code> (chặn/cho phép — mặc định), <code>nat</code> (sửa đổi IP/Port — NAT), <code>mangle</code> (sửa header, đánh dấu QoS, log debug như <code>iptables -t mangle -A FORWARD -j LOG</code>).</li>
          </ul>

          <h4>C. Autonomous System (AS) &amp; Định tuyến Tĩnh vs. Động</h4>
          <ul>
            <li><strong>Autonomous System (AS):</strong> Tập hợp các mạng IP kết nối dưới sự kiểm soát định tuyến của <strong>một thực thể hành chính duy nhất</strong>. Trong một AS thì topo và cấu hình là xác định; tổ chức quản lý AS này <em>không nắm được quy hoạch nội bộ của AS khác</em>.</li>
            <li><strong>IGP (Interior Gateway Protocol):</strong> Định tuyến nội bộ trong 1 AS (RIP, OSPF, IS-IS, EIGRP).</li>
            <li><strong>EGP (Exterior Gateway Protocol):</strong> Định tuyến kết nối giữa các AS — hiện nay chỉ có duy nhất <strong>BGP</strong>.</li>
            <li><strong>Static Routing vs. Dynamic Routing:</strong> Định tuyến tĩnh do admin cấu hình thủ công theo quy hoạch AS; Định tuyến động dùng thuật toán để router tự liên lạc, tự phát hiện và duy trì tuyến (áp dụng cả trong AS lẫn giữa các AS — cần chú ý vấn đề bảo mật).</li>
          </ul>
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
    subtitle: "Control/Data Plane, RIP (Distance Vector, Multicast 224.0.0.9, Split Horizon & Route Poisoning), OSPF Single-Area (Cost, 5 Packets, LSA Type 1/2), OSPF Multi-Area & Stub/TSA",
    sourcePdf: "IT5651 handout_Chương 2_Triển khai backbone (AS) với IGP.pdf",
    sections: [
      {
        id: "c2-planes",
        title: "1. Kiến trúc bên trong Router: Control Plane vs. Data Plane",
        essence: "Router 'không thông minh' (chỉ định tuyến tĩnh) chỉ cần Data Plane để chuyển tiếp gói tin theo luật admin gõ sẵn. Router 'thông minh' chạy định tuyến động bắt buộc có thêm Control Plane để trao đổi thông điệp Routing Protocol, tính toán mọi tuyến dự phòng trong RIB, rồi chỉ trích xuất tuyến tối ưu nhất đẩy xuống FIB ở Data Plane.",
        relatedUids: ["Q-052", "Q-054", "Q-133", "Q-134", "Q-147"],
        relatedExtraUids: ["EXT-011"],
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Mặt phẳng</th><th>Chức năng &amp; Vai trò</th><th>Bảng IP Routing</th><th>Bảng MPLS</th><th>Giao thức tương ứng</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>Control Plane</strong><br><span class="muted">Điều khiển thông minh</span></td>
                  <td>Giai đoạn chuẩn bị: nhận Route Updates / Label Bindings, xây dựng luật định tuyến, giữ cả các tuyến dự phòng.</td>
                  <td><strong>RIB</strong> (Routing Info Base — xem bằng <code>show ip route</code> trong FRR)</td>
                  <td><strong>LIB</strong> (Label Info Base)</td>
                  <td><strong>Routing Protocol</strong> (RIP, OSPF, BGP, LDP)</td>
                </tr>
                <tr>
                  <td><strong>Data Forward Plane</strong><br><span class="muted">Vận hành chuyển tiếp</span></td>
                  <td>Giai đoạn thực thi: chỉ chứa tuyến tốt nhất rút từ RIB; so khớp IP đích và đẩy gói sang Next-Hop.</td>
                  <td><strong>FIB</strong> (Forwarding Info Base — xem bằng <code>route -n</code> trên Linux)</td>
                  <td><strong>LFIB</strong> (Label FIB)</td>
                  <td><strong>Routed Protocol</strong> (IPv4, IPv6, MPLS)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul>
            <li><strong>Administrative Distance (AD — hiển thị trước dấu <code>/</code> trong <code>show ip route</code> của FRR):</strong> Connected = <code>0</code>, Static = <code>1</code>, eBGP = <code>20</code>, OSPF = <code>110</code>, RIP = <code>120</code>, iBGP = <code>200</code>.</li>
            <li><strong>Thời điểm đưa RTE từ Control Plane vào Data Plane trong RIP:</strong> Router chỉ cập nhật RTE vào Data Plane (FIB) <strong>khi các giá trị Metric được cập nhật trong Control Plane</strong> (không phải mỗi khi nhận gói IP).</li>
          </ul>
        `
      },
      {
        id: "c2-rip-core",
        title: "2. Giao thức RIP — Distance Vector, Cấu trúc RTE, Multicast 224.0.0.9 & Xây dựng RIB",
        essence: "RIP dùng thuật toán Distance Vector (Bellman-Ford — tuyệt đối KHÔNG phải Dijkstra!), đo khoảng cách thuần túy bằng số router trung gian (Hop Count). Nó lan tỏa định kỳ (30s/lần trong chuẩn RFC; trong lab FRR mặc định có thể thấy 180s) qua láng giềng trực tiếp. Nhược điểm cố hữu là giả định 'ít hop = đường nhanh' — hoàn toàn mù tịt về băng thông!",
        relatedUids: ["Q-053", "Q-071", "Q-073", "Q-074", "Q-075", "Q-076", "Q-078", "Q-084", "Q-136", "Q-137"],
        relatedExtraUids: [],
        html: `
          <h4>A. Phiên bản, Cấu trúc gói tin &amp; Khám phá láng giềng</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Tiêu chí</th><th>RIPv1 (1988)</th><th>RIPv2 (1993) / RIPng (1997 IPv6)</th></tr></thead>
              <tbody>
                <tr><td>Đóng gói &amp; Cổng</td><td colspan="2">Tầng Giao vận: <strong>UDP cổng 520</strong> (IP 20B + UDP 8B + RIP Header 4B + các RTE 20B)</td></tr>
                <tr><td>Hỗ trợ địa chỉ</td><td><strong>Classful</strong> (không mang subnet mask, các trường mở rộng toàn 0)</td><td><strong>Classless / CIDR</strong> (mang <code>Routing domain</code>, <code>Route tag</code>, <code>Subnet mask</code>, <code>Next hop IP</code>)</td></tr>
                <tr><td>Tìm kiếm láng giềng</td><td><strong>IRDP (RFC 1256)</strong> dựa trên ICMP: <em>ICMP Solicitation</em> (hỏi) &amp; <em>ICMP Advertisement</em> (trả lời)</td><td>Gửi trực tiếp RIP Request/Response (<code>TTL = 1</code>) tới <strong>Multicast <code>224.0.0.9</code></strong> (ánh xạ MAC <code>01:00:5e:xx:xx:xx</code>); hoặc trả lời Unicast trực tiếp cho router đã gửi Request.</td></tr>
              </tbody>
            </table>
          </div>
          <ul>
            <li><strong>2 loại bản tin RIP (<code>Command</code>):</strong> <code>Request</code> (trong tcpdump toàn bảng có dạng <code>AFI 0, 0.0.0.0/0, metric: 16</code>) và <code>Response</code> (mang danh sách <strong>RTE — Route Table Entry</strong> dài 20 bytes/mục).</li>
            <li><strong>Tác dụng khai báo <code>network</code> trong cấu hình RIP:</strong> (1) Kích hoạt (enable) kết nối mạng đó của router để quảng bá ra các router khác; (2) Tìm kiếm router láng giềng trên local link tương ứng.</li>
            <li><strong>Bảng địa chỉ IPv4 Multicast quan trọng (đều không định tuyến ra ngoài segment):</strong> <code>224.0.0.1</code> (All Hosts), <code>224.0.0.2</code> (All Routers), <code>224.0.0.4</code> (DVMRP), <code>224.0.0.5</code> (OSPF All Routers), <code>224.0.0.6</code> (OSPF DR), <strong><code>224.0.0.9</code> (RIPv2)</strong>, <code>224.0.0.10</code> (EIGRP).</li>
          </ul>

          <h4>B. Quy trình xây dựng RIB → FIB khi nhận RTE</h4>
          <ol>
            <li>Khởi tạo: Đưa các mạng kết nối trực tiếp vào RIB với <code>(network, direct, metric = 0)</code>.</li>
            <li>Khi nhận RTE <code>(net, gw_cũ, m)</code> từ láng giềng <code>N</code> → tính ứng viên <code>(net, N, m + 1)</code>:
              <ul>
                <li><em>Chưa có trong RIB:</em> Thêm mới vào RIB.</li>
                <li><em>Đã có (cùng network &amp; CÙNG gateway N):</em> So sánh metric, chỉ giữ bản ghi có metric nhỏ hơn (trừ ngoại lệ Route Poisoning).</li>
                <li><em>Đã có (cùng network nhưng KHÁC gateway):</em> Lưu thêm vào RIB để dự phòng; còn đẩy xuống <strong>FIB</strong> thì chỉ chọn tuyến có <strong>Metric nhỏ nhất</strong>.</li>
              </ul>
            </li>
          </ol>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Bài toán đếm số Router trung gian giữa R1 và R2</div>
            <p>Cho trục <code>R1 — R — ... — R — R2 — R3</code> (H1 nối R2 có prefix <code>192.168.1.0/24</code>; H2 nối R3 có <code>192.168.2.0/24</code>). Xem bảng trên router thấy: <code>R2: (192.168.1.0/24, metric: 0)</code>; <code>R1: (192.168.1.0/24, metric: 9)</code>.</p>
            <p><strong>Suy luận bản chất:</strong> R2 nối trực tiếp nên metric = 0. Mỗi router trung gian trên đường về R1 cộng thêm 1 hop. Do đó từ R1 tới R2 có tổng cộng 9 bước nhảy, gồm 1 bước vào R2 và <strong><code>9 - 1 = 8</code> router R nằm giữa R1 và R2</strong>! Tương tự nếu <code>R1: (192.168.1.0/24, metric: 4)</code> thì giữa R1 và R2 có <code>4 - 1 = 3</code> router R.</p>
          </div>
        `
      },
      {
        id: "c2-rip-loops",
        title: "3. Vòng lặp định tuyến (Routing Loop) & 4 Cơ chế phòng chống trong RIP",
        essence: "Vì router RIP chỉ nghe láng giềng kể lại mà không thấy toàn cảnh mạng, khi một link bị đứt, hai hoặc nhiều router có thể chỉ trỏ lẫn nhau tạo vòng lặp vô tận (count-to-infinity). RIP dùng kết hợp 4 vũ khí: Split Horizon (chặn loop 2 router), Max Metric = 16, Route Poisoning (đầu độc tuyến hỏng) và Holddown Timer 180s.",
        relatedUids: ["Q-072", "Q-077", "Q-144", "Q-145", "Q-148"],
        relatedExtraUids: ["EXT-012", "EXT-013"],
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Cơ chế</th><th>Nguyên lý hoạt động</th><th>Điểm mạnh &amp; Giới hạn</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>1. Split Horizon</strong></td>
                  <td>Không gửi lại một RTE về chính router láng giềng mà mình vừa học RTE đó từ nó.</td>
                  <td>Chặn triệt để <strong>Loop bé (2 router)</strong> (VD <code>R6 ↔ Rn</code>), nhưng <strong>KHÔNG chặn được Big Loop Case (3+ router)</strong> như <code>R6 → Rn → R7 → R6</code>. (<em>Split Horizon tuyệt đối</em> ghi thêm danh sách Router ID đã qua để chống Big Loop — tiền thân ý tưởng AS_PATH của BGP).</td>
                </tr>
                <tr>
                  <td><strong>2. Max Metric = 16</strong></td>
                  <td>Quy ước <code>Metric = 16 (∞)</code> là mạng không thể tới được (tối đa 15 hop hợp lệ). Không quảng bá tiếp RTE đạt max metric.</td>
                  <td>Giới hạn vòng lặp đếm tới vô cùng &amp; giới hạn thời gian hội tụ, nhưng khiến RIP <strong>không dùng được cho mạng lớn</strong> (&gt; 15 bước nhảy).</td>
                </tr>
                <tr>
                  <td><strong>3. Route Poisoning</strong></td>
                  <td>Khi link bị đứt, router phát hiện lập tức gán <strong><code>Metric = 16 (∞)</code></strong> cho các tuyến đi qua link đó và phát tin đầu độc tới láng giềng (hoặc định kỳ sau thời gian cập nhật).</td>
                  <td><strong>Ngoại lệ cực quan trọng:</strong> Router láng giềng <strong>BẮT BUỘC phải cập nhật</strong> RTE metric = ∞ này vào RIB (trái với quy tắc thường chỉ nhận metric nhỏ hơn!) để cắt đường hỏng.</td>
                </tr>
                <tr>
                  <td><strong>4. Holddown Timer (180s)</strong></td>
                  <td>Khi nhận poisoned RTE (metric = 16), router bật bộ đếm <strong>180 giây</strong>: bỏ qua mọi cập nhật tuyến đó từ các router khác, <strong>ngoại trừ chính router đã gửi poisoned RTE</strong>.</td>
                  <td>Ngăn router bị lừa học lại tuyến lỗi từ tin đồn trễ của các router khác trong lúc mạng đang hội tụ.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Khi một link RIP bị đứt, router cập nhật thế nào?</div>
            <p>Khác với OSPF phát hiện và ngập lụt LSA tức thời trên toàn vùng, các router RIP truyền thống lan tỏa bảng routing <strong>theo định kỳ</strong> (kể cả khi không có sự cố), và khi có kết nối đứt, sau khoảng thời gian định kỳ (hoặc kích hoạt Route Poisoning metric 16) sẽ lan tỏa cập nhật để các router khác cập nhật lại bảng tuyến.</p>
          </div>
        `
      },
      {
        id: "c2-ospf-core",
        title: "4. OSPF Single-Area — Link-State, Công thức Cost, 5 Gói tin & Lưu đồ xử lý LSA",
        essence: "OSPF giải quyết triệt để hai tử huyệt của RIP (mù băng thông & vòng lặp do tin đồn): mọi router đều đo tốc độ cổng để tính Cost, phát LSA tràn khắp vùng để mọi router sở hữu chung một đồ thị mạng hoàn chỉnh (LSDB), rồi tự chạy thuật toán Dijkstra (SPF) tìm đường có tổng Cost nhỏ nhất → hội tụ nhanh, chọn đường theo băng thông thực và không bao giờ loop!",
        relatedUids: ["Q-055", "Q-056", "Q-057", "Q-058", "Q-060", "Q-061", "Q-079", "Q-150", "Q-151", "Q-153", "Q-154", "Q-155", "Q-156"],
        relatedExtraUids: ["EXT-014", "EXT-015"],
        html: `
          <ul>
            <li><strong>Đóng gói &amp; Địa chỉ:</strong> Chạy <strong>trực tiếp trên tầng IP với Protocol Number = 89</strong> (KHÔNG dùng UDP/TCP!). Gửi multicast tới <strong><code>224.0.0.5</code></strong> (All OSPF Routers) và <strong><code>224.0.0.6</code></strong> (All DR/BDR). Administrative Distance = <strong>110</strong>.</li>
            <li><strong>Công thức tính Cost chuẩn:</strong> <code>Cost = 10^8 / Bandwidth (bps)</code> = <code>100,000 / Bandwidth (kbps)</code>. (Tốc độ đường truyền tăng → Cost <strong>giảm</strong> — tỷ lệ nghịch!).
              <ul>
                <li>Serial 56 kbps = <strong>1785</strong> | Serial 64 kbps = <strong>1562 (≈1563)</strong> | Serial 128 kbps = <strong>781</strong> | T1 (1.544 Mbps) = <strong>64</strong> | E1 (2.048 Mbps) = <strong>48</strong> | Ethernet 10 Mbps = <strong>10</strong> | Fast Ethernet 100 Mbps = <strong>1</strong>.</li>
                <li><em>Vấn đề Gigabit+:</em> Với băng thông tham chiếu mặc định <code>10^8 bps</code>, mọi cổng từ 100 Mbps, 1 Gbps đến 10 Gbps đều bị tính thành <strong>Cost = 1</strong> → không phân biệt được cổng 100M và 10G nếu admin không chỉnh <code>ospf cost</code> hoặc reference bandwidth.</li>
              </ul>
            </li>
            <li><strong>5 loại gói tin OSPF (Header 24 bytes):</strong>
              <ol>
                <li><code>Type 1 — Hello</code>: Khám phá/duy trì láng giềng, bầu DR/BDR (trên Ethernet: <code>Hello Timer = 10s</code>, <code>Dead Timer = 40s</code>, <code>Priority = 1</code>).</li>
                <li><code>Type 2 — DBD (Database Description)</code>: Tóm tắt danh sách LSA header để đối chiếu đồng bộ LSDB.</li>
                <li><code>Type 3 — LSR (Link-State Request)</code>: Yêu cầu láng giềng gửi chi tiết những LSA mình còn thiếu hoặc cũ hơn.</li>
                <li><code>Type 4 — LSU (Link-State Update)</code>: Chứa nội dung đầy đủ của một hoặc nhiều LSA.</li>
                <li><code>Type 5 — LSAck (Link-State Acknowledgment)</code>: Xác nhận đã nhận được LSA (đảm bảo truyền tin cậy trên IP Protocol 89).</li>
              </ol>
            </li>
            <li><strong>3 thuật ngữ &amp; trường quan trọng trong LSA Header (20 bytes):</strong>
              <ul>
                <li><strong>Link State:</strong> Trạng thái (tốc độ/cost) kết nối mạng của một router OSPF.</li>
                <li><strong>LSDB (Link State Database):</strong> Tập hợp toàn bộ LSA được nhân bản giống hệt nhau trên mọi router trong cùng Area.</li>
                <li><strong><code>LS age (16b)</code>:</strong> Tuổi của LSA (tính bằng giây, khởi tạo = 0, tăng mỗi giây tới MaxAge thì xóa).</li>
                <li><strong><code>Advertising Router (32b)</code>:</strong> Router ID của router duy nhất chịu trách nhiệm tạo/cập nhật LSA đó.</li>
                <li><strong><code>LS sequence number (32b)</code>:</strong> Phiên bản của LSA, khởi tạo bằng <strong><code>0x80000001</code></strong>, mỗi lần cập nhật tăng thêm 1.</li>
              </ul>
            </li>
          </ul>
          <div class="example-box">
            <div class="box-title">🌍 Lưu đồ xử lý khi Router nhận được LSA trong gói LSU (Slide 37)</div>
            <ol>
              <li><strong>LSA chưa có trong LSDB:</strong> Thêm vào LSDB → gửi <code>LSAck (Type 5)</code> → <code>Flood</code> sang các láng giềng khác → <strong>chạy thuật toán Dijkstra (SPF) cho TOÀN BỘ các mạng</strong> → cập nhật RIB &amp; FIB.</li>
              <li><strong>LSA đã có trong LSDB:</strong> So sánh <code>LS Sequence Number</code>:
                <ul>
                  <li><em>Bằng nhau:</em> Bỏ qua (<strong>Ignore</strong>).</li>
                  <li><em>Nhận được NHỎ HƠN (cũ hơn LSDB):</em> Gửi ngược gói <strong><code>LSU (Type 4)</code></strong> mang bản mới hơn từ LSDB của mình cho láng giềng để đồng bộ lại!</li>
                  <li><em>Nhận được LỚN HƠN (mới hơn LSDB):</em> Cập nhật đè vào LSDB → gửi <code>LSAck</code> → <code>Flood</code> → <strong>chạy lại SPF cho toàn bộ các mạng</strong> (vì thay đổi 1 cạnh trung gian có thể đổi đường ngắn nhất tới nhiều đích khác nhau!) → cập nhật RIB &amp; FIB.</li>
                </ul>
              </li>
            </ol>
          </div>
        `
      },
      {
        id: "c2-ospf-lsa12",
        title: "5. Router-LSA (Type 1), Network-LSA (Type 2) & Cơ chế bầu DR/BDR",
        essence: "Để vẽ đúng bản đồ topo mạng trong LSDB, Router-LSA (Type 1) báo cáo danh sách các cổng nối và Cost của TỪNG router; còn Network-LSA (Type 2) do Designated Router (DR) phát ra để tạo một 'nút giả' đại diện cho mỗi mạng Transit chung (nhiều router cùng nối vào), tránh vẽ sai thành kết nối full-mesh điểm-điểm!",
        relatedUids: ["Q-059", "Q-062", "Q-063", "Q-088", "Q-100", "Q-101", "Q-157", "Q-158"],
        relatedExtraUids: ["EXT-016"],
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Thuộc tính</th><th>Router-LSA (LS Type = 1)</th><th>Network-LSA (LS Type = 2)</th></tr></thead>
              <tbody>
                <tr><td>Ai tạo ra?</td><td><strong>Mỗi router OSPF</strong> trong vùng tạo đúng 1 bản (<code>Link State ID = Router ID</code>).</td><td><strong>Designated Router (DR)</strong> của mỗi mạng Transit tạo ra (<code>Link State ID = IP cổng DR</code>).</td></tr>
                <tr><td>Thông tin chứa bên trong</td><td>Các cờ <code>V</code> (Virtual link), <code>E</code> (ASBR), <code>B</code> (ABR) + danh sách các link kết nối kèm <strong>Metric (Cost)</strong>.</td><td><code>Network Mask</code> + danh sách các <code>Attached Router</code> cùng nối vào mạng transit đó.</td></tr>
                <tr><td>4 kiểu Link trong Type 1</td><td><code>1</code>: Point-to-point | <code>2</code>: Transit network (Link ID = IP của DR) | <code>3</code>: Stub network (mạng nghiệp vụ chỉ có 1 router nối vào) | <code>4</code>: Virtual link.</td><td>Chỉ tồn tại cho <strong>Transit network</strong> (mạng có ≥2 router OSPF cùng kết nối). <strong>KHÔNG chứa trường Cost!</strong></td></tr>
                <tr><td>Vai trò dựng đồ thị</td><td>Cung cấp các đỉnh router và trọng số Cost các cạnh.</td><td>Cung cấp nút giả đại diện cho mạng transit để <strong>mô phỏng đúng đồ thị kết nối</strong> (không quan tâm cost).</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Quy tắc bầu DR &amp; BDR trong giao thức OSPF Hello:</strong> So sánh <strong><code>Priority</code></strong> cao nhất trước (Priority = 0 không tham gia bầu); nếu Priority bằng nhau thì chọn <strong><code>Router ID</code></strong> cao nhất.</p>
          <div class="example-box">
            <div class="box-title">🌍 Bài toán kinh điển: Đếm số Router-LSA &amp; Network-LSA (rất hay ra thi!)</div>
            <ul>
              <li><strong>Mô hình hình vòng (4 router R1–R2–R3–R4 nối vòng, mỗi router nối 1 mạng nghiệp vụ):</strong> Có 4 router → <strong>4 Router-LSA</strong>; có 4 đoạn mạng transit giữa 4 cặp router → <strong>4 Network-LSA</strong> (4 mạng nghiệp vụ là stub nên không có Network-LSA).</li>
              <li><strong>Mô hình đường trục (4 router R1, R2, R3, R4 cùng cắm vào 1 mạng trục chung, mỗi router nối 1 mạng nghiệp vụ):</strong> Có 4 router → <strong>4 Router-LSA</strong>; cả 4 router dùng chung 1 mạng transit → chỉ có <strong>1 Network-LSA</strong>!</li>
              <li><strong>Mô hình 2 router R1—R2 nối thẳng qua Ethernet:</strong> Có 2 router → <strong>2 Router-LSA</strong>; liên kết Ethernet có bầu DR/BDR là 1 mạng transit → <strong>1 Network-LSA</strong> (2 router-LSA + 1 network-LSA).</li>
              <li><strong>Khi đường R3–R4 bị giảm tốc độ 50%:</strong>
                <ul>
                  <li>Nếu giảm <em>cả 2 chiều</em> R3–R4: cổng trên cả R3 và R4 đều đổi cost → phát <strong>2 Router-LSA</strong> mới (Network-LSA không đổi vì không chứa cost).</li>
                  <li>Nếu sự cố <em>chỉ giảm 1 chiều</em> từ R4 → R3, R1 (chiều ngược lại bình thường): chỉ R4 bị đổi cost cổng ra → chỉ phát <strong>1 Router-LSA</strong>!</li>
                </ul>
              </li>
            </ul>
          </div>
        `
      },
      {
        id: "c2-ospf-multi",
        title: "6. OSPF Multi-Area, External Routes (Type 3, 4, 5) & Vùng Stub / Totally Stub",
        essence: "Mục tiêu lớn nhất của OSPF Multi-Area là GIẢM SỐ LẦN CHẠY LẠI THUẬT TOÁN SPF! ABR đứng tại biên chặn Router-LSA/Network-LSA lại, tóm tắt thành Summary-LSA (Type 3) gửi sang vùng khác — giúp router ở vùng khác chỉ cần làm một phép cộng số học đơn giản để cập nhật bảng định tuyến mà KHÔNG chạy lại Dijkstra!",
        relatedUids: ["Q-064", "Q-066", "Q-067", "Q-068", "Q-069", "Q-070", "Q-080", "Q-081", "Q-082", "Q-083", "Q-089", "Q-090", "Q-091", "Q-097", "Q-099"],
        relatedExtraUids: ["EXT-017", "EXT-018", "EXT-019", "EXT-020"],
        html: `
          <h4>A. Kiến trúc Multi-Area &amp; Summary-LSA (Type 3)</h4>
          <ul>
            <li><strong>Phân cấp bắt buộc:</strong> <strong>Area 0 (Backbone Area)</strong> ở trung tâm; các vùng khác nối vào Area 0 qua <strong>ABR (Area Border Router)</strong>. Router nối với mạng ngoài OSPF (RIP, BGP, Static, Connected) là <strong>ASBR (AS Border Router)</strong>.</li>
            <li><strong>Nguyên tắc cô lập LSDB:</strong> Trong Multi-Area, các router <em>KHÔNG</em> lưu bản đồ đầy đủ của toàn bộ hệ thống; mỗi vùng chỉ biết bản đồ topo chi tiết của chính vùng đó, còn mạng ở vùng khác chỉ biết qua <code>Summary-LSA (Type 3)</code> do ABR phát (giống cơ chế Distance Vector giữa các vùng).</li>
            <li><strong>Quá trình 3 chặng của Summary-LSA:</strong> Vùng nguồn đổi trạng thái → ABR tính cost mới → ABR tạo Summary-LSA đẩy vào Area 0 → ABR của Area đích tạo một Summary-LSA mới (ghi <code>Advertising Router = chính ABR này</code>, cộng dồn Metric) đẩy vào Area đích. Router nhận được <strong>KHÔNG chạy lại SPF</strong>, chỉ tính: <code>Cost_mới = Cost(R → ABR) + sum_N</code> (chọn min nếu qua nhiều ABR).</li>
          </ul>

          <h4>B. Kết nối ngoài AS: External-LSA (Type 5) &amp; ASBR-Summary-LSA (Type 4)</h4>
          <ul>
            <li>Lệnh <code>redistribute static | connected | rip | bgp</code> trên ASBR bơm các prefix ngoài vào thành <strong>External-LSA (Type 5)</strong> tràn toàn AS (trừ Stub Area). (Chú ý: <code>redistribute</code> không làm thay đổi bảng định tuyến của chính ASBR đó, nhưng giúp các router OSPF khác học được đường đi tới prefix ngoài qua ASBR; và nếu ASBR không phát default route <code>0.0.0.0/0</code> thì các router khác vẫn chưa ra được Internet!).</li>
            <li><strong>Bit E trong Type 5:</strong> <code>E1 (E=0)</code> cộng dồn chi phí nội bộ + ngoài; <code>E2 (E=1, mặc định)</code> chỉ so sánh chi phí ngoài.</li>
            <li><strong>Forwarding Address (32-bit):</strong> Bằng <code>0.0.0.0</code> → đẩy về ASBR; <code>≠ 0.0.0.0</code> (VD: khi router OSPF R3 và router ngoài Rx nằm chung một switch với ASBR) → đẩy thẳng tới IP của Rx trong Forwarding Address, nên <strong>Next-Hop không phải lúc nào cũng là ASBR</strong>!</li>
            <li><strong>Type 4 (ASBR-Summary-LSA):</strong> Do <strong>ABR</strong> tạo ra (với <code>Link State ID = Router ID của ASBR</code>) để dẫn đường tới ASBR cho các router nằm ở Area khác với ASBR.</li>
          </ul>

          <h4>C. Tối ưu hóa bằng Stub Area &amp; Totally Stubby Area (TSA)</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Tiêu chí</th><th>Normal Area</th><th>Stub Area (RFC 2328)</th><th>Totally Stubby Area (TSA)</th></tr></thead>
              <tbody>
                <tr><td>Có thể là Area 0?</td><td>Có</td><td><strong>Không</strong></td><td><strong>Không</strong></td></tr>
                <tr><td>Nhận Type 1 &amp; Type 2</td><td>Có</td><td>Có</td><td>Có</td></tr>
                <tr><td>Nhận Type 3 (Liên vùng)</td><td>Có</td><td><strong>Có</strong></td><td><strong>CHẶN</strong></td></tr>
                <tr><td>Nhận Type 4 &amp; Type 5 (Ngoài AS)</td><td>Có</td><td><strong>CHẶN</strong></td><td><strong>CHẶN</strong></td></tr>
                <tr><td>Type 3 đặc biệt <code>0.0.0.0/0</code></td><td>Không</td><td>Có (thay cho Type 5)</td><td>Có (thay cho cả Type 3 &amp; Type 5)</td></tr>
                <tr><td>Cú pháp cấu hình FRR/Quagga</td><td>Mặc định</td><td><code>area &lt;id&gt; stub</code></td><td><code>area &lt;id&gt; stub no-summary</code></td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Mục đích vùng Stub/TSA:</strong> Giảm đồng thời <strong>thời gian LSA flooding</strong>, <strong>kích thước LSDB</strong>, và <strong>kích thước bảng routing</strong>. Khi có nhiều ABR cùng nối vào một Stub Area, mỗi ABR quảng bá <code>0.0.0.0/0</code> (metric mặc định = 1, chỉnh bằng <code>area &lt;id&gt; default-cost &lt;c&gt;</code>) để chọn chính/phụ.</p>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ hay ra thi: Đếm số Summary-LSA khi tăng/giảm tốc độ đường song song (Câu #651902)</div>
            <p>Area 0 (<code>R1 — R2(ABR)</code>) nối Area 1 (R2 nối R3 qua 2 nhánh song song <code>net1</code> và <code>net2</code>; R3 nối <code>net3</code>). Lúc khởi tạo, ABR R2 quảng bá <strong>3 Summary-LSA</strong> vào Area 0 (cho <code>net1</code>, <code>net2</code>, <code>net3</code>).</p>
            <ul>
              <li>Khi <code>net3</code> thay đổi trạng thái: chỉ <code>net3</code> đổi cost → ABR gửi <strong>1 Summary-LSA</strong>.</li>
              <li>Khi tốc độ <code>net2</code> <strong>tăng dần đều</strong>: <code>net2</code> trở thành đường tối ưu mới đi tới <code>net3</code> → cả <code>net2</code> lẫn <code>net3</code> cùng giảm cost → ABR gửi <strong>2 Summary-LSA</strong>!</li>
              <li>Khi tốc độ <code>net2</code> <strong>giảm dần đều</strong>: đường tối ưu từ R2 đến <code>net3</code> đã chuyển hẳn sang đi qua <code>net1</code> (không đổi) → chỉ có <code>net2</code> tăng cost → ABR chỉ gửi <strong>1 Summary-LSA</strong>!</li>
            </ul>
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
    subtitle: "Policy-based Path Vector (TCP 179, 4 bản tin), 13 bước BGP Decision Process, 6 bước xử lý nội bộ, eBGP vs iBGP & Synchronization, Route Aggregation & Cạn kiệt IPv4",
    sourcePdf: "IT5651 handout_Chương 3_Liên kết các backbone (AS) với BGP.pdf",
    sections: [
      {
        id: "c3-overview",
        title: "1. Tổng quan BGP-4, Khai báo láng giềng, ASN & 4 Loại bản tin",
        essence: "Khác với IGP (RIP, OSPF) chọn đường thuần kỹ thuật bên trong một tổ chức, BGP là giao thức duy nhất kết nối giữa các Autonomous System (EGP). Giữa các công ty/quốc gia độc lập, yếu tố chi phí thuê kênh, hợp đồng Peering/Transit và chính trị quan trọng hơn số bước nhảy → BGP là giao thức định tuyến theo Chính sách (Policy-based Path Vector) chạy trên TCP cổng 179.",
        relatedUids: ["Q-198", "Q-199", "Q-222", "Q-223"],
        relatedExtraUids: ["EXT-021", "EXT-022", "EXT-023"],
        html: `
          <ul>
            <li><strong>Chuẩn &amp; Truyền tải:</strong> <strong>BGP-4 (RFC 4271)</strong>, hỗ trợ CIDR, chạy trên <strong>TCP cổng 179</strong> (tin cậy và không cần nối trực tiếp vật lý). Administrative Distance mặc định: eBGP = <strong>20</strong>, iBGP = <strong>200</strong>.</li>
            <li><strong>Khám phá láng giềng (Neighbor):</strong> BGP <strong>KHÔNG tự phát hiện láng giềng</strong> bằng ICMP hay multicast như RIP/OSPF! Quản trị viên <strong>phải khai báo thủ công địa chỉ IP và AS Number</strong> của từng router láng giềng. Chính dựa vào <strong>AS Number</strong> khi khai báo này mà router quyết định gửi thông điệp bằng <strong>iBGP</strong> (cùng AS) hay <strong>eBGP</strong> (khác AS).</li>
            <li><strong>Số hiệu AS (ASN 16-bit):</strong> Dải <strong><code>64512–65535</code></strong> dành cho <em>Private ASN</em>. Ví dụ ASN Việt Nam: FPT <code>AS18403</code>, Viettel <code>AS7552</code>, VNPT <code>AS7643</code>, VNNIC <code>AS38736/37/39</code>, VNU-HN <code>AS45542</code>.</li>
          </ul>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Loại bản tin (Header chung 19 bytes)</th><th>Chức năng &amp; Các trường dữ liệu chính</th></tr></thead>
              <tbody>
                <tr><td><strong>Type 1: OPEN</strong></td><td>Gửi ngay khi kết nối TCP 179 hoàn tất để thiết lập phiên. Gồm: <code>Version (4)</code>, <code>My AS (2B)</code>, <code>Hold Time (2B)</code>, <code>BGP Identifier (4B)</code>, <code>Optional Parameters</code>.</td></tr>
                <tr><td><strong>Type 2: UPDATE</strong></td><td>Quảng bá tuyến mới và/hoặc hủy tuyến cũ: <code>Withdrawn Routes</code> (danh sách tuyến rút bỏ), <code>Path Attributes</code> (AS_PATH, NEXT_HOP, LOCAL_PREF, MED, ORIGIN...), và <code>NLRI</code> (danh sách prefix mới có thể tới được).</td></tr>
                <tr><td><strong>Type 3: NOTIFICATION</strong></td><td>Thông báo lỗi (<code>Error Code</code>, <code>Error Subcode</code>) và đóng phiên BGP.</td></tr>
                <tr><td><strong>Type 4: KEEPALIVE</strong></td><td>Chỉ gồm <strong>19 bytes header</strong> (không có Data), gửi định kỳ trước khi hết <code>Hold Time</code> để duy trì kết nối sống.</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "c3-decision",
        title: "2. Tiến trình chọn đường BGP (13 bước Decision Process) & Policy",
        essence: "Khi một router BGP nhận được nhiều tuyến ứng viên tới cùng một prefix, nó áp dụng bộ lọc thác nước 13 bước theo thứ tự ưu tiên nghiêm ngặt: tiêu chí ở trên đã phân định được thắng thua thì DỪNG NGAY không xét các tiêu chí bên dưới — bất kể đường thắng có AS_PATH dài hơn đường kia!",
        relatedUids: ["Q-203", "Q-208", "Q-211", "Q-221", "Q-225"],
        relatedExtraUids: ["EXT-024", "EXT-025"],
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Bước</th><th>Tiêu chí kiểm tra</th><th>Quy tắc ưu tiên</th><th>Phạm vi tác động</th></tr></thead>
              <tbody>
                <tr><td><strong>1</strong></td><td><strong>Weight</strong></td><td><strong>Lớn nhất</strong> thắng (cục bộ: 32768; từ peer: mặc định 0)</td><td>Chỉ trên 1 router cục bộ</td></tr>
                <tr><td><strong>2</strong></td><td><strong>Local Preference</strong></td><td><strong>Lớn nhất</strong> thắng (mặc định 100)</td><td>Toàn nội bộ 1 AS (lan qua iBGP — chọn cổng <em>Outbound</em>)</td></tr>
                <tr><td><strong>3</strong></td><td><strong>Local Route</strong></td><td>Ưu tiên tuyến tự khởi tạo cục bộ (static/aggregate/redistributed)</td><td>Cục bộ</td></tr>
                <tr><td><strong>4</strong></td><td><strong>AS_PATH Length</strong></td><td><strong>Ngắn nhất</strong> (ít AS hop nhất) thắng</td><td>Toàn cầu (cũng dùng chống loop: thấy ASN mình thì bỏ)</td></tr>
                <tr><td><strong>5</strong></td><td><strong>Origin</strong></td><td>Thấp nhất thắng: <strong><code>IGP (i) &gt; EGP (e) &gt; Incomplete (?)</code></strong></td><td>Toàn cầu</td></tr>
                <tr><td><strong>6</strong></td><td><strong>MED</strong> (Multi-Exit Discriminator)</td><td><strong>Nhỏ nhất</strong> thắng (khi các tuyến đến từ cùng 1 AS)</td><td>Giữa 2 AS kề nhau (gợi ý hướng <em>Inbound</em>)</td></tr>
                <tr><td><strong>7</strong></td><td><strong>External (eBGP vs iBGP)</strong></td><td>Ưu tiên tuyến học từ <strong>eBGP</strong> hơn iBGP</td><td>Nội bộ AS</td></tr>
                <tr><td><strong>8</strong></td><td><strong>IGP Cost</strong></td><td>IGP cost tới địa chỉ <code>NEXT_HOP</code> nhỏ nhất thắng</td><td>Nội bộ AS</td></tr>
                <tr><td><strong>9–13</strong></td><td>Tie-breakers</td><td>(9) Multipath check → (10) Tuyến eBGP đang dùng (chống dao động) → (11) Router-ID nhỏ nhất (hoặc <code>ORIGINATOR_ID</code>) → (12) Cluster-List ngắn nhất → (13) Peer Address (Handout ghi: transport address cao hơn; RFC chuẩn chọn thấp hơn).</td><td>Phá thế hòa cuối cùng</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Thứ tự ưu tiên Policy mặc định hay thi:</strong> <strong><code>Local Preference → AS Path → Multi-Exit Discriminator (MED)</code></strong> (và nếu xét thêm Weight cục bộ thì Weight đứng trước Local Preference).</p>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Đọc bảng BGP <code>show ip bgp</code> (Câu #e87685 / #60def6)</div>
            <pre><code>BGP table version is 20, local router ID is 192.168.156.11
Default local pref 100, local AS 65100
Network          Next Hop       Weight  Path
*  172.16.0.0/16 192.168.4.2    [W1]    65500 i
*>               192.168.1.2    10      65200 65300 65400 i</code></pre>
            <ul>
              <li><strong>Nếu <code>W1 = 10</code>:</strong> Weight bằng nhau (10 = 10), Local Pref đều 100 → xuống bước 4 (AS_PATH): <code>65500</code> (1 hop) ngắn hơn <code>65200 65300 65400</code> (3 hop) → Next-Hop thắng là <strong><code>192.168.4.2</code></strong>.</li>
              <li><strong>Nếu <code>W1 = 0</code>:</strong> Bước 1 (Weight) phân định ngay: <code>10 &gt; 0</code> → bỏ qua độ dài AS_PATH, chọn ngay Next-Hop <strong><code>192.168.1.2</code></strong>!</li>
            </ul>
          </div>
        `
      },
      {
        id: "c3-internal",
        title: "3. Xử lý bên trong Router BGP (6 bước), Export/Redistribute & Tính kích thước RIB/FIB",
        essence: "Router BGP không đưa mọi tin nhận được thẳng vào bảng chuyển tiếp IP. Nó lọc qua Import Policy vào Adj-RIB-In, chạy thuật toán chọn tuyến tốt nhất vào Loc-RIB, đẩy tuyến thắng cuộc xuống FIB (Data Plane), đồng thời chỉ quảng bá ra ngoài đúng những prefix khớp lệnh `export`/`network` hoặc `redistribute` thông qua Export Policy.",
        relatedUids: ["Q-204", "Q-205", "Q-206", "Q-209", "Q-210", "Q-212", "Q-213", "Q-226"],
        relatedExtraUids: ["EXT-028"],
        html: `
          <ol>
            <li><strong>Nhận tin vào <code>Adj-RIB-In</code>:</strong> Nhận bản tin BGP UPDATE từ kết nối TCP peer.</li>
            <li><strong>Import Policy:</strong> Lọc tuyến và chỉnh sửa thuộc tính (Weight, Local Pref...) trước khi chấp nhận.</li>
            <li><strong>BGP Routing Process → <code>Loc-RIB</code>:</strong> Cập nhật AS_PATH, chạy 13 bước chọn đường tối ưu và xác định Next-Hop.</li>
            <li><strong>Cập nhật <code>FIB</code> (IP Forwarding Table):</strong> Đưa tuyến tối ưu vào Data Plane kèm thông số IGP.</li>
            <li><strong>Lan tỏa nội bộ AS (<code>Redistribute BGP</code>):</strong> Nếu router nhận được bản ghi <strong>eBGP</strong>, nó cập nhật AS_PATH, chuyển tiếp cho peer BGP láng giềng và lan truyền vào nội bộ AS bằng IGP. <em>(Bảng routing của router BGP được tính toán lại khi nhận bản ghi <strong>eBGP</strong> hoặc bản ghi <strong>IGP</strong>).</em></li>
            <li><strong>Export Policy → <code>Adj-RIB-Out</code>:</strong> Lọc và phát sang các BGP peer tiếp theo.</li>
          </ol>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế 1: Đọc lệnh <code>export</code> + <code>redistribute</code> trên BGP Router</div>
            <p>Router BGP có bảng định tuyến: <code>B&gt;* 10.0.0.0/8</code>, <code>S&gt;* 11.0.0.0/8</code> (Static), <code>C&gt;* 192.168.3.0/24</code> &amp; <code>192.168.41.0/24</code> (Connected), <code>O&gt;* 192.168.42.0/24</code> (OSPF):</p>
            <ul>
              <li>Khai báo <code>export 172.16.0.0/24</code> + <code>redistribute OSPF</code> → quảng bá <code>172.16.0.0/24</code> và <code>192.168.42.0/24</code>.</li>
              <li>Khai báo <code>export 172.16.0.0/24</code> + <code>redistribute static</code> → quảng bá <code>172.16.0.0/24</code> và <code>11.0.0.0/8</code>.</li>
              <li>Khai báo <code>export 172.16.0.0/24</code> + <code>redistribute connected</code> → quảng bá <code>172.16.0.0/24</code>, <code>192.168.3.0/24</code>, và <code>192.168.41.0/24</code>.</li>
            </ul>
          </div>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế 2: Công thức tính số tuyến Control Plane vs. Data Plane (Câu #5603cd / #f65603)</div>
            <p>Router R nối vào <strong>2 ISP</strong> (mỗi ISP đẩy bảng BGP Internet có <code>N_inet</code> prefix), nối <strong>Peering</strong> với mạng khác có <code>N_peer</code> prefix, và làm gateway cho mạng nội bộ <strong>OSPF</strong> có <code>N_ospf</code> prefix:</p>
            <ul>
              <li><strong>Số tuyến trong Control Plane (RIB):</strong> Lưu tất cả đường nhận từ mọi nguồn → <code>2 × N_inet + N_peer + N_ospf</code>.<br><em>(VD kỳ 20251: <code>2 × 77.000 + 8.000 + 3.000 = 165.000</code>; hoặc đề <code>2 × 80.000 + 5.000 + 4.000 = 169.000</code>).</em></li>
              <li><strong>Số tuyến trong Data Plane (FIB / Routing Table):</strong> Chỉ chọn 1 đường tốt nhất cho mỗi prefix → <code>N_inet + N_peer + N_ospf</code>.<br><em>(VD kỳ 20251: <code>77.000 + 8.000 + 3.000 = 88.000</code>; hoặc đề <code>80.000 + 5.000 + 4.000 = 89.000</code>).</em></li>
            </ul>
          </div>
        `
      },
      {
        id: "c3-ebgp-ibgp",
        title: "4. eBGP vs. iBGP, Quy tắc Next-Hop & Vấn đề BGP Synchronization",
        essence: "Điểm gây hiểu nhầm lớn nhất của BGP so với RIP: khi đi qua iBGP trong cùng một AS, cả AS_PATH lẫn NEXT_HOP đều KHÔNG ĐỔI! Điều này làm cho Next-Hop BGP khác với Next-Hop IP thực tế (phải nhờ IGP đi qua các router lõi), dẫn tới việc đường đi thực tế của gói tin KHÔNG luôn đi ngược lại đường lan tỏa thông điệp BGP, và dễ phát sinh lỗ đen (black-hole) nếu BGP hội tụ nhanh hơn IGP.",
        relatedUids: ["Q-201", "Q-202", "Q-207", "Q-224", "Q-227"],
        relatedExtraUids: ["EXT-026", "EXT-027"],
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Tiêu chí</th><th>eBGP (Exterior BGP)</th><th>iBGP (Interior BGP)</th></tr></thead>
              <tbody>
                <tr><td>Phạm vi &amp; Kết nối</td><td>Giữa 2 AS khác nhau; láng giềng <strong>kết nối trực tiếp</strong> (TTL mặc định = 1).</td><td>Trong cùng 1 AS; láng giềng <strong>có thể kết nối không trực tiếp</strong> xuyên qua IGP nội bộ.</td></tr>
                <tr><td>Thay đổi <code>AS_PATH</code></td><td><strong>Có</strong> (chèn ASN của mình vào đầu AS_PATH).</td><td><strong>KHÔNG</strong> (giữ nguyên AS_PATH).</td></tr>
                <tr><td>Thay đổi <code>NEXT_HOP</code></td><td><strong>Có</strong> (đổi thành IP cổng phát của mình; <code>Next-Hop BGP == Next-Hop IP</code>).</td><td><strong>KHÔNG</strong> (giữ nguyên IP của router biên AS ngoài; <code>Next-Hop BGP ≠ Next-Hop IP</code>).</td></tr>
                <tr><td>Khi nhận bản tin</td><td>Cập nhật AS_PATH, chuyển tiếp cho peer BGP và lan tỏa vào IGP nội bộ.</td><td>Ghi nhận nội dung và quảng bá prefix đó tới router láng giềng tiếp theo (eBGP).</td></tr>
              </tbody>
            </table>
          </div>
          <div class="warning-box">
            <div class="box-title">⚠️ Hai bẫy lớn về eBGP / iBGP &amp; Synchronization (Slides 11–12)</div>
            <ol>
              <li><strong>Đường routing IP không đơn thuần là đi ngược thứ tự router BGP:</strong> Trong <code>AS 65400</code>, <code>R4.3</code> chạy iBGP trực tiếp qua TCP với <code>R4</code>, ở giữa có các router <code>R4.2, R4.1</code> chỉ chạy OSPF/RIP. Khi nhận tin iBGP, R4 vẫn thấy <code>Next-Hop = 192.168.3.1</code> (cổng của R3 ở AS ngoài). Để đẩy gói tin tới <code>192.168.3.1</code>, R4 phải tra bảng IGP đi qua <code>R4.1 → R4.2 → R4.3</code> chứ không "nhảy cóc" thẳng tới R4.3 được!</li>
              <li><strong>Lỗi Synchronization (Hố đen mất gói — Black-hole):</strong> Nếu R4 học <code>10.0.0.0/8</code> qua iBGP từ R4.3 rồi quảng bá ra eBGP cho R5 trong khi <code>R4.1, R4.2</code> (chỉ chạy IGP) chưa kịp học tuyến này, lưu lượng từ R5 đổ vào AS 65400 sẽ bị <code>R4.1/R4.2</code> hủy sạch (drop)! Khắc phục bằng cách tích hợp/đồng bộ BGP với IGP (<code>redistribute</code> hoặc full-mesh/MPLS lõi).</li>
            </ol>
          </div>
        `
      },
      {
        id: "c3-ipv4-agg",
        title: "5. Bùng nổ bảng BGP toàn cầu, Route Aggregation & Lịch sử cạn kiệt IPv4",
        essence: "Khi hàng chục nghìn AS cùng quảng bá các prefix nhỏ lẻ ra toàn cầu, bảng FIB BGP trên Internet đã vượt mốc ~1 triệu dòng, đòi hỏi router phần cứng cực đắt tiền. Giải pháp gốc rễ là phân bổ IP theo vùng địa lý (IANA → 5 RIR) để thực hiện gộp tuyến (Route Aggregation) — nhưng chính sách chuyển nhượng IP xuyên khu vực (Inter-RIR Transfer) sau cạn kiệt IPv4 năm 2011 đã làm vỡ cấu trúc gộp tuyến này!",
        relatedUids: ["Q-200"],
        relatedExtraUids: ["EXT-029", "EXT-030"],
        html: `
          <ul>
            <li><strong>Hệ thống phân cấp cấp phát IP toàn cầu:</strong> <strong>IANA</strong> → <strong>5 RIR (Regional Internet Registries)</strong>:
              <ul>
                <li><strong>APNIC:</strong> Châu Á – Thái Bình Dương (VNNIC của Việt Nam xin IP từ đây).</li>
                <li><strong>ARIN:</strong> Bắc Mỹ &amp; một số đảo Caribe/Bắc Đại Tây Dương.</li>
                <li><strong>RIPE NCC:</strong> Châu Âu, Trung Đông &amp; một phần Trung Á.</li>
                <li><strong>LACNIC:</strong> Mỹ Latinh &amp; Caribe. | <strong>AFRINIC:</strong> Châu Phi.</li>
              </ul>
            </li>
            <li><strong>Route Aggregation (Supernetting):</strong> Không export từng subnet nhỏ bên trong AS mà gom thành tiền tố lớn (VD gom <code>59.0.0.0/24, 59.1.0.0/16, 59.2.0.0/16, 59.3.0.0/8</code> thành <code>59/8</code>).</li>
            <li><strong>Mốc lịch sử cạn kiệt IPv4:</strong> Tháng 2/2011 IANA hết IPv4; tháng 4/2011 APNIC là RIR đầu tiên cạn kiệt; tháng 9/2011 APNIC mở <strong>Inter-RIR Transfer Policy</strong> (mua bán block IPv4 xuyên RIR → làm phân mảnh bảng BGP toàn cầu); 12/2012 RIPE NCC cạn kiệt; giá IPv4 tăng từ ~\$5/IP (2014) lên \$40–\$60/IP (2021–2022).</li>
          </ul>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Bài toán quảng bá Prefix từ APNIC → ISP → My Backbone (Câu #4e208a)</div>
            <p>APNIC cấp cho ISP dải <code>221.30.48.0 – 221.30.63.255</code> (gồm 16 mạng <code>/24</code> từ <code>.48</code> đến <code>.63</code>). ISP cấp lại cho My backbone dải <code>221.30.48.0 – 221.30.50.255</code> (gồm 3 mạng <code>/24</code> là <code>.48</code>, <code>.49</code>, <code>.50</code>):</p>
            <ul>
              <li><strong>ISP quảng bá ra BGP:</strong> Gộp đủ 16 khối <code>/24</code> (<code>2^4 = 16</code>) → <strong>1 block <code>/20</code></strong> (<code>221.30.48.0/20</code>).</li>
              <li><strong>My backbone quảng bá lên BGP:</strong> 3 khối <code>/24</code> không gộp thành 1 block lũy thừa của 2 được, nên gộp tối ưu nhất là <strong>1 block <code>/23</code></strong> (<code>221.30.48.0/23</code> gồm .48 và .49) <strong>và 1 block <code>/24</code></strong> (<code>221.30.50.0/24</code>)!</li>
            </ul>
          </div>
        `
      }
    ]
  }
);

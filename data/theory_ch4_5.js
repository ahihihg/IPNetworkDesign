window.THEORY_CHAPTERS = window.THEORY_CHAPTERS || [];

window.THEORY_CHAPTERS.push(
  // =========================================================================
  // CHƯƠNG 4
  // =========================================================================
  {
    id: 4,
    code: "Chương 4",
    title: "Mạng riêng (Private Network) & Mạng riêng ảo (VPN)",
    subtitle: "Private IP & Quy trình VNNIC, DHCP 6 bước & Fake DHCP, VLAN 802.1Q & Switching L3, Default Gateway & ICMP Redirect, NAT/NAPT/Nested NAT/Port Forwarding, VPN & PPVPN",
    sourcePdf: "IT5651 handout_Chương 4_Mạng riêng & mạng riêng ảo (VPN).pdf",
    sections: [
      {
        id: "c4-private-ip",
        title: "1. Bản chất Mạng riêng (Private Network), Quy hoạch IP & Cách nối Internet",
        essence: "Mạng riêng phục vụ hoạt động nghiệp vụ nội bộ của một tổ chức, không bắt buộc phải tách rời hoàn toàn khỏi Internet hay chỉ là 1 mạng LAN đơn lẻ — ngược lại, nó dùng dải địa chỉ IP riêng (RFC 1918) để tránh thủ tục xin IP public rườm rà và tận dụng Internet thông qua Gateway, Firewall, DMZ, NAT và VPN.",
        relatedUids: ["Q-235", "Q-243", "Q-245", "Q-303", "Q-304", "Q-305", "Q-306", "Q-307", "Q-308", "Q-312"],
        relatedExtraUids: [],
        html: `
          <h4>A. 5 Thành phần cốt lõi tại biên của một Private Network</h4>
          <ul>
            <li><strong>Gateway (Router biên):</strong> Thiết bị kết nối mạng private với mạng public Internet.</li>
            <li><strong>Firewall (Tường lửa):</strong> Tập luật kiểm soát gói tin đặt trên Gateway bảo vệ máy trạm/tài nguyên nội bộ khỏi truy nhập trái phép từ ngoài Internet.</li>
            <li><strong>DMZ (Demilitarized Zone):</strong> Khu vực trung lập đặc biệt cho phép truy nhập có kiểm soát từ mạng public (nơi đặt các Public Servers: Web, Mail, DNS).</li>
            <li><strong>NAT &amp; Port Forwarding:</strong> Cơ chế chuyển đổi địa chỉ giúp các máy dùng IP private trao đổi dữ liệu với Internet công cộng.</li>
            <li><strong>VPN (Virtual Private Network):</strong> Kết nối các mạng private ở xa nhau hoặc người dùng di động qua hạ tầng Internet công cộng một cách an toàn.</li>
          </ul>

          <h4>B. Dải địa chỉ Private IPv4 &amp; Quy trình cấp IP thực tế</h4>
          <ul>
            <li><strong>3 dải Private IPv4 (RFC 1918):</strong> <code>10.0.0.0/8</code> (<code>10.x.x.x</code>), <code>172.16.0.0/12</code> (<code>172.16–31.x.x</code>), <code>192.168.0.0/16</code> (<code>192.168.x.x</code>).</li>
            <li><strong>Lưu ý bản chất (Bẫy thi!):</strong>
              <ul>
                <li>Về mặt kỹ thuật router, router không phân biệt IP private hay public; nhưng về mặt quản lý, các router trên Internet công cộng <strong>không định tuyến</strong> các dải IP private.</li>
                <li>Một mạng riêng <em>có thể</em> dùng IP public nội bộ nếu tổ chức xin được khối IP, nhưng khi kết nối Internet phổ thông thì thường dùng IP private kết hợp NAT.</li>
              </ul>
            </li>
            <li><strong>Quản lý tài nguyên IP:</strong> Toàn cầu có 3 RIR chính trong slide (<em>ARIN</em>, <em>RIPE</em>, <em>APNIC</em>). Tại Việt Nam là <strong>VNNIC</strong> (xin từ APNIC): <em>Tổ chức nộp hồ sơ → VNNIC xét duyệt → Thông báo đóng phí → Đóng phí → VNNIC xin cấp từ APNIC → Ra quyết định cấp IP</em>. Với <strong>SOHO</strong> (hộ gia đình/văn phòng nhỏ), ISP cấp 1 địa chỉ WAN IP động qua DHCP (hoặc tĩnh theo hợp đồng), còn mặt trong router SOHO giữ LAN IP (VD <code>192.168.1.1/24</code>).</li>
            <li><strong>3 phương án khả thi để một tổ chức ở Việt Nam kết nối Internet qua ISP:</strong> (1) Như một prefix của ISP được ISP export ra các AS backbone; (2) Như một AS độc lập kết nối BGP với ISP; (3) Như một mạng LAN độc lập (tự chủ admin) kết nối với backbone ISP bằng một router. <em>(Không thể tự nối thẳng vào Tier 1!).</em></li>
          </ul>
        `
      },
      {
        id: "c4-dhcp",
        title: "2. LAN, Cấp phát IP & Giao thức DHCP (6 bước, Chi tiết 4 gói tin & Rogue DHCP)",
        essence: "Yếu tố cốt lõi xác định mạng LAN là 'quản lý tài nguyên tập trung'. Giao thức DHCP tự động hóa cấp phát cấu hình mạng cho hàng nghìn máy trạm trên UDP cổng 67/68 — nhưng thiết kế nguyên thủy của DHCP hoàn toàn KHÔNG có cơ chế xác thực máy chủ, tạo ra lỗ hổng chết người cho tấn công Fake/Rogue DHCP!",
        relatedUids: ["Q-233", "Q-234", "Q-236", "Q-254", "Q-309", "Q-310"],
        relatedExtraUids: ["EXT-031"],
        html: `
          <ul>
            <li><strong>4 cách cấu hình IP trong LAN:</strong> Static IP (tĩnh), DHCP (động), DHCP kết hợp Static (chia vùng dải IP), và <strong>DHCP Reserved IP</strong> (cấp phát IP cố định gắn theo địa chỉ MAC của máy trạm).</li>
            <li><strong>Quy trình hoạt động 6 bước của DHCP:</strong>
              <ol>
                <li><strong>DHCPDISCOVER:</strong> Client broadcast tìm DHCP server trên mạng vật lý.</li>
                <li><strong>DHCPOFFER:</strong> (Các) DHCP server trả lời, đề xuất 1 IP (trường <code>YIADDR</code>) cùng Subnet Mask, Default Gateway, DNS Server, Lease Time.</li>
                <li><strong>DHCPREQUEST:</strong> Client chọn 1 Offer (nếu không có offer hợp lệ có thể dùng lại cấu hình cũ) và broadcast <code>DHCPREQUEST</code> để các server đều biết.</li>
                <li><strong>DHCPACK</strong> (hoặc <code>DHCPNAK</code>): Server được chọn xác nhận cấp phát chính thức.</li>
                <li><strong>Kiểm tra trùng lặp bằng ARP:</strong> Client phát ARP kiểm tra IP vừa nhận — nếu đã có máy dùng (trùng IP) thì gửi <strong><code>DHCPDECLINE</code></strong> và quay lại bước 1; nếu sạch thì áp dụng cấu hình và lưu <em>Lease time</em>.</li>
                <li><strong>DHCPRELEASE:</strong> Client gửi khi ngắt kết nối để trả lại IP cho server.</li>
              </ol>
            </li>
          </ul>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Gói tin DHCP</th><th>Src IP:Port → Dst IP:Port</th><th>OP</th><th>YIADDR / SIADDR</th><th>DHCP Options quan trọng</th></tr></thead>
              <tbody>
                <tr><td><strong>DHCPDISCOVER</strong></td><td><code>0.0.0.0:68</code> → <code>255.255.255.255:67</code></td><td><code>0x01</code> (Req)</td><td><code>0.0.0.0</code> / <code>0.0.0.0</code></td><td>Opt 53: Discover; Opt 55: Parameter Request List (Mask [1], Router [3], Domain [15], DNS [6])</td></tr>
                <tr><td><strong>DHCPOFFER</strong></td><td><code>Server:67</code> → <code>255.255.255.255:68</code></td><td><code>0x02</code> (Reply)</td><td><code>192.168.1.100</code> / <code>Server</code></td><td>Opt 53: Offer; Opt 1 (Mask), Opt 3 (Router/GW), Opt 6 (DNS), Opt 51 (Lease 86400s), Opt 54 (Server ID)</td></tr>
                <tr><td><strong>DHCPREQUEST</strong></td><td><code>0.0.0.0:68</code> → <code>255.255.255.255:67</code></td><td><code>0x01</code> (Req)</td><td><code>0.0.0.0</code> / <code>Server</code></td><td>Opt 53: Request; Opt 50 (Requested IP), Opt 54 (Selected DHCP Server)</td></tr>
                <tr><td><strong>DHCPACK</strong></td><td><code>Server:67</code> → <code>255.255.255.255:68</code></td><td><code>0x02</code> (Reply)</td><td><code>192.168.1.100</code> / <code>Server</code></td><td>Opt 53: ACK (5) hoặc NAK (6); đầy đủ Opt 1, 3, 51, 54, 6</td></tr>
              </tbody>
            </table>
          </div>
          <div class="warning-box">
            <div class="box-title">⚠️ Lỗ hổng bảo mật Rogue DHCP (Fake DHCP Server)</div>
            <p>DHCP được thiết kế <strong>không có bất kỳ cơ chế nào</strong> (không PKI, không IPsec, không blacklist) để trạm làm việc xác minh đâu là DHCP Server thật! Khi client broadcast <code>DHCPDISCOVER</code> (cũng chính là broadcast tầng 2), kẻ tấn công cắm Rogue DHCP Server vào LAN sẽ trả lời <code>DHCPOFFER</code> giả mạo chứa Gateway và DNS của kẻ tấn công để nghe lén toàn bộ lưu lượng (Man-in-the-Middle).</p>
          </div>
        `
      },
      {
        id: "c4-vlan-l3",
        title: "3. Virtual LAN (IEEE 802.1Q), Switching Layer 3 & Quy hoạch Default Gateway",
        essence: "Bản chất của VLAN là chia một mạng Switch vật lý thành nhiều Broadcast Zone logic tách biệt dù máy trạm nằm phân tán ở nhiều tầng/nhiều switch (nối qua đường Trunk). Vì giao thức ARP hoạt động bằng broadcast tầng 2, các máy ở VLAN khác nhau KHÔNG thấy được nhau ở tầng 2 mà bắt buộc phải giao tiếp qua tầng IP (Inter-VLAN bằng Router hoặc Layer 3 Switch).",
        relatedUids: ["Q-240", "Q-247", "Q-252", "Q-311"],
        relatedExtraUids: ["EXT-032", "EXT-033", "EXT-034", "EXT-040"],
        html: `
          <h4>A. Ba công nghệ VLAN &amp; Chuẩn IEEE 802.1Q</h4>
          <ul>
            <li><strong>Port-based (Untagged) VLAN:</strong> Mỗi cổng switch gán cố định vào duy nhất 1 VLAN.</li>
            <li><strong>Protocol-based VLAN:</strong> Admin cài bộ lọc theo trường <code>Type (2B)</code>, <code>LLC (3B)</code> hoặc <code>SNAP (5B)</code> trong Ethernet frame → <strong>1 cổng có thể tham gia nhiều VLAN</strong> cùng lúc (VD: lưu lượng IP vào VLAN Cam, lưu lượng IPX vào VLAN Xanh).</li>
            <li><strong>IEEE 802.1Q Tagged VLAN:</strong> Chuẩn hóa bằng cách chèn thêm <strong>thẻ 802.1Q dài 4 bytes</strong> sau Source MAC, đẩy kích thước Ethernet frame tối đa từ 1518 bytes lên <strong>1522 bytes</strong>:
              <div class="bit-bar">
                <span class="bit-seg">Dest MAC (6B)</span>
                <span class="bit-seg">Src MAC (6B)</span>
                <span class="bit-seg hi">TPID: 0x8100 (16b)</span>
                <span class="bit-seg hi2">User Priority 802.1p (3b)</span>
                <span class="bit-seg hi2">CFI (1b)</span>
                <span class="bit-seg hi">VID / VLAN ID (12b)</span>
                <span class="bit-seg">Type/Len (2B)</span>
                <span class="bit-seg">Data (42–1500B)</span>
                <span class="bit-seg">CRC (4B)</span>
              </div>
            </li>
            <li><strong>Quan hệ VLAN ↔ IP:</strong> Tầng IP (DHCP, gửi gói IP) không biết sự tồn tại của VLAN ở tầng 2. Vì <strong>ARP</strong> dùng broadcast nên bị chặn bởi ranh giới VLAN → liên lạc giữa 2 VLAN bắt buộc qua Router hoặc <strong>Layer 3 Switch</strong>.</li>
          </ul>

          <h4>B. Switching Layer 3, MPLS &amp; Mô hình mạng 3 tầng Cisco</h4>
          <ul>
            <li><strong>Tại sao mạng riêng lớn dùng Layer 3 Switch thay cho Router?</strong> IP Routing cổ điển có nhược điểm gói tin không mang netmask, phải chạy thuật toán vét cạn "try-all" + Longest Prefix Match tốn CPU và khó quản lý tài nguyên tập trung. Layer 3 Switch đưa tốc độ chuyển mạch phần cứng tầng 2 lên tầng 3 (chuẩn IETF tiêu biểu: <strong>MPLS tầng 2.5</strong>, ethertype <code>0x8847</code>). Tuy nhiên khi nối ra <em>Internet backbone / WAN</em> vẫn bắt buộc dùng Router!</li>
            <li><strong>Mô hình 3 tầng Cisco:</strong> <strong>Access Layer</strong> (cắm máy trạm, chia VLAN) → <strong>Distribution Layer</strong> (tổng hợp các Access switch, định tuyến &amp; áp chính sách) → <strong>Core Layer</strong> (xương sống tốc độ cao).</li>
          </ul>

          <h4>C. Quy hoạch Default Gateway &amp; ICMP Redirect</h4>
          <ul>
            <li>Khi LAN có từ 2 router trở lên (VD LAN 3 có <code>R2</code> sang mạng nội bộ khác và <code>R3</code> ra Internet): chọn router nằm trên hướng có <strong>lưu lượng chính lớn hơn</strong> (R3) làm Default Gateway cho toàn bộ máy trạm (có thể cấp đồng bộ qua DHCP).</li>
            <li><strong>Lưu ý câu hỏi hay sai:</strong> Internet gateway (nối ra Internet) <em>KHÔNG phải lúc nào cũng là First-Hop Router</em> khi trạm gửi gói tin ra Internet (nếu từ trạm còn phải qua router nội bộ R2/R3 trước khi tới R1!).</li>
            <li><strong>Cơ chế ICMP Redirect:</strong> Khi Host gửi gói qua Default GW (G1), nếu G1 phát hiện Next-Hop (G2) nằm <strong>cùng mạng LAN với Host</strong>, G1 vẫn forward gói sang G2 và gửi ngược <code>ICMP Redirect (New nexthop: IP_G2)</code> về Host để tối ưu đường đi (hoặc admin khai báo thêm gateway phụ vào bảng routing của Host).</li>
          </ul>
        `
      },
      {
        id: "c4-nat",
        title: "4. NAT, NAPT, Nested NAT & Port Forwarding (Trace đa tầng)",
        essence: "Basic NAT đổi 1-1 địa chỉ IP ở tầng 3 (tốn IP public), nên thực tế phổ biến là NAPT/PAT hoạt động ở cả tầng 3 & 4 — dùng bảng ánh xạ (Private IP : Port) ↔ (Public IP : Port) giúp hàng trăm máy trong LAN dùng chung 1 IP public. Vì NAT hoạt động độc lập theo từng tầng, các mạng lồng nhau (Nested NAT) thậm chí dùng TRÙNG dải 192.168.1.0/24 vẫn chạy thông suốt!",
        relatedUids: ["Q-237", "Q-238", "Q-239", "Q-248", "Q-253", "Q-255", "Q-256", "Q-257", "Q-258", "Q-259", "Q-300", "Q-313", "Q-314", "Q-315"],
        relatedExtraUids: ["EXT-035", "EXT-036"],
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Kỹ thuật</th><th>Tầng &amp; Cơ chế</th><th>Chiều hỗ trợ &amp; Ví dụ thực tế</th></tr></thead>
              <tbody>
                <tr><td><strong>Basic NAT (1-to-1)</strong></td><td>Tầng 3: chỉ đổi <code>IP nguồn ↔ IP public</code> (giữ nguyên IP đích).</td><td>Outbound; 1 IP public chỉ phục vụ 1 trạm private.</td></tr>
                <tr><td><strong>NAPT / PAT (1-to-Many)</strong></td><td>Tầng 3 &amp; 4: đổi đồng thời <code>(IP : Port)</code> theo bảng ánh xạ: VD <code>192.168.100.15:3456 ↔ 203.162.11.25:3457</code> và <code>.34:6543 ↔ .25:6542</code>.</td><td>Outbound; trên Linux cấu hình bằng: <code>iptables -t nat -A POSTROUTING -o eth1 -j MASQUERADE</code>.</td></tr>
                <tr><td><strong>Nested NAT</strong></td><td>Nhiều bộ NAT xếp nối tiếp: <code>LAN NAT → Office NAT → ISP NAT</code>. Hoàn toàn trong suốt với trạm cuối và <strong>không giới hạn số mức</strong>.</td><td>Thay IP nguồn lần lượt ở mỗi chặng đi ra: <code>[IP4→IPx] → [IP3→IPx] → [IP2→IPx] → [IP1→IPx]</code>.</td></tr>
                <tr><td><strong>Port Forwarding</strong></td><td>Ánh xạ tĩnh cấu hình sẵn trên Gateway: <code>203.162.11.25:80 → 192.168.100.3:801</code>.</td><td><strong>Inbound:</strong> Mở truy nhập từ Internet vào Web/Mail Server nằm trong mạng private! (Gói vào đổi <code>Dst</code>; gói trả lời đổi lại <code>Src</code>).</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>2 hạn chế lớn của NAT/NAPT:</strong> (1) <strong>Chỉ hỗ trợ Outbound</strong> (không cho Internet tự gọi vào nếu thiếu Port Forwarding); (2) <strong>Lỗi với ứng dụng nhúng IP/Port vào phần dữ liệu (payload)</strong> như <strong>FTP</strong>.</p>
          <div class="example-box">
            <div class="box-title">🌍 Bài toán Trace kinh điển: <code>ping 8.8.8.8</code> qua 3 lớp NAT (VirtualBox + Host + Gateway)</div>
            <p>Sơ đồ: <code>A (192.168.1.20)</code> &amp; <code>B (192.168.1.25)</code> — <code>R1 (trong: 192.168.1.1 / ngoài: 10.0.0.15)</code> — <code>Host (192.168.1.15)</code> — <code>Gateway (203.162.15.38)</code> — Internet — <code>Google (8.8.8.8)</code>:</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Vị trí bắt gói tin</th><th>Chiều đi: ICMP Echo Request (A → Google)</th><th>Chiều về: ICMP Echo Reply (Google → A)</th></tr></thead>
                <tbody>
                  <tr><td>Tại máy <strong>A</strong></td><td><code>Src: 192.168.1.20</code> | <code>Dst: 8.8.8.8</code></td><td><code>Src: 8.8.8.8</code> | <code>Dst: 192.168.1.20</code></td></tr>
                  <tr><td>Đi ra khỏi <strong>R1</strong> / Tới <strong>R1</strong> chiều về</td><td><code>Src: 10.0.0.15</code> | <code>Dst: 8.8.8.8</code></td><td><code>Src: 8.8.8.8</code> | <code>Dst: 10.0.0.15</code></td></tr>
                  <tr><td>Đi qua <strong>Host</strong></td><td><code>Src: 192.168.1.15</code> | <code>Dst: 8.8.8.8</code></td><td><code>Src: 8.8.8.8</code> | <code>Dst: 192.168.1.15</code></td></tr>
                  <tr><td>Tới <strong>Google</strong> / Tới <strong>Gateway</strong></td><td><code>Src: 203.162.15.38</code> | <code>Dst: 8.8.8.8</code></td><td><code>Src: 8.8.8.8</code> | <code>Dst: 203.162.15.38</code></td></tr>
                </tbody>
              </table>
            </div>
            <ul>
              <li><strong>Trùng dải <code>192.168.1.0/24</code> giữa A và Host có sai không?</strong> <strong>KHÔNG!</strong> Hệ thống vẫn chạy bình thường vì NAT trên R1 cô lập hoàn toàn 2 mạng này. Khi A gửi broadcast <code>192.168.1.255</code>, chỉ <strong>B và R1</strong> nhận được (Host ở ngoài R1 không nhận được).</li>
              <li><strong>A và B cùng ping 8.8.8.8:</strong> Cả 2 đều bị NAT thành chung IP nguồn <code>203.162.15.38</code> đi cùng một đường ra Google → Google <strong>không thể phân biệt</strong> gói nào của A, gói nào của B dựa vào IP nguồn/đích hay đường đi!</li>
            </ul>
          </div>
        `
      },
      {
        id: "c4-vpn-models",
        title: "5. Mô hình VPN (CIA, Host-to-Net, Net-to-Net) & Phân tích gói IP Tunneling",
        essence: "VPN sử dụng hạ tầng Internet công cộng làm 'đường hầm ảo' (IP Tunneling) để kết nối người dùng từ xa hoặc các văn phòng chi nhánh thành một mạng riêng thống nhất, bắt buộc thỏa mãn 3 tiêu chí CIA: Confidentiality (Mã hóa bảo mật), Integrity (Toàn vẹn) và Authentication (Xác thực).",
        relatedUids: ["Q-231", "Q-246", "Q-249", "Q-250", "Q-251", "Q-261", "Q-269", "Q-316", "Q-317"],
        relatedExtraUids: ["EXT-038", "EXT-039"],
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Tiêu chí</th><th>Host-to-Net VPN (Remote Access — VD: OpenVPN)</th><th>Net-to-Net VPN (Site-to-Site)</th></tr></thead>
              <tbody>
                <tr><td>Đối tượng</td><td>Cá nhân đi công tác kết nối từ xa vào mạng nội bộ công ty.</td><td>Kết nối cố định giữa 2 hoặc nhiều mạng văn phòng/chi nhánh qua 2 Gateway.</td></tr>
                <tr><td>Cơ chế hoạt động</td><td>Phải đăng nhập/xác thực → được cấp thêm 1 <strong>VPN IP nội bộ</strong> (VD <code>192.168.1.20</code> hoặc <code>10.8.0.x</code>). Trên Gateway sinh ra một <strong>Virtual Client</strong> đại diện cho máy từ xa.</td><td>Cài <strong>VPN agent</strong> trên cả 2 Gateway, cấu hình bảng định tuyến trỏ mạng đối diện đi vào cổng hầm ảo (<code>tun0</code>). Người dùng 2 đầu gọi thẳng IP private của nhau, <em>không cần đăng nhập</em>.</td></tr>
                <tr><td>Luồng đóng gói (Encapsulation)</td><td>Gói gốc <code>[VPN_IP → Server_IP]</code> được mã hóa &amp; bọc trong gói ngoài <code>[Client_WAN → Gateway_WAN]</code>.</td><td>Gói gốc <code>[Host1_Priv → Host2_Priv]</code> được mã hóa &amp; bọc trong gói ngoài <code>[GW1_WAN → GW2_WAN]</code>.</td></tr>
              </tbody>
            </table>
          </div>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: 3 tình huống kinh điển về VPN IP-in-IP hay gặp trong đề thi</div>
            <ol>
              <li><strong>Nhân viên ngồi sân bay chat qua VPN (Câu #c3a215 / #5f39fb):</strong> WiFi sân bay cấp IP <code>10.1.2.123</code> (GW <code>10.0.0.1</code>). Cô bật Host-to-Net VPN về công ty X nhận IP <code>192.168.1.20</code>. Khi chat với đồng nghiệp cũng đang VPN về công ty, đồng nghiệp thấy <strong>địa chỉ IP nằm cùng mạng <code>192.168.1.x</code> với mình</strong> — hoàn toàn KHÔNG thấy IP sân bay <code>10.1.2.123</code>!</li>
              <li><strong>Hacker nghe lén trên đường truyền Net-to-Net (Câu #34469b):</strong> Office #1 (<code>192.168.1.0/24</code>, GW R1 public <code>203.162.0.11</code>) nối VPN tới Office #2 (<code>10.10.1.0/24</code>, GW R2 public <code>210.126.15.34</code>).
                <ul>
                  <li><em>Lưu ý quy hoạch IP nội bộ:</em> 2 văn phòng phải dùng dải IP private <strong>không trùng nhau</strong> (R1: <code>192.168.1.1/24</code>, R2: <code>10.10.1.1/24</code> hoặc <code>/16</code>).</li>
                  <li><em>A (<code>192.168.1.20</code>) nhận dữ liệu từ C (<code>10.10.1.25</code>):</em> A thấy gói gốc <code>Src: 10.10.1.25 → Dst: 192.168.1.20</code>.</li>
                  <li><em>Hacker nghe lén giữa R1 và R2 khi A gửi cho C:</em> Chỉ thấy gói vỏ ngoài <code>Src: 203.162.0.11 → Dst: 210.126.15.34</code>!</li>
                  <li><em>Chia sẻ thư mục/máy in LAN (dùng broadcast tầng 2):</em> C và D ở Office #2 <strong>KHÔNG thể</strong> truy cập tài nguyên broadcast LAN của A và B qua đường hầm IP tầng 3!</li>
                  <li><em>Máy X trên Internet VPN Host-to-Net vào Office #1 rồi kết nối tới C tại Office #2:</em> X nhận IP <code>192.168.1.x</code>, gói tin đi <strong>vòng qua R1 rồi qua R2</strong>, tạo thành <strong>gói tin IP 3 lớp</strong> (IP gốc lồng trong tunnel X–R1, rồi lồng tiếp trong tunnel R1–R2)!</li>
                </ul>
              </li>
              <li><strong>Kết quả <code>tracepath</code> qua Net-to-Net VPN:</strong> Khi chạy <code>tracepath</code> sang đầu bên kia, gói chỉ qua đúng 3 hop (<code>GW1 → đầu kia tun0 → Máy đích</code>), ẩn hoàn toàn toàn bộ các router Internet trung gian.</li>
            </ol>
          </div>
        `
      },
      {
        id: "c4-vpn-arch",
        title: "6. Bảo mật Tunnel & Kiến trúc Customer vs. Provider Provisioned VPN (PPVPN)",
        essence: "Kỹ thuật đóng gói IP-in-IP thuần túy chỉ tạo 'vỏ bọc định tuyến' chứ TỰ NÓ KHÔNG bảo mật dữ liệu! Để đảm bảo an toàn khi đi qua Internet, đường hầm IP-in-IP phải kết hợp mã hóa (SSL/TLS, IPsec) và HMAC. Về mặt triển khai, VPN chia làm 2 trường phái quản trị: Khách hàng tự dựng (Customer Provisioned) hoặc Nhà mạng dựng sẵn trên backbone (Provider Provisioned).",
        relatedUids: ["Q-232", "Q-241", "Q-242", "Q-322"],
        relatedExtraUids: ["EXT-037"],
        html: `
          <ul>
            <li><strong>Bảo mật cho IP-in-IP Tunneling:</strong> Thêm một header IP mới bọc ngoài gói gốc để dẫn hướng qua Internet, đồng thời kết hợp <strong>mã hóa SSL/TLS (hoặc IPsec) và giao thức HMAC</strong> để đảm bảo bí mật, toàn vẹn và xác thực.</li>
            <li><strong>So sánh 2 mô hình triển khai VPN (Slides 40–41):</strong>
              <div class="table-wrap">
                <table>
                  <thead><tr><th>Mô hình</th><th>Đặc điểm quản trị</th><th>Các công nghệ tiêu biểu</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Customer Provisioned VPN</strong></td><td><strong>Khách hàng tự quản lý</strong>, cấu hình và duy trì kết nối VPN trên các thiết bị biên của mình xuyên qua Internet.</td><td>Site-to-Site: <code>IPsec, GRE, IP-in-IP</code>.<br>Remote Access (Voluntary Tunnel): <code>PPTP, L2TPv2/v3, IPsec, SSL/TLS</code>.</td></tr>
                    <tr><td><strong>Provider Provisioned VPN (PPVPN)</strong></td><td><strong>Nhà cung cấp dịch vụ (ISP)</strong> thiết lập, quản lý và bán dịch vụ VPN ngay trên VPN backbone của nhà mạng.</td><td>Remote Access (Compulsory): <code>L2F, PPTP, L2TP</code>.<br>Site-to-Site: <strong>L1VPN</strong> (GMPLS), <strong>L2VPN</strong> (VPWS, VPLS, IPLS, Q-in-Q, AToM), <strong>L3VPN</strong> (<strong>BGP/MPLS</strong>, VR GRE/IPsec/IP-in-IP).</td></tr>
                  </tbody>
                </table>
              </div>
            </li>
            <li><strong>4 thành phần thiết bị chuẩn trong kiến trúc PPVPN:</strong> <strong><code>C</code></strong> (Customer device — thiết bị bên trong mạng khách hàng) → <strong><code>CE</code></strong> (Customer Edge — thiết bị biên phía khách hàng) → <strong><code>PE</code></strong> (Provider Edge — thiết bị biên phía nhà cung cấp) → <strong><code>P</code></strong> (Provider core — router lõi trong VPN backbone của nhà mạng).</li>
          </ul>
        `
      }
    ]
  },

  // =========================================================================
  // CHƯƠNG 5
  // =========================================================================
  {
    id: 5,
    code: "Chương 5",
    title: "Kết nối Dịch vụ Mạng riêng với Internet & An toàn mạng",
    subtitle: "DNS (Records A/PTR/CNAME/MX/NS/SOA, Forward & Delegation), Email (MUA/MTA, SMTP/POP3/IMAP), FTP (Active/Passive vs NAT), Phân vùng 4 màu (Green/Orange/Blue/Red), Firewall & IDS/IPS",
    sourcePdf: "IT5651 handout_Chương 5_Kết nối dịch vụ mạng riêng & Internet.pdf",
    sections: [
      {
        id: "c5-dns",
        title: "1. Dịch vụ IP cơ bản & Hệ thống tên miền DNS (Records, SOA, Forward & Delegation)",
        essence: "Mỗi dịch vụ mạng gắn với giao thức tầng Giao vận (TCP hoặc UDP) phù hợp: DNS dùng UDP (nhanh cho truy vấn ngắn), Web/Mail/Telnet/FTP dùng TCP (tin cậy), VoIP dùng UDP (ưu tiên thời gian thực). Riêng DNS tổ chức thành cây phân cấp toàn cầu (ICANN → TLD → Zone) và phối hợp Private DNS với Internet qua hai cơ chế ngược chiều nhau: Forward (hỏi ra ngoài) và Delegation (ủy quyền từ ngoài vào).",
        relatedUids: ["Q-323", "Q-324", "Q-325", "Q-327", "Q-330", "Q-333", "Q-335"],
        relatedExtraUids: ["EXT-041"],
        html: `
          <ul>
            <li><strong>Bảng dịch vụ &amp; Tầng Giao vận (Slide 3):</strong> DNS → <strong>UDP</strong> (cổng 53); SMTP (Email), Telnet, HTTP, FTP → <strong>TCP</strong>; Streaming → TCP hoặc UDP; Internet Telephony (VoIP) → thường <strong>UDP</strong>.</li>
            <li><strong>Kiến trúc cây DNS &amp; Quản lý:</strong> Quốc tế do <strong>ICANN</strong>, Việt Nam do <strong>VNNIC</strong>. Cây bắt đầu từ <em>Root</em>, chia thành các <em>Zone of Authority</em>.</li>
          </ul>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Bản ghi (RR)</th><th>Chức năng &amp; Ý nghĩa trong bài thi</th></tr></thead>
              <tbody>
                <tr><td><strong><code>A</code> / <code>AAAA</code></strong></td><td>Ánh xạ từ tên miền (domain) sang địa chỉ IPv4 (<code>A</code>) hoặc IPv6 (<code>AAAA</code>).</td></tr>
                <tr><td><strong><code>PTR</code></strong></td><td>Gắn với chức năng <strong>Reverse DNS</strong> (phân giải ngược từ IP sang tên miền).</td></tr>
                <tr><td><strong><code>CNAME</code></strong></td><td>Khai báo <strong>domain alias</strong> (bí danh tên miền trỏ tới tên miền chính).</td></tr>
                <tr><td><strong><code>MX</code></strong></td><td>Xác định <strong>máy chủ dịch vụ Mail</strong> (Mail Exchange) cho tên miền.</td></tr>
                <tr><td><strong><code>NS</code></strong></td><td>Chỉ định Name Server có thẩm quyền; đây là bản ghi cần đăng ký tại <strong>TLD Name Server</strong> để ủy quyền zone (Delegation).</td></tr>
                <tr><td><strong><code>SOA</code></strong></td><td>Start of Authority — quản lý đồng bộ vùng giữa Primary &amp; Secondary DNS. Trường <strong><code>Refresh</code></strong> báo cho Secondary DNS thời điểm cần kết nối cập nhật dữ liệu từ Primary DNS! (Còn <code>Serial</code> là số phiên bản, <code>Retry</code> là thời gian thử lại khi lỗi, <code>Expiry</code> là thời hạn hết hiệu lực).</td></tr>
              </tbody>
            </table>
          </div>
          <ul>
            <li><strong>Kết nối Private DNS ↔ Internet DNS:</strong>
              <ul>
                <li><strong>Forward:</strong> Private DNS chuyển tiếp các truy vấn tên miền Internet mà mình không quản lý lên DNS server cấp trên.</li>
                <li><strong>Delegation:</strong> DNS cấp trên ủy quyền xử lý zone nội bộ về cho Private DNS server (bắt buộc phải có cơ chế xác thực giữa Private DNS với DNS cấp trên trực tiếp).</li>
              </ul>
            </li>
            <li><strong>Cấm máy trạm dùng Public DNS (VD <code>8.8.8.8</code>), ép dùng DNS nội bộ:</strong> Chỉ cấu hình DHCP là chưa đủ (vì user tự đổi tay được!). Phải kết hợp: <strong>Firewall cấm cổng Outbound 53</strong> cho vùng máy trạm + <strong>xử lý cấu hình liên quan DNS tại các switch vùng máy trạm</strong>.</li>
          </ul>
        `
      },
      {
        id: "c5-email",
        title: "2. Dịch vụ Thư điện tử (Email: MUA, MTA, SMTP, POP3/IMAP & Bảo mật)",
        essence: "Khác với truyền tin thời gian thực, Email hoạt động giống hệ thống bưu chính 'lưu và chờ lấy': thư KHÔNG bao giờ đẩy thẳng từ người gửi tới máy người nhận, mà dừng lại tại Mailbox trên Mail Server (MTA) địa phương của người nhận để người nhận chủ động kéo về bằng POP3/IMAP.",
        relatedUids: ["Q-326", "Q-328", "Q-329", "Q-331", "Q-336"],
        relatedExtraUids: ["EXT-049"],
        html: `
          <ul>
            <li><strong>Kiến trúc Email (Slide 7):</strong>
              <ul>
                <li><strong>MUA (Mail User Agent):</strong> Ứng dụng phía người dùng (Outlook, Thunderbird, Webmail) để soạn/gửi và tải thư về đọc.</li>
                <li><strong>MTA (Mail Transfer Agent / Mail Server):</strong> Chứa <em>Message Queue</em> (hàng đợi gửi đi) và <em>Mailbox</em> (hộp thư đến).</li>
              </ul>
            </li>
            <li><strong>Vai trò chính xác của các giao thức:</strong>
              <ul>
                <li><strong>SMTP (TCP cổng 25):</strong> Dùng để đẩy thư từ MUA gửi lên MTA nguồn, và dùng để <strong>vừa gửi vừa nhận chuyển tiếp email giữa các Mail Server (MTA)</strong>.</li>
                <li><strong>POP3 và IMAP:</strong> Hai giao thức liên lạc giữa <strong>Email Client (MUA) và Email Server (MTA)</strong> để người nhận chủ động lấy thư từ Mailbox về đọc.</li>
              </ul>
            </li>
          </ul>
          <div class="warning-box">
            <div class="box-title">⚠️ 3 câu bẫy về Email cực hay ra thi cuối kỳ!</div>
            <ol>
              <li><strong>Dùng Gmail cho tên miền riêng (VD <code>user@soict.hust.edu.vn</code>):</strong> Có phải ủy quyền quản trị domain cho Google không? → <strong>SAI!</strong> Tổ chức vẫn giữ quyền quản trị DNS domain, chỉ cần khai báo bản ghi <strong>MX</strong> trỏ về máy chủ mail của Google.</li>
              <li><strong>Chặn cổng 25 có chặn được người dùng vào Gmail không?</strong> → <strong>SAI!</strong> Cổng 25 chỉ là SMTP giữa các Mail Server; người dùng truy cập Gmail qua trình duyệt (HTTP/HTTPS cổng 80/443) hoặc app mail qua cổng bảo mật SMTPS/IMAPS.</li>
              <li><strong>Đọc email có đính kèm tập tin chứa mã độc nhưng CHƯA mở tập tin đính kèm:</strong> Máy tính có còn an toàn không? → <strong>An toàn</strong> (tập tin đính kèm chưa được kích hoạt thực thi).</li>
            </ol>
          </div>
        `
      },
      {
        id: "c5-ftp",
        title: "3. Dịch vụ FTP (Out-of-band, Active vs. Passive Mode & Xung đột NAT)",
        essence: "FTP tách biệt hoàn toàn kênh điều khiển (TCP port 21) và kênh dữ liệu (TCP port 20) — gọi là điều khiển Out-of-band — đồng thời lại truyền địa chỉ IP và số cổng ngay trong nội dung gói tin tầng ứng dụng! Chính cơ chế nhúng IP/Port vào payload này khiến FTP xung đột trực diện với NAT/NAPT Gateway.",
        relatedUids: ["Q-332", "Q-334"],
        relatedExtraUids: ["EXT-048"],
        html: `
          <ul>
            <li><strong>Đặc điểm chung:</strong> Mô hình Client–Server, chạy trên <strong>TCP</strong> với 2 cổng: <strong>Port 21 (Control Connection)</strong> truyền lệnh/đăng nhập (hỗ trợ tài khoản công khai <code>anonymous</code>) và <strong>Port 20 (Data Connection)</strong> truyền dữ liệu tệp.</li>
            <li><strong>Tại sao user sau NAT Gateway gặp lỗi khi dùng FTP trên Internet?</strong>
              <div class="table-wrap">
                <table>
                  <thead><tr><th>Chế độ FTP</th><th>Áp dụng cho</th><th>Cơ chế kết nối Data &amp; Lý do lỗi qua NAT</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Active Mode</strong></td><td>Client nằm trên <strong>Internet Public</strong> (có IP public).</td><td>Client mở kết nối Control tới port 21 của Server, rồi gửi IP+Port của mình qua lệnh <code>PORT</code>. Sau đó <strong>Server chủ động kết nối ngược về Client</strong> → <strong>THẤT BẠI</strong> nếu Client nằm sau NAT trong private network (vì NAT chặn chiều Inbound!).</td></tr>
                    <tr><td><strong>Passive Mode (PASV)</strong></td><td>Client nằm trong <strong>Private Network</strong> (sau NAT).</td><td>Client gửi lệnh <code>PASV</code>; Server mở 1 cổng ngẫu nhiên và gửi IP+Port của Server trong gói tin FTP tầng ứng dụng để Client chủ động kết nối tới. Nếu không dùng chế độ hỗ trợ hoặc Server cũng sau NAT (chứa IP private trong payload FTP tầng ứng dụng mà NAT không sửa được) → lỗi kết nối!</td></tr>
                  </tbody>
                </table>
              </div>
            </li>
          </ul>
        `
      },
      {
        id: "c5-firewall",
        title: "4. Phân vùng an toàn 4 màu, 4 Loại Tường lửa & Ma trận 16 luật Firewall",
        essence: "Bảo mật mạng nội bộ dựa trên 3 lớp: Quy hoạch vùng an toàn → Tường lửa (Firewall) → IDS/IPS. Mô hình 4 vùng màu gom thiết bị theo mức độ tin cậy để áp dụng luật biên nhất quán: Green (tin cậy cao nhất) luôn mở mọi hướng; Red (không tin cậy) mặc định đóng hoàn toàn; Orange (DMZ) chỉ mở ra Red và đóng vào Green; Blue (WiFi) đóng hoàn toàn để chống rủi ro kết nối vô tuyến!",
        relatedUids: ["Q-337", "Q-338", "Q-339", "Q-340", "Q-341", "Q-342", "Q-343", "Q-344", "Q-345"],
        relatedExtraUids: ["EXT-042", "EXT-043", "EXT-044", "EXT-050"],
        html: `
          <h4>A. 4 Vùng màu an toàn &amp; Ma trận đầy đủ 16 chiều Firewall (Slides 11 &amp; 14)</h4>
          <ul>
            <li><span class="badge-green">Green (Intranet)</span>: Trạm làm việc có dây nội bộ (Local users) — tin cậy cao nhất.</li>
            <li><span class="badge-orange">Orange (DMZ)</span>: Vùng trung lập nằm giữa vùng tin cậy và vùng không tin cậy, nơi đặt Public Servers (Web, Mail, Public DNS).</li>
            <li><span class="badge-blue">Blue (WiFi)</span>: Vùng người dùng không dây — mức tin cậy thấp do không kiểm soát được kết nối vật lý.</li>
            <li><span class="badge-red">Red (Public/Internet)</span>: Internet Users &amp; Remote Users — hoàn toàn không tin cậy.</li>
          </ul>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Từ Vùng ↓ \ Đến →</th><th>Firewall</th><th><span class="badge-red">Red</span></th><th><span class="badge-orange">Orange (DMZ)</span></th><th><span class="badge-blue">Blue (WiFi)</span></th><th><span class="badge-green">Green (Intranet)</span></th></tr></thead>
              <tbody>
                <tr><td><span class="badge-red"><strong>Red</strong></span></td><td>Closed (External access)</td><td>—</td><td>Closed (<strong>Port forwarding</strong>)</td><td>Closed (Port fwd / VPN)</td><td>Closed (Port fwd / VPN)</td></tr>
                <tr><td><span class="badge-orange"><strong>Orange (DMZ)</strong></span></td><td>Closed (<strong>No DNS/DHCP</strong>)</td><td><strong>OPEN</strong></td><td>—</td><td>Closed (<em>DMZ pinholes</em>)</td><td>Closed (<em>DMZ pinholes</em>)</td></tr>
                <tr><td><span class="badge-blue"><strong>Blue (WiFi)</strong></span></td><td>Closed (no access)</td><td>Closed (no access)</td><td>Closed (no access)*</td><td>—</td><td>Closed (<em>DMZ pinholes / VPN</em>)</td></tr>
                <tr><td><span class="badge-green"><strong>Green (Intranet)</strong></span></td><td><strong>OPEN</strong></td><td><strong>OPEN</strong> (NAT)</td><td><strong>OPEN</strong></td><td><strong>OPEN</strong></td><td>—</td></tr>
              </tbody>
            </table>
          </div>
          <p class="muted">*Lưu ý đề thi: Trong slide gốc, <code>Blue → Orange</code> ghi "Closed, no access for Blue", tuy nhiên một số câu trắc nghiệm trên MOOC từng đánh dấu <code>blue =&gt; orange: Open</code> tùy kịch bản cho WiFi truy cập server DMZ — hãy đọc kỹ đề bài cụ thể!</p>

          <h4>B. 4 Loại Tường lửa &amp; So sánh độ an toàn</h4>
          <ol>
            <li><strong>Packet Filtering Gateway (Tầng Network L3/L4):</strong> Phổ biến, nhanh nhất vì chỉ lọc header (IP, protocol, port), không đọc payload → <strong>cung cấp khả năng an toàn KÉM hơn</strong> Proxy Firewall, dễ bị lạm dụng giao thức và quét cổng.</li>
            <li><strong>Stateful Inspection Firewall:</strong> Theo dõi trạng thái/ngữ cảnh luồng kết nối (tần suất gói, kết nối hàng loạt port) → chống hiệu quả <strong>quét cổng (port scan)</strong>.</li>
            <li><strong>Application-level Gateway (Guard / Proxy Firewall — Tầng 7):</strong> Đứng giữa đọc sâu toàn bộ gói tin tầng ứng dụng rồi tái tạo gói mới gửi đi → <strong>an toàn cao nhất</strong> (VD: Great Firewall of China).</li>
            <li><strong>Personal Firewall:</strong> Phần mềm chạy trực tiếp trên từng máy trạm.</li>
          </ol>
        `
      },
      {
        id: "c5-ids-ips",
        title: "5. Hệ thống Phát hiện & Chống Xâm nhập (IDS / IPS) & Chẩn đoán sự cố mạng",
        essence: "Tường lửa không chặn được các tấn công ẩn bên trong cổng/giao thức hợp lệ (như SQL Injection qua port 80) hay mối đe dọa từ bên trong Green/Blue. IDS đóng vai trò 'hệ thống báo khói' (giám sát & cảnh báo bị động), còn IPS bổ sung khả năng 'phun nước dập lửa' (chủ động chặn/cô lập luồng độc hại).",
        relatedUids: ["Q-244"],
        relatedExtraUids: ["EXT-045", "EXT-046", "EXT-047"],
        html: `
          <ul>
            <li><strong>Kiến trúc 5 thành phần của IDS:</strong> (1) <em>Sensors (Data gathering)</em> thu thập dữ liệu thô tạo Events → (2) <em>Detector (ID Engine)</em> đối chiếu sinh Alarms → (3) <em>Response Component</em> cảnh báo (IDS) hoặc chặn ngay (IPS) → (4) <em>Knowledge Base</em> chứa luật/tri thức → (5) <em>Configuration</em> điều chỉnh theo trạng thái hệ thống.</li>
            <li><strong>5 tiêu chí phân loại IDS:</strong> Nguồn thông tin (Host/Network/App Logs/Wireless/Sensor Alerts), Chiến lược phân tích (Anomaly vs Misuse), Thời gian (Real-time vs Off-line), Kiến trúc (Tập trung vs Phân tán), Phản ứng (Active/IPS vs Passive/IDS).</li>
            <li><strong>2 cơ chế phát hiện xâm nhập:</strong>
              <ul>
                <li><strong>Signature-based (Misuse Detection — VD: Snort):</strong> Khớp header hoặc payload theo luật khai báo sẵn. <em>3 ví dụ Snort trong Slide 18:</em>
                  <pre><code>alert tcp $EXTERNAL_NET any -&gt; $HOME_NET 22 (msg:"incoming SSH connection!"; flags:S; sid:10000;)
alert tcp $HOME_NET any -&gt; $EXTERNAL_NET 80 (msg:"terrorism contact!"; content:"terrorism"; nocase; sid:10003;)
alert tcp $EXTERNAL_NET any -&gt; $HOME_NET $SSH_PORTS (msg:"...ssh CRC32 overflow"; flow:to_server,established; content:"|00 00...|"; cve,2001-0144; sid:1325;)</code></pre>
                  <em>Ưu:</em> Chính xác cao. <em>Nhược:</em> Chỉ phát hiện được tấn công đã biết dấu hiệu cố định từ trước.</li>
                <li><strong>Anomaly-based (Phát hiện bất thường):</strong> Xây dựng mô hình thống kê hành vi bình thường trên 3 chỉ số (<strong><code>DISK I/O</code></strong>, <strong><code>CPU</code></strong>, <strong><code>NET I/O</code></strong>) để phát hiện độ lệch bất thường → bắt được tấn công mới (Zero-day) nhưng dễ có cảnh báo giả.</li>
              </ul>
            </li>
          </ul>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Chẩn đoán sự cố quán Cafe WiFi bằng lệnh <code>ping</code> (Câu #8a52c6)</div>
            <p>Laptop kết nối WiFi quán cafe, mở trình duyệt <code>www.hust.edu.vn</code> không được nhưng chạy <code>ping www.hust.edu.vn</code> lại thấy <code>Pinging hust.edu.vn [202.191.57.199]... Reply time=2ms TTL=60</code>.</p>
            <p><strong>Suy luận chuẩn xác:</strong> (1) WiFi kết nối thành công; (2) <strong>DNS hoạt động tốt</strong> (đã phân giải ra 202.191.57.199); (3) Đường truyền tầng IP từ client tới máy chủ web thông suốt → nguyên nhân là <strong>dịch vụ trang web đang không hoạt động</strong> (hoặc bị chặn cổng Web).</p>
          </div>
        `
      }
    ]
  }
);

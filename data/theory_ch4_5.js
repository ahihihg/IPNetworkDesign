window.THEORY_CHAPTERS = window.THEORY_CHAPTERS || [];

window.THEORY_CHAPTERS.push(
  // =========================================================================
  // CHƯƠNG 4
  // =========================================================================
  {
    id: 4,
    code: "Chương 4",
    title: "Mạng riêng (Private Network) & Mạng riêng ảo (VPN)",
    subtitle: "Private IP, DHCP 6 bước, VLAN 802.1Q, Switching L3, Default Gateway & ICMP Redirect, NAT/NAPT/Nested NAT/Port Forwarding & VPN (Host-to-Net, Net-to-Net, PPVPN)",
    sourcePdf: "IT5651 handout_Chương 4_Mạng riêng & mạng riêng ảo (VPN).pdf",
    sections: [
      {
        id: "c4-private-dhcp",
        title: "1. Bản chất Mạng riêng (Private Network) & Giao thức DHCP",
        essence: "Mạng riêng phục vụ hoạt động nghiệp vụ của một tổ chức, dùng không gian IP riêng (không định tuyến trên Internet public) và có hàng rào bảo vệ tại biên (Gateway, Firewall, DMZ, NAT, VPN). Yếu tố cốt lõi của mạng LAN là quản lý tài nguyên tập trung — trong đó DHCP tự động hóa cấp phát IP nhưng lại hoàn toàn không có cơ chế xác thực máy chủ!",
        html: `
          <ul>
            <li><strong>3 dải địa chỉ Private IPv4 (RFC 1918):</strong> <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code> (172.16–31.x.x), <code>192.168.0.0/16</code>. Về kỹ thuật, router không phân biệt IP private/public, nhưng về mặt quản lý thì các router Internet công cộng không định tuyến các dải này.</li>
            <li><strong>Cách tổ chức tại Việt Nam kết nối Internet qua ISP:</strong> (1) Như một prefix của ISP được ISP export ra BGP; (2) Như một AS độc lập kết nối BGP với ISP; (3) Như một mạng LAN tự chủ nối vào backbone ISP qua một router (không thể tự đấu trực tiếp vào Tier 1!).</li>
            <li><strong>Cấu hình IP máy trạm:</strong> Static IP, DHCP động, kết hợp phân dải Static + DHCP, hoặc <strong>DHCP Reserved IP</strong> (cấp IP cố định ánh xạ theo địa chỉ MAC).</li>
          </ul>
          <h4>Quy trình 6 bước của DHCP (UDP Client port 68 ↔ Server port 67)</h4>
          <ol>
            <li><strong>DHCPDISCOVER</strong> (<code>0.0.0.0:68 → 255.255.255.255:67</code>): Client broadcast tìm DHCP server, kèm <code>Opt 55</code> liệt kê thông số cần xin (Subnet mask, Router, DNS).</li>
            <li><strong>DHCPOFFER</strong> (<code>Server:67 → 255.255.255.255:68</code>): Server đề xuất IP trong trường <code>YIADDR</code> kèm Gateway (Opt 3), Subnet Mask (Opt 1), DNS (Opt 6), Lease Time (Opt 51).</li>
            <li><strong>DHCPREQUEST</strong> (<code>0.0.0.0:68 → 255.255.255.255:67</code>): Client chọn 1 offer và broadcast xác nhận (<code>Opt 50</code>: IP xin, <code>Opt 54</code>: Server được chọn) để các server khác biết và thu hồi offer của mình.</li>
            <li><strong>DHCPACK</strong> (hoặc <code>DHCPNAK</code>): Server chốt cấp phát chính thức.</li>
            <li><strong>ARP Verify (Chống trùng IP):</strong> Client tự phát ARP kiểm tra xem có máy nào đang dùng IP đó không; nếu trùng → gửi <strong><code>DHCPDECLINE</code></strong> và xin lại từ đầu; nếu sạch → áp dụng cấu hình và ghi nhận Lease Time.</li>
            <li><strong>DHCPRELEASE:</strong> Client gửi khi ngắt mạng để trả lại IP vào kho cấp phát.</li>
          </ol>
          <div class="warning-box">
            <div class="box-title">⚠️ Lỗ hổng bảo mật kinh điển của DHCP: Fake / Rogue DHCP Server</div>
            <p>Giao thức DHCP được thiết kế <strong>không tính đến việc chống giả mạo máy chủ</strong> (không dùng PKI, không dùng IPsec, không có blacklist). Nếu kẻ tấn công cắm một thiết bị phát DHCP giả trong LAN và trả lời <code>DHCPOFFER</code> nhanh hơn server thật, nó có thể gán Default Gateway và DNS giả cho nạn nhân để thực hiện tấn công nghe lén (Man-in-the-Middle)!</p>
          </div>
        `
      },
      {
        id: "c4-vlan-l3",
        title: "2. VLAN (IEEE 802.1Q), Switching Layer 3 & Quy hoạch Default Gateway / ICMP Redirect",
        essence: "VLAN sinh ra để chia tách một mạng Switch vật lý thành nhiều miền quảng bá (Broadcast Zone) logic theo phòng ban/mức độ bảo mật dù thiết bị nằm rải rác nhiều tầng/nhiều switch. Vì ARP hoạt động bằng broadcast tầng 2, các máy khác VLAN KHÔNG thể thấy nhau trực tiếp mà bắt buộc phải qua Router hoặc Layer 3 Switch.",
        html: `
          <h4>Ba công nghệ triển khai VLAN</h4>
          <ul>
            <li><strong>Port-based (Untagged) VLAN:</strong> Gán cứng mỗi cổng Switch thuộc duy nhất 1 VLAN.</li>
            <li><strong>Protocol-based VLAN:</strong> 1 cổng có thể tham gia nhiều VLAN, phân loại bằng bộ lọc trường <code>Type (2B) / LLC (3B) / SNAP (5B)</code> (VD: gói IP vào VLAN Cam, gói IPX vào VLAN Xanh).</li>
            <li><strong>IEEE 802.1Q Tagged VLAN (Phổ biến nhất trên đường Trunk giữa các Switch):</strong> Chèn thẻ <strong>802.1Q dài 4 bytes</strong> ngay sau Source MAC, nâng kích thước khung Ethernet tối đa từ 1518 bytes lên <strong>1522 bytes</strong>:
              <div class="bit-bar">
                <span class="bit-seg">Dest MAC (6B)</span>
                <span class="bit-seg">Src MAC (6B)</span>
                <span class="bit-seg hi">TPID: 0x8100 (16b)</span>
                <span class="bit-seg hi2">802.1p Pri (3b)</span>
                <span class="bit-seg hi2">CFI (1b)</span>
                <span class="bit-seg hi">VID (12b)</span>
                <span class="bit-seg">Type/Len (2B)</span>
                <span class="bit-seg">Data (42–1500B)</span>
                <span class="bit-seg">CRC (4B)</span>
              </div>
            </li>
          </ul>
          <p><strong>Switching Layer 3 & Mô hình 3 tầng Cisco:</strong> Trong mạng riêng quy mô lớn (trường đại học, bệnh viện), IP Routing cổ điển có nhược điểm phải vét cạn Longest Prefix Match và khó quản lý tài nguyên tập trung. Do đó người ta dùng <strong>Layer 3 Switch</strong> theo mô hình 3 tầng: <strong>Access Layer</strong> (cắm người dùng, chạy VLAN) → <strong>Distribution Layer</strong> (tập hợp các Access switch, định tuyến liên VLAN) → <strong>Core Layer</strong> (xương sống tốc độ cao). (Khi đi ra WAN/Internet vẫn bắt buộc dùng Router biên).</p>

          <h4>Quy hoạch Default Gateway & Cơ chế ICMP Redirect</h4>
          <ul>
            <li>Khi một LAN có từ 2 router trở lên: chọn router trên hướng có <strong>lưu lượng chính lớn hơn</strong> (thường là hướng ra Internet) làm Default Gateway.</li>
            <li><strong>Bản chất ICMP Redirect:</strong> Khi máy Host (<code>10.0.0.100</code>, Default GW = G1 <code>10.0.0.1</code>) gửi gói tin tới Network X, gói đi lên G1. G1 tra bảng định tuyến thấy next-hop tới Network X là <strong>G2 (<code>10.0.0.2</code>)</strong> — nằm <strong>CÙNG mạng LAN <code>10.0.0.0/24</code></strong> với Host! G1 phát hiện tình huống <strong>routing đi vòng</strong> nên thực hiện ĐỒNG THỜI 2 việc:
              <ol>
                <li>Vẫn chuyển tiếp gói tin IP sang G2 (địa chỉ IP nguồn/đích và dữ liệu <strong>giữ nguyên</strong>).</li>
                <li>Gửi ngược gói <strong>ICMP Redirect</strong> về Host báo <code>New nexthop: 10.0.0.2</code> (IP của G2) để khuyên Host lần sau đẩy thẳng sang G2.</li>
              </ol>
            </li>
            <li><em>Cách trị triệt để vòng routing:</em> Khai báo thêm tuyến/gateway tĩnh trên bảng định tuyến của máy Host cho Network X trỏ sang G2. (Chú ý chiều về: gói trả lời từ Network X qua G2 sẽ đi thẳng về Host trên cùng LAN, KHÔNG vòng qua G1!).</li>
          </ul>
        `
      },
      {
        id: "c4-nat",
        title: "3. NAT, NAPT, Nested NAT & Port Forwarding",
        essence: "NAT (Network Address Translation) 'dịch' địa chỉ IP private sang IP public tại biên mạng để che giấu mạng nội bộ và cứu cạn kiệt IPv4. Vì NAT hoạt động độc lập theo từng tầng (trong suốt với nhau), nhiều lớp NAT có thể lồng nhau (Nested NAT) và thậm chí hai lớp mạng khác nhau dùng TRÙNG dải IP private (như 192.168.1.0/24) vẫn chạy hoàn toàn bình thường!",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Cơ chế NAT</th><th>Tầng hoạt động</th><th>Bản chất chuyển đổi</th><th>Chiều hỗ trợ & Ứng dụng</th></tr></thead>
              <tbody>
                <tr><td><strong>Basic NAT</strong> (1-to-1)</td><td>Tầng 3 (IP)</td><td>Đổi <code>Private IP ↔ Public IP</code>. 1 IP public chỉ phục vụ 1 máy private cùng lúc.</td><td>Outbound (ít dùng do tốn IP public).</td></tr>
                <tr><td><strong>NAPT / PAT</strong> (1-to-Many)</td><td>Tầng 3 & 4 (IP + TCP/UDP)</td><td>Đổi cả cặp <code>(Private IP : Private Port) ↔ (Public IP : Public Port)</code> bằng bảng ánh xạ (Translation Table).</td><td>Outbound — cho hàng trăm máy LAN dùng chung 1 IP public. Linux: <code>iptables -t nat -A POSTROUTING -o eth1 -j MASQUERADE</code>.</td></tr>
                <tr><td><strong>Nested NAT</strong> (NAT nhiều lớp)</td><td>Nhiều tầng liên tiếp</td><td>LAN NAT → Office NAT → ISP CGNAT. Không giới hạn số lớp; trong suốt với máy trạm.</td><td>Thực tế máy ảo VirtualBox → Máy thật → Router WiFi → ISP đều NAT nối tiếp nhau.</td></tr>
                <tr><td><strong>Port Forwarding</strong> (DNAT tĩnh)</td><td>Tầng 3 & 4</td><td>Cấu hình tĩnh <code>(Public IP : Public Port) → (Private IP : Private Port)</code>.</td><td><strong>Inbound</strong> — mở đường cho Internet chủ động truy cập Web/Game/Camera server đặt trong mạng private.</td></tr>
              </tbody>
            </table>
          </div>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Truy vết gói tin <code>ping 8.8.8.8</code> qua 3 lớp NAT (Trúng tủ 100%)</div>
            <p>Sơ đồ: <code>A (192.168.1.20)</code> — <code>R1 (trong: 192.168.1.1 / ngoài: 10.0.0.15)</code> — <code>Host (192.168.1.15)</code> — <code>Gateway (203.162.15.38)</code> — Internet — <code>Google (8.8.8.8)</code>.</p>
            <ul>
              <li><strong>A và Host cùng dải <code>192.168.1.0/24</code> có sai không?</strong> <strong>KHÔNG!</strong> Vì giữa chúng có lớp NAT trên R1 (<code>10.0.0.15</code>) ngăn cách hoàn toàn hai miền broadcast (khi A gửi broadcast <code>192.168.1.255</code>, chỉ máy B cùng LAN ảo và R1 nhận được, Host KHÔNG nhận được!).</li>
              <li><strong>Chiều đi (ICMP Echo Request):</strong>
                <ul>
                  <li>Rời khỏi máy A: <code>(src: 192.168.1.20, dst: 8.8.8.8)</code></li>
                  <li>Ra khỏi R1 (sau NAT lớp 1): <code>(src: 10.0.0.15, dst: 8.8.8.8)</code></li>
                  <li>Ra khỏi Host (sau NAT lớp 2): <code>(src: 192.168.1.15, dst: 8.8.8.8)</code></li>
                  <li>Tới máy Google (sau NAT lớp 3 tại Gateway): <code>(src: 203.162.15.38, dst: 8.8.8.8)</code></li>
                </ul>
              </li>
              <li><strong>Chiều về (ICMP Echo Reply — tra bảng NAT dịch ngược đích):</strong>
                <ul>
                  <li>Google gửi tới Gateway: <code>(src: 8.8.8.8, dst: 203.162.15.38)</code></li>
                  <li>Tới máy Host: <code>(src: 8.8.8.8, dst: 192.168.1.15)</code></li>
                  <li>Tới máy R1: <code>(src: 8.8.8.8, dst: 10.0.0.15)</code></li>
                  <li>Tới máy A: <code>(src: 8.8.8.8, dst: 192.168.1.20)</code></li>
                </ul>
              </li>
              <li><em>Hạn chế của NAT:</em> (1) Không hỗ trợ chiều Inbound (phải dùng Port Forwarding); (2) Hỏng các giao thức nhúng IP/Port vào payload ứng dụng như <strong>FTP</strong>. Ngoài ra, nếu A và B cùng ping 8.8.8.8 một lúc, Google chỉ thấy chung IP nguồn <code>203.162.15.38</code> nên <strong>không thể phân biệt được</strong> gói nào của A hay B dựa vào IP nguồn/đích hay đường đi!</li>
            </ul>
          </div>
        `
      },
      {
        id: "c4-vpn",
        title: "4. Mạng riêng ảo (VPN) — CIA, IP-in-IP Tunneling, Host-to-Net, Net-to-Net & PPVPN",
        essence: "VPN 'đào một đường hầm ảo' (IP Tunneling: bọc nguyên gói IP nội bộ vào phần dữ liệu của một gói IP public mới + mã hóa) xuyên qua mạng Internet công cộng để nối nhân viên từ xa hoặc các chi nhánh thành một mạng riêng đồng nhất, thỏa mãn 3 trụ cột CIA (Confidentiality – Integrity – Authentication).",
        html: `
          <ul>
            <li><strong>Host-to-Net VPN (Remote Access VPN — VD: OpenVPN):</strong> Dành cho nhân viên công tác/làm việc từ xa. Sau khi xác thực, máy khách nhận thêm 1 <strong>VPN IP nội bộ</strong> (VD <code>192.168.1.20</code>), đồng thời trên Gateway sinh ra một <strong>Virtual Client</strong> đại diện. Server nội bộ coi máy từ xa như đang ngồi trong văn phòng.</li>
            <li><strong>Net-to-Net VPN (Site-to-Site VPN):</strong> Nối cố định 2 chi nhánh qua 2 Gateway (giao diện ảo <code>tun0</code>). Người dùng 2 chi nhánh gọi thẳng IP private của nhau <em>không cần login</em>. (Lưu ý: các chia sẻ thư mục/máy in dựa trên broadcast LAN tầng 2 ở văn phòng 1 sẽ <strong>không</strong> tự nhìn thấy ở văn phòng 2 qua VPN IP-in-IP tầng 3!).</li>
            <li><strong>Bảo mật đường hầm IP-in-IP:</strong> Bản thân đóng gói IP-in-IP thuần túy chưa tự mã hóa → trong thực tế VPN kết hợp mã hóa (<strong>SSL/TLS, IPsec/AES</strong>) và <strong>HMAC</strong> để đảm bảo toàn vẹn & xác thực dữ liệu.</li>
            <li><strong>2 mô hình quản trị triển khai VPN:</strong>
              <ul>
                <li><strong>Customer Provisioned VPN:</strong> Doanh nghiệp tự triển khai & vận hành (Site-to-Site: IPsec, GRE, IP-in-IP; Remote Access: PPTP, L2TP, IPsec, SSL/TLS).</li>
                <li><strong>Provider Provisioned VPN (PPVPN):</strong> Nhà mạng ISP triển khai trên VPN backbone gồm 4 lớp thiết bị chuẩn <strong><code>C → CE → PE → P</code></strong> (L1VPN: GMPLS; L2VPN: VPWS/VPLS/AToM/Q-in-Q; L3VPN: <strong>BGP/MPLS</strong>).</li>
              </ul>
            </li>
          </ul>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Nhân viên ngồi sân bay VPN về Office #1 rồi kết nối sang Office #2!</div>
            <p>Office #1 (<code>192.168.1.0/24</code>, Gateway R1 public <code>203.162.0.11</code>) nối Net-to-Net VPN với Office #2 (<code>10.10.1.0/24</code>, Gateway R2 public <code>210.126.15.34</code>). Khi A (<code>192.168.1.20</code>) gửi dữ liệu sang C (<code>10.10.1.25</code>):</p>
            <ul>
              <li><strong>Hacker nghe lén trên Internet giữa R1 và R2</strong> chỉ thấy gói IP vỏ ngoài: <code>src: 203.162.0.11 → dst: 210.126.15.34</code> (phần trong đã bị bọc & mã hóa).</li>
              <li><strong>Trạm A khi nhận dữ liệu từ C</strong> thấy đúng IP nội bộ đã bóc vỏ: <code>src: 10.10.1.25 → dst: 192.168.1.20</code>.</li>
              <li><strong>Nhân viên X ngồi ở sân bay (WiFi cấp IP <code>10.1.2.123</code>)</strong> bật Host-to-Net VPN vào Office #1 → nhận IP nội bộ <code>192.168.1.x</code>. Khi X chat với đồng nghiệp cùng VPN về Office #1, đồng nghiệp thấy IP <code>192.168.1.x</code> (cùng mạng), <strong>KHÔNG</strong> thấy <code>10.1.2.123</code>. Đặc biệt, nếu X kết nối tới máy C ở Office #2, gói tin phải đi vòng qua R1 rồi qua đường hầm R1–R2, tạo ra <strong>gói tin IP lồng 3 lớp (IP trong IP trong IP)</strong> truyền trên Internet!</li>
            </ul>
          </div>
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
    subtitle: "DNS (Records, SOA, Forward/Delegation), Email (SMTP/POP3/IMAP), FTP (Active/Passive vs NAT), Phân vùng 4 màu (Green/Orange/Blue/Red), Firewall & IDS/IPS",
    sourcePdf: "IT5651 handout_Chương 5_Kết nối dịch vụ mạng riêng & Internet.pdf",
    sections: [
      {
        id: "c5-dns-email-ftp",
        title: "1. Các dịch vụ IP cơ bản: DNS, Email & FTP",
        essence: "Dịch vụ mạng hoạt động ở tầng Ứng dụng nhưng hành vi bảo mật và khả năng xuyên qua NAT/Firewall của chúng lại phụ thuộc chặt chẽ vào cách sử dụng tầng Giao vận (TCP/UDP), số cổng (Port) và kiến trúc phân cấp (DNS Tree, MUA/MTA, FTP Out-of-band).",
        html: `
          <h4>A. Hệ thống tên miền DNS (Chạy trên UDP port 53 — Quản lý: ICANN quốc tế, VNNIC Việt Nam)</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Loại Bản ghi (RR)</th><th>Chức năng chính</th><th>Ghi chú thi cuối kỳ</th></tr></thead>
              <tbody>
                <tr><td><strong>A / AAAA</strong></td><td>Ánh xạ Tên miền → Địa chỉ IPv4 (<code>A</code>) hoặc IPv6 (<code>AAAA</code>).</td><td>Bản ghi cốt lõi cho phân giải xuôi.</td></tr>
                <tr><td><strong>PTR</strong></td><td><strong>Reverse DNS</strong>: Ánh xạ ngược Địa chỉ IP → Tên miền.</td><td>Rất hay hỏi trắc nghiệm!</td></tr>
                <tr><td><strong>CNAME</strong></td><td>Khai báo tên miền bí danh (<strong>Domain Alias</strong>).</td><td>VD: <code>www.example.com → example.com</code>.</td></tr>
                <tr><td><strong>MX</strong></td><td>Xác định <strong>máy chủ dịch vụ Mail</strong> (Mail Exchange) cho tên miền.</td><td>Dùng Gmail cho tên miền riêng (<code>@soict.hust.edu.vn</code>) chỉ cần trỏ bản ghi <code>MX</code> về Google, <strong>KHÔNG</strong> phải ủy quyền quản trị domain!</td></tr>
                <tr><td><strong>NS</strong></td><td>Chỉ định Name Server có thẩm quyền (Authoritative) cho zone; bản ghi cần đăng ký tại <strong>TLD Name Server</strong> để ủy quyền (Delegation).</td><td>Phối hợp Private DNS & Internet DNS: <strong>Forward</strong> (hỏi ra ngoài) & <strong>Delegation</strong> (ủy quyền từ ngoài vào), yêu cầu có xác thực.</td></tr>
                <tr><td><strong>SOA</strong></td><td>Start of Authority — thông số đồng bộ Primary ↔ Secondary DNS.</td><td><strong><code>Refresh</code></strong>: chu kỳ Secondary kết nối cập nhật từ Primary! (<code>Retry</code>: thử lại khi lỗi; <code>Expiry</code>: hết hạn; <code>Serial</code>: số phiên bản).</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Ép máy trạm nội bộ dùng Private DNS (cấm đổi sang 8.8.8.8):</strong> Chỉ dùng DHCP cấp DNS là <em>chưa đủ</em> vì người dùng có thể tự sửa tay sang 8.8.8.8! Phải kết hợp: <strong>Firewall cấm cổng Outbound 53</strong> từ vùng máy trạm ra Internet + <strong>xử lý cấu hình liên quan DNS tại switch vùng máy trạm</strong>.</p>

          <h4>B. Dịch vụ Email (MUA & MTA — chạy trên TCP)</h4>
          <ul>
            <li><strong>Luồng gửi/nhận:</strong> <code>MUA gửi</code> —(<strong>SMTP</strong>)→ <code>MTA nguồn (Message Queue)</code> —(<strong>SMTP</strong>)→ <code>MTA đích (Mailbox)</code> —(<strong>POP3 / IMAP</strong>)→ <code>MUA nhận</code>.</li>
            <li><strong>Bản chất hay bị bẫy:</strong>
              <ul>
                <li><strong>SMTP</strong> dùng cho cả <em>gửi và nhận chuyển tiếp thư giữa các Mail Server</em> (cổng 25). Email không đi thẳng tới máy người nhận mà dừng tại Mailbox trên Mail Server đích chờ người nhận chủ động kéo về bằng <strong>POP3/IMAP</strong>.</li>
                <li><strong>Chặn cổng 25 có chặn được Gmail không?</strong> <strong>KHÔNG!</strong> Người dùng truy cập Gmail qua trình duyệt web (HTTP/HTTPS cổng 443) hoặc app qua SMTPS/IMAPS (465/587/993).</li>
                <li><strong>An toàn email:</strong> Nếu chỉ đọc nội dung email đính kèm file mã độc mà <em>chưa mở tập tin đính kèm</em> thì máy tính vẫn <strong>an toàn</strong> (mã độc chưa được thực thi).</li>
              </ul>
            </li>
          </ul>

          <h4>C. Dịch vụ FTP (File Transfer Protocol — TCP Out-of-band: Port 21 Control & Port 20 Data)</h4>
          <ul>
            <li><strong>Xung đột kinh điển FTP qua NAT Gateway:</strong>
              <ul>
                <li><strong>Active Mode:</strong> Client mở Control (21) và gửi IP+Port của chính mình vào payload lệnh <code>PORT</code>; sau đó <strong>Server chủ động mở kết nối Data ngược về Client</strong> → <strong>THẤT BẠI</strong> nếu Client nằm sau NAT trong private network (phù hợp khi Client có IP Public).</li>
                <li><strong>Passive Mode (PASV):</strong> Client chủ động mở cả 2 kết nối Control và Data tới Server (phù hợp khi Client nằm trong private network sau NAT). Tuy nhiên Client vẫn nhận địa chỉ IP của Server nằm bên trong gói tin FTP tầng ứng dụng (nếu Server lại nằm sau NAT mà không có FTP ALG thì vẫn lỗi!).</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        id: "c5-zones-firewall",
        title: "2. Phân vùng an toàn 4 màu & Kiến trúc Tường lửa (Firewall)",
        essence: "Không thể áp một luật bảo mật chung cho toàn công ty: máy chủ web phải mở cửa đón khách Internet, trong khi máy tính kế toán phải đóng kín tuyệt đối. Mô hình 4 vùng màu gom nhóm các thiết bị có mức độ tin cậy tương đương, rồi đặt Tường lửa kiểm soát chặt chẽ từng chiều đi qua biên giữa các vùng.",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Vùng (Zone)</th><th>Ý nghĩa & Đối tượng</th><th>Mức tin cậy</th><th>Luật Firewall chuẩn đi tới các vùng khác (Slide 14)</th></tr></thead>
              <tbody>
                <tr><td><span class="badge-green">Green (Intranet)</span></td><td>Trạm làm việc có dây nội bộ (Local users) được kiểm soát chặt.</td><td><strong>Cao nhất</strong></td><td>Đi mọi hướng (<code>→ Red, Orange, Blue, Firewall</code>): <strong>OPEN</strong> (ra Red qua NAT).</td></tr>
                <tr><td><span class="badge-orange">Orange (DMZ)</span></td><td>Vùng trung lập đặt máy chủ công cộng (Web, Mail, Public DNS).</td><td>Trung bình (tranh chấp)</td><td><code>→ Red</code>: <strong>OPEN</strong>. <code>→ Firewall</code>: <strong>CLOSED</strong> (cấm DNS/DHCP). <code>→ Green / Blue</code>: <strong>CLOSED</strong> (dùng <em>DMZ pinholes</em> khi thật cần).</td></tr>
                <tr><td><span class="badge-blue">Blue (WiFi)</span></td><td>Mạng không dây (WiFi users — khó kiểm soát kết nối vật lý).</td><td><strong>Thấp</strong></td><td>Mặc định <strong>CLOSED</strong> hết (<code>→ Red, Orange, Firewall</code>: no access; <code>→ Green</code>: phải dùng VPN hoặc DMZ pinholes).</td></tr>
                <tr><td><span class="badge-red">Red (Public)</span></td><td>Internet công cộng (Internet users & Remote users).</td><td><strong>Không tin cậy</strong></td><td>Vào mọi vùng đều <strong>CLOSED</strong>: vào <code>Firewall</code> (external access); vào <code>Orange</code> (<strong>Port Forwarding</strong>); vào <code>Green/Blue</code> (Port Forwarding hoặc <strong>VPN</strong>).</td></tr>
              </tbody>
            </table>
          </div>

          <h4>4 Loại Tường lửa (Tăng dần độ an toàn, giảm dần tốc độ xử lý)</h4>
          <ol>
            <li><strong>Packet Filtering Gateway (Lọc gói tin — Tầng L3/L4):</strong> Phổ biến và nhanh nhất; chỉ kiểm tra header (IP nguồn/đích, giao thức, port), <strong>không đọc payload</strong> → độ an toàn <strong>kém hơn</strong> Proxy Firewall, dễ bị lạm dụng giao thức và quét cổng.</li>
            <li><strong>Stateful Inspection Firewall (Kiểm tra trạng thái):</strong> Ghi nhớ ngữ cảnh/trạng thái phiên kết nối để phát hiện tần suất bất thường → giải quyết hiệu quả bài toán <strong>chống quét cổng (Port Scan)</strong>.</li>
            <li><strong>Application-level Gateway / Proxy Firewall (Guard — Tầng L7):</strong> Đứng giữa nhận gói, kiểm tra sâu toàn bộ nội dung tầng ứng dụng rồi tự tạo gói mới gửi đi → <strong>an toàn cao nhất</strong> (VD: Great Firewall of China), nhưng tốn tài nguyên xử lý nhất.</li>
            <li><strong>Personal Firewall:</strong> Phần mềm chạy trực tiếp trên từng máy trạm (tích hợp trong Windows/Linux).</li>
          </ol>
        `
      },
      {
        id: "c5-ids-ips",
        title: "3. Hệ thống Phát hiện & Chống Xâm nhập (IDS / IPS)",
        essence: "Tường lửa giống 'cánh cửa khóa có bảo vệ kiểm tra thẻ' — nhưng bất lực nếu kẻ trộm đi đúng cổng hợp lệ (VD tấn công SQL Injection qua cổng 80 Web) hoặc tấn công xuất phát từ chính nhân viên bên trong (Green/Blue). IDS là 'hệ thống báo khói' giám sát phát hiện bất thường, còn IPS là 'hệ thống phun nước tự động' lập tức ngăn chặn!",
        html: `
          <ul>
            <li><strong>Kiến trúc 5 thành phần IDS:</strong> (1) <strong>Sensors</strong> (thu thập Raw Data → Events), (2) <strong>ID Engine / Detector</strong> (phân tích sinh Alarms), (3) <strong>Response Component</strong> (cảnh báo với IDS hoặc chủ động chặn/cách ly với IPS), (4) <strong>Knowledge Base</strong> (kho luật/dấu hiệu), (5) <strong>Configuration</strong> (cấu hình thích nghi trạng thái hệ thống).</li>
            <li><strong>So sánh 2 chiến lược phát hiện xâm nhập:</strong>
              <ul>
                <li><strong>Signature-based (Misuse Detection — VD: Snort):</strong> Khớp header hoặc chuỗi byte/text trong payload với bộ luật đã biết (VD: <code>alert tcp $EXTERNAL_NET any -> $HOME_NET 22 (msg:"incoming SSH"; flags:S;)</code> hoặc lọc <code>content:"terrorism"; nocase;</code>). <em>Ưu:</em> Chính xác cao, ít báo động giả. <em>Nhược:</em> Không phát hiện được tấn công mới (Zero-day).</li>
                <li><strong>Anomaly-based (Phát hiện bất thường):</strong> Xây dựng hồ sơ thống kê hành vi bình thường (CPU, DISK I/O, NET I/O) và báo động khi vượt ngưỡng bất thường. <em>Ưu:</em> Phát hiện được tấn công chưa từng biết (Zero-day). <em>Nhược:</em> Tỷ lệ báo động giả (False Positive) cao hơn và đòi hỏi huấn luyện baseline.</li>
              </ul>
            </li>
          </ul>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Cách chẩn đoán lỗi bằng <code>ping</code> khi không mở được trang web ở quán cafe</div>
            <p>Ngồi cafe WiFi mở <code>www.hust.edu.vn</code> không vào được, nhưng mở Terminal chạy <code>ping www.hust.edu.vn</code> lại thấy phân giải ra <code>202.191.57.199</code> và nhận <code>Reply time=2ms TTL=60</code> đều đặn. Ta suy luận ngay được 3 sự thật kỹ thuật: (1) Kết nối WiFi thành công, (2) Dịch vụ <strong>DNS hoạt động bình thường</strong> (đã phân giải được tên miền sang IP), (3) Đường truyền tầng IP thông suốt → lỗi nằm ở <strong>dịch vụ Web (HTTP/HTTPS) đang không hoạt động</strong> hoặc bị Firewall chặn cổng 80/443!</p>
          </div>
        `
      }
    ]
  }
);

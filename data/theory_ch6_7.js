window.THEORY_CHAPTERS = window.THEORY_CHAPTERS || [];

window.THEORY_CHAPTERS.push(
  // =========================================================================
  // CHƯƠNG 6
  // =========================================================================
  {
    id: 6,
    code: "Chương 6",
    title: "IP Multicast (Class D, mroute, IGMPv3 & PIM)",
    subtitle: "Địa chỉ Class D & Link-Local, Giao thức 2 pha, Bảng mroute & TTL, IGMPv3 (Query/Report, Include/Exclude & tcpdump), Thuật toán dựng cây (RPB/CBT) & PIM (DM, SM, SSM)",
    sourcePdf: "IT5651 handout_Chương 6_Multicast.pdf",
    sections: [
      {
        id: "c6-basics",
        title: "1. Bản chất IP Multicast, Địa chỉ Class D & Bảng địa chỉ Link-Local",
        essence: "Thay vì máy chủ phát IPTV phải nhân bản gửi N luồng Unicast giống hệt nhau gây nghẽn cổ chai, Multicast chỉ gửi 1 gói tin IP duy nhất có địa chỉ đích thuộc lớp D (đại diện cho một NHÓM máy nhận), rồi các router trung gian tự động nhân bản (duplicate) tại các điểm phân nhánh trên cây phân phối!",
        relatedUids: ["Q-347", "Q-348", "Q-349", "Q-350", "Q-352", "Q-353", "Q-354", "Q-355", "Q-356", "Q-370", "Q-381"],
        relatedExtraUids: ["EXT-051", "EXT-052"],
        html: `
          <ul>
            <li><strong>Địa chỉ IPv4 Multicast (Class D):</strong> 4 bit đầu cố định <strong><code>1110</code></strong> + 28 bit Group ID → dải <strong><code>224.0.0.0 – 239.255.255.255</code></strong>.</li>
            <li><strong>Cách gán địa chỉ (Bẫy thi!):</strong> <strong>KHÔNG</strong> gán địa chỉ Multicast cho interface bằng <code>ifconfig</code>, <code>ip addr</code> hay DHCP như IP Unicast! Các trạm vẫn nhận IP Unicast bình thường (qua DHCP hoặc tĩnh), rồi ứng dụng/interface thực hiện thao tác <strong>Join</strong> vào địa chỉ nhóm lớp D. Kiểm tra danh sách nhóm đã join: Windows dùng <code>netsh int ip show joins</code>; Linux dùng <code>netstat -4 -g -n</code> hoặc <code>ip -4 maddress</code>.</li>
            <li><strong>Gói tin IP Multicast:</strong> Vẫn là gói tin <strong>giao thức IP</strong> chuẩn (<em>không</em> có trường <code>multicast=1</code> nào trong header!), mang <code>Source IP = trạm gửi</code>, <code>Destination IP = địa chỉ nhóm lớp D</code>, có trường <strong>TTL giảm 1 qua mỗi router giống hệt Unicast</strong> (khi TTL về 0, router hủy gói và gửi ICMP <em>"TTL time exceeded"</em> về gốc cây/trạm nguồn).</li>
            <li><strong>Giao thức 2 pha (Join &amp; Broadcast):</strong> Pha Join (trạm nhận đăng ký nghe nhóm lớp D) và pha Broadcast (trạm truyền phát gói vào nhóm lớp D) hoạt động độc lập — <strong>pha Join KHÔNG bắt buộc luôn phải thực hiện trước pha Broadcast</strong> (người xem có thể bật TV Join vào giữa chừng khi đài đã phát!).</li>
          </ul>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Địa chỉ Link-Local (<code>224.0.0.0/24</code>, TTL = 1)</th><th>Đối tượng / Giao thức sử dụng</th></tr></thead>
              <tbody>
                <tr><td><code>224.0.0.1</code></td><td>Tất cả các trạm (All Hosts) hỗ trợ multicast trên mạng local</td></tr>
                <tr><td><code>224.0.0.2</code></td><td>Tất cả các Router trên mạng local (dùng cả cho LDP Discovery)</td></tr>
                <tr><td><code>224.0.0.5</code></td><td>Tất cả các <strong>OSPF Routers</strong> (<code>224.0.0.6</code> là OSPF DR)</td></tr>
                <tr><td><code>224.0.0.9</code></td><td>Tất cả các <strong>RIPv2 Routers</strong></td></tr>
                <tr><td><code>224.0.0.12</code></td><td>Các DHCP Server / Relay Agent</td></tr>
                <tr><td><code>224.0.0.13</code></td><td>Tất cả các <strong>PIM Routers</strong> (Multicast Routing)</td></tr>
                <tr><td><code>224.0.0.22</code></td><td>Các router hỗ trợ <strong>IGMPv3</strong></td></tr>
                <tr><td><code>224.0.0.251</code></td><td>Multicast DNS — mDNS (RFC 6762)</td></tr>
              </tbody>
            </table>
          </div>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: <code>ping 226.92.1.1</code> trên cây Multicast &amp; Phiên đấu giá online</div>
            <ul>
              <li><strong>Ping cây multicast (H1 gốc → R1 → R2/R3/R4 → H2/H3/H4):</strong> Khi H1 chạy <code>ping 226.92.1.1</code>, gói <em>Echo Request</em> đi trong gói IP multicast tới R1 và được nhân bản tới H2, H3, H4. Khi trả lời, H2/H3/H4 gửi gói <em>Echo Reply</em> trực tiếp về H1 theo kiểu <strong>Unicast</strong> (ngoài cây multicast!). Khi H2 chủ động <code>ping</code> đến H1, H3, H4 thì mọi gói ping đó đều đi theo Unicast (nằm ngoài cây multicast); đường H2 → H1 và đường H2 trả lời H1 luôn đi theo cùng đường unicast trên router.</li>
              <li><strong>Phiên đấu giá online (A điều khiển; X, Y, Z tham gia):</strong> A phát thông báo giá bằng gói Multicast <code>(Src: A, Dst: Địa chỉ lớp D)</code>; X, Y, Z gửi lệnh trả giá về A bằng gói <strong>Unicast</strong> <code>(Src: X/Y/Z, Dst: A)</code>.</li>
            </ul>
          </div>
        `
      },
      {
        id: "c6-mroute",
        title: "2. Xử lý bảng Multicast Routing (mroute) & Static Multicast",
        essence: "Khác với định tuyến Unicast chỉ tra mỗi địa chỉ ĐÍCH (Destination IP), router chuyển tiếp gói Multicast dựa trên bảng mroute bằng cách đối chiếu ĐỒNG THỜI cả địa chỉ Nguồn (Source), địa chỉ Nhóm Đích (Group), và đúng Cổng Đầu Vào (Input Interface) — đảm bảo không bao giờ lặp vòng!",
        relatedUids: ["Q-346", "Q-351", "Q-367", "Q-368", "Q-383", "Q-386"],
        relatedExtraUids: [],
        html: `
          <ul>
            <li><strong>Cú pháp cây trong <code>show ip mroute</code>:</strong>
              <ul>
                <li><code>(S, G)</code> (Source-Specific): Xác định cụ thể cả IP nguồn phát <code>S</code> và IP nhóm <code>G</code> (VD <code>192.168.1.120, 226.96.1.1</code>).</li>
                <li><code>(*, G)</code> (Any-Source / Shared): Chưa xác định nguồn phát (ký hiệu <code>*</code>).</li>
                <li>Cột <code>Proto</code>: <strong><code>S</code> = STATIC</strong> (cấu hình tĩnh bằng lệnh <code>ip mroute</code>), <code>I</code> = IGMP, <code>P</code> = PIM.</li>
              </ul>
            </li>
            <li><strong>Quy tắc kiểm tra nghiêm ngặt tại Router:</strong> Một gói tin đi tới router chỉ được nhân bản/chuyển tiếp sang <code>Output</code> nếu khớp <strong>cả 3 điều kiện</strong>: (1) <code>Source IP</code> khớp (hoặc luật là <code>*</code>), (2) <code>Group IP</code> khớp, (3) đi vào đúng cổng <code>Input</code>!</li>
            <li><strong>Hạn chế của Static Multicast:</strong> Phải cấu hình thủ công trên từng router và <strong>không tự động cập nhật</strong> khi các trạm nhận rời nhóm → vẫn phát dữ liệu lãng phí xuống các nhánh không còn người nghe.</li>
          </ul>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ đọc bảng <code>show ip mroute</code> (Trúng tủ 100% — Câu #c1d960, #a32bf1, #146583)</div>
            <pre><code>Source          Group       Proto  Input     Output
*               226.96.1.1  S      enp0s8    enp0s3     (Luật A)
192.168.1.120   226.96.1.1  S      enp0s8    enp0s3     (Luật B)</code></pre>
            <ul>
              <li><em>Tình huống 1 (Luật A):</em> Gói nguồn <code>192.168.1.120 → 226.96.1.1</code> đi vào cổng <strong><code>enp0s3</code></strong> (ngược với <code>Input enp0s8</code>) → <strong>KHÔNG được chuyển tiếp!</strong></li>
              <li><em>Tình huống 2 (Luật B):</em> Gói nguồn <strong><code>192.168.1.125</code></strong> (khác <code>192.168.1.120</code>) đi vào cổng <code>enp0s8</code> → <strong>KHÔNG được chuyển tiếp!</strong></li>
              <li><em>Tình huống 3 (Đa dòng):</em> Nếu có 3 dòng cho <code>(192.168.1.120, 226.96.1.1)</code>: <code>enp0s10 → enp0s9</code>, <code>enp0s10 → enp0s3</code>, và <code>enp0s9 → enp0s8</code> → gói vào từ <code>enp0s10</code> được <strong>nhân bản ra <code>enp0s9</code> và <code>enp0s3</code></strong> (không ra <code>enp0s8</code>!); gói vào từ <code>enp0s9</code> chỉ chuyển tiếp ra <code>enp0s8</code>.</li>
            </ul>
          </div>
        `
      },
      {
        id: "c6-igmp",
        title: "3. Giao thức IGMPv3 (RFC 3376) — Query, Report, Chế độ INCLUDE/EXCLUDE & Log tcpdump",
        essence: "IGMP (chạy trực tiếp trên IP với Protocol Number = 2; tương đương trên IPv6 là MLD) hoạt động trên liên kết cục bộ giữa trạm làm việc và First-Hop Router (thậm chí giữa router downstream và upstream) để đăng ký nghe hoặc rời nhóm multicast. IGMPv3 gửi mọi Report tới 224.0.0.22, quản lý thành viên bằng 2 chế độ INCLUDE/EXCLUDE và dùng Report thay đổi trạng thái thay cho gói Leave riêng!",
        relatedUids: ["Q-357", "Q-358", "Q-359", "Q-371", "Q-372", "Q-375", "Q-376", "Q-377", "Q-379"],
        relatedExtraUids: ["EXT-057", "EXT-058"],
        html: `
          <ul>
            <li><strong>2 loại bản tin IGMPv3:</strong>
              <ul>
                <li><strong>Membership Query (<code>0x11</code>):</strong> Do Router gửi xuống (với <code>Max Resp Time</code>) để kiểm tra xem còn trạm/router downstream nào đang tham gia cây multicast không:
                  <ul>
                    <li><em>General Query</em> (<code>Group = 0</code> → gửi <code>224.0.0.1</code>): hỏi tất cả các nhóm.</li>
                    <li><em>Group-Specific Query</em> (<code>Group = G</code> → gửi <code>G</code>): hỏi riêng nhóm G.</li>
                    <li><em>Group-and-Source-Specific Query</em> (<code>Group = G, {S}</code> → gửi <code>G</code>): hỏi riêng nguồn S của nhóm G.</li>
                  </ul>
                </li>
                <li><strong>Membership Report (<code>0x22</code>):</strong> Do Host hoặc Router gửi tới <strong><code>224.0.0.22</code></strong>, chứa 6 loại bản ghi: <code>is_in</code>, <code>is_ex</code> (trả lời Query), <code>to_in</code>, <code>to_ex</code> (đổi chế độ), <code>allow</code>, <code>block</code> (thêm/xóa nguồn).</li>
              </ul>
            </li>
            <li><strong>2 chế độ quản lý nhóm:</strong> <strong><code>INCLUDE</code></strong> (chỉ nhận các nguồn trong danh sách) và <strong><code>EXCLUDE</code></strong> (nhận mọi nguồn TRỪ các nguồn trong danh sách).</li>
            <li><strong>Quy tắc Join / Leave trong IGMPv3 (RFC 3376):</strong>
              <ul>
                <li>Tham gia <code>(*, G)</code> (không xác định nguồn phát): gửi <strong><code>to_ex { }</code></strong> (loại trừ rỗng = nhận tất cả nguồn).</li>
                <li>Rời khỏi <code>(*, G)</code> (Leave): gửi <strong><code>to_in { }</code></strong> (chỉ nhận tập rỗng = không nhận ai).</li>
                <li>Tham gia <code>(S, G)</code> (xác định nguồn phát S): gửi <strong><code>allow { S }</code></strong> (hoặc <code>to_in { S }</code>) tới <code>224.0.0.22</code>.</li>
                <li>Ngừng nhận từ nguồn xác định <code>S</code>: gửi <strong><code>block { S }</code></strong> (hoặc <code>to_in { }</code>) tới <code>224.0.0.22</code>. <em>(Lưu ý bẫy đề thi #1643a9: trên hệ thống Daotao.ai kỳ 20251 chọn đáp án <code>to_in { }</code> còn kỳ 20252 chọn dòng gửi tới <code>224.0.0.22</code> có <code>to_ex { }</code> — trang web đã ghi chú rõ chi tiết này trong câu hỏi tương ứng!).</em></li>
              </ul>
            </li>
          </ul>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Đọc hiểu log <code>tcpdump proto \\igmp</code> giữa R1 (upstream) và R2 (downstream) (Câu #6094ca)</div>
            <pre><code>#1  10.10.1.1 &gt; 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 allow { 192.168.1.120 }]
#4  10.10.1.2 &gt; 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 block { 192.168.1.120 }]
#11 10.10.1.2 &gt; 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 to_ex { }]
#12 10.10.1.2 &gt; 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 to_in { }]
#16 10.10.1.1 &gt; 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 is_in { 192.168.1.120 }]
#17 10.10.1.1 &gt; 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 is_in { 192.168.1.121 }]</code></pre>
            <ul>
              <li>Sau dòng <code>#4</code> (R2 gửi <code>block { 192.168.1.120 }</code>), chỉ <strong>R1 đang tham gia vào cây, R2 không tham gia</strong>.</li>
              <li>Đoạn <code>#11 → #14</code>: R2 gửi <code>to_ex { }</code> (muốn tham gia cây <em>không xác định nguồn phát</em>) và <code>to_in { }</code> (kết thúc tham gia cây không xác định nguồn phát).</li>
              <li>Sau dòng cuối <code>#17</code>: R1 ở chế độ <strong><code>INCLUDE {2 nguồn phát}</code></strong> (<code>.120</code> và <code>.121</code>). Các gói <code>igmp query v3</code> từ R1 gửi ra nhằm mục đích <em>biết những router downstream nào đang tham gia cây multicast</em>.</li>
            </ul>
          </div>
        `
      },
      {
        id: "c6-trees",
        title: "4. Thuật toán dựng cây Multicast (RPB, CBT) & Source-Based vs. Shared Tree",
        essence: "Cây Multicast phải không có chu trình với Nguồn là gốc và Trạm nhận là lá. Thay vì phát tràn (Flooding) hay dùng chung 1 cây khung (Spanning Tree gây nghẽn cổ chai), Internet phát triển 2 họ cây chính: Source-Based Tree tối ưu đường đi nhưng tốn bộ nhớ O(S × G), và Shared Tree gom chung về một điểm hẹn RP giảm bộ nhớ xuống O(G).",
        relatedUids: ["Q-363"],
        relatedExtraUids: ["EXT-053", "EXT-060"],
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Thuật toán / Họ cây</th><th>Nguyên lý &amp; Giao thức đại diện</th><th>Ưu / Nhược điểm</th></tr></thead>
              <tbody>
                <tr><td><strong>Flooding / Spanning Tree</strong></td><td>Tràn mọi cổng trừ cổng vào (lưu vết chống lặp) hoặc dùng duy nhất 1 cây khung cho toàn mạng.</td><td>Flooding tốn bộ nhớ chống lặp; Spanning Tree dồn toàn bộ traffic vào 1 cây chung gây nghẽn.</td></tr>
                <tr><td><strong>RPB (Reverse Path Broadcasting)</strong></td><td>Xây dựng cây SPT riêng theo từng <code>(S, G)</code> dựa trên đường quay ngược về Source: <strong>MOSPF</strong> (mở rộng OSPF), <strong>DVMRP</strong> (mở rộng RIP).</td><td>Đường đi tối ưu nhưng bị ràng buộc chặt vào 1 giao thức IGP duy nhất và tốn trạng thái <code>O(S × G)</code>.</td></tr>
                <tr><td><strong>CBT (Core-Based Trees)</strong></td><td>Thiết lập cây lõi (Core) làm gốc dùng chung <code>(*, G)</code> cho mọi nguồn → tiền thân của <strong>PIM-SM</strong>.</td><td>Trạng thái chỉ <code>O(G)</code> (mở rộng rất tốt), nhưng đường đi vòng qua Core nên chưa tối ưu và Core dễ quá tải.</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "c6-pim",
        title: "5. Giao thức PIM (Protocol-Independent Multicast): DM, SM & SSM",
        essence: "PIM thống trị mạng IP thực tế vì nó HOÀN TOÀN ĐỘC LẬP với các giao thức định tuyến Unicast (RIP, OSPF, BGP, Static) — PIM không tự chạy thuật toán tìm đường mới mà dùng luôn bảng Unicast FIB có sẵn kết hợp cơ chế RPF (Reverse Path Forwarding) để dựng cây multicast xuyên qua nhiều AS!",
        relatedUids: ["Q-360", "Q-361", "Q-362", "Q-364", "Q-365", "Q-366", "Q-373"],
        relatedExtraUids: ["EXT-054", "EXT-055", "EXT-056", "EXT-059"],
        html: `
          <p>Các router PIM thiết lập quan hệ láng giềng bằng thông điệp <strong><code>PIM Hello</code></strong> (gửi tới <code>224.0.0.13</code>) và chia thành 3 chế độ:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Chế độ</th><th>Môi trường &amp; Nguyên lý</th><th>Cơ chế vận hành chi tiết</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>PIM Dense Mode (PIM-DM)</strong></td>
                  <td>Mạng nội bộ (intra-AS), trạm nhận phân bố <strong>dày đặc</strong> (VD: truyền hình trực tuyến từ hội trường C2 BKHN tới toàn trường!).<br>Nguyên lý: <strong>Flood &amp; Prune</strong> (lặp lại chu kỳ <strong>3 phút/lần</strong>). Không dùng RP.</td>
                  <td>
                    1. <strong>Flood:</strong> Phát tràn luồng dữ liệu ra mọi cổng trừ cổng vào.<br>
                    2. <strong>RPF + Prune:</strong> Cắt bỏ nhánh sai đường RPF hoặc router lá không có người nghe.<br>
                    3. <strong>Assert:</strong> Khi ≥2 router cùng đẩy gói vào chung 1 LAN, bầu duy nhất 1 router chuyển tiếp.<br>
                    4. <strong>Join Override:</strong> Trên link chung, nếu 1 router gửi Prune nhưng router khác vẫn cần nghe → gửi Join hủy Prune.<br>
                    5. <strong>Graft:</strong> Khi có host mới gửi IGMP Join, router lá gửi <em>Graft</em> xin nối lại nhánh đã tỉa ngay lập tức.
                  </td>
                </tr>
                <tr>
                  <td><strong>PIM Sparse Mode (PIM-SM)</strong></td>
                  <td>Mạng diện rộng (WAN/liên AS), trạm nhận phân bố <strong>thưa thớt</strong>.<br>Nguyên lý: <strong>Explicit Join</strong> qua điểm hẹn <strong>RP (Rendezvous Point)</strong>.</td>
                  <td>
                    • Học RP: Cấu hình tĩnh (Static RP), chuẩn mở quốc tế không phụ thuộc hãng <strong>BSR</strong>, hoặc độc quyền Cisco <strong>Auto-RP</strong> (dùng well-known IP <strong><code>224.0.1.40</code></strong>).<br>
                    • <strong>5 bước chuẩn:</strong> (1) LHR gửi <code>(*, G) Join</code> hướng về RP → (2) FHR gửi <code>PIM-Register</code> (unicast) tới RP → (3) RP kéo <code>(S, G) Join</code> về FHR &amp; gửi <code>Register-Stop</code> → (4) LHR biết S nên kéo <code>(S, G) Join</code> thẳng về FHR (<strong>SPT Switchover</strong>) và gửi <code>(S, G) RP-bit Prune</code> cắt bỏ đường vòng qua RP → (5) Khi chuyển tiếp luôn ưu tiên <code>(S, G)</code> trước <code>(*, G)</code>.
                  </td>
                </tr>
                <tr>
                  <td><strong>PIM-SSM (Source-Specific Multicast)</strong></td>
                  <td>Là <strong>tập con của PIM-SM</strong>, bỏ qua hoàn toàn bước RP vì trạm nhận đã biết sẵn IP nguồn S qua IGMPv3.</td>
                  <td><strong>Cách cấu hình chuẩn:</strong> (1) Kích hoạt IGMP trên các kết nối của router; (2) Kích hoạt <strong>PIM sparse mode</strong>; (3) Cấu hình <code>prefix-list</code> cho phép SSM chứa dải địa chỉ multicast. (<strong>KHÔNG</strong> cấu hình RP, không dùng PIM-DM!).</td>
                </tr>
              </tbody>
            </table>
          </div>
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
    subtitle: "3 chỉ số QoS & Bandwidth Myth, IntServ/RSVP (4 module & FF/SE/WF), DiffServ (ToS/DSCP, AFxy, EF, PHB), Linux Traffic Control (qdisc/Token Bucket) & MPLS tầng 2.5 / LDP / MPLS VPN",
    sourcePdf: "IT5651 handout_Chương 7_IP QoS.pdf",
    sections: [
      {
        id: "c7-qos-basics",
        title: "1. Bản chất IP QoS, 3 Chỉ số đo lường, VoIP & 'Huyền thoại băng thông'",
        essence: "Mạng IP truyền thống theo mô hình Best-Effort ('tới đâu hay tới đó') làm các dịch vụ thời gian thực (VoIP, họp trực tuyến) bị rớt/giật khi đông người truy nhập. QoS KHÔNG tạo ra thêm băng thông vật lý, mà cung cấp các mức độ ổn định riêng biệt cho từng loại lưu lượng (phân loại → ưu tiên → kiểm soát hàng đợi).",
        relatedUids: ["Q-391", "Q-392", "Q-395", "Q-396", "Q-398", "Q-400", "Q-401", "Q-403", "Q-405"],
        relatedExtraUids: [],
        html: `
          <ul>
            <li><strong>3 nguyên nhân chính &amp; 3 bộ chỉ số đo lường QoS:</strong>
              <ol>
                <li><strong>Latency / Delay (Độ trễ):</strong> Thời gian tín hiệu đi qua hệ thống (trễ thấp phải thiết kế từ kiến trúc).</li>
                <li><strong>Jitter (Biến thiên độ trễ):</strong> Độ lệch thời gian xử lý giữa các gói tin liên tiếp (gây méo tiếng VoIP).</li>
                <li><strong>Packet Loss (Tỷ lệ mất gói — Drop) / Lack of bandwidth:</strong> % gói tin bị hủy do tràn buffer khi thiếu băng thông.</li>
              </ol>
              <em>(Chú ý bẫy thi: Số lượng gói tin truyền là 150 gói hay việc dùng TCP/UDP KHÔNG phải là chỉ số QoS; chỉ có thông lượng trung bình 9.6 Mbps, tỷ lệ mất gói 5%, jitter 2.5 ms là tính chất QoS!).</em>
            </li>
            <li><strong>Giao thức tầng Transport cho dịch vụ Voice (VoIP):</strong> <strong>UDP</strong> (vì TCP truyền lại khi mất gói sẽ gây trễ lớn hơn cả mất vài ms âm thanh).</li>
            <li><strong>Các yếu tố thông tin sử dụng cho QoS:</strong> <code>DSCP bits</code> (IP L3), <code>802.1p</code> (Ethernet VLAN L2), <code>MPLS EXP bits</code> (MPLS L2.5), <code>802.11e</code> (WiFi). <em>(Bẫy thi: <strong><code>802.1X</code></strong> là giao thức xác thực truy nhập cổng mạng, KHÔNG dùng cho QoS!).</em></li>
            <li><strong>Chức năng đầu tiên khi Router QoS nhận gói tin:</strong> Luôn thực hiện <strong>Packet Classification</strong> (phân loại gói tin) trước, sau đó mới đến quản lý bộ đệm và lập lịch.</li>
          </ul>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: 'Bandwidth Myth' — Nâng gói Internet 10 Mbps lên 20 Mbps có hết giật?</div>
            <p>Khách hàng bị nghẽn mạng vào giờ xem phim buổi tối được tư vấn nâng gói thuê bao từ 10 Mbps lên 20 Mbps. Đâu là nhận định đúng?</p>
            <ul>
              <li><strong>Đúng:</strong> Đo tốc độ bằng <code>https://speedtest.vn</code> (server gần trong nước) sẽ thấy tốc độ tăng lên gấp đôi; và khi xem phim trên server đặt <strong>ngoài mạng Việt Nam</strong> thì ISP <strong>không đảm bảo</strong> tốc độ (vì QoS là bài toán end-to-end phụ thuộc nhiều mạng quốc tế).</li>
              <li><strong>Sai:</strong> Cam kết nâng gói sẽ "không bao giờ bị nghẽn nữa" hoặc "xem phim trong nước lúc nào cũng tốt" (hiệu ứng <em>If you build it they will come</em> — mạng nhanh hơn thì ứng dụng tiêu thụ càng nhiều hơn).</li>
            </ul>
          </div>
        `
      },
      {
        id: "c7-intserv",
        title: "2. Mô hình IntServ (RFC 1633) & Giao thức RSVP (4 Module & 3 kiểu FF/SE/WF)",
        essence: "IntServ có tham vọng cung cấp mức đảm bảo QoS cao nhất (Hard QoS) bằng cách đặt trước tài nguyên dọc đường cho TỪNG luồng riêng lẻ (per-flow). Tuy nhiên, việc ép mọi Core Router phải lưu hàng triệu trạng thái per-flow và chạy báo hiệu RSVP đã khiến IntServ thất bại về khả năng mở rộng (Scalability).",
        relatedUids: ["Q-397", "Q-399", "Q-407", "Q-408", "Q-409", "Q-410"],
        relatedExtraUids: ["EXT-061", "EXT-062", "EXT-063"],
        html: `
          <h4>A. 4 Module bắt buộc trên mỗi Router IntServ (hay hỏi điền từ!)</h4>
          <ol>
            <li><strong>RSVP:</strong> Cho phép router giao tiếp với các thành phần khác trên mạng để thiết lập thông số QoS cho từng luồng truyền tin.</li>
            <li><strong>Scheduler (Packet Scheduler, VD WFQ):</strong> Cho phép xử lý/lập lịch chuyển tiếp các gói tin theo các hàng đợi khác nhau.</li>
            <li><strong>Classifier:</strong> Cho phép router xác định các gói tin IP (dựa vào <code>Source/Destination Address</code>, <code>Source/Destination Port</code>, Protocol) để đưa vào các hàng đợi phù hợp.</li>
            <li><strong>Admission Control (trên Daotao.ai viết tắt là <code>Admin</code>):</strong> Cho phép quản trị router &amp; kiểm tra đủ tài nguyên/quyền hạn trước khi nhận luồng mới (dùng mô hình bảo thủ Leaky Bucket).</li>
          </ol>

          <h4>B. Giao thức RSVP &amp; Bài toán tính băng thông 3 kiểu đặt trước (Slides 21–24)</h4>
          <p><strong>Chiều báo hiệu:</strong> <code>Path</code> đi từ <strong>Sender → Receiver</strong> để lưu trạng thái đường đi; <code>Resv</code> đi ngược một chiều từ <strong>Receiver → Sender</strong> để đặt trước tài nguyên (thiếu tài nguyên hoặc sai quyền sẽ trả <code>ResvError</code>). Xét ví dụ 2 nguồn <code>S1, S2</code> qua 1 router tới nhánh 1 (<code>R1</code>) và nhánh 2 (<code>R2, R3</code>):</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Kiểu đặt trước (Style)</th><th>Bản chất chia sẻ băng thông</th><th>Ví dụ tính toán chuẩn trong Handout</th></tr></thead>
              <tbody>
                <tr><td><strong>Fixed-Filter (FF)</strong></td><td>Đặt riêng từng sender, <strong>KHÔNG chia sẻ</strong> băng thông (VD: Audio S1 + Video S2).</td><td>Yêu cầu: <code>R1(S1:10, S2:2)</code>, <code>R2(S1:5, S2:7)</code>, <code>R3(S1:7)</code>.<br>→ Nhánh ra R1: <code>(S1:10, S2:2)</code> | Nhánh ra R2,R3: <code>(S1:max(5,7)=7, S2:7)</code>.<br>→ Nhánh về S1: <code>max(10,7)=10</code> | Nhánh về S2: <code>max(2,7)=7</code>.</td></tr>
                <tr><td><strong>Shared-Explicit (SE)</strong></td><td>Đặt chung cho <strong>danh sách sender chỉ định</strong>, các sender <strong>chia sẻ chung</strong> (VD: hội thảo 2 diễn giả thay nhau nói).</td><td>Yêu cầu: <code>R1(S1:10, S2:10)</code>, <code>R2(S1:5, S2:5)</code>, <code>R3(S1:7)</code>.<br>→ Nhánh ra R1: <code>10</code> | Nhánh ra R2,R3: <code>max(5,5,7)=7</code> | Về S1 &amp; S2: mỗi nhánh <code>10</code>.</td></tr>
                <tr><td><strong>Wildcard-Filter (WF)</strong></td><td><strong>Không chỉ định sender</strong>, mọi sender <strong>chia sẻ chung</strong> băng thông (VD: hội nghị mở).</td><td>Yêu cầu: <code>R1:10, R2:5, R3:7</code>.<br>→ Nhánh ra R1: <code>10</code> | Nhánh ra R2,R3: <code>7</code> | Về S1 &amp; S2: mỗi nhánh <code>10</code>.</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "c7-diffserv-tc",
        title: "3. Mô hình DiffServ (DSCP, PHB) & Linux Traffic Control (TC / Token Bucket)",
        essence: "DiffServ là mô hình QoS phổ biến nhất hiện nay vì khắc phục hoàn toàn điểm yếu của IntServ: nó BỎ RSVP và trạng thái per-flow nặng nề, chỉ giữ lại Classifier và Scheduler, dùng 6 bit DSCP trong byte ToS của gói IPv4 để chia thành 2^6 = 64 nhóm dịch vụ và xử lý độc lập tại từng hop (PHB — Per-Hop Behavior)!",
        relatedUids: ["Q-390", "Q-393", "Q-394", "Q-402", "Q-404", "Q-406"],
        relatedExtraUids: ["EXT-064", "EXT-065", "EXT-066"],
        html: `
          <h4>A. Tiến hóa byte ToS (8 bit) → DSCP (6 bit) &amp; 4 nhóm PHB chuẩn</h4>
          <ul>
            <li><strong>Tiến hóa:</strong> RFC 791 (Precedence 3b + ToS 5b) → RFC 1349 (Precedence 3b + ToS 4b + <code>MBZ</code> 1b) → <strong>RFC 2474 DiffServ</strong> (<strong>6 bit DSCP</strong> tạo <code>64</code> nhóm dịch vụ + 2 bit <code>CU</code> dùng cho ECN).</li>
            <li><strong>4 nhóm PHB chuẩn trong DiffServ:</strong> <strong><code>Default Forwarding (DF, DSCP=0)</code></strong>, <strong><code>Class Selector (CS)</code></strong>, <strong><code>Assured Forwarding (AF)</code></strong>, <strong><code>Expedited Forwarding (EF)</code></strong>. <em>(Bẫy thi: "Best Effort (BE)" không phải tên chuẩn của một QoS PHB!).</em></li>
            <li><strong>EF (RFC 3246 — DSCP = <code>46</code> / <code>101110</code>):</strong> Dành cho <strong>Telephony (VoIP)</strong>, dùng <strong>Strict Priority Queuing</strong> (làn xe ưu tiên tuyệt đối, không AQM).</li>
            <li><strong>AF (RFC 2597 — 4 Class × 3 Drop Precedence):</strong> Công thức tính mã DSCP: <strong><code>DSCP(AFxy) = 8x + 2y</code></strong> (x=1..4; y=1 Low, 2 Medium, 3 High). Trong cùng một Class, khi nghẽn router hủy <strong><code>AFx3</code> trước → <code>AFx2</code> → <code>AFx1</code></strong>:
              <div class="table-wrap">
                <table>
                  <thead><tr><th>Drop Precedence</th><th>Class 1 (High-throughput)</th><th>Class 2 (Low-latency)</th><th>Class 3 (Streaming)</th><th>Class 4 (Conferencing)</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Low (y=1)</strong></td><td>AF11 = <code>10</code></td><td>AF21 = <code>18</code></td><td>AF31 = <code>26</code></td><td>AF41 = <code>34</code></td></tr>
                    <tr><td><strong>Medium (y=2)</strong></td><td>AF12 = <code>12</code></td><td>AF22 = <code>20</code></td><td>AF32 = <code>28</code></td><td>AF42 = <code>36</code></td></tr>
                    <tr><td><strong>High (y=3)</strong> <em>(Drop đầu tiên)</em></td><td>AF13 = <code>14</code></td><td>AF23 = <code>22</code></td><td>AF33 = <code>30</code></td><td>AF43 = <code>38</code></td></tr>
                  </tbody>
                </table>
              </div>
            </li>
          </ul>

          <h4>B. Linux Traffic Control (TC) &amp; Mô hình Token Bucket</h4>
          <ul>
            <li><strong>Vị trí trong Linux Kernel:</strong> Ngay sau module Forwarding / chuỗi <code>POSTROUTING</code> của <code>iptables</code>: <code>sk_buff → dev_queue_xmit() → qdisc_run() → hard_start_xmit()</code>.</li>
            <li><strong>Cấu trúc 3 tầng TC:</strong> <code>qdisc</code> (Queueing Discipline — hỗ trợ lồng nhau Cascade qdisc) → <code>class</code> (tham số rate/priority) → <code>filter</code> (<code>u32</code>, <code>flower</code>... phân luồng; không khớp vào default Best Effort).</li>
            <li><strong>Mô hình toán học điều khiển lưu lượng:</strong> <strong>Token Bucket</strong> (cài đặt thành <code>tbf</code> / <code>htb</code> trong <code>qdisc</code> nhân Linux).</li>
            <li><strong>Các qdisc tiêu biểu:</strong> <em>Classless:</em> <code>fq_codel</code> (mặc định Linux hiện đại), <code>pfifo_fast</code> (3 band ưu tiên theo ToS priomap, Tail Drop), <code>sfq</code> (băm vào 1024 bucket xoay vòng Round-Robin, tham số <code>limit/perturb/quantum</code>), <code>tbf</code>. <em>Classful:</em> <code>prio</code> (3 hàng đợi ưu tiên), <code>htb</code>, <code>cbq</code>, <code>dsmark</code>.</li>
          </ul>
          <div class="example-box">
            <div class="box-title">🌍 Ví dụ thực tế: Bảo vệ luồng ưu tiên bằng <code>prio + tbf + u32</code> trên R2 (Slide 46–49)</div>
            <p>Khi 3 luồng TCP chạy qua cổ chai 10 Mbps làm luồng <code>H2–H4</code> tụt xuống ~100 Kbps: gắn root <code>prio</code> (3 class <code>1:1, 1:2, 1:3</code>), gắn <code>tbf</code> bóp băng thông <code>1:2</code> xuống <code>500kbit</code> và <code>1:3</code> xuống <code>1mbit</code>, dùng filter <code>u32 match ip tos 0x12 0xff flowid 1:1</code> → luồng <code>H2–H4</code> duy trì ổn định <strong>&gt; 9 Mbps</strong>!</p>
          </div>
        `
      },
      {
        id: "c7-mpls-ldp",
        title: "4. MPLS (Tầng 2.5), Giao thức LDP & Ứng dụng MPLS VPN / MPLS-DiffServ",
        essence: "MPLS tăng tốc chuyển tiếp lõi mạng bằng cách đưa cơ chế tra nhãn độ dài cố định của tầng 2 lên tầng 3: gói IP chỉ bị phân loại FEC đúng 1 lần tại biên vào (Ingress LER) để gắn nhãn 32-bit; toàn bộ router lõi (LSR) chỉ đổi nhãn (Swap) trong bảng LFIB mà không cần vét cạn Longest Prefix Match trên IP Header!",
        relatedUids: ["Q-396"],
        relatedExtraUids: ["EXT-067", "EXT-068", "EXT-069", "EXT-070"],
        html: `
          <h4>A. Kiến trúc MPLS &amp; Cấu trúc MPLS Header (Tầng 2.5 — Ethertype <code>0x8847</code>)</h4>
          <div class="bit-bar">
            <span class="bit-seg">L2 Header (0x8847)</span>
            <span class="bit-seg hi">Label (20 bits)</span>
            <span class="bit-seg hi2">EXP / CoS (3 bits)</span>
            <span class="bit-seg hi2">S: Bottom of Stack (1 bit)</span>
            <span class="bit-seg hi">TTL (8 bits)</span>
            <span class="bit-seg">IP Header + Payload</span>
          </div>
          <ul>
            <li><strong>4 trường MPLS Header (4 bytes):</strong> <code>Label (20b)</code> (giá trị 0–15 dành riêng) | <code>EXP (3b)</code> mang mức ưu tiên QoS/DiffServ | <code>S (1b)</code> bằng <code>1</code> nếu là nhãn cuối cùng trong stack, <code>0</code> nếu còn nhãn dưới | <code>TTL (8b)</code> giảm 1 mỗi hop giống IP TTL (Ingress giảm IP TTL 1 rồi copy vào MPLS TTL; Egress giảm MPLS TTL 1 rồi copy ngược lại IP TTL).</li>
            <li><strong>3 thao tác dọc đường LSP (Label Switched Path):</strong>
              <ul>
                <li><strong>Ingress LER:</strong> Phân loại gói vào <strong>FEC</strong> (Forwarding Equivalence Class) và <strong>Push</strong> nhãn.</li>
                <li><strong>LSR trung gian:</strong> Tra bảng <strong>LFIB</strong> (theo <em>Per-Interface</em> hoặc <em>Per-Platform Label Space</em>) và <strong>Swap</strong> nhãn trên cùng.</li>
                <li><strong>Egress LER:</strong> <strong>Pop</strong> gỡ nhãn (hoặc Penultimate Hop Popping với <code>imp-null</code>) trả về gói IP gốc.</li>
              </ul>
            </li>
          </ul>

          <h4>B. Giao thức phân phối nhãn LDP (RFC 5036) &amp; Ứng dụng thực tế</h4>
          <ul>
            <li><strong>Bản chất LDP:</strong> <em>KHÔNG phải giao thức định tuyến</em> — nó đọc bảng định tuyến IGP (RIB) để phân phối ánh xạ Label–FEC xây dựng <strong>LIB → LFIB</strong>.</li>
            <li><strong>Cổng giao vận:</strong> Tìm láng giềng bằng <strong>UDP port 646</strong> (Basic Discovery multicast <strong><code>224.0.0.2:646</code></strong> TTL=1; Extended Discovery UDP unicast); trao đổi Label Mapping tin cậy bằng <strong>TCP port 646</strong>.</li>
            <li><strong>3 cặp chế độ làm việc của LDP:</strong>
              <ul>
                <li><em>Label Advertisement:</em> <strong>Downstream Unsolicited (DU)</strong> vs <em>Downstream on Demand (DoD)</em>.</li>
                <li><em>Control Mode:</em> <strong>Independent</strong> (độ trễ thấp) vs <em>Ordered</em> (từ egress ngược về ingress, không loop).</li>
                <li><em>Label Retention:</em> <strong>Liberal</strong> (giữ mọi nhãn học từ mọi neighbor → hội tụ lại cực nhanh khi đổi đường) vs <em>Conservative</em> (chỉ giữ nhãn từ valid next-hop để tiết kiệm RAM).</li>
                <li><strong>FRR mặc định chạy:</strong> <strong><code>Downstream Unsolicited (DU) + Independent Control + Liberal Retention</code></strong>.</li>
              </ul>
            </li>
            <li><strong>2 Ứng dụng đỉnh cao:</strong>
              <ul>
                <li><strong>MPLS L3VPN (Multi-Label Stack 2 nhãn):</strong> Nhãn ngoài (<code>S=0</code>, IGP Label) dẫn qua lõi P tới Egress PE; nhãn trong (<code>S=1</code>, VPN Label) phân biệt VRF từng khách hàng → nhiều công ty <strong>dùng trùng dải IP riêng</strong> (VD cùng <code>10.2.0.0/24</code>) trên chung hạ tầng ISP vẫn tách biệt hoàn toàn!</li>
                <li><strong>MPLS + DiffServ (RFC 3270):</strong> Kết hợp đường dẫn định hướng LSP của MPLS với mã ưu tiên <code>3-bit EXP</code> để thực thi DiffServ PHB ngay trên từng chặng LSR.</li>
              </ul>
            </li>
          </ul>
        `
      }
    ]
  }
);

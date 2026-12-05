// Auto-generated IT5651 Question Bank (410 PDF questions + 70 extra practice MCQs)
window.QUESTIONS_DATA = [
  {
    "uid": "Q-001",
    "orig_ids": [
      "#0ee586",
      "#5c7276",
      "#e586b8",
      "hw1_1_p107_c2"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "Unicast là một phương pháp truyền tin. Đúng hay sai?",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **True**."
  },
  {
    "uid": "Q-002",
    "orig_ids": [
      "#ab3d38",
      "#d21034",
      "hw1_1_p107_c3"
    ],
    "chapter": 1,
    "type": "single",
    "question": "Cú pháp /28 trong địa chỉ IP nói lên điều gì?",
    "options": [
      "Số lượng máy trạm trong mạng",
      "Số lượng bit trong phần nét id",
      "Số lượng bit trong phần host id",
      "Các câu trả lời trên không có câu nào đúng"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **Số lượng bit trong phần nét id**."
  },
  {
    "uid": "Q-003",
    "orig_ids": [
      "#5ba8f6",
      "#e2d235",
      "#ee2d23",
      "hw1_1_p107_c4"
    ],
    "chapter": 1,
    "type": "single",
    "question": "Địa chỉ quảng bá (broadcast) của một network có máy trạm 192.168.242.5/20 là:",
    "options": [
      "192.168.251.251",
      "192.168.250.250",
      "192.168.250.251",
      "192.168.255.255"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Với /20, octet thứ 3 có bước nhảy 2^(24-20) = 16. 242 thuộc khối 240..255 → Net ID = 192.168.240.0 và Broadcast = 192.168.255.255."
  },
  {
    "uid": "Q-004",
    "orig_ids": [
      "#01d275",
      "#4d501d",
      "#7522f2",
      "hw1_1_p107_c5"
    ],
    "chapter": 1,
    "type": "single",
    "question": "Địa chỉ mạng (net ID) của một máy tính có địa chỉ IP 192.168.242.5/20 là:",
    "options": [
      "192.168.242.2",
      "192.168.241.1",
      "192.168.240.5",
      "192.168.240.0"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Với /20, octet thứ 3 có bước nhảy 2^(24-20) = 16. 242 thuộc khối 240..255 → Net ID = 192.168.240.0 và Broadcast = 192.168.255.255."
  },
  {
    "uid": "Q-005",
    "orig_ids": [
      "#201a36",
      "#ef9191",
      "hw1_1_p107_c6"
    ],
    "chapter": 1,
    "type": "single",
    "question": "Giá trị mặt nạ mạng (network mask) là 255.255.240.0 thì mạng đó chứa bao nhiêu máy trạm?",
    "options": [
      "100",
      "4094",
      "256",
      "192.168.250.252"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Netmask 255.255.240.0 tương ứng /20 → còn 32 - 20 = 12 bit host → số địa chỉ máy trạm khả dụng = 2^12 - 2 = 4094 (trừ Net ID và Broadcast)."
  },
  {
    "uid": "Q-006",
    "orig_ids": [
      "#1650d7",
      "#aeb3bb",
      "#dacaf0",
      "hw1_1_p107_c7"
    ],
    "chapter": 1,
    "type": "single",
    "question": "Tên đầy đủ của địa chỉ IP là:",
    "options": [
      "Internet Provider address",
      "Internet Processing address",
      "Internet Protocol address",
      "None of the above"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **Internet Protocol address**."
  },
  {
    "uid": "Q-007",
    "orig_ids": [
      "#24f56f",
      "#5924f5",
      "#d8b0c5",
      "hw1_3_p115_c13"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Thiết lập hệ thống kết nối liên mạng như sau: đường kết nối từ H1 đến H2 và H3 đi qua 2 router trung gian R1 và R2. H2 và H3 là 2 host kết với switch S1, và nối với router R2. Sơ đồ mạng được mô tả như bên dưới:\n```\n                                         /---- H2 (192.168.1.10/25)\nH1 (192.169.1.100/24) ---- R1 ---- R2 --- [S1]\n                                         \\---- H3 (192.168.1.20/25)\n```\nChạy `ping` từ H1 đến H2, bắt các gói tin IP trên kênh truyền từ R1 đến R2, những nhận định sau cái nào đúng?",
    "options": [
      "gói tin IP có địa chỉ nguồn là 192.169.1.100 và đích là 192.168.1.10",
      "gói tin IP có địa chỉ mạng nguồn là 192.169.1.0/24 và mạng đích là 192.168.1.0/24",
      "gói tin IP có địa chỉ mạng nguồn là 192.169.1.0/24 và mạng đích là 192.168.1.0/25",
      "gói tin IP chứa thông tin netmask là \"/25\" để báo cho các router biết cách lấy địa chỉ mạng từ địa chỉ đích"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **gói tin IP có địa chỉ nguồn là 192.169.1.100 và đích là 192.168.1.10**."
  },
  {
    "uid": "Q-008",
    "orig_ids": [
      "#1710cc",
      "#200e18",
      "hw1_1_p107_c1"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "Địa chỉ IP 152.16.168.196/28 và 162.16.168.30 có nằm trong cùng một mạng?",
    "options": [
      "Yes",
      "No"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **No**."
  },
  {
    "uid": "Q-009",
    "orig_ids": [
      "#4725b2",
      "#f5a847",
      "hw1_2_p109_c8"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Hệ thống mạng giả lập có kiến trúc và các địa chỉ IP như hình vẽ, được cấu hình để toàn bộ các trạm trong mạng ảo có thể kết nối Internet thông qua router R1.\n[Sơ đồ: Internet -- Máy host (10.0.2.2) -- R1 Gateway (10.0.2.15, 192.168.1.1). Mạng ảo 192.168.1.0/24 gồm máy A (IP=192.168.1.20, GW=192.168.1.1), máy B (IP=192.168.1.21, GW=192.168.1.1), R1 (192.168.1.1), R2 (192.168.1.2). Mạng 192.168.2.0/24 nối R2 (192.168.2.1) -- R3 (192.168.2.2). Mạng 192.168.3.0/24 nối R3 (192.168.3.1) -- máy X (IP=192.168.3.20, GW=192.168.3.1).]\nHãy triển khai trên môi trường thực hành và chọn những nhận định đúng sau đây:",
    "options": [
      "máy A chạy \"tracepath\" đến Google (8.8.8.8) thì dòng kết quả đầu tiên là default gateway của máy A",
      "máy X chạy \"tracepath\" đến Google (8.8.8.8) thì dòng kết quả đầu tiên là router R1",
      "máy A chạy \"tracepath\" đến máy X thì dòng kết quả đầu tiên là router R1",
      "máy A chạy \"tracepath\" đến máy X thì dòng kết quả đầu tiên là router R2"
    ],
    "correct": [
      0,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **máy A chạy \"tracepath\" đến Google (8.8.8.8) thì dòng kết quả đầu tiên là default gateway của máy A; máy A chạy \"tracepath\" đến máy X thì dòng kết quả đầu tiên là router R1**."
  },
  {
    "uid": "Q-010",
    "orig_ids": [
      "#11b12c",
      "#a10979",
      "#c11b12"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Thiết lập hệ thống kết nối liên mạng như sau: đường kết nối từ H1 đến H2 và H3 đi qua 3 router trung gian R1, R2 và R3. H2 và H3 là 2 host kết với R3. Sơ đồ mạng được mô tả như bên dưới:\n```\n                                         /---- H2 (192.168.128.100/25)\nH1 (192.168.1.100/24) ---- R1 ---- R2 --- [R3]\n                                         \\---- H3 (192.168.128.200/25)\n```\nCấu hình static routing trên R1 như sau (network >> next hope):\n1. 192.168.0.0/16 >> R2\n2. 192.168.128.0/24 >> R2\n3. 192.168.128.100/25 >> R2\n4. 192.168.128.200/25 >> R2\n5. 192.168.128.64/26 >> R2\nThực hiện `ping` từ H1 đến H2, R1 kiểm tra thấy có thể sử dụng những luật nào trong routing table để chuyển tiếp gói tin?",
    "options": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "correct": [
      0,
      1,
      2,
      4
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Địa chỉ đích 192.168.128.100 nằm trong phạm vi của: 192.168.0.0/16 (luật 1), 192.168.128.0/24 (luật 2), 192.168.128.0/25 (luật 3, chứa .0–.127) và 192.168.128.64/26 (luật 5, chứa .64–.127). Luật 4 (.128–.255) không chứa .100."
  },
  {
    "uid": "Q-011",
    "orig_ids": [
      "#106157",
      "#fb2805"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Thiết lập hệ thống kết nối liên mạng như sau: đường kết nối từ H1 đến H2 và H3 đi qua 3 router trung gian R1, R2 và R3. H2 và H3 là 2 host kết với R3. Sơ đồ mạng được mô tả như bên dưới:\n```\n                                         /---- H2 (192.168.128.100/25)\nH1 (192.168.1.100/24) ---- R1 ---- R2 --- [R3]\n                                         \\---- H3 (192.168.128.200/25)\n```\nĐể chuyển tiếp được gói tin từ H1 đến H2 và H3, bảng routing R2 được cấu hình với 2 luật (cú pháp luật: prefix >> next hop):\n```\n192.168.128.0/25 >> R3\n192.168.128.128/25 >> R3\n```\nĐể tối ưu bảng routing tại R2, 2 luật trên có thể được gộp bằng 1 luật \"gộp\". Những luật nào sau đây có thể sử dụng làm luật \"gộp\"?",
    "options": [
      "192.168.0.0/16 >> R3",
      "192.168.128.0/24 >> R3",
      "192.168.128.100/25 >> R3",
      "192.168.128.200/25 >> R3"
    ],
    "correct": [
      0,
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Hai subnet liền kề 192.168.128.0/25 (.0–.127) và 192.168.128.128/25 (.128–.255) cùng đi qua R3 nên có thể gộp thành 192.168.128.0/24 (chính xác nhất) hoặc 192.168.0.0/16 (bao trùm rộng hơn nếu không gây xung đột)."
  },
  {
    "uid": "Q-012",
    "orig_ids": [
      "#51297b"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "Hệ thống mạng giả lập có kiến trúc và các địa chỉ IP như hình vẽ.\n[Sơ đồ hệ thống mạng giả lập]\n- Internet --- Máy host (10.0.2.2) --- R1 Gateway (10.0.2.15 / 192.168.1.1)\n- Mạng ảo LAN1 (192.168.1.0/24): gồm máy A (IP=192.168.1.20, GW=192.168.1.1), máy B (IP=192.168.1.21, GW=192.168.1.1), R1 (192.168.1.1), R2 (192.168.1.2)\n- Mạng LAN2 (192.168.2.0/24): nối R2 (192.168.2.1) và R3 (192.168.2.2)\n- Mạng LAN3 (192.168.3.0/24): nối R3 (192.168.3.1) và máy X (IP=192.168.3.20, GW=192.168.3.1)\n\nĐể các trạm A và B kết nối được Internet thì bắt buộc cần cấu hình R1 là default gateway của mạng 192.168.1.0/24. Nhận định là đúng hay sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **Sai**."
  },
  {
    "uid": "Q-013",
    "orig_ids": [
      "#449c42",
      "#c449c4"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Hệ thống mạng giả lập có kiến trúc và các địa chỉ IP như hình vẽ, được cấu hình để toàn bộ các trạm trong mạng ảo có thể kết nối Internet thông qua router R1.\n[Sơ đồ: Internet -- Máy host (10.0.2.2) -- R1 Gateway (10.0.2.15, 192.168.1.1). Mạng ảo 192.168.1.0/24 gồm máy A (IP=192.168.1.20, GW=192.168.1.1), máy B (IP=192.168.1.21, GW=192.168.1.1), R1 (192.168.1.1), R2 (192.168.1.2). Mạng 192.168.2.0/24 nối R2 (192.168.2.1) -- R3 (192.168.2.2). Mạng 192.168.3.0/24 nối R3 (192.168.3.1) -- máy X (IP=192.168.3.20, GW=192.168.3.1).]\nThiết lập default gateway cho các trạm và các router trong hệ thống như thế nào?",
    "options": [
      "máy A, B có default gateway là R1",
      "router R2 có default gateway là R1",
      "router R3 có default gateway là R1",
      "máy X có default gateway là R1"
    ],
    "correct": [
      0,
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **máy A, B có default gateway là R1; router R2 có default gateway là R1**."
  },
  {
    "uid": "Q-014",
    "orig_ids": [
      "#23231b",
      "#31bb5f"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Hệ thống mạng giả lập có kiến trúc và các địa chỉ IP như hình vẽ. Các trạm A và B được cấu hình default gateway là R1 để có thể kết nối Internet thông qua router R1.\n[Sơ đồ: Internet -- Máy host (10.0.2.2) -- R1 Gateway (10.0.2.15, 192.168.1.1). Mạng ảo 192.168.1.0/24 gồm máy A (IP=192.168.1.20, GW=192.168.1.1), máy B (IP=192.168.1.21, GW=192.168.1.1), R1 (192.168.1.1), R2 (192.168.1.2). Mạng 192.168.2.0/24 nối R2 (192.168.2.1) -- R3 (192.168.2.2). Mạng 192.168.3.0/24 nối R3 (192.168.3.1) -- máy X (IP=192.168.3.20, GW=192.168.3.1).]\nĐể ping được từ A đến X, mức độ tối thiểu cần thêm vào các bảng routing trên từng router như thế nào?",
    "options": [
      "thêm vào bảng routing của R1 đường đi đến mạng 192.168.1.0",
      "thêm vào bảng routing của R1 đường đi đến mạng 192.168.2.0",
      "thêm vào bảng routing của R1 đường đi đến mạng 192.168.3.0",
      "thêm vào bảng routing của R2 đường đi đến mạng 192.168.1.0",
      "thêm vào bảng routing của R2 đường đi đến mạng 192.168.2.0",
      "thêm vào bảng routing của R2 đường đi đến mạng 192.168.3.0",
      "thêm vào bảng routing của R3 đường đi đến mạng 192.168.1.0",
      "thêm vào bảng routing của R3 đường đi đến mạng 192.168.2.0",
      "thêm vào bảng routing của R3 đường đi đến mạng 192.168.3.0"
    ],
    "correct": [
      2,
      5,
      6
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **thêm vào bảng routing của R1 đường đi đến mạng 192.168.3.0; thêm vào bảng routing của R2 đường đi đến mạng 192.168.3.0; thêm vào bảng routing của R3 đường đi đến mạng 192.168.1.0**."
  },
  {
    "uid": "Q-015",
    "orig_ids": [
      "#85b445",
      "#a85b44"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Thiết lập hệ thống kết nối liên mạng như sau: đường kết nối từ H1 đến H2 và H3 đi qua 3 router trung gian R1, R2 và R3. H2 và H3 là 2 host kết với R3. Sơ đồ mạng được mô tả như bên dưới:\n                                           /---- H2 (192.168.128.100/25)\nH1 (192.168.1.100/24) ---- R1 ---- R2 --- [R3]\n                                           \\---- H3 (192.168.128.200/25)\n\nCấu hình static routing trên R1 như sau (network >> next hop):\n1. 192.168.0.0/16 >> R2\n2. 192.168.128.0/24 >> R2\n3. 192.168.128.100/25 >> R2\n4. 192.168.128.200/25 >> R2\n5. 192.168.128.64/26 >> R2\n\nThực hiện ping từ H1 đến H2, R1 sử dụng luật nào trong routing table để chuyển tiếp gói tin?",
    "options": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "correct": [
      4
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **5**."
  },
  {
    "uid": "Q-016",
    "orig_ids": [
      "#f6ea4f"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Thiết lập hệ thống kết nối liên mạng như sau: đường kết nối từ H1 đến H2 và H3 đi qua 2 router trung gian R1 và R2. H2 và H3 là 2 host kết với switch S1, và nối với router R2. Sơ đồ mạng được mô tả như bên dưới:\n```\n                                         /---- H2 (192.168.1.10/25)\nH1 (192.168.1.100/24) ---- R1 ---- R2 --- [S1]\n                                         \\---- H3 (192.168.1.20/25)\n```\nNhững nhận định nào sau đây là đúng?",
    "options": [
      "R1 và R2 cùng vận hành routing với cơ chế classfull",
      "R1 và R2 cùng vận hành routing với cơ chế classless",
      "R1 chạy classfull routing, R2 chạy classless routing",
      "R1 chạy classless routing, R2 chạy classfull routing"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **R1 và R2 cùng vận hành routing với cơ chế classless**."
  },
  {
    "uid": "Q-017",
    "orig_ids": [
      "#3c8ebc-a",
      "#83c8eb-a"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "Cho sơ đồ kết nối mạng như sau: [Host (10.0.0.100/24, default gateway 10.0.0.1) nối qua Switch đến G1 (10.0.0.1/24) và G2 (10.0.0.2/24 nối với Network X). G1 có static route đến Network X via 10.0.0.2. Hoạt động: (1) DATA từ Host qua Switch đến G1; (2) G1 tra bảng route; (3) ICMP Redirect từ G1 đến Host; (4) DATA từ G1 qua Switch đến G2.]\nCác hoạt động đánh số từ 1 đến 4 trên hình vẽ là kết quả của lệnh `ping` sau đây:\n```\n$ ping 203.162.0.11\nPING 203.162.0.11 56(84) bytes of data.\nFrom 10.0.0.1: icmp_seq=1 Redirect Host (New nexthop: a.b.c.d)\n64 bytes from 203.162.0.11: icmp_seq=1 ttl=62 time=4.24 ms\nFrom 10.0.0.1: icmp_seq=1 Redirect Host (New nexthop: a.b.c.d)\n64 bytes from 203.162.0.11: icmp_seq=2 ttl=62 time=5.05 ms\n```\nCâu hỏi (a): Giá trị của a.b.c.d là 10.0.0.1",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-018",
    "orig_ids": [
      "#5845d5",
      "#95845d"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Cho sơ đồ kết nối mạng như sau: [Host 10.0.0.100/24 (default gateway 10.0.0.1) nối qua Switch đến G1 (10.0.0.1/24, static route đến Network X via 10.0.0.2) và G2 (10.0.0.2/24, nối Network X).]\nGiải thích:\n1. Gateway G1 có địa chỉ 10.0.0.1 nhận gói tin IP từ nguồn phát (là máy Host có địa chỉ 10.0.0.100) để gửi đến một máy trong Network X\n2. Gateway G1 kiểm tra bảng định tuyến của nó và phát hiện next hop là G2 (có địa chỉ 10.0.0.2).\n3. Địa chỉ next hop (G2) được xác định nằm cùng mạng với địa chỉ nguồn của gói tin IP (10.0.0.0/24). Như vậy là xuất hiện tình huống routing vòng vì trạm nguồn có thể gửi gói tin IP đến ngay G2 mà không cần đi qua G1). Kết quả là gói tin ICPM redirect được gửi đến nguồn phát, thông báo trạm nguồn có thể gửi trực tiếp gói tin qua gateway G2 (là đường không bị routing vòng).\n4. Gateway G1 vẫn tiếp tục chuyển tiếp gói tin đến G2 theo qui tắc như là next hop.\nHãy chọn các nhận định đúng:",
    "options": [
      "quá trình routing vòng vẫn tiếp diễn nhưng gói tin vẫn gửi đến đích",
      "Gói tin trả lời từ Network X về máy Host, đi qua G2 và vòng qua G1 rồi mới đến máy Host",
      "Máy Host gửi gói tin đến Network X phải chuyển tiếp qua G1 vì tại máy Host khai báo G1 là default gateway",
      "G1 xác định next hop cho gói tin gửi đến Network X là G2 vì nó được khai báo trong bảng routing của G1"
    ],
    "correct": [
      0,
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-019",
    "orig_ids": [
      "#913727",
      "hw1_2_p111_c11"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Cho sơ đồ mạng (192.168.1.0/24: A, B, R1, R2; 192.168.2.0/24: R2, R3; 192.168.3.0/24: R3, X). Các trạm A và B được cấu hình default gateway là R1 để có thể kết nối Internet thông qua router R1. Để ping được từ A đến X, mức độ tối thiểu cần thêm vào các bảng routing trên từng router như thế nào?",
    "options": [
      "Thêm vào bảng routing của R1 đường đi đến mạng 192.168.1.0.",
      "Thêm vào bảng routing của R1 đường đi đến mạng 192.168.2.0.",
      "Thêm vào bảng routing của R1 đường đi đến mạng 192.168.3.0.",
      "Thêm vào bảng routing của R2 đường đi đến mạng 192.168.1.0.",
      "Thêm vào bảng routing của R2 đường đi đến mạng 192.168.2.0.",
      "Thêm vào bảng routing của R2 đường đi đến mạng 192.168.3.0.",
      "Thêm vào bảng routing của R3 đường đi đến mạng 192.168.1.0.",
      "Thêm vào bảng routing của R3 đường đi đến mạng 192.168.2.0.",
      "Thêm vào bảng routing của R3 đường đi đến mạng 192.168.3.0."
    ],
    "correct": [
      2,
      5,
      6
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **Thêm vào bảng routing của R1 đường đi đến mạng 192.168.3.0.; Thêm vào bảng routing của R2 đường đi đến mạng 192.168.3.0.; Thêm vào bảng routing của R3 đường đi đến mạng 192.168.1.0.**."
  },
  {
    "uid": "Q-020",
    "orig_ids": [
      "#83c8eb-b"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "[Cùng sơ đồ và kết quả ping 203.162.0.11 từ Host 10.0.0.100/24 qua G1 10.0.0.1/24 đến G2 10.0.0.2/24 -> Network X ở câu #83c8eb]\nCâu hỏi (b): Gói tin số 1 trong hình vẽ là ICMP Echo Request có địa chỉ nguồn là 10.0.0.100 và đích là 203.162.0.11",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **Đúng**."
  },
  {
    "uid": "Q-021",
    "orig_ids": [
      "#83c8eb-c"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "[Cùng sơ đồ và kết quả ping 203.162.0.11 từ Host 10.0.0.100/24 qua G1 10.0.0.1/24 đến G2 10.0.0.2/24 -> Network X ở câu #83c8eb]\nCâu hỏi (c): Các địa chỉ IP và dữ liệu trong gói tin số 4 và gói tin số 1 là giống nhau",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **Đúng**."
  },
  {
    "uid": "Q-022",
    "orig_ids": [
      "#83c8eb-d"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "[Cùng sơ đồ và kết quả ping 203.162.0.11 từ Host 10.0.0.100/24 qua G1 10.0.0.1/24 đến G2 10.0.0.2/24 -> Network X ở câu #83c8eb]\nCâu hỏi (d): Gói tin ICMP Echo Reply không được thể hiện trên hình vẽ",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **Đúng**."
  },
  {
    "uid": "Q-023",
    "orig_ids": [
      "#83c8eb-e"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "[Cùng sơ đồ và kết quả ping 203.162.0.11 từ Host 10.0.0.100/24 qua G1 10.0.0.1/24 đến G2 10.0.0.2/24 -> Network X ở câu #83c8eb]\nCâu hỏi (e): ICMP Redirect thông báo đang có hiện tượng routing đi vòng. Để loại bỏ tình huống này, cần thêm một gateway nữa vào routing table của máy Host",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-024",
    "orig_ids": [
      "#3c8ebc-b"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "Cho sơ đồ kết nối mạng như sau:\n[Sơ đồ mạng ICMP Redirect]\n- Máy Host (10.0.0.100/24) có bảng định tuyến Active Routes: Destination 0.0.0.0, Netmask 0.0.0.0, Gateway 10.0.0.1.\n- Host kết nối qua Switch đến hai gateway cùng mạng 10.0.0.0/24: G1 (10.0.0.1/24) và G2 (10.0.0.2/24).\n- G2 kết nối trực tiếp đến Network X.\n- Bảng định tuyến trên G1 (bước 2): `G1# show ip route` -> `<Network X>, ubest/mbest: 1/0, *via 10.0.0.2, [1/0], 00:01:00, static`.\n- Các luồng gói tin đánh số trên hình: (1) DATA từ Host qua Switch đến G1; (2) G1 tra bảng routing; (3) G1 gửi ICMP Redirect về Host; (4) G1 chuyển tiếp DATA qua Switch đến G2.\n\nCác hoạt động đánh số từ 1 đến 4 là kết quả của lệnh `ping 203.162.0.11` từ Host (10.0.0.100).\nCâu hỏi (b): Gói tin số 1 trong hình vẽ là ICMP Echo Request có địa chỉ nguồn là 10.0.0.100 và đích là 203.162.0.11. Đúng hay Sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-025",
    "orig_ids": [
      "#3c8ebc-c"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "Cho sơ đồ kết nối mạng như sau:\n[Sơ đồ mạng ICMP Redirect]\n- Máy Host (10.0.0.100/24) có bảng định tuyến Active Routes: Destination 0.0.0.0, Netmask 0.0.0.0, Gateway 10.0.0.1.\n- Host kết nối qua Switch đến hai gateway cùng mạng 10.0.0.0/24: G1 (10.0.0.1/24) và G2 (10.0.0.2/24).\n- G2 kết nối trực tiếp đến Network X.\n- Bảng định tuyến trên G1 (bước 2): `G1# show ip route` -> `<Network X>, ubest/mbest: 1/0, *via 10.0.0.2, [1/0], 00:01:00, static`.\n- Các luồng gói tin đánh số trên hình: (1) DATA từ Host qua Switch đến G1; (2) G1 tra bảng routing; (3) G1 gửi ICMP Redirect về Host; (4) G1 chuyển tiếp DATA qua Switch đến G2.\n\nCác hoạt động đánh số từ 1 đến 4 là kết quả của lệnh `ping 203.162.0.11` từ Host (10.0.0.100).\nCâu hỏi (c): Các địa chỉ IP và dữ liệu trong gói tin số 4 và gói tin số 1 là giống nhau. Đúng hay Sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-026",
    "orig_ids": [
      "#3c8ebc-d"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "Cho sơ đồ kết nối mạng như sau:\n[Sơ đồ mạng ICMP Redirect]\n- Máy Host (10.0.0.100/24) có bảng định tuyến Active Routes: Destination 0.0.0.0, Netmask 0.0.0.0, Gateway 10.0.0.1.\n- Host kết nối qua Switch đến hai gateway cùng mạng 10.0.0.0/24: G1 (10.0.0.1/24) và G2 (10.0.0.2/24).\n- G2 kết nối trực tiếp đến Network X.\n- Bảng định tuyến trên G1 (bước 2): `G1# show ip route` -> `<Network X>, ubest/mbest: 1/0, *via 10.0.0.2, [1/0], 00:01:00, static`.\n- Các luồng gói tin đánh số trên hình: (1) DATA từ Host qua Switch đến G1; (2) G1 tra bảng routing; (3) G1 gửi ICMP Redirect về Host; (4) G1 chuyển tiếp DATA qua Switch đến G2.\n\nCác hoạt động đánh số từ 1 đến 4 là kết quả của lệnh `ping 203.162.0.11` từ Host (10.0.0.100).\nCâu hỏi (d): Gói tin ICMP Echo Reply không được thể hiện trên hình vẽ. Đúng hay Sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-027",
    "orig_ids": [
      "#3c8ebc-e"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "Cho sơ đồ kết nối mạng như sau:\n[Sơ đồ mạng ICMP Redirect]\n- Máy Host (10.0.0.100/24) có bảng định tuyến Active Routes: Destination 0.0.0.0, Netmask 0.0.0.0, Gateway 10.0.0.1.\n- Host kết nối qua Switch đến hai gateway cùng mạng 10.0.0.0/24: G1 (10.0.0.1/24) và G2 (10.0.0.2/24).\n- G2 kết nối trực tiếp đến Network X.\n- Bảng định tuyến trên G1 (bước 2): `G1# show ip route` -> `<Network X>, ubest/mbest: 1/0, *via 10.0.0.2, [1/0], 00:01:00, static`.\n- Các luồng gói tin đánh số trên hình: (1) DATA từ Host qua Switch đến G1; (2) G1 tra bảng routing; (3) G1 gửi ICMP Redirect về Host; (4) G1 chuyển tiếp DATA qua Switch đến G2.\n\nCác hoạt động đánh số từ 1 đến 4 là kết quả của lệnh `ping 203.162.0.11` từ Host (10.0.0.100).\nCâu hỏi (e): ICMP Redirect thông báo đang có hiện tượng routing đi vòng. Để loại bỏ tình huống này, cần thêm một gateway nữa vào routing table của máy Host. Đúng hay Sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-028",
    "orig_ids": [
      "#c4e6c2"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Hệ thống mạng giả lập có kiến trúc và các địa chỉ IP như hình vẽ, được cấu hình để toàn bộ các trạm trong mạng ảo có thể kết nối Internet thông qua router R1.\n[Sơ đồ hệ thống mạng giả lập]\n- Internet --- Máy host (10.0.2.2) --- R1 Gateway (10.0.2.15 / 192.168.1.1)\n- Mạng ảo LAN1 (192.168.1.0/24): gồm máy A (IP=192.168.1.20, GW=192.168.1.1), máy B (IP=192.168.1.21, GW=192.168.1.1), R1 (192.168.1.1), R2 (192.168.1.2)\n- Mạng LAN2 (192.168.2.0/24): nối R2 (192.168.2.1) và R3 (192.168.2.2)\n- Mạng LAN3 (192.168.3.0/24): nối R3 (192.168.3.1) và máy X (IP=192.168.3.20, GW=192.168.3.1)\n\nHãy cho biết những nhận định nào sau đây là đúng?",
    "options": [
      "bảng routing của R1 có prefix LAN1 (192.168.1.0/24) với next hop chính là R1",
      "bảng routing của R1 có prefix mạng NAT (10.0.2.0/24) với next hop là máy host",
      "bảng routing của R1 có prefix LAN2 (192.168.2.0/24) với next hop chính là R2",
      "bảng routing của R1 có prefix LAN3 (192.168.3.0/24) với next hop là R3",
      "bảng routing của R1 có prefix LAN3 (192.168.3.0/24) với next hop là R2"
    ],
    "correct": [
      2,
      4
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **bảng routing của R1 có prefix LAN2 (192.168.2.0/24) với next hop chính là R2; bảng routing của R1 có prefix LAN3 (192.168.3.0/24) với next hop là R2**."
  },
  {
    "uid": "Q-029",
    "orig_ids": [
      "#299297"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "Địa chỉ IP 162.16.168.196/28 và 162.16.168.196/30 có nằm trong cùng một mạng?",
    "options": [
      "Yes",
      "No"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Hai địa chỉ có cùng giá trị IP nhưng khác độ dài mặt nạ mạng (/28 có bước nhảy 16: .192–.207; /30 có bước nhảy 4: .196–.199) nên có Net ID khác nhau (.192 vs .196), không nằm chung một mạng."
  },
  {
    "uid": "Q-030",
    "orig_ids": [
      "#2f3116-a"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "Cho sơ đồ ICMP Redirect: Host (10.0.0.100/24, default gateway 10.0.0.1) nối qua Switch tới G1 (10.0.0.1/24) và G2 (10.0.0.2/24 nối Network X). G1 có static route tới Network X qua 10.0.0.2. Host chạy `ping 203.162.0.11` nhận thông báo `From 10.0.0.1: icmp_seq=1 Redirect Host (New nexthop: a.b.c.d)`. Nhận định (a): Giá trị của a.b.c.d là 10.0.0.1.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-031",
    "orig_ids": [
      "#2f3116-b"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "Trong sơ đồ ICMP Redirect (Host 10.0.0.100/24 ping 203.162.0.11 qua G1 10.0.0.1 -> G2 10.0.0.2), nhận định (b): Gói tin số 1 (từ Host lên G1) là ICMP Echo Request có địa chỉ nguồn là 10.0.0.100 và đích là 203.162.0.11.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-032",
    "orig_ids": [
      "#2f3116-c"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "Trong sơ đồ ICMP Redirect (gói số 1 từ Host -> G1, gói số 4 từ G1 chuyển tiếp sang G2), nhận định (c): Các địa chỉ IP và dữ liệu trong gói tin số 4 và gói tin số 1 là giống nhau.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-033",
    "orig_ids": [
      "#2f3116-d"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "Trong sơ đồ ICMP Redirect minh họa 4 bước (1: DATA Host->G1, 2: G1 tra bảng định tuyến, 3: G1 gửi ICMP Redirect cho Host, 4: G1 đẩy DATA sang G2), nhận định (d): Gói tin ICMP Echo Reply không được thể hiện trên hình vẽ.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-034",
    "orig_ids": [
      "#2f3116-e"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "Trong sơ đồ ICMP Redirect (Host 10.0.0.100 -> G1 10.0.0.1 -> G2 10.0.0.2 -> Network X), nhận định (e): ICMP Redirect thông báo đang có hiện tượng routing đi vòng. Để loại bỏ tình huống này, cần thêm một gateway nữa vào routing table của máy Host.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-035",
    "orig_ids": [
      "#525989"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Trong tình huống ICMP Redirect (Host 10.0.0.100 có default gateway G1 10.0.0.1; G1 có route tới Network X qua G2 10.0.0.2 cùng mạng 10.0.0.0/24; G1 gửi ICMP Redirect về Host và vẫn chuyển tiếp gói tin tới G2), hãy chọn các nhận định đúng:",
    "options": [
      "quá trình routing vòng vẫn tiếp diễn nhưng gói tin vẫn gửi đến đích",
      "Gói tin trả lời từ Network X về máy Host, đi qua G2 và vòng qua G1 rồi mới đến máy Host",
      "Máy Host gửi gói tin đến Network X phải chuyển tiếp qua G1 vì tại máy Host khai báo G1 là default gateway",
      "G1 xác định next hop cho gói tin gửi đến Network X là G2 vì nó được khai báo trong bảng routing của G1"
    ],
    "correct": [
      0,
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-036",
    "orig_ids": [
      "#9ff26d"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Hệ thống mạng giả lập gồm LAN1 (192.168.1.0/24) chứa A (.1.20, GW .1.1), B (.1.21, GW .1.1), R1 (.1.1 & 10.0.2.15 nối Internet qua Host 10.0.2.2), R2 (.1.2 & .2.1 nối LAN2 192.168.2.0/24), R3 (.2.2 & .3.1 nối LAN3 192.168.3.0/24) chứa X (.3.20, GW .3.1). Toàn bộ các trạm kết nối được với nhau và Internet qua R1. Chọn những nhận định đúng:",
    "options": [
      "máy A chạy \"tracepath\" đến Google (8.8.8.8) thì dòng kết quả đầu tiên là default gateway của máy A",
      "máy X chạy \"tracepath\" đến Google (8.8.8.8) thì dòng kết quả đầu tiên là router R1",
      "máy A chạy \"tracepath\" đến máy X thì dòng kết quả đầu tiên là router R1",
      "máy A chạy \"tracepath\" đến máy X thì dòng kết quả đầu tiên là router R2"
    ],
    "correct": [
      0,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **máy A chạy \"tracepath\" đến Google (8.8.8.8) thì dòng kết quả đầu tiên là default gateway của máy A; máy A chạy \"tracepath\" đến máy X thì dòng kết quả đầu tiên là router R1**."
  },
  {
    "uid": "Q-037",
    "orig_ids": [
      "#3165f0"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Trong hệ thống LAN1 (A, B, R1, R2) - LAN2 (R2, R3) - LAN3 (R3, X) được cấu hình để toàn bộ các trạm kết nối Internet qua R1, thiết lập default gateway cho các trạm và các router trong hệ thống như thế nào?",
    "options": [
      "máy A, B có default gateway là R1",
      "router R2 có default gateway là R1",
      "router R3 có default gateway là R1",
      "máy X có default gateway là R1"
    ],
    "correct": [
      0,
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **máy A, B có default gateway là R1; router R2 có default gateway là R1**."
  },
  {
    "uid": "Q-038",
    "orig_ids": [
      "#1ab5dc"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "Trong hệ thống LAN1 (192.168.1.0/24 có A, B, R1 nối Internet, R2 nối LAN2-R3-LAN3), để các trạm A và B kết nối được Internet thì bắt buộc cần cấu hình R1 là default gateway của mạng 192.168.1.0/24. Nhận định là đúng hay sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **Sai**."
  },
  {
    "uid": "Q-039",
    "orig_ids": [
      "#0e4b33"
    ],
    "chapter": 1,
    "type": "single",
    "question": "Sơ đồ: H1 (192.168.1.100/24) ---- R1 ---- R2 --- [R3] nối H2 (192.168.128.100/25) và H3 (192.168.128.200/25).\nRouting table trên R1:\n1. 192.168.0.0/16 - next hop: R2\n2. 192.168.128.0/24 - next hop: R2\n3. 192.168.128.100/25 - next hop: R2\n4. 192.168.128.200/25 - next hop: R2\n5. 192.168.128.64/26 - next hop: R2\nThực hiện ping từ H1 đến H2, R1 quyết định sử dụng luật nào trong routing table để chuyển tiếp gói tin?",
    "options": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "correct": [
      4
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Theo quy tắc Longest Prefix Match (khớp tiền tố dài nhất), địa chỉ 192.168.128.100 khớp với /16, /24, /25 (.0–.127) và /26 (.64–.127). Luật /26 có độ dài tiền tố lớn nhất nên được router chọn để chuyển tiếp."
  },
  {
    "uid": "Q-040",
    "orig_ids": [
      "#dfee48"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Hệ thống LAN1 (192.168.1.0/24) - R2 - LAN2 (192.168.2.0/24) - R3 - LAN3 (192.168.3.0/24), R1 nối LAN1 và mạng NAT 10.0.2.0/24 tới máy host để ra Internet. Hãy cho biết những nhận định nào sau đây là đúng?",
    "options": [
      "bảng routing của R1 có prefix LAN1 (192.168.1.0/24) với next hop chính là R1",
      "bảng routing của R1 có prefix mạng NAT (10.0.2.0/24) với next hop là máy host",
      "bảng routing của R1 có prefix LAN2 (192.168.2.0/24) với next hop chính là R2",
      "bảng routing của R1 có prefix LAN3 (192.168.3.0/24) với next hop là R3",
      "bảng routing của R1 có prefix LAN3 (192.168.3.0/24) với next hop là R2"
    ],
    "correct": [
      2,
      4
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **bảng routing của R1 có prefix LAN2 (192.168.2.0/24) với next hop chính là R2; bảng routing của R1 có prefix LAN3 (192.168.3.0/24) với next hop là R2**."
  },
  {
    "uid": "Q-041",
    "orig_ids": [
      "mooc_p004_q1"
    ],
    "chapter": 1,
    "type": "single",
    "question": "Internet được tổ chức và vận hành theo mô hình phân cấp. Nó được thể hiện ở quan điểm nào sau đây?",
    "options": [
      "Downlink và Uplink là 2 loại kết nối giữa các công ty hạ tầng đường truyền, được triển khai theo cùng một công nghệ kết nối nhưng cách tính giá thành khác nhau.",
      "Internet là mạng của các mạng.",
      "Các công ty hạ tầng kết nối mua lưu lượng kết nối (traffic) từ hạ tầng cấp dưới và bán cho hạ tầng cấp trên.",
      "Các công ty đường truyền liên kết với nhau theo chiều ngang (peering) để tạo nên một hạ tầng mạng rất lớn, phủ sóng toàn cầu."
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **Các công ty hạ tầng kết nối mua lưu lượng kết nối (traffic) từ hạ tầng cấp dưới và bán cho hạ tầng cấp trên.**."
  },
  {
    "uid": "Q-042",
    "orig_ids": [
      "mooc_p004_q2"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "ISP là nhà cung cấp hạ tầng kết nối backbone cho người sử dụng trong một quốc gia. Ở Việt Nam có một số ISP như Viettel, VNPT, FPT, v.v... Các ISP luôn hoạt động ở mức 3 trong mô hình phân tầng kết nối hạ tầng Internet. Đúng hay sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **Sai**."
  },
  {
    "uid": "Q-043",
    "orig_ids": [
      "mooc_p006_c1"
    ],
    "chapter": 1,
    "type": "short",
    "question": "Truyền dữ liệu trên tầng IP được thực thi bằng cách chuyển tiếp gói tin IP giữa các router. Mỗi bước chuyển tiếp đó gọi là một bước nhảy. Bước nhảy đầu tiên (FHR) và bước nhảy cuối cùng (LHR) của gói tin IP gắn với thiết bị Internet Box tại các mạng gia đình. Trong ngôn ngữ chuyên môn mạng máy tính (tiếng Anh), bước nhảy này được gọi là gì?",
    "options": [],
    "correct": "hop",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **hop**."
  },
  {
    "uid": "Q-044",
    "orig_ids": [
      "mooc_p006_c2"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "Trong mỗi bước nhảy của gói tin IP, 2 router gửi và nhận gói tin IP cho nhau thông qua kết nối ở tầng 2 (Data Link). Như vậy, 2 router này luôn phải được kết nối với nhau trực tiếp thông qua một kênh truyền vật lý. Nhận định này đúng hay sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **Đúng**."
  },
  {
    "uid": "Q-045",
    "orig_ids": [
      "mooc_p006_c3"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Trong quá trình chuyển tiếp gói tin IP tại mỗi router, cần một cơ chế để xác định đường đi tiếp theo cho gói tin IP. Hãy lựa chọn các nhận định đúng về cơ chế tìm đường này:",
    "options": [
      "Router chạy một số thuật toán (như là Dijkstra) để xác định bước chuyển tiếp theo mỗi khi nhận được một gói tin IP.",
      "Bảng định tuyến được sử dụng để tra cứu bước chuyển tiếp theo cho gói tin IP. Như vậy TẤT CẢ các đường đi có thể của gói tin IP trên mạng Internet đều phải được có mặt trong bảng định tuyến của router.",
      "Việc liệt kê tất cả đường đi có thể trên mạng Internet (đến từng địa chỉ đích) cho từng router khiến router trở nên quá tải trong xử lý, và đây là điểm nghẽn của phương pháp chuyển tiếp gói tin IP hiện tại.",
      "Tính chất phân cấp trong cơ cấu các mạng hạ tầng của Internet cho phép tối ưu bảng định tuyến. Giống như nhiều xe oto đi từ một tỉnh phía nam đến nhiều địa chỉ ở các quận/huyện khác nhau trong Hà Nội, thì chỉ cần sử dụng chung một chỉ dẫn đường đi đến cửa ngõ phía nam của Hà Nội (sau đó khi vào trong Hà Nội thì sẽ được chỉ dẫn tiếp đến từng quận/huyện)"
    ],
    "correct": [
      1,
      2,
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **Bảng định tuyến được sử dụng để tra cứu bước chuyển tiếp theo cho gói tin IP. Như vậy TẤT CẢ các đường đi có thể của gói tin IP trên mạng Internet đều phải được có mặt trong bảng định tuyến của router.; Việc liệt kê tất cả đường đi có thể trên mạng Internet (đến từng địa chỉ đích) cho từng router khiến router trở nên quá tải trong xử lý, và đây là điểm nghẽn của phương pháp chuyển tiếp gói tin IP hiện tại.; Tính chất phân cấp trong cơ cấu các mạng hạ tầng của Internet cho phép tối ưu bảng định tuyến. Giống như nhiều xe oto đi từ một tỉnh phía nam đến nhiều địa chỉ ở các quận/huyện khác nhau trong Hà Nội, thì chỉ cần sử dụng chung một chỉ dẫn đường đi đến cửa ngõ phía nam của Hà Nội (sau đó khi vào trong Hà Nội thì sẽ được chỉ dẫn tiếp đến từng quận/huyện)**."
  },
  {
    "uid": "Q-046",
    "orig_ids": [
      "hw1_2_p109_c9"
    ],
    "chapter": 1,
    "type": "boolean",
    "question": "Cho sơ đồ mạng (Mạng 192.168.1.0/24 gồm A, B, R1 Gateway -> Internet, R2 -> R3 -> X). Để các trạm A và B kết nối được Internet thì bắt buộc cần cấu hình R1 là default gateway của mạng 192.168.1.0/24. Nhận định này là đúng hay sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **Sai**."
  },
  {
    "uid": "Q-047",
    "orig_ids": [
      "hw1_2_p110_c10"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Cho sơ đồ mạng (Mạng 192.168.1.0/24 gồm A, B, R1 Gateway -> Internet, R2; Mạng 192.168.2.0/24 gồm R2, R3; Mạng 192.168.3.0/24 gồm R3, X). Thiết lập default gateway cho các trạm và các router trong hệ thống như thế nào?",
    "options": [
      "Máy A, B có default gateway là R1.",
      "Router R2 có default gateway là R1.",
      "Router R3 có default gateway là R1.",
      "Máy X có default gateway là R1."
    ],
    "correct": [
      0,
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **Máy A, B có default gateway là R1.; Router R2 có default gateway là R1.**."
  },
  {
    "uid": "Q-048",
    "orig_ids": [
      "hw1_3_p115_c14"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Thiết lập hệ thống kết nối liên mạng: H1 (192.168.1.100/24) qua R1, R2, R3 đến H2 (192.168.128.100/25) và H3 (192.168.128.200/25). Cấu hình static routing trên R1 gồm 5 luật. Thực hiện ping từ H1 đến H2, R1 kiểm tra thấy có thể sử dụng những luật nào trong routing table để chuyển tiếp gói tin?",
    "options": [
      "Luật 1: 192.168.0.0/16 >> R2.",
      "Luật 2: 192.168.128.0/24 >> R2.",
      "Luật 3: 192.168.128.100/25 >> R2.",
      "Luật 4: 192.168.128.200/25 >> R2.",
      "Luật 5: 192.168.128.64/26 >> R2."
    ],
    "correct": [
      0,
      1,
      2,
      4
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Địa chỉ đích 192.168.128.100 nằm trong phạm vi của: 192.168.0.0/16 (luật 1), 192.168.128.0/24 (luật 2), 192.168.128.0/25 (luật 3, chứa .0–.127) và 192.168.128.64/26 (luật 5, chứa .64–.127). Luật 4 (.128–.255) không chứa .100."
  },
  {
    "uid": "Q-049",
    "orig_ids": [
      "hw1_3_p115_c15"
    ],
    "chapter": 1,
    "type": "single",
    "question": "Cùng sơ đồ và cấu hình 5 luật static routing trên R1 (Luật 1: 192.168.0.0/16 >> R2; Luật 2: 192.168.128.0/24 >> R2; Luật 3: 192.168.128.100/25 >> R2; Luật 4: 192.168.128.200/25 >> R2; Luật 5: 192.168.128.64/26 >> R2). Thực hiện ping từ H1 (192.168.1.100/24) đến H2 (192.168.128.100/25), R1 sử dụng luật nào trong routing table để chuyển tiếp gói tin?",
    "options": [
      "Luật 1.",
      "Luật 2.",
      "Luật 3.",
      "Luật 4.",
      "Luật 5."
    ],
    "correct": [
      4
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **Luật 5.**."
  },
  {
    "uid": "Q-050",
    "orig_ids": [
      "hw1_3_p116_c16"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Thiết lập hệ thống: H1 (192.168.1.100/24) qua R1, R2, R3 đến H2 (192.168.128.100/25) và H3 (192.168.128.200/25). Bảng routing R2 có 2 luật: 192.168.128.0/25 >> R3 và 192.168.128.128/25 >> R3. Để tối ưu, 2 luật này có thể được gộp lại. Những luật nào sau đây có thể sử dụng làm luật \"gộp\"?",
    "options": [
      "192.168.0.0/16 >> R3.",
      "192.168.128.0/24 >> R3.",
      "192.168.128.100/25 >> R3.",
      "192.168.128.200/25 >> R3."
    ],
    "correct": [
      0,
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Hai subnet liền kề 192.168.128.0/25 (.0–.127) và 192.168.128.128/25 (.128–.255) cùng đi qua R3 nên có thể gộp thành 192.168.128.0/24 (chính xác nhất) hoặc 192.168.0.0/16 (bao trùm rộng hơn nếu không gây xung đột)."
  },
  {
    "uid": "Q-051",
    "orig_ids": [
      "hw1_3_p116_c17"
    ],
    "chapter": 1,
    "type": "multi",
    "question": "Dựa trên sơ đồ hệ thống: H1 (192.169.1.100/24) ---- R1 ---- R2 --- [S1] -> H2 (192.168.1.10/25) & H3 (192.168.1.20/25). Những nhận định nào sau đây là đúng?",
    "options": [
      "R1 và R2 cùng vận hành routing với cơ chế classfull.",
      "R1 và R2 cùng vận hành routing với cơ chế classless.",
      "R1 chạy classfull routing, R2 chạy classless routing.",
      "R1 chạy classless routing, R2 chạy classfull routing."
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 1 (Internetworking & Định tuyến IP tĩnh/CIDR): Đáp án chính xác là **R1 và R2 cùng vận hành routing với cơ chế classless.**."
  },
  {
    "uid": "Q-052",
    "orig_ids": [
      "#690692",
      "#6b15c2",
      "#92e36b",
      "hw2_1_p126_c23"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "So với các router \"không thông minh\" (chỉ hỗ trợ định tuyến tĩnh - thủ công) chỉ có tầng Data Plane chứa bảng routing để phục vụ xử lý di chuyển các gói tin IP, các router \"thông minh\" hỗ trợ phương pháp định tuyến động (ví dụ RIP) cần có thêm tầng Control Plane để liên lạc với nhau và tự động tính toán đường đi tối ưu.\nTrong giao thức RIP, router xác định một RTE từ Control Plane và đưa vào Data Plane vào thời điểm nào?",
    "options": [
      "Mỗi khi router nhận được gói tin RIP",
      "Mỗi khi router nhận được gói tin IP và xác định được bước nhảy kế tiếp (next hop)",
      "Khi các giá trị Metric được cập nhật trong Control Plane",
      "Khi các giá trị Metric được cập nhật trong Data Plane"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Khi các giá trị Metric được cập nhật trong Control Plane**."
  },
  {
    "uid": "Q-053",
    "orig_ids": [
      "#4b66b2",
      "#a4b66b",
      "hw2_1_p126_c24"
    ],
    "chapter": 2,
    "type": "boolean",
    "question": "Mục tiêu của giao thức RIP là giúp các router tự động liên lạc với nhau để xác định tất cả các đường đi có thể từ một router đến các mạng đích. Ngoài ra còn cho phép tính toán \"khoảng cách\" từ mỗi router đến mạng đích (được đo bằng số router trung gian). Nhận định này đúng hay sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Đúng**."
  },
  {
    "uid": "Q-054",
    "orig_ids": [
      "#89ccbd",
      "#c1b89c",
      "#cbdf7b",
      "hw2_1_p126_c25"
    ],
    "chapter": 2,
    "type": "boolean",
    "question": "So sánh `routing protocol` và `routed protocol`, phát biểu sau đây đúng hay sai: routing protocol được các router sử dụng để xây dựng dữ liệu trong Control Plane, routed protocol là giao thức chuyển tiếp gói tin IP dựa trên bảng routing nằm ở Data Plane.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Đúng**."
  },
  {
    "uid": "Q-055",
    "orig_ids": [
      "#6f6951",
      "#8705d6",
      "#ospf-5",
      "hw3_1_p134_c33"
    ],
    "chapter": 2,
    "type": "boolean",
    "question": "Nhận định sau đúng hay sai?\nMô hình OSPF single area giải quyết được nhược điểm cơ bản của mô hình RIP là các việc xác định đường đi tối ưu cho gói tin sẽ được cập nhật theo trạng thái đường truyền. Các gói tin không bị dồn theo một đường đi cố định dẫn đến nghẽn kết nối trong khi đường đi khác đang \"thông thoáng\".",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Đúng**."
  },
  {
    "uid": "Q-056",
    "orig_ids": [
      "#ab1f76",
      "#e824aa",
      "#ospf-4",
      "hw3_1_p134_c34"
    ],
    "chapter": 2,
    "type": "boolean",
    "question": "Nhận định sau đúng hay sai?\nRIP sử dụng phương pháp định tuyến dựa trên khoảng cách (distance vector) trong khi OSPF sử dụng phương pháp định tuyến dựa trên trạng thái đường truyền (link state). Cả hai giao thức định tuyến này cùng hướng đến mục tiêu tự động xây dựng bảng routing dựa trên cơ chế router tự động xác định láng giềng bằng ICMP và lan tỏa các thông điệp RIP hoặc OSPF.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Sai**."
  },
  {
    "uid": "Q-057",
    "orig_ids": [
      "#e1597e",
      "#e71d0e",
      "#ospf-0-ip",
      "hw3_1_p134_c35"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Địa chỉ IP nào được các router OSPF sử dụng để trao đổi LSA:",
    "options": [
      "224.0.0.5",
      "224.0.1.5",
      "224.0.0.2",
      "224.0.0.1"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "OSPF chạy trực tiếp trên tầng IP (Protocol Number = 89) và dùng địa chỉ multicast 224.0.0.5 (All OSPF Routers) để trao đổi Hello và lan tỏa LSA."
  },
  {
    "uid": "Q-058",
    "orig_ids": [
      "#61d42f",
      "#f26076",
      "#ospf-e-proto",
      "hw3_1_p134_c36"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Hãy chọn nhận định đúng",
    "options": [
      "OSPF sử dụng TCP để truyền dữ liệu.",
      "OSPF sử dụng UDP để truyền dữ liệu.",
      "OSPF sử dụng mã 98 để vận hành trực tiếp trên tầng IP.",
      "Không có câu nào đúng trong các câu kể trên."
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "OSPF không chạy trên TCP hay UDP mà đóng gói trực tiếp trên tầng IP với Protocol Number = 89 (không phải 98) → do đó cả 3 phương án đầu đều sai."
  },
  {
    "uid": "Q-059",
    "orig_ids": [
      "#151891",
      "#1dbbd3",
      "#ospf-e-dr",
      "hw3_1_p134_c37"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Giá trị nào (hoặc những giá trị nào) quyết định đến kết quả quá trình lựa chọn Designated Router trong giao thức OSPF Hello?",
    "options": [
      "IP Address",
      "Router ID",
      "Priority",
      "Code version"
    ],
    "correct": [
      1,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong OSPF Hello, quá trình bầu DR/BDR xét Priority cao nhất trước (Priority = 0 sẽ không tham gia bầu); nếu Priority bằng nhau thì chọn Router ID cao nhất."
  },
  {
    "uid": "Q-060",
    "orig_ids": [
      "#58d3c8",
      "#8efea2",
      "#ospf-0-cost",
      "hw3_1_p134_c38"
    ],
    "chapter": 2,
    "type": "boolean",
    "question": "Nhận định sau đúng hay sai?\nGiá trị cost của Link State tăng lên tỷ lệ theo tốc độ đường truyền của kết nối mạng tăng lên.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Sai! OSPF Cost = Reference Bandwidth (10^8 bps) / Interface Bandwidth → Cost tỷ lệ NGHỊCH với tốc độ đường truyền (đường càng nhanh, Cost càng nhỏ)."
  },
  {
    "uid": "Q-061",
    "orig_ids": [
      "#55a33d",
      "#da2022",
      "#ospf-8-bw",
      "hw3_1_p134_c39"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Để thiết lập cost của kết nối mạng trong cấu hình OSPF, trong môi trường thực hành, khai báo nào trong cấu hình interface của router cho phép thiết lập cost=1563?",
    "options": [
      "bandwidth 64",
      "ospf cost 1563",
      "bandwidth 56",
      "bandwidth 64k",
      "bandwidth 56k"
    ],
    "correct": [
      0,
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Với Reference Bandwidth mặc định 100,000 kbps: 100,000 / 64 = 1562.5 (làm tròn 1563) nên dùng `bandwidth 64` (đơn vị mặc định kbps) hoặc gán trực tiếp `ospf cost 1563`."
  },
  {
    "uid": "Q-062",
    "orig_ids": [
      "#856c2c",
      "#cca618",
      "#ospf-4-lsa",
      "hw3_1_p135_c40"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Hệ thống kết nối liên mạng có sơ đồ kết nối như sau:\n```\n192.169.1.0/24      192.169.2.0/24\n      \\                  /\n       R1 ----------- R2\n       |              |\n       R4 ----------- R3\n      /                  \\\n192.169.4.0/24      192.169.3.0/24\n(4 router nối vòng với nhau, và mỗi router nối với 1 bussiness network).\n```\nCác LSA lan tỏa trong area này bao gồm?",
    "options": [
      "4 router-LSA",
      "8 router-LSA",
      "12 router-LSA",
      "1 network-LSA",
      "4 network-LSA",
      "8 network-LSA"
    ],
    "correct": [
      0,
      4
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **4 router-LSA; 4 network-LSA**."
  },
  {
    "uid": "Q-063",
    "orig_ids": [
      "#58f17c",
      "#7bdf95",
      "#a76f7b",
      "hw4_1_p142_c45"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Trong các LSA sau đây, LSA nào chứa thông tin cho phép xây dựng đồ thị mô phỏng kết nối liên mạng (không quan tâm đến cost các cạnh)?",
    "options": [
      "router-LSA",
      "network-LSA",
      "summary-LSA",
      "external-LSA"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **network-LSA**."
  },
  {
    "uid": "Q-064",
    "orig_ids": [
      "#525af6",
      "#af6035",
      "#ca77bf",
      "hw4_1_p143_c49"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Trong mô hình OSPF multi area, đồ thị được xây dựng tại các router nhằm mô phỏng sơ đồ kết nối mạng. LSA nào được lan truyền để cập nhật giá (cost) của đường đi từ một đỉnh đến nút lá của đồ thị?",
    "options": [
      "router-LSA",
      "network-LSA",
      "summary-LSA",
      "external-LSA"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **summary-LSA**."
  },
  {
    "uid": "Q-065",
    "orig_ids": [
      "#1f2b0d",
      "#37d4e5",
      "#d3027f",
      "hw4_1_p143_c50"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Trong giao thức OSPF, LSA nào có thể chứa thông tin trạng thái kết nối mạng",
    "options": [
      "router-LSA",
      "network-LSA",
      "summary-LSA",
      "external-LSA"
    ],
    "correct": [
      0,
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **router-LSA; summary-LSA; external-LSA**."
  },
  {
    "uid": "Q-066",
    "orig_ids": [
      "#0f2762",
      "#364170",
      "#b7dc2b",
      "hw4_1_p144_c52"
    ],
    "chapter": 2,
    "type": "boolean",
    "question": "Nhận định sau đấy đúng hay sai? Trong hệ thống OSPF multi area, các router luôn cập nhật đầy đủ hình trạng mạng và trạng thái các kết nối mạng vào LS Database để mỗi router có thể xây dựng bản đồ đầy đủ của hệ thống.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Sai**."
  },
  {
    "uid": "Q-067",
    "orig_ids": [
      "#145f94",
      "#efbc2e",
      "hw4_3_p151_q1"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Từ khóa nào dùng để khai báo một vùng (area) là `totally stub`?",
    "options": [
      "totally stub",
      "stub totally",
      "no-summary",
      "summarize"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **no-summary**."
  },
  {
    "uid": "Q-068",
    "orig_ids": [
      "#b1f1a3",
      "#bb1f1a",
      "#c8add5",
      "hw4_3_p151_q3"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Cú pháp để khai bào area 3 là dạng totally stub trong môi trường Quagga/FRR là gì?",
    "options": [
      "area 3 no-summary",
      "area 3 stub no-summary",
      "area 3 stub",
      "area 3 stub summary"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **area 3 stub no-summary**."
  },
  {
    "uid": "Q-069",
    "orig_ids": [
      "#3684b8",
      "#3c071a",
      "#c071a7",
      "hw4_3_p151_q4"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Cú pháp cấu hình area 10 là loại Stub trong môi trường Quagga/FRR là gì?",
    "options": [
      "area 10 stub",
      "router ospf 1",
      "router ospf id 1",
      "area 10 stub enable"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **area 10 stub**."
  },
  {
    "uid": "Q-070",
    "orig_ids": [
      "#0d69cf",
      "#976058",
      "#dd9760",
      "hw4_3_p151_q5"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Các area stub được sử dụng trong OSPF với mục đích:",
    "options": [
      "giảm thời gian LSA flooding",
      "giảm LS database size",
      "giảm routing table size",
      "tất cả các ý trên"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **tất cả các ý trên**."
  },
  {
    "uid": "Q-071",
    "orig_ids": [
      "#0dbe3a",
      "#3adee2",
      "hw2_1_p125_c20"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Trong giao thức RIPv1, quá trình router xác định các router láng giềng thì gói tin nào được sử dụng?",
    "options": [
      "RIP Hello",
      "ICMP Hello",
      "ICMP Solicitation",
      "ICMP Advertisement"
    ],
    "correct": [
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "RIPv1 ban đầu dựa trên ICMP Router Discovery Protocol (IRDP — RFC 1256) sử dụng cặp gói tin ICMP Router Solicitation (hỏi) và ICMP Router Advertisement (trả lời) để phát hiện láng giềng."
  },
  {
    "uid": "Q-072",
    "orig_ids": [
      "#ad0b99",
      "#d0b999",
      "hw2_1_p125_c21"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Sử dụng môi trường thực hành, thây dựng hệ thống kết nối liên mạng có sơ đồ kết nối như sau (các router R1, R2, R3, Rx và các host H1, H2):\n```\n                        /----- H1: 192.168.1.10/24\nRx -- ... -- R1 ---- R2 ---- R3\n                              \\----- H2: 192.168.2.20/24\n```\nXem thông tin router Rx thấy có 2 RTE (bỏ qua thông tin 'next hop'):\n```\nprefix #1, metric: 4\nprefix #2, metric: 5\n```\n(prefix #1 và prefix #2 là các địa chỉ mạng chứa H1 và H2)\nNhững nhận định nào đúng sau đây, khi các router trao đổi RTE từ router láng giềng:",
    "options": [
      "Rx nhận từ R1: (prefix #1, metric: 3)",
      "R1 nhận từ R2: (prefix #1, metric: 0)",
      "R1 nhận từ R3: (prefix #2, metric: 0)",
      "R1 nhận từ R2: (prefix #2, metric: 1)",
      "Rx nhận (prefix #1, metric: 3)",
      "Rx nhận (prefix #2, metric: 4)"
    ],
    "correct": [
      1,
      3,
      4,
      5
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **R1 nhận từ R2: (prefix #1, metric: 0); R1 nhận từ R2: (prefix #2, metric: 1); Rx nhận (prefix #1, metric: 3); Rx nhận (prefix #2, metric: 4)**."
  },
  {
    "uid": "Q-073",
    "orig_ids": [
      "#5b5b4d",
      "#aa15b5",
      "hw2_1_p126_c26"
    ],
    "chapter": 2,
    "type": "boolean",
    "question": "Giao thức RIP được gọi là giao thức distance vector bởi vì các router tính toán đường đi tối ưu bằng giải thuật Dijkstra. Kết quả của giải thuật Dijktra là đường đi tối ưu từ router đến mạng đích dựa trên số (nhỏ nhất) các router trung gian.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Sai! RIP là giao thức Distance Vector sử dụng thuật toán Bellman-Ford (tính theo hop count), KHÔNG dùng Dijkstra. Thuật toán Dijkstra (SPF) là của giao thức Link-State như OSPF."
  },
  {
    "uid": "Q-074",
    "orig_ids": [
      "#a3e45d",
      "#e75a3e",
      "hw2_1_p127_c27"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Sử dụng môi trường giả lập mạng, bắt gói tin giữa các router RIPv2. Hãy cho biết những nhận định nào sau đây là đúng?",
    "options": [
      "ICMP được gửi unicast giữa các router khi trả lời trực tiếp đến một router",
      "ICMP được gửi đến địa chỉ 224.0.0.9 khi router muốn tìm kiếm router láng giềng",
      "RIP được gửi broadcast giữa các router khi router muốn quảng bá sự có mặt của mình",
      "RIP được gửi multicast giữa các router khi router muốn lan tỏa các RTE trong bảng routing của mình"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **RIP được gửi multicast giữa các router khi router muốn lan tỏa các RTE trong bảng routing của mình**."
  },
  {
    "uid": "Q-075",
    "orig_ids": [
      "#1d67f3",
      "#ff1d67",
      "hw2_1_p127_c28"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Một hệ thống kết nối liên mạng có sơ đồ kết nối như sau (các router R và các host H1, H2):\n```\n                         /----- H1: 192.168.1.10/24\nR1 -- R ----- .... ----- R2 ---- R3\n       \\                         / \\----- H2: 192.168.2.20/24\n        R4 ------------------ R5\n```\n(kết nối R1 <--> R2 được xây dựng bằng một trục các router R kết nối đôi một trực tiếp với nhau: R1--R--R--...--R--R--R2)\nXem thông tin data-plane trong các router thấy như sau (bỏ qua thông tin 'next hop'):\n```\nR3: (192.168.2.0/24, metric: 0)\nR2: (192.168.1.0/24, metric: 0)\nR1: (192.168.2.0/24, metric: 4)\n    (192.168.1.0/24, metric: 4)\n```\nHãy cho biết số lượng router R nằm giữa R1 và R2 là bao nhiêu?",
    "options": [],
    "correct": "3",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong RIP, metric = số hop (router trung gian). Dựa trên chênh lệch metric giữa R1 và R2 (cộng thêm 1 hop trực tiếp nối R2), suy ra chính xác có 3 router R nằm giữa R1 và R2."
  },
  {
    "uid": "Q-076",
    "orig_ids": [
      "#6516b7",
      "#b7d02f",
      "hw2_1_p127_c29"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Sử dụng môi trường thực hành, xây dựng hệ thống kết nối liên mạng có sơ đồ kết nối như sau (các router kết nối backbone dạng trục R1-R-...-R2-R3, và từ đó kết nối đến các mạng nghiệp vụ a,b,c,d):\n```\n         /----(a)           /-----(b)\nR1 -- R -- ... -- R ---- R2 ---- R3\n                   \\---(c)        \\-----(d)\n```\nXem thông tin mạng đích và metric trong các router thấy như sau (bỏ qua thông tin 'next hop'):\n```\nR3: (192.168.2.0/24, metric: 0)\nR2: (192.168.1.0/24, metric: 0)\n    (192.168.2.0/24, metric: 1)\nR1: (192.168.2.0/24, metric: 10)\n    (192.168.1.0/24, metric: 9)\n```\nHãy cho biết số lượng router R nằm giữa R1 và R2 là bao nhiêu?",
    "options": [],
    "correct": "8",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong RIP, metric = số hop (router trung gian). Dựa trên chênh lệch metric giữa R1 và R2 (cộng thêm 1 hop trực tiếp nối R2), suy ra chính xác có 8 router R nằm giữa R1 và R2."
  },
  {
    "uid": "Q-077",
    "orig_ids": [
      "#4025a2",
      "#52aa4e"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Khi một kết nối mạng giữa 2 router RIP bị đứt, các router sẽ loan báo và cập nhật lại bảng routing như thế nào?",
    "options": [
      "Router tự động phát hiện kết nối mạng bị đứt và cập nhật bảng routing tức thời để xác định các đường đi mới không qua kết nối mạng lỗi",
      "Quản trị mạng cấu hình lại router RIP để thông báo kết nối mạng không còn sử dụng được nữa",
      "Router tự động (sau một khoảng thời gian định kỳ) lan truyền cập nhật bảng routing và qua đó cập nhật luôn tình trạng kết nối mạng lỗi",
      "Tự động lan truyền bảng routing định kỳ, kể cả trường hợp không có kết nối mạng bị đứt"
    ],
    "correct": [
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Router tự động (sau một khoảng thời gian định kỳ) lan truyền cập nhật bảng routing và qua đó cập nhật luôn tình trạng kết nối mạng lỗi; Tự động lan truyền bảng routing định kỳ, kể cả trường hợp không có kết nối mạng bị đứt**."
  },
  {
    "uid": "Q-078",
    "orig_ids": [
      "#66da1d",
      "#6da1d3",
      "hw2_1_p128_c31"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Trong giao thức RIPv1, khi nhận được yêu cầu tìm kiếm router láng giềng, router RIP trả lời về sự có mặt của mình bằng gói tin nào sau đây?",
    "options": [
      "RIP Reply",
      "ICMP Reply",
      "ICMP Advertisement",
      "ICMP Solicitation"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "RIPv1 ban đầu dựa trên ICMP Router Discovery Protocol (IRDP — RFC 1256) sử dụng cặp gói tin ICMP Router Solicitation (hỏi) và ICMP Router Advertisement (trả lời) để phát hiện láng giềng."
  },
  {
    "uid": "Q-079",
    "orig_ids": [
      "#25fb50",
      "#ospf-5-types",
      "hw3_1_p137_c44"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Trong giao thức OSPF, router sử dụng thành phần nào trong gói tin OSPF để lan tỏa thông tin liên quan đến trạng thái mạng? Hãy chọn 2 câu trả lời đúng.",
    "options": [
      "OSPF header",
      "OSPF advertisement",
      "Router Link State Advertisement (Router-LSA)",
      "Network Link State Advertisement (Network-LSA)",
      "Single Area Advertisement"
    ],
    "correct": [
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Router Link State Advertisement (Router-LSA); Network Link State Advertisement (Network-LSA)**."
  },
  {
    "uid": "Q-080",
    "orig_ids": [
      "#03f7b6",
      "#7b63ae",
      "hw4_1_p144_c51"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Khi một router nhận được một Summary-LSA và cập nhật vào LS Database, nó có thực hiện chạy thuật toán tìm đường đi ngắn nhất (thuật toán SPF) các cho mạng \"ở xa\" hay không?\nGhi chú: \"ở xa\" ý nói các prefix nằm trong các area khác.",
    "options": [
      "Có thực hiện",
      "Không thực hiện"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Mục tiêu cốt lõi của OSPF Multi-Area là tránh chạy lại SPF! Khi nhận Summary-LSA (Type 3), router chỉ cộng trực tiếp cost từ mình đến ABR với metric trong Summary-LSA mà KHÔNG chạy lại thuật toán SPF."
  },
  {
    "uid": "Q-081",
    "orig_ids": [
      "#497a37",
      "#a37e82",
      "hw4_1_p144_c53"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Sử dụng môi trường thực hành, xây dựng hệ thống kết nối liên mạng có sơ đồ kết nối như sau:\n```\n               Area 0   |    Area 2\n                        |\n      R ----- R1 ----- [ABR] ----- R2 ----> (.) prefix N\n                        |\n- Hệ thống OSPF multi area\n- router R thuộc Area #0 kết nối prefix N thuộc Area #2 qua các router trung gian và ABR\n- ABR kết nối liên vùng 0-2\n```\nCho biết trong data plane của router R đang lưu trữ cost ngắn nhất đến prefix N là 125. Area #2 xuất hiện thay đổi trạng thái mạng, router-LSA được lan truyền trong Area #2 và kích hoạt summary-LSA tại ABR để lan truyền đến router R với thông số (prefix_N, sum_N = 35). Biết rằng cost hiện tại trong data plane từ R đến ABR là 100. R sẽ cập nhật cost mới đến prefix N với giá trị bao nhiêu?",
    "options": [],
    "correct": "135",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi nhận Summary-LSA (Type 3), router KHÔNG chạy lại SPF mà tính trực tiếp: Cost mới = Cost(R → ABR) + sum_N (chọn min nếu qua nhiều ABR) = 135."
  },
  {
    "uid": "Q-082",
    "orig_ids": [
      "#4716a6",
      "hw4_2_p148_s2"
    ],
    "chapter": 2,
    "type": "boolean",
    "question": "```\n===== OSPF =====>      <===== External ==============\n      ---- R1                            Net1\n            \\                             /\nR2 ------ R(ASBR) ----- Rx(external)\n            /             /               \\\n      ---- R3 ------- [switch]           Net2\n```\nKhi kết nối OSPF với một hệ thống bên ngoài, router R đóng vai trò là ASBR kết nối trực tiếp với router bên ngoài là Rx. Rx quảng bá 2 prefix Net1 và Net2 đến ASBR và ASBR kích hoạt external-LSA để lan truyền thông tin các prefix này vào trong hệ thống OSPF. Xem bảng routing của các router R1, R2, R3 bên trong hệ thống OSPF, đối với prefix Net1 và Net2, next hope luôn luôn là router ASBR. Nhận định này đúng hay sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Sai**."
  },
  {
    "uid": "Q-083",
    "orig_ids": [
      "#1ededa",
      "#21dbd9",
      "hw4_3_p151_q2"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "LSA nào được lan truyền trong OSPF Stub Area? Chọn 3 tùy chọn",
    "options": [
      "Type 1",
      "Type 2",
      "Type 3",
      "Type 4",
      "Type 7"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong OSPF Stub Area, ABR chặn Type 4 và Type 5 (External-LSA), chỉ cho phép lan truyền Type 1 (Router-LSA), Type 2 (Network-LSA) nội vùng và Type 3 (Summary-LSA, kèm tuyến mặc định 0.0.0.0/0)."
  },
  {
    "uid": "Q-084",
    "orig_ids": [
      "#1cf1a9",
      "#650fa1",
      "hw2_1_p128_c32"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Sử dụng môi trường thực hành, kiểm tra khai báo `network` trong cấu hình RIP cho một router có những tác dụng gì?",
    "options": [
      "thông báo cho các router khác về một network trong hệ thống",
      "kết nối router vào network này",
      "kích hoạt (enable) kết nối mạng này của router để quảng bá các router khác bằng giao thức RIP",
      "tìm kiếm router láng giềng trên local link ứng với kết nối mạng network"
    ],
    "correct": [
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `network` trong RIP thực hiện đồng thời 2 vai trò: (1) kích hoạt interface thuộc dải mạng đó để quảng bá prefix qua RIP, và (2) bắt đầu gửi/nhận gói RIP tìm láng giềng trên liên kết cục bộ đó."
  },
  {
    "uid": "Q-085",
    "orig_ids": [
      "#52e41f",
      "#866a80"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Sử dụng môi trường thực hành, xây dựng hệ thống kết nối liên mạng có sơ đồ kết nối như sau (các router R và các host H1, H2):\n```\n                         /----- H1: 192.168.1.10/24\nR1 -- R ----- .... ----- R2 ---- R3\n       \\                         / \\----- H2: 192.168.2.20/24\n        R4 ------------------ R5\n```\n(kết nối R1 <--> R2 được xây dựng bằng một trục các router R kết nối đôi một trực tiếp với nhau: R1--R-...-R--R--R2)\nMột số RIP message trên hệ thống như sau:\n```\nR3 gửi: (192.168.2.0/24, metric: 0)\nR2 gửi: (192.168.1.0/24, metric: 0)\nR1 nhận: (192.168.2.0/24, metric: 3)\n         (192.168.2.0/24, metric: ???)\n         (192.168.1.0/24, metric: 4)\n         (192.168.1.0/24, metric: 2)\n```\nHãy cho biết giá trị '???' nằm trong message RIP số 2 mà R1 nhận được?",
    "options": [],
    "correct": "3",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **3**."
  },
  {
    "uid": "Q-086",
    "orig_ids": [
      "#85d8cf",
      "#b8d2e8"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Hệ thống kết nối liên mạng có sơ đồ kết nối như sau (nên sử dụng môi trường thực hành để giả lập hệ thống):\n```\n192.169.1.0/24      192.169.2.0/24\n      \\                  /\n       R1 ----------- R2\n       |              |\n       R4 ----------- R3\n      /                  \\\n192.169.4.0/24      192.169.3.0/24\n(4 router nối vòng với nhau, và mỗi router nối với 1 bussiness network).\n```\nKhi đường kết nối R3 - R4 bị giảm tốc độ còn 50%, các LSA nào được lan truyền trong hệ thống?",
    "options": [
      "1 router-LSA",
      "2 router-LSA",
      "1 network-LSA",
      "2 network-LSA"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi kết nối hai chiều R3–R4 giảm tốc độ, cổng trên cả R3 và R4 đều thay đổi cost nên cả 2 router đều phát Router-LSA mới (2 router-LSA). (Lưu ý: Kỳ 20251 có bản câu hỏi chấm 1 router-LSA, sang kỳ 20252 đã chấm 1 router-LSA là sai)."
  },
  {
    "uid": "Q-087",
    "orig_ids": [
      "#b4150d",
      "#dd3fe9"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Hệ thống kết nối liên mạng có sơ đồ kết nối như sau (nên sử dụng môi trường thực hành để giả lập hệ thống):\n```\n192.169.1.0/24      192.169.2.0/24\n      \\                  /\n       R1 ----------- R2\n       |              |\n       R4 ----------- R3\n      /                  \\\n192.169.4.0/24      192.169.3.0/24\n(4 router nối vòng với nhau, và mỗi router nối với 1 bussiness network).\n```\nR4 gặp sự cố nên đường kết nối chiều từ R4 đến R3, R1 đồng thời bị giảm tốc độ còn 50% (chiều ngược lại từ R1,R3 đến R4 không bị ảnh hưởng). Các LSA nào được lan truyền trong hệ thống?",
    "options": [
      "1 router-LSA",
      "2 router-LSA",
      "1 network-LSA",
      "2 network-LSA"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **1 router-LSA**."
  },
  {
    "uid": "Q-088",
    "orig_ids": [
      "#55212d",
      "#957ae5"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Hệ thống kết nối liên mạng có sơ đồ kết nối như sau (nên sử dụng môi trường thực hành để giả lập hệ thống):\n```\n192.169.1.0/24             192.169.3.0/24\n      \\                        /\n       R1                     R3\n       |                      |\n==============================================\n              |                      |\n              R2                     R4\n             /                        \\\n      192.169.2.0/24             192.169.4.0/24\n- Mạng trục backbone và nối 4 router R1, R2, R3, R4 để nối với các mạng nghiệp vụ.\n- Các router khai báo quảng bá thông tin OSPF cho tất cả các mạng mà nó kết nối trực tiếp.\n```\nCác LSA được quảng bá trong hệ thống là:",
    "options": [
      "1 router-LSA",
      "4 router-LSA",
      "1 network-LSA",
      "4 network-LSA"
    ],
    "correct": [
      1,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **4 router-LSA; 1 network-LSA**."
  },
  {
    "uid": "Q-089",
    "orig_ids": [
      "#9a8c5c",
      "#a8c5c6"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Sử dụng môi trường thực hành, xây dựng hệ thống kết nối liên mạng có sơ đồ kết nối như sau:\n```\n               Area 0   |    Area 1\n                        |\n      R ---- ... ----- [ABR1] ----- ... ---- (.) prefix N\n       \\                |                   /\n        \\---- ... ---- [ABR2] ----- ... ----/\n- Hệ thống OSPF multi area\n- router R thuộc Area #0 kết nối prefix N thuộc Area #1 qua các ABR1 hoặc ABR2\n```\nBiết rằng router R thuộc Area 0 đang thiết lập đường đi đến prefix N là 150 khi đi qua ABR1 và 160 khi đi qua ABR2. Area 1 có thay đổi trạng thái mạng, router-LSA và network-LSA được lan truyền trong vùng #1 đến 2 router ABR và kích hoạt summary-LSA từ 2 ABR này đến router R với thông số lần lượt là ARB1: (prefix_N, sum_N = 55) và ARB2:(prefix_N, sum_N = 65). Biết rằng cost đường đi từ R đến ABR1 là 100 và đến ABR2 là 80. Hãy cập nhật cost từ router R đến prefix N theo trạng thái mới của mạng.",
    "options": [],
    "correct": "145",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi nhận Summary-LSA (Type 3), router KHÔNG chạy lại SPF mà tính trực tiếp: Cost mới = Cost(R → ABR) + sum_N (chọn min nếu qua nhiều ABR) = 145."
  },
  {
    "uid": "Q-090",
    "orig_ids": [
      "#2d1d2b",
      "#d2ba04"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Sử dụng môi trường thực hành, xây dựng hệ thống kết nối liên mạng có sơ đồ kết nối như sau:\n```\n                Area 1  |  Area 2\n                        |\n       R1 --- R3        |        R4 --- R5\n        \\               |        /\n         \\ ---------- R2 ----/\n(Kết nối OSPF theo 2 vùng: [Area 1:R1,R2,R3] - [Area 2: R2,R4,R5])\n```\nLựa chọn các nhận định đúng sau đây:",
    "options": [
      "ABR là R2",
      "R4 nhận được router-LSA từ R1",
      "Bảng routing của R4 không xuất hiện các đường đi đến prefix thuộc Area 1",
      "R5 nhận được summary-LSA từ R2",
      "R1 và R4 nhận được cùng một summary-LSA gửi từ R2"
    ],
    "correct": [
      0,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **ABR là R2; R5 nhận được summary-LSA từ R2**."
  },
  {
    "uid": "Q-091",
    "orig_ids": [
      "#00cc7f-1",
      "#f800cc-1"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Sử dụng môi trường thực hành, xây dựng hệ thống kết nối mạng sử dụng OSPF multi area có sơ đồ kết nối như sau:\n```\n==== (AREA 0) ===      ====== (AREA 1) =======\n                       /---- (net1) ---\\\n                      /                 \\\n     R1 ------ R2(ABR)                   R3 --- (net3)\n                      \\                 /\n                       \\---- (net2) ---/\n- Hệ thống gồm 2 area 0 và 1, kết nối với nhau thông qua ABR là R2\n- Trong area 0 có 1 router nội vùng là R1\n- Trong area 1 có 1 router nội vùng là R3, cùng với 3 mạng nội vùng kết nối với các router thuộc area 1\n- Từng router khai báo kích hoạt OSPF trên tất cả các kết nối mạng của nó\n```\nHãy cho biết số lượng các summary-LSA được ABR quảng bá vào area 0 để cung cấp các thông tin network trong area 1?\nKhi khởi tạo hệ thống:",
    "options": [],
    "correct": "3",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **3**."
  },
  {
    "uid": "Q-092",
    "orig_ids": [
      "#00cc7f-2",
      "#f800cc-2"
    ],
    "chapter": 2,
    "type": "short",
    "question": "[Cùng sơ đồ OSPF multi area ở câu #00cc7f: Area 0 (R1 -- R2(ABR)), Area 1 (R2 nối R3 qua 2 nhánh song song net1 và net2; R3 nối net3)]\nSố lượng summary-LSA được ABR quảng bá vào area 0 khi xuất hiện thay đổi trạng thái của net3:",
    "options": [],
    "correct": "1",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **1**."
  },
  {
    "uid": "Q-093",
    "orig_ids": [
      "#00cc7f-3",
      "#f800cc-3"
    ],
    "chapter": 2,
    "type": "short",
    "question": "[Cùng sơ đồ OSPF multi area ở câu #00cc7f: Area 0 (R1 -- R2(ABR)), Area 1 (R2 nối R3 qua 2 nhánh song song net1 và net2; R3 nối net3)]\nSố lượng summary-LSA được ABR quảng bá vào area 0 khi tốc độ kết nối của net2 tăng dần đều:",
    "options": [],
    "correct": "2",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **2**."
  },
  {
    "uid": "Q-094",
    "orig_ids": [
      "#00cc7f-4",
      "#f800cc-4"
    ],
    "chapter": 2,
    "type": "short",
    "question": "[Cùng sơ đồ OSPF multi area ở câu #00cc7f: Area 0 (R1 -- R2(ABR)), Area 1 (R2 nối R3 qua 2 nhánh song song net1 và net2; R3 nối net3)]\nSố lượng summary-LSA được ABR quảng bá vào area 0 khi tốc độ kết nối net2 giảm dần đều:",
    "options": [],
    "correct": "1",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **1**."
  },
  {
    "uid": "Q-095",
    "orig_ids": [
      "#b4cbf5-a",
      "#bf560c-a"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Sử dụng môi trường thực hành, xây dựng hệ thống kết nối liên mạng có sơ đồ kết nối như bên dưới. Cả 3 router R1, R2, R3 được khai báo sử dung IGP OSPF và cùng thuộc area 0. Kết quả OSPF tạo nên bảng routing của R1 như trong hình:\n```\n                                         NAT Gateway ------- (Internet)\n                                            /\n                                      (10.0.2.0/24)\n                                           /\n(172.16.100.0/24)--R2--(192.168.1.0/24)--R1--(192.168.2.0/24)--R3--(172.168.200.0/24)\n\nR1:~$ route -n\nKernel IP routing table\nDestination     Gateway         Genmask         Flags Metric Ref    Use Iface\n0.0.0.0         10.0.2.2        0.0.0.0         UG    100    0        0 enp0s3\n10.0.2.0        0.0.0.0         255.255.255.0   U     0      0        0 enp0s3\n10.0.2.2        0.0.0.0         255.255.255.255 UH    100    0        0 enp0s3\n172.16.100.0    192.168.0.2     255.255.255.0   UG    20     0        0 enp0s8\n172.16.200.0    192.168.1.2     255.255.255.0   UG    20     0        0 enp0s9\n192.168.0.0     0.0.0.0         255.255.255.0   U     0      0        0 enp0s8\n192.168.1.0     0.0.0.0         255.255.255.0   U     0      0        0 enp0s9\n```\nCâu a: R1 kết nối với Internet qua NAT Gateway và khai báo `redistribute connected`. Nhận định sau đây đúng hay sai?",
    "options": [
      "Khai báo `redistribute connected` làm thay đổi bảng routing của R1",
      "Khai báo `redistribute connected` không làm thay đổi bảng routing của R1"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: Khai báo `redistribute connected` không làm thay đổi bảng routing của R1."
  },
  {
    "uid": "Q-096",
    "orig_ids": [
      "#bd18c0"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Sử dụng môi trường thực hành, xây dựng hệ thống mạng được kết nối với nhau như sau:\n```\n  --- OSPF -------      /----- RIP -----\n(172.1.0.0/16)    |    /    (192.168.1.0/24)\n(172.2.0.0/16)...-- R ---... (192.168.2.0/24)\n                  |    \\    (192.168.3.0/24)\n             -----      \\------\n- Router R kết nối 2 hệ thống mạng sử dụng 2 IGP khác nhau là RIP và OSPF\n- Trong hệ thống OSPF có 2 prefix được quảng bá là 172.1.x.x/16\n- Trong hệ thống RIP có 3 prefix được quảng bá là 192.168.x.x/24\n```\nKhai báo `redistribute rip` trong cấu hình OSPF của router R sẽ có những tác dụng gì?",
    "options": [
      "khai báo hệ thống OSPF được kết nối với một hệ thống ngoài (external) mà hệ thống ngoài này đang sử dụng RIP",
      "khai báo hệ thống RIP được kết nối với một hệ thống ngoài (external) mà hệ thống ngoài này đang sử dụng OSPF",
      "lan truyền 1 external-LSA 172.x.0.0/16",
      "lan truyền 2 external-LSA 172.x.0.0/16",
      "lan truyền 1 external-LSA 192.168.x.0/24",
      "lan truyền 2 external-LSA 192.168.x.0/24",
      "lan truyền 3 external-LSA 192.168.x.0/24"
    ],
    "correct": [
      0,
      6
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: khai báo hệ thống OSPF được kết nối với một hệ thống ngoài (external) mà hệ thống ngoài này đang sử dụng RIP; lan truyền 3 external-LSA 192.168.x.0/24."
  },
  {
    "uid": "Q-097",
    "orig_ids": [
      "#c0ff8a",
      "#f8ae84"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "```\n                  [GW: 192.168.56.1] ------- (172.21.0.0/16)\n                  /\n     R2 ---(1)--- R1 ---(2)--- R3\n- Router R1 kết nối trực tiếp đến 2 router láng giềng R2 và R3 qua các link (1) và (2)\n- Các router kích hoạt OSPF trên các link (1) và (2)\n- R1 kết nối với GW có địa chỉ 192.168.56.1 để thông sang network 172.21.0.0/16\n- R1 khai báo static trong bảng routing là đi đến 172.21.0.0/16 thì next hop là 192.168.56.1\n```\nĐể R2, R3 có thể kết nối với mạng 172.21.0.0/16, R1 khái báo OSPF `redistribute static`. Như vậy, R1 đang nối hệ thống OSPF với một hệ thống ngoài (external) thông qua gateway 192.168.56.1\nKhai báo `redistribute static` trên R1 có tác dụng gì (chọn các phương án đúng)?",
    "options": [
      "lan truyền External LSA 192.168.56.0 vào hệ thống OSPF",
      "lan truyền External LSA 172.21.0.0 vào hệ thống OSPF",
      "lan truyền summary-LSA vào mạng 172.21.0.0",
      "thiết lập đường đi đến prefix 192.168.56.0 trong bảng routing của R2: next hop là R1",
      "thiết lập đường đi đến prefix 172.21.0.0/16 trong bảng routing của R2: next hop là R1"
    ],
    "correct": [
      1,
      4
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: lan truyền External LSA 172.21.0.0 vào hệ thống OSPF; thiết lập đường đi đến prefix 172.21.0.0/16 trong bảng routing của R2: next hop là R1."
  },
  {
    "uid": "Q-098",
    "orig_ids": [
      "#1de5b1-1",
      "hw4_1_p142_c46"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Sử dụng môi trường thực hành, xây dựng hệ thống kết nối mạng sử dụng OSPF multi area có sơ đồ kết nối như sau:\n========= (AREA 0) =========   ====== (AREA 1) =======\n                               /------- 192.168.2.0/24\n                              /\n192.168.1.0/24 -- R1 ------ R2(ABR)\n                              \\\n                               \\------- 192.168.3.0/24\n- Hệ thống gồm 2 area 0 và 1, kết nối với nhau thông qua ABR là R2\n- Trong area 0 có 1 mạng nội vùng 192.168.1.0\n- Trong area 1 có 2 mạng nội vùng 192.168.2.0 và 192.168.3.0\n- Từng router khai báo kích hoạt OSPF trên tất cả các kết nối mạng của nó\n\nHãy cho biết số lượng các Summary-LSA được quảng bá trong Area 0 là bao nhiêu?",
    "options": [],
    "correct": "2",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **2**."
  },
  {
    "uid": "Q-099",
    "orig_ids": [
      "#bf560c-d",
      "#f4605a-d"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Tiếp theo mô hình 3 router R1, R2, R3 cùng thuộc OSPF area 0, R1 kết nối NAT Gateway (10.0.2.0/24) ra Internet.\nCâu d: Khai báo `redistribute connected` trên R1 có tác dụng gì (chọn các phương án đúng)?",
    "options": [
      "lan truyền External LSA 10.0.2.0 vào hệ thống OSPF",
      "lan truyền các LSA lên kết nối mạng 10.0.2.0 của R1",
      "thiết lập đường đi đến prefix 10.0.2.0 trong bảng routing của R2 và R3: next hop là R1",
      "thiết lập default gateway của R2 và R3 là R1"
    ],
    "correct": [
      0,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: lan truyền External LSA 10.0.2.0 vào hệ thống OSPF; thiết lập đường đi đến prefix 10.0.2.0 trong bảng routing của R2 và R3: next hop là R1."
  },
  {
    "uid": "Q-100",
    "orig_ids": [
      "#ospf-d-50pct",
      "hw3_1_p135_c41"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Hệ thống kết nối liên mạng có sơ đồ 4 router R1, R2, R3, R4 nối vòng với nhau, và mỗi router nối với 1 business network. Khi đường kết nối R3 - R4 bị giảm tốc độ còn 50%, các LSA nào được lan truyền trong hệ thống?",
    "options": [
      "1 router-LSA",
      "2 router-LSA",
      "1 network-LSA",
      "2 network-LSA"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi kết nối hai chiều R3–R4 giảm tốc độ, cổng trên cả R3 và R4 đều thay đổi cost nên cả 2 router đều phát Router-LSA mới (2 router-LSA). (Lưu ý: Kỳ 20251 có bản câu hỏi chấm 1 router-LSA, sang kỳ 20252 đã chấm 1 router-LSA là sai)."
  },
  {
    "uid": "Q-101",
    "orig_ids": [
      "#ospf-8-asym",
      "hw3_1_p136_c42"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Hệ thống kết nối liên mạng có sơ đồ 4 router R1, R2, R3, R4 nối vòng với nhau, và mỗi router nối với 1 business network. R4 gặp sự cố nên đường kết nối chiều từ R4 đến R3, R1 đồng thời bị giảm tốc độ còn 50% (chiều ngược lại từ R1, R3 đến R4 không bị ảnh hưởng). Các LSA nào được lan truyền trong hệ thống?",
    "options": [
      "1 router-LSA",
      "2 router-LSA",
      "1 network-LSA",
      "2 network-LSA"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **1 router-LSA**."
  },
  {
    "uid": "Q-102",
    "orig_ids": [
      "#fea3e2",
      "hw4_1_p142_c47"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Hệ thống OSPF multi area gồm router R thuộc Area 0 kết nối prefix N thuộc Area 1 qua ABR1 hoặc ABR2. Hiện tại cost từ R đến prefix N là 150 (qua ABR1) và 160 (qua ABR2). Area 1 thay đổi trạng thái, ABR1 gửi summary-LSA mới với cost đến N là 55, ABR2 gửi cost đến N là 65. Biết cost từ R đến ABR1 là 100 và đến ABR2 là 80. Hãy cập nhật cost mới từ router R đến prefix N.",
    "options": [],
    "correct": "145",
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi nhận Summary-LSA (Type 3), router KHÔNG chạy lại SPF mà tính trực tiếp: Cost mới = Cost(R → ABR) + sum_N (chọn min nếu qua nhiều ABR) = 145."
  },
  {
    "uid": "Q-103",
    "orig_ids": [
      "#283ea2",
      "hw4_2_p149_s4"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Router R1 kết nối trực tiếp đến 2 router láng giềng R2 và R3 qua các link (1) và (2) (đã bật OSPF). R1 kết nối với GW 192.168.56.1 để thông sang network 172.21.0.0/16 và khai báo static route đến 172.21.0.0/16 next hop 192.168.56.1. Để R2, R3 kết nối được mạng 172.21.0.0/16, R1 khai báo OSPF `redistribute static`. Khai báo `redistribute static` trên R1 có tác dụng gì?",
    "options": [
      "lan truyền External LSA 192.168.56.0 vào hệ thống OSPF",
      "lan truyền External LSA 172.21.0.0 vào hệ thống OSPF",
      "lan truyền summary-LSA vào mạng 172.21.0.0",
      "thiết lập đường đi đến prefix 192.168.56.0 trong bảng routing của R2: next hop là R1",
      "thiết lập đường đi đến prefix 172.21.0.0/16 trong bảng routing của R2: next hop là R1"
    ],
    "correct": [
      1,
      4
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: lan truyền External LSA 172.21.0.0 vào hệ thống OSPF; thiết lập đường đi đến prefix 172.21.0.0/16 trong bảng routing của R2: next hop là R1."
  },
  {
    "uid": "Q-104",
    "orig_ids": [
      "#762e18",
      "hw4_1_p143_c48"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Cho hệ thống OSPF multi area gồm 2 vùng: [Area 1: R1, R2, R3] - [Area 2: R2, R4, R5], trong đó R2 nối với R1, R3 (Area 1) và R4, R5 (Area 2). Lựa chọn các nhận định đúng sau đây:",
    "options": [
      "R4 nhận được router-LSA từ R1",
      "ABR là R2",
      "Bảng routing của R4 không xuất hiện các đường đi đến prefix thuộc Area 1",
      "R5 nhận được summary-LSA từ R2",
      "R1 và R4 nhận được cùng một summary-LSA gửi từ R2"
    ],
    "correct": [
      1,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **ABR là R2; R5 nhận được summary-LSA từ R2**."
  },
  {
    "uid": "Q-105",
    "orig_ids": [
      "#933756"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Sử dụng môi trường thực hành, kiểm tra khai báo `network` trong cấu hình RIP cho một router có những tác dụng gì?",
    "options": [
      "thông báo cho các router khác về một network trong hệ thống",
      "kết nối router vào network này",
      "kích hoạt (enable) kết nối mạng này của router để quảng bá các router khác bằng giao thức RIP"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **kích hoạt (enable) kết nối mạng này của router để quảng bá các router khác bằng giao thức RIP**."
  },
  {
    "uid": "Q-106",
    "orig_ids": [
      "#8940eb-1"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Sử dụng môi trường thực hành, xây dựng hệ thống kết nối mạng sử dụng OSPF multi area có sơ đồ kết nối như sau:\n```\n========= (AREA 0) =========       ====== (AREA 1) =======\n                                   /------- 192.168.2.0/24\n                                  /\n192.168.1.0/24 -- R1 ------ R2(ABR)\n                                  \\\n                                   \\------- 192.168.3.0/24\n- Hệ thống gồm 2 area 0 và 1, kết nối với nhau thông qua ABR là R2\n- Trong area 0 có 1 mạng nội vùng 192.168.1.0\n- Trong area 1 có 2 mạng nội vùng 192.168.2.0 và 192.168.3.0\n- Từng router khai báo kích hoạt OSPF trên tất cả các kết nối mạng của nó\n```\nHãy cho biết số lượng các LSA được quảng bá trong từng area là bao nhiêu?\nSummary-LSA trong Area 0:",
    "options": [],
    "correct": "2",
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **2**."
  },
  {
    "uid": "Q-107",
    "orig_ids": [
      "#8940eb-2"
    ],
    "chapter": 2,
    "type": "short",
    "question": "[Cùng sơ đồ OSPF multi area gồm Area 0 (192.168.1.0/24 -- R1 -- R2(ABR)) và Area 1 (R2 nối 192.168.2.0/24 và 192.168.3.0/24) ở câu #8940eb]\nSummary-LSA trong Area 1:",
    "options": [],
    "correct": "2",
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **2**."
  },
  {
    "uid": "Q-108",
    "orig_ids": [
      "#b4cbf5-b"
    ],
    "chapter": 2,
    "type": "short",
    "question": "[Cùng sơ đồ OSPF của R1, R2, R3 ở câu #b4cbf5]\nCâu b: Khai báo `redistribute connected` trên R1 cập nhật bảng routing trên R2 như sau:\n```\nR2:~$ route -n\nKernel IP routing table\nDestination     Gateway         Genmask         Flags Metric Ref    Use Iface\n10.0.2.0        192.168.0.1     255.255.255.0   UG    20     0        0 enp0s8\n172.16.100.0    0.0.0.0         255.255.255.0   U     0      0        0 enp0s3\n172.16.200.0    192.168.0.1     255.255.255.0   UG    20     0        0 enp0s8\n192.168.0.0     0.0.0.0         255.255.255.0   U     0      0        0 enp0s8\n192.168.1.0     192.168.0.1     255.255.255.0   UG    20     0        0 enp0s8\n```\nDòng \"Destination\" nào được cập nhật thêm vào bảng routing của R2 so với khi không khai báo `redistribute connected` trên R1 (chỉ nhập vào địa chỉ IP cột \"Destination\")?",
    "options": [],
    "correct": "10.0.2.0",
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **10.0.2.0**."
  },
  {
    "uid": "Q-109",
    "orig_ids": [
      "#b4cbf5-c"
    ],
    "chapter": 2,
    "type": "short",
    "question": "[Cùng sơ đồ OSPF của R1, R2, R3 ở câu #b4cbf5]\nCâu c: Khai báo `redistribute connected` trên R1 tạo ra bao nhiêu external-LSA lan tỏa vào hệ thống?",
    "options": [],
    "correct": "1",
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **1**."
  },
  {
    "uid": "Q-110",
    "orig_ids": [
      "#b4cbf5-d"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "[Cùng sơ đồ OSPF của R1, R2, R3 ở câu #b4cbf5]\nCâu d: Khai báo `redistribute connected` trên R1 có tác dụng gì (chọn các phương án đúng)?",
    "options": [
      "lan truyền External LSA 10.0.2.0 vào hệ thống OSPF",
      "lan truyền các LSA lên kết nối mạng 10.0.2.0 của R1",
      "thiết lập đường đi đến prefix 10.0.2.0 trong bảng routing của R2 và R3: next hop là R1",
      "thiết lập default gateway của R2 và R3 là R1"
    ],
    "correct": [
      0,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: lan truyền External LSA 10.0.2.0 vào hệ thống OSPF; thiết lập đường đi đến prefix 10.0.2.0 trong bảng routing của R2 và R3: next hop là R1."
  },
  {
    "uid": "Q-111",
    "orig_ids": [
      "#b4cbf5-e"
    ],
    "chapter": 2,
    "type": "single",
    "question": "[Cùng sơ đồ OSPF của R1, R2, R3 ở câu #b4cbf5]\nCâu e: Với khai báo `redistribute connected` trên R1 cùng với kết quả các bảng routing được tạo ra trên R1 và R2 như các câu trên. Nhận định sau đây đúng hay sai?",
    "options": [
      "R1 kết nối thành công ra Internet (check bằng lệnh `ping 8.8.8.8`) thì R2 cũng kết nối thành công ra Internet",
      "R1 kết nối thành công ra Internet (check bằng lệnh `ping 8.8.8.8`) nhưng R2 không kết nối thành công ra Internet"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: R1 kết nối thành công ra Internet (check bằng lệnh `ping 8.8.8.8`) nhưng R2 không kết nối thành công ra Internet."
  },
  {
    "uid": "Q-112",
    "orig_ids": [
      "#2106d7"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Sử dụng môi trường giả lập mạng, bắt gói tin ICMP giữa các router trong quá trình phát hiện router láng giềng mà sử dụng giao thức RIPv2. Hãy cho biết những nhận định nào sau đây là đúng?",
    "options": [
      "ICMP được gửi unicast giữa các router khi trả lời trực tiếp đến một router",
      "ICMP được gửi đến địa chỉ 224.0.0.9 khi router muốn tìm kiếm router láng giềng",
      "ICMP được gửi broadcast giữa các router khi router muốn quảng bá sự có mặt của mình",
      "ICMP được gửi multicast giữa các router khi router muốn tìm kiếm router láng giềng"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **ICMP được gửi unicast giữa các router khi trả lời trực tiếp đến một router; ICMP được gửi đến địa chỉ 224.0.0.9 khi router muốn tìm kiếm router láng giềng; ICMP được gửi multicast giữa các router khi router muốn tìm kiếm router láng giềng**."
  },
  {
    "uid": "Q-113",
    "orig_ids": [
      "#e3adee"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Trong giao thức RIP, quá trình router xác định các router láng giềng thì gói tin nào được sử dụng?",
    "options": [
      "RIP Hello",
      "ICMP Hello",
      "ICMP Solicitation",
      "ICMP Advertisement"
    ],
    "correct": [
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "RIPv1 ban đầu dựa trên ICMP Router Discovery Protocol (IRDP — RFC 1256) sử dụng cặp gói tin ICMP Router Solicitation (hỏi) và ICMP Router Advertisement (trả lời) để phát hiện láng giềng."
  },
  {
    "uid": "Q-114",
    "orig_ids": [
      "#b5b4d9"
    ],
    "chapter": 2,
    "type": "boolean",
    "question": "Giao thức RIP được gọi là giao thức distance vector bởi vì các router quyết định đường đi tối ưu từ nó đến mạng đích dựa trên số (nhỏ nhất) các router trung gian. Router tính toán đường đi này bằng giải thuật Dijkstra.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Sai! RIP là giao thức Distance Vector sử dụng thuật toán Bellman-Ford (tính theo hop count), KHÔNG dùng Dijkstra. Thuật toán Dijkstra (SPF) là của giao thức Link-State như OSPF."
  },
  {
    "uid": "Q-115",
    "orig_ids": [
      "#6da1d3"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Trong giao thức RIP, khi nhận được yêu cầu tìm kiếm router láng giềng, router RIP trả lời về sự có mặt của mình bằng gói tin nào sau đây?",
    "options": [
      "RIP Reply",
      "ICMP Reply",
      "ICMP Advertisement",
      "ICMP Solicitation"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "RIPv1 ban đầu dựa trên ICMP Router Discovery Protocol (IRDP — RFC 1256) sử dụng cặp gói tin ICMP Router Solicitation (hỏi) và ICMP Router Advertisement (trả lời) để phát hiện láng giềng."
  },
  {
    "uid": "Q-116",
    "orig_ids": [
      "#0bdbdd"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Trong một hệ thống OSPF, router sử dụng thành phần nào trong gói tin OSPF để trao đổi thông tin trạng thái kết nối? Hãy chọn các câu trả lời đúng.",
    "options": [
      "OSPF header",
      "OSPF advertisement",
      "router link state advertisement",
      "network link state advertisement",
      "single area advertisement"
    ],
    "correct": [
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **router link state advertisement; network link state advertisement**."
  },
  {
    "uid": "Q-117",
    "orig_ids": [
      "#1de5b1-2"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Trong mô hình OSPF multi area (Area 0: 192.168.1.0/24 -- R1 ------ R2(ABR); Area 1: R2 nối 192.168.2.0/24 và 192.168.3.0/24; từng router kích hoạt OSPF trên tất cả các kết nối mạng của nó):\nHãy cho biết số lượng các Summary-LSA được quảng bá trong Area 1 là bao nhiêu?",
    "options": [],
    "correct": "2",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **2**."
  },
  {
    "uid": "Q-118",
    "orig_ids": [
      "#bf560c-b"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Tiếp theo mô hình 3 router R1, R2, R3 cùng thuộc OSPF area 0, R1 kết nối NAT Gateway (10.0.2.0/24) ra Internet.\nCâu b: Khai báo `redistribute connected` trên R1 cập nhật bảng routing trên R2 như sau:\nR2:~$ route -n\nDestination     Gateway         Genmask         Flags Metric Ref Use Iface\n10.0.2.0        192.168.0.1     255.255.255.0   UG    20     0     0 enp0s8\n172.16.100.0    0.0.0.0         255.255.255.0   U     0      0     0 enp0s3\n172.16.200.0    192.168.0.1     255.255.255.0   UG    20     0     0 enp0s8\n192.168.0.0     0.0.0.0         255.255.255.0   U     0      0     0 enp0s8\n192.168.1.0     192.168.0.1     255.255.255.0   UG    20     0     0 enp0s8\n\nDòng \"Destination\" nào được cập nhật thêm vào bảng routing của R2 so với khi không khai báo `redistribute connected` trên R1 (chỉ nhập vào địa chỉ IP cột \"Destination\")?",
    "options": [],
    "correct": "10.0.2.0",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **10.0.2.0**."
  },
  {
    "uid": "Q-119",
    "orig_ids": [
      "#bf560c-c"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Tiếp theo mô hình 3 router R1, R2, R3 cùng thuộc OSPF area 0, R1 kết nối NAT Gateway (10.0.2.0/24) ra Internet.\nCâu c: Khai báo `redistribute connected` trên R1 tạo ra bao nhiêu external-LSA lan tỏa vào hệ thống?",
    "options": [],
    "correct": "1",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **1**."
  },
  {
    "uid": "Q-120",
    "orig_ids": [
      "#bf560c-e"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Tiếp theo mô hình 3 router R1, R2, R3 cùng thuộc OSPF area 0, R1 kết nối NAT Gateway (10.0.2.0/24) ra Internet.\nCâu e: Với khai báo `redistribute connected` trên R1 cùng với kết quả các bảng routing được tạo ra trên R1 và R2 như các câu trên. Nhận định sau đây đúng hay sai?",
    "options": [
      "R1 kết nối thành công ra Internet (check bằng lệnh ping 8.8.8.8 ) thì R2 cũng kết nối thành công ra Internet",
      "R1 kết nối thành công ra Internet (check bằng lệnh ping 8.8.8.8 ) nhưng R2 không kết nối thành công ra Internet"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: R1 kết nối thành công ra Internet (check bằng lệnh ping 8.8.8.8 ) nhưng R2 không kết nối thành công ra Internet."
  },
  {
    "uid": "Q-121",
    "orig_ids": [
      "#deda82"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "LSA nào được lan truyền trong OSPF Stub Area?",
    "options": [
      "Type 1",
      "Type 2",
      "Type 3",
      "Type 4",
      "Type 7"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong OSPF Stub Area, ABR chặn Type 4 và Type 5 (External-LSA), chỉ cho phép lan truyền Type 1 (Router-LSA), Type 2 (Network-LSA) nội vùng và Type 3 (Summary-LSA, kèm tuyến mặc định 0.0.0.0/0)."
  },
  {
    "uid": "Q-122",
    "orig_ids": [
      "#64dd19"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Hệ thống RIP gồm nhánh trên R1 -- R -- ... -- R2 -- R3 (H1: 192.168.1.10/24 nối R2, H2: 192.168.2.20/24 nối R3) và nhánh dưới R -- R4 -- R5 -- R3. Thông tin data-plane: R3: (192.168.2.0/24, metric: 0); R2: (192.168.1.0/24, metric: 0); R1: (192.168.2.0/24, metric: 4), (192.168.1.0/24, metric: 4). Hãy cho biết số lượng router R nằm giữa R1 và R2 là bao nhiêu?",
    "options": [],
    "correct": "3",
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong RIP, metric = số hop (router trung gian). Dựa trên chênh lệch metric giữa R1 và R2 (cộng thêm 1 hop trực tiếp nối R2), suy ra chính xác có 3 router R nằm giữa R1 và R2."
  },
  {
    "uid": "Q-123",
    "orig_ids": [
      "#999d96"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Sơ đồ RIP: Rx -- ... -- R1 ---- R2 ---- R3 (H1: 192.168.1.10/24 nối R2 là prefix #1, H2: 192.168.2.20/24 nối R3 là prefix #2). Router Rx có 2 RTE: (prefix #1, metric: 4) và (prefix #2, metric: 5). Những nhận định nào đúng khi các router trao đổi RTE từ router láng giềng:",
    "options": [
      "Rx nhận từ R1: (prefix #1, metric: 3)",
      "R1 nhận từ R2: (prefix #1, metric: 0)",
      "R1 nhận từ R3: (prefix #2, metric: 0)",
      "R1 nhận từ R2: (prefix #2, metric: 1)",
      "Rx nhận (prefix #1, metric: 3)",
      "Rx nhận (prefix #2, metric: 4)"
    ],
    "correct": [
      1,
      3,
      4,
      5
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **R1 nhận từ R2: (prefix #1, metric: 0); R1 nhận từ R2: (prefix #2, metric: 1); Rx nhận (prefix #1, metric: 3); Rx nhận (prefix #2, metric: 4)**."
  },
  {
    "uid": "Q-124",
    "orig_ids": [
      "#516b7d"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Hệ thống RIP trục R1 -- R -- ... -- R -- R2 -- R3. Thông tin metric: R3: (192.168.2.0/24, metric: 0); R2: (192.168.1.0/24, metric: 0), (192.168.2.0/24, metric: 1); R1: (192.168.2.0/24, metric: 10), (192.168.1.0/24, metric: 9). Số lượng router R nằm giữa R1 và R2 là bao nhiêu?",
    "options": [],
    "correct": "8",
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong RIP, metric = số hop (router trung gian). Dựa trên chênh lệch metric giữa R1 và R2 (cộng thêm 1 hop trực tiếp nối R2), suy ra chính xác có 8 router R nằm giữa R1 và R2."
  },
  {
    "uid": "Q-125",
    "orig_ids": [
      "#7866a8"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Hệ thống RIP nhánh trên R1 -- R -- ... -- R2 -- R3 (H1 nối R2, H2 nối R3) và nhánh dưới R -- R4 -- R5 -- R3. R3 gửi (192.168.2.0/24, metric: 0), R2 gửi (192.168.1.0/24, metric: 0). R1 nhận: (192.168.2.0/24, metric: 3), (192.168.2.0/24, metric: ???), (192.168.1.0/24, metric: 4), (192.168.1.0/24, metric: 2). Giá trị '???' là bao nhiêu?",
    "options": [],
    "correct": "3",
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **3**."
  },
  {
    "uid": "Q-126",
    "orig_ids": [
      "#ospf-f-bus"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Hệ thống OSPF gồm 1 mạng trục backbone nối 4 router R1, R2, R3, R4, mỗi router nối với 1 mạng nghiệp vụ (192.169.1..4.0/24). Các router quảng bá OSPF cho tất cả các mạng kết nối trực tiếp. Các LSA được quảng bá trong hệ thống là:",
    "options": [
      "1 router-LSA",
      "4 router-LSA",
      "1 network-LSA",
      "4 network-LSA"
    ],
    "correct": [
      1,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **4 router-LSA; 1 network-LSA**."
  },
  {
    "uid": "Q-127",
    "orig_ids": [
      "#aa6960"
    ],
    "chapter": 2,
    "type": "boolean",
    "question": "Khi một router nhận được một Summary-LSA và cập nhật vào LS Database, nó có thực hiện chạy thuật toán tìm đường đi ngắn nhất (thuật toán SPF) cho các mạng \"ở xa\" (các prefix nằm trong các area khác) hay không?",
    "options": [
      "Có thực hiện",
      "Không thực hiện"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Mục tiêu cốt lõi của OSPF Multi-Area là tránh chạy lại SPF! Khi nhận Summary-LSA (Type 3), router chỉ cộng trực tiếp cost từ mình đến ABR với metric trong Summary-LSA mà KHÔNG chạy lại thuật toán SPF."
  },
  {
    "uid": "Q-128",
    "orig_ids": [
      "#64ad4a"
    ],
    "chapter": 2,
    "type": "boolean",
    "question": "Trong hệ thống OSPF nối hệ thống ngoài qua R(ASBR) -- Rx(external) (chú ý R3 và Rx cùng nối vào 1 switch!), ASBR lan truyền external-LSA cho Net1 và Net2 vào OSPF. Xem bảng routing của R1, R2, R3 bên trong OSPF, đối với prefix Net1 và Net2, next hop luôn luôn là router ASBR. Nhận định này đúng hay sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Sai**."
  },
  {
    "uid": "Q-129",
    "orig_ids": [
      "#41c254"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Router R kết nối 2 hệ thống: OSPF (2 prefix 172.1.0.0/16, 172.2.0.0/16) và RIP (3 prefix 192.168.1..3.0/24). Khai báo `redistribute rip` trong cấu hình OSPF của router R sẽ có những tác dụng gì?",
    "options": [
      "khai báo hệ thống OSPF được kết nối với một hệ thống ngoài (external) mà hệ thống ngoài này đang sử dụng RIP",
      "khai báo hệ thống RIP được kết nối với một hệ thống ngoài (external) mà hệ thống ngoài này đang sử dụng OSPF",
      "lan truyền 1 external-LSA 172.x.0.0/16",
      "lan truyền 2 external-LSA 172.x.0.0/16",
      "lan truyền 1 external-LSA 192.168.x.0/24",
      "lan truyền 2 external-LSA 192.168.x.0/24",
      "lan truyền 3 external-LSA 192.168.x.0/24"
    ],
    "correct": [
      0,
      6
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: khai báo hệ thống OSPF được kết nối với một hệ thống ngoài (external) mà hệ thống ngoài này đang sử dụng RIP; lan truyền 3 external-LSA 192.168.x.0/24."
  },
  {
    "uid": "Q-130",
    "orig_ids": [
      "#f4605a-a"
    ],
    "chapter": 2,
    "type": "boolean",
    "question": "R1, R2, R3 chạy OSPF Area 0. R1 nối Internet qua NAT Gateway (10.0.2.0/24) và khai báo `redistribute connected`. Nhận định: Khai báo `redistribute connected` làm thay đổi hay không làm thay đổi bảng routing của R1?",
    "options": [
      "Khai báo redistribute connected làm thay đổi bảng routing của R1",
      "Khai báo redistribute connected không làm thay đổi bảng routing của R1"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: Khai báo redistribute connected không làm thay đổi bảng routing của R1."
  },
  {
    "uid": "Q-131",
    "orig_ids": [
      "#f4605a-e"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Với khai báo `redistribute connected` trên R1 (R1 có default route 0.0.0.0 ra 10.0.2.2, còn R2 chỉ học thêm route 10.0.2.0/24 chứ không có default route 0.0.0.0/0), nhận định nào đúng?",
    "options": [
      "R1 kết nối thành công ra Internet (ping 8.8.8.8) thì R2 cũng kết nối thành công ra Internet",
      "R1 kết nối thành công ra Internet (ping 8.8.8.8) nhưng R2 không kết nối thành công ra Internet"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: R1 kết nối thành công ra Internet (ping 8.8.8.8) nhưng R2 không kết nối thành công ra Internet."
  },
  {
    "uid": "Q-132",
    "orig_ids": [
      "#45c933"
    ],
    "chapter": 2,
    "type": "short",
    "question": "OSPF multi area (Area 0 và Area 2 qua ABR): R thuộc Area 0 có cost đến prefix N (Area 2) đang là 125. Area 2 thay đổi -> ABR gửi summary-LSA (prefix_N, sum_N = 35). Biết cost từ R đến ABR là 100. R sẽ cập nhật cost mới đến prefix N là bao nhiêu?",
    "options": [],
    "correct": "135",
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi nhận Summary-LSA (Type 3), router KHÔNG chạy lại SPF mà tính trực tiếp: Cost mới = Cost(R → ABR) + sum_N (chọn min nếu qua nhiều ABR) = 135."
  },
  {
    "uid": "Q-133",
    "orig_ids": [
      "mooc_p015_q1"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "So sánh giữa giao thức IP với các routing protocol, hãy chọn các nhận định đúng sau đây:",
    "options": [
      "IP là một routing protocol.",
      "IP được sử dụng bằng cách tra cứu đường đi trong bảng routing. Routing protocol được sử dụng để tạo nên bảng routing.",
      "IP được sử dụng khi đường đi đã được xây dựng bằng routing protocol, nên IP còn được gọi là \"routed protocol\"",
      "Mọi router phải hiểu và trao đổi dữ liệu được với nhau bằng giao thức IP. Phần lớn router hiện nay đều có khả năng xử lý một số routing protocol để tự động xây dựng bảng routing."
    ],
    "correct": [
      1,
      2,
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **IP được sử dụng bằng cách tra cứu đường đi trong bảng routing. Routing protocol được sử dụng để tạo nên bảng routing.; IP được sử dụng khi đường đi đã được xây dựng bằng routing protocol, nên IP còn được gọi là \"routed protocol\"; Mọi router phải hiểu và trao đổi dữ liệu được với nhau bằng giao thức IP. Phần lớn router hiện nay đều có khả năng xử lý một số routing protocol để tự động xây dựng bảng routing.**."
  },
  {
    "uid": "Q-134",
    "orig_ids": [
      "mooc_p015_q2"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Router trong trường hợp routing động cần bổ sung thêm gì khi so sánh với router trong cơ chế routing tĩnh?",
    "options": [
      "Cần thêm tầng mới để xử lý gói tin IP",
      "Cần thêm tầng mới để xử lý các gói tin routing protocol",
      "Cần thêm tầng mới để xử lý gói tin TCP",
      "Không cần bổ sung gì"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Cần thêm tầng mới để xử lý các gói tin routing protocol**."
  },
  {
    "uid": "Q-135",
    "orig_ids": [
      "mooc_p017_q1"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Hãy lựa chọn các nhận định đúng về giao thức RIP",
    "options": [
      "Là giao thức cho phép các router tự tìm đường (routing) đi đến các mạng đích mà không cần người quản trị thiết lập bảng routing",
      "Là một trong các giao thức thuộc loại IGP",
      "Đường đi được \"tìm\" theo tiêu chí cần ít nhất số lần nhảy qua các router trung gian",
      "Được các router sử dụng mỗi khi nhận được một gói tin IP để tìm đường cho gói tin IP này"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Là giao thức cho phép các router tự tìm đường (routing) đi đến các mạng đích mà không cần người quản trị thiết lập bảng routing; Là một trong các giao thức thuộc loại IGP; Đường đi được \"tìm\" theo tiêu chí cần ít nhất số lần nhảy qua các router trung gian**."
  },
  {
    "uid": "Q-136",
    "orig_ids": [
      "mooc_p017_q2a"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Điền vào chỗ trống: RIP hoạt động trên tầng ___",
    "options": [
      "Application",
      "Transport",
      "IP"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Transport**."
  },
  {
    "uid": "Q-137",
    "orig_ids": [
      "mooc_p017_q2b"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Điền vào chỗ trống: RIP hoạt động tại cổng (UDP port) ___",
    "options": [
      "500",
      "510",
      "520",
      "530"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **520**."
  },
  {
    "uid": "Q-138",
    "orig_ids": [
      "mooc_p017_q3"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Chọn các ý đúng dưới đây khi tóm lược các hoạt động dựa trên láng giềng của RIP",
    "options": [
      "RIP không hoạt động dựa trên liên lạc giữa các router láng giềng",
      "RIP hiện nay sử dụng ICMP để phát hiện láng giềng",
      "224.0.0.9 là địa chỉ (IP multicast) để các router RIP trao đổi thông tin giữa các láng giềng",
      "RIP không cần quá trình xác định router láng giềng mà đã tham gia vào địa chỉ multicast 224.0.0.9"
    ],
    "correct": [
      2,
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **224.0.0.9 là địa chỉ (IP multicast) để các router RIP trao đổi thông tin giữa các láng giềng; RIP không cần quá trình xác định router láng giềng mà đã tham gia vào địa chỉ multicast 224.0.0.9**."
  },
  {
    "uid": "Q-139",
    "orig_ids": [
      "mooc_p018_q4"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Hoạt động cơ bản của RIP được tóm tắt qua các nhận định bên dưới. Hãy chọn những nhận định đúng.",
    "options": [
      "Dựa trên kết nối láng giềng (là kết nối trực tiếp giữa 2 router) để lan tỏa các dòng trong bảng routing (gọi là RTE - Route Table Entry), dần dần từ một router đến tất cả các router trong hệ thống",
      "Tư tưởng cơ bản là khi Router nhận RTE chứa một network prefix (địa chỉ mạng) từ một router láng giềng, nó hiểu là router láng giềng này biết đường đi đến network prefix đó nên sẽ đưa vào bảng routing của mình (khi hoạt động, gặp một gói tin IP cần gửi đến network prefix chỉ cần forward gói tin IP về router láng giềng).",
      "RTE chứa giá trị metric là khoảng cách từ router đến network prefix, nên khi cập nhật sang router láng giềng, metric được tăng lên 1.",
      "Quá trình loan báo giữa các router với RIP sẽ dừng lại ở một điểm \"hội tụ\", khi mọi RTE đã được loan báo đến tất cả các router trong AS và các router tự xây dựng được cho mình bảng routing phù hợp"
    ],
    "correct": [
      0,
      1,
      2,
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Dựa trên kết nối láng giềng (là kết nối trực tiếp giữa 2 router) để lan tỏa các dòng trong bảng routing (gọi là RTE - Route Table Entry), dần dần từ một router đến tất cả các router trong hệ thống; Tư tưởng cơ bản là khi Router nhận RTE chứa một network prefix (địa chỉ mạng) từ một router láng giềng, nó hiểu là router láng giềng này biết đường đi đến network prefix đó nên sẽ đưa vào bảng routing của mình (khi hoạt động, gặp một gói tin IP cần gửi đến network prefix chỉ cần forward gói tin IP về router láng giềng).; RTE chứa giá trị metric là khoảng cách từ router đến network prefix, nên khi cập nhật sang router láng giềng, metric được tăng lên 1.; Quá trình loan báo giữa các router với RIP sẽ dừng lại ở một điểm \"hội tụ\", khi mọi RTE đã được loan báo đến tất cả các router trong AS và các router tự xây dựng được cho mình bảng routing phù hợp**."
  },
  {
    "uid": "Q-140",
    "orig_ids": [
      "mooc_p020_q1"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Khi R2 loan báo các RTE của mình đến cho láng giềng R4, biết rằng R4 chưa có thông tin gì về các network prefix network #1 và network #2. Hãy xác định next hop và metric mà R4 sẽ cập nhật vào bảng routing của mình.\n\nRouting table của R2:\n- RTE1: network #1, next hop = R1, metric = 1\n- RTE2: network #2, next hop = direct, metric = 0",
    "options": [],
    "correct": "RTE1: network #1, next hop = R2, metric = 2; RTE2: network #2, next hop = R2, metric = 1",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **RTE1: network #1, next hop = R2, metric = 2; RTE2: network #2, next hop = R2, metric = 1**."
  },
  {
    "uid": "Q-141",
    "orig_ids": [
      "mooc_p020_q2"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Khi R5 loan báo các RTE của mình đến cho láng giềng R6, biết rằng R6 đã nhận được các thông tin về network prefix network #1 và network #2 từ R4. Hãy xác định next hop và metric cho RTE3 và RTE4 mà R6 sẽ cập nhật vào bảng routing của mình.\n\nRouting table của R5:\n- RTE1: network #1, next hop = R3, metric = 3\n- RTE2: network #2, next hop = R3, metric = 2\n\nRouting table của R6 hiện có:\n- RTE1: network #1, next hop = R4, metric = 3\n- RTE2: network #2, next hop = R4, metric = 2",
    "options": [],
    "correct": "RTE3: network #1, next hop = R5, metric = 4; RTE4: network #2, next hop = R5, metric = 3",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **RTE3: network #1, next hop = R5, metric = 4; RTE4: network #2, next hop = R5, metric = 3**."
  },
  {
    "uid": "Q-142",
    "orig_ids": [
      "mooc_p022_q3"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Router Rn nhận được các RTE liên quan đến network prefix network #1 và network #2 từ láng giềng và đưa vào bảng routing của mình:\nRouting table của Rn:\n- RTE1: network #1, next hop = R6, metric = 4\n- RTE2: network #2, next hop = R6, metric = 3\n\nKhi bảng routing của Rn lần đầu tiên được loan báo đến láng giềng của Rn là R6. Điều gì xảy ra?",
    "options": [
      "R6 nhận được RTE1 và RTE2 từ Rn, cộng 1 vào metric và đưa vào bảng routing của mình",
      "R6 thấy RTE liên quan đến network #1 và network #2 có metric lớn hơn metric đã có trong bảng routing của mình nên bỏ qua",
      "R6 nhận RTE từ Rn và tìm đường ngắn nhất đến network #1 và network #2 để cập nhật vào bảng routing",
      "R6 không nhận được các RTE1 và RTE2 này được gửi từ Rn"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **R6 không nhận được các RTE1 và RTE2 này được gửi từ Rn**."
  },
  {
    "uid": "Q-143",
    "orig_ids": [
      "mooc_p022_q4"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Router Rn nhận được các RTE liên quan đến network prefix network #1 và network #2 từ láng giềng và đưa vào bảng routing của mình:\nRouting table của Rn:\n- RTE1: network #1, next hop = R7, metric = 7\n- RTE2: network #2, next hop = R7, metric = 8\n\nKhi bảng routing của Rn lần đầu tiên được loan báo đến láng giềng của Rn là R6. Điều gì xảy ra?",
    "options": [
      "R6 nhận RTE từ Rn và tìm đường ngắn nhất đến network #1 và network #2 để cập nhật vào bảng routing",
      "R6 thấy RTE liên quan đến network #1 và network #2 có metric lớn hơn metric đã có trong bảng routing của mình nên bỏ qua",
      "R6 không nhận được các RTE1 và RTE2 này được gửi từ Rn",
      "R6 nhận được RTE1 và RTE2 từ Rn, cộng 1 vào metric và đưa vào bảng routing của mình"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **R6 nhận được RTE1 và RTE2 từ Rn, cộng 1 vào metric và đưa vào bảng routing của mình**."
  },
  {
    "uid": "Q-144",
    "orig_ids": [
      "mooc_p023_q5"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Khi kết nối R4-R6 xảy ra sự cố, những cặp router nào xử lý trao đổi thông tin route poisoning?",
    "options": [
      "R2-R4",
      "R4-R6",
      "R6-Rn",
      "R6-R5"
    ],
    "correct": [
      0,
      2,
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **R2-R4; R6-Rn; R6-R5**."
  },
  {
    "uid": "Q-145",
    "orig_ids": [
      "mooc_p023_q6"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Khi kết nối R3-R5 xảy ra sự cố, R5 xử lý route poisoning và gửi RIP message đến R6. RTE nào được R5 gửi đến R6 mà liên quan đến route poisoning?",
    "options": [
      "network #1, next hop = R3, metric = vô cùng",
      "network #1, next hop = R4, metric = vô cùng",
      "network #1, next hop = R5, metric = vô cùng",
      "network #1, next hop = R6, metric = vô cùng"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **network #1, next hop = R5, metric = vô cùng**."
  },
  {
    "uid": "Q-146",
    "orig_ids": [
      "mooc_p025_q2"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Sau khi cấu hình địa chỉ IP cho các trạm làm việc và các router (chưa cấu hình bảng routing), nếu ping từ trạm làm việc A đến trạm làm việc X thì nhận được kết quả gì?",
    "options": [
      "ping hiển thị kết quả destination unreachable",
      "ping hiển thị kết quả host not found",
      "ping thành công",
      "ping bị treo, không nhận được kết quả gì"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **ping hiển thị kết quả destination unreachable**."
  },
  {
    "uid": "Q-147",
    "orig_ids": [
      "mooc_p025_q3"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Dưới đây là bảng routing được hiển thị trong data-plane (FIB - lệnh `route -n`) và control-plane (RIB - lệnh `show ip route` trong FRRouting) của một router RIP:\n\nKernel IP routing table:\nDestination  Gateway      Genmask        Flags Metric Ref Use Iface\n10.1.0.0     192.168.4.2  255.255.255.0  UG    20     0     0 enp0s8\n192.168.1.0  192.168.4.2  255.255.255.0  UG    20     0     0 enp0s8\n192.168.2.0  192.168.3.1  255.255.255.0  UG    20     0     0 enp0s3\n192.168.3.0  0.0.0.0      255.255.255.0  U     0      0     0 enp0s3\n192.168.4.0  0.0.0.0      255.255.255.0  U     0      0     0 enp0s8\n\nRouter# show ip route\nR>* 10.1.0.0/24 [120/2] via 192.168.4.2, enp0s8, 03:30:42\nR>* 192.168.1.0/24 [120/2] via 192.168.4.2, enp0s8, 03:50:12\nR>* 192.168.2.0/24 [120/2] via 192.168.3.1, enp0s3, 03:50:14\nC>* 192.168.3.0/24 is directly connected, enp0s3, 03:50:42\nC>* 192.168.4.0/24 is directly connected, enp0s8, 03:50:42\n\nNhững RTE trong bảng routing mà được router tự động xây dựng và cập nhật theo giao thức RIP có gì khác so với các RTE được cấu hình thủ công?",
    "options": [
      "Bảng routing ở data-plane không có gì phân biệt giữa 2 loại RTE",
      "Bảng routing ở data-plane phân biệt giữa 2 loại RTE bằng giá trị cột metric",
      "Bảng routing ở control-plane phân biệt giữa 2 loại RTE bằng ký tự đầu tiên của RTE: R - RIP, S - static",
      "Bảng routing ở control-plane phân biệt giữa 2 loại RTE bằng cột next hop"
    ],
    "correct": [
      0,
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Bảng routing ở data-plane không có gì phân biệt giữa 2 loại RTE; Bảng routing ở control-plane phân biệt giữa 2 loại RTE bằng ký tự đầu tiên của RTE: R - RIP, S - static**."
  },
  {
    "uid": "Q-148",
    "orig_ids": [
      "mooc_p026_q4"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Khả năng tự động đáp ứng với sự thay đổi về hình trạng mạng của giao thức RIP là kết quả của chức năng RIP nào sau đây?",
    "options": [
      "Router RIP nhận được RTE có metric nhỏ hơn sẽ lựa chọn \"tuyến đường\" này để đưa vào bảng routing.",
      "Router RIP lan tỏa định kỳ các gói tin RIP đến láng giềng",
      "Router RIP lan tỏa các RTE và +1 vào metric.",
      "Không đáp ứng hoàn toàn tự động, admin phải khởi động lại router để cập nhật hình trạng mới của hệ thống mạng"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Router RIP nhận được RTE có metric nhỏ hơn sẽ lựa chọn \"tuyến đường\" này để đưa vào bảng routing.**."
  },
  {
    "uid": "Q-149",
    "orig_ids": [
      "mooc_p031_q1"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Hãy lựa chọn các nhận định đúng về OSPF.",
    "options": [
      "OSPF hoạt động dựa trên một đồ thị được mô hình hóa từ hệ thống mạng, trong đó các nút đồ thị là các router, các cạnh đồ thị thể hiện kết nối giữa các router và giá (cost) của cạnh cho biết trạng thái đường truyền giữa các router.",
      "Đồ thị mô hình hóa được các router OSPF tự động xây dựng và lưu trữ trên tất cả các router OSPF trong hệ thống",
      "Việc tìm đường từ một router đến một network trở thành tìm đường đi tối ưu (có tổng cost nhỏ nhất) từ nút đại diện cho router trong đồ thị đến một nút lá đại diện cho network trong đồ thị",
      "Thuật toán Dijkstra được chạy trên từng router, cho từng network prefix để xây dựng bảng routing"
    ],
    "correct": [
      0,
      1,
      2,
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **OSPF hoạt động dựa trên một đồ thị được mô hình hóa từ hệ thống mạng, trong đó các nút đồ thị là các router, các cạnh đồ thị thể hiện kết nối giữa các router và giá (cost) của cạnh cho biết trạng thái đường truyền giữa các router.; Đồ thị mô hình hóa được các router OSPF tự động xây dựng và lưu trữ trên tất cả các router OSPF trong hệ thống; Việc tìm đường từ một router đến một network trở thành tìm đường đi tối ưu (có tổng cost nhỏ nhất) từ nút đại diện cho router trong đồ thị đến một nút lá đại diện cho network trong đồ thị; Thuật toán Dijkstra được chạy trên từng router, cho từng network prefix để xây dựng bảng routing**."
  },
  {
    "uid": "Q-150",
    "orig_ids": [
      "mooc_p033_q1a"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Điền thuật ngữ OSPF thích hợp: ___ là trạng thái kết nối mạng của một router OSPF. Trạng thái này nói lên tình trạng (tốc độ) kết nối của router vào kênh truyền vật lý và thay đổi theo thời gian. Tình trạng kết nối này cũng thay đổi theo lượng dữ liệu đang được truyền trên kênh truyền (gây ùn tắc hay không).",
    "options": [
      "Link state",
      "Link state database",
      "Link state advertisement"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Link state**."
  },
  {
    "uid": "Q-151",
    "orig_ids": [
      "mooc_p033_q1b"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Điền thuật ngữ OSPF thích hợp: ___ là dữ liệu trạng thái kết nối của tất cả các router OSPF trong hệ thống. Dữ liệu này được lưu trữ (nhân bản) trên tất cả các router OSPF, đảm bảo mỗi router đều lưu trữ phiên bản cập nhật mới nhất của đồ thị mô hình hóa hệ thống mạng.",
    "options": [
      "Link state",
      "Link state database",
      "Link state advertisement"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Link state database**."
  },
  {
    "uid": "Q-152",
    "orig_ids": [
      "mooc_p033_q1c"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Điền thuật ngữ OSPF thích hợp: ___ là thông tin trạng thái kết nối mạng của một router OSPF đang được lan truyền trên hệ thống. Thông tin này khi lan truyền đến từng router sẽ được lưu trữ lại để phục vụ quá trình tính toán đường đi tối ưu.",
    "options": [
      "Link state",
      "Link state database",
      "Link state advertisement"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Link state advertisement**."
  },
  {
    "uid": "Q-153",
    "orig_ids": [
      "mooc_p033_q2"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Khi một router OSPF nhận được một bản ghi LSA, nó sẽ làm gì?",
    "options": [
      "Kiểm tra phiên bản (version) của LSA này có mới hơn phiên bản LSA đang lưu trữ trong Link state database của mình hay không. Nếu lớn hơn thì mới lưu lại và chuyển tiếp đến router láng giềng",
      "Không làm gì, chuyển tiếp bản ghi LSA này đến router láng giềng",
      "Chạy thuật toán Dijkstra để tính toán đường đi tối ưu mới",
      "Lưu trữ ngay vào Link state database của mình"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Kiểm tra phiên bản (version) của LSA này có mới hơn phiên bản LSA đang lưu trữ trong Link state database của mình hay không. Nếu lớn hơn thì mới lưu lại và chuyển tiếp đến router láng giềng**."
  },
  {
    "uid": "Q-154",
    "orig_ids": [
      "mooc_p036_q4a"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Hãy lựa chọn trường thích hợp của gói tin OSPF LSA để điền vào chỗ trống:\n___ xác định tuổi của LSA (tính bằng giây), được thiết lập bằng 0 mỗi khi sinh ra và được tăng lên theo thời gian. Mỗi router cần duy trì một bộ đếm thời gian để tự động tăng giá trị tuổi của các LSA đang lưu trữ trong LS Database lên 1 sau mỗi giây. Khi đạt giá trị tối đa (MaxAge - có giá trị bằng 3600), LSA sẽ bị xóa khỏi LS Database tại các router OSPF.",
    "options": [
      "LS age",
      "LS Sequence number",
      "Adv router"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **LS age**."
  },
  {
    "uid": "Q-155",
    "orig_ids": [
      "mooc_p036_q4b"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Hãy lựa chọn trường thích hợp của gói tin OSPF LSA để điền vào chỗ trống:\n___ xác định phiên bản của LSA. Khi LSA mới sinh ra, trường này có giá trị khởi điểm (InitialSequenceNumber) là 0x80000001. Mỗi lần router xác định trạng thái của link state thay đổi, nó cập nhật trạng thái mới cho LSA và tăng trường này thêm 1 rồi lan tỏa LSA. Các router dựa vào trường này để biết giá trị trạng thái LSA có mới hơn so với LSA đang được lưu trữ trong LS Database của mình hay không.",
    "options": [
      "LS age",
      "LS Sequence number",
      "Adv router"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **LS Sequence number**."
  },
  {
    "uid": "Q-156",
    "orig_ids": [
      "mooc_p036_q4c"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Hãy lựa chọn trường thích hợp của gói tin OSPF LSA để điền vào chỗ trống:\n___ xác định router đang chịu trách nhiệm giám sát LSA này. Cùng với LS Type và Link State ID, bộ ba (LS Type, Link State ID, Advertising Router) xác định duy nhất một LSA trong hệ thống. Các router sử dụng bộ 3 này để quản lý các LSA trong LS Database của mình.",
    "options": [
      "LS age",
      "LS Sequence number",
      "Adv router"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Adv router**."
  },
  {
    "uid": "Q-157",
    "orig_ids": [
      "mooc_p037_q5"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Có 2 router R1 và R2 kết nối trực tiếp với nhau để cung cấp đường truyền kết nối 2 mạng LAN #1 và LAN #2 như trong hình vẽ sau:\n\nLAN #1          LAN #2\n  |               |\n  R1-------------R2\n\nHệ thống có bao nhiêu link state và được lan tỏa bằng bao nhiêu Router LSA?",
    "options": [
      "Có 2 link state và lan tỏa bằng 2 Router LSA",
      "Có 2 link state và lan tỏa bằng 4 Router LSA",
      "Có 4 link state và lan tỏa bằng 2 Router LSA",
      "Có 4 link state và lan tỏa bằng 4 Router LSA"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Có 4 link state và lan tỏa bằng 2 Router LSA**."
  },
  {
    "uid": "Q-158",
    "orig_ids": [
      "mooc_p037_q6"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Có 2 router R1 và R2 kết nối trực tiếp với nhau để cung cấp đường truyền kết nối 2 mạng LAN #1 và LAN #2 như trong hình vẽ sau:\n\nLAN #1          LAN #2\n  |               |\n  R1-------------R2\n\nCó bao nhiêu LSA được lan tỏa trong hệ thống?",
    "options": [
      "Có 2 router LSA và không có network LSA nào (vì network LSA chỉ dùng cho mạng transit khi có nhiều router cùng kết nối)",
      "Có 2 router LSA và 1 network LSA (network nối 2 router được coi là 1 mạng transit đặc biệt)",
      "Có 2 router LSA và 2 network LSA (mỗi router cùng lan tỏa network LSA để cung cấp thông tin trạng thái kết nối giữa 2 router)",
      "Có 2 router LSA và 4 network LSA (router có 2 kết nối mạng nên mỗi router lan tỏa 2 network LSA)"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Có 2 router LSA và 1 network LSA (network nối 2 router được coi là 1 mạng transit đặc biệt)**."
  },
  {
    "uid": "Q-159",
    "orig_ids": [
      "mooc_p041_q3"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Để lan tỏa một mạng nghiệp vụ (business network) vào trong hệ thống OSPF (giúp cho các router OSPF biết được sự tồn tại của mạng nghiệp vụ này và xây dựng đường đi đến nó), thì cú pháp cấu hình OSPF là gì? Giả sử mạng nghiệp vụ có địa chỉ IP là 192.168.1.0/24.",
    "options": [
      "network 192.168.1.0/24",
      "export 192.168.1.0/24",
      "network 192.168.1.0/24 area 0",
      "distribute 192.168.1.0/24"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **network 192.168.1.0/24 area 0**."
  },
  {
    "uid": "Q-160",
    "orig_ids": [
      "mooc_p042_q4"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Cấu hình sau đây cho phép thiết lập thông tin gì?\n\ninterface enp0s3\n  bandwidth 100\nexit",
    "options": [
      "Thiết lập băng thông kết nối mạng enp0s3 của router OSPF",
      "Thiết lập băng thông tất cả các kết nối mạng của router",
      "Thiết lập metric dựa trên băng thông của router",
      "Thiết lập băng thông kết nối mạng enp0s3 của router RIP"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Thiết lập băng thông kết nối mạng enp0s3 của router OSPF**."
  },
  {
    "uid": "Q-161",
    "orig_ids": [
      "mooc_p046_q1"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Cơ chế đa vùng (multi area) trong hệ thống OSPF có thể được tóm lược qua các nhận định nào dưới đây?",
    "options": [
      "Khi trạng thái một kết nối mạng bị thay đổi, LSA được lan tỏa và cập nhật đến LS Database của tất cả các router. Cần chạy thuật toán Dijkstra trên mỗi router cho tất cả các mạng đích trong hệ thống để cập nhật đường định tuyến mới. Cơ chế này của OSPF khiến các router quá tải và không khả thi với mạng lớn, có số router nhiều.",
      "Nếu chia hệ thống mạng thành các vùng, những vùng xa nhau có thể không cần \"vẽ lại đồ thị\" và cập nhật đường đi khi có thay đổi về trạng thái mạng, bởi vì đường đi giữa các vùng này có thể luôn cố định.",
      "Router đặc biệt nằm ở rìa của một vùng (gọi là ABR) có vai trò tương tự như Gateway khi nối một mạng riêng với mạng Internet. ABR chịu trách nhiệm chuyển tiếp tất cả các gói tin IP qua lại giữa nội vùng và ngoại vùng. Điều này cho phép ngoại vùng không cần phải biết nội vùng có cấu trúc mạng hoặc trạng thái các đường truyền thay đổi thế nào.",
      "Cần quy định phương pháp chia vùng để router tự động xác định ai là ABR cũng như hạn chế lan truyền các LSA giữa các vùng một cách không cần thiết. Giải pháp OSPF multi area yêu cầu chia vùng theo một backbone (vùng trung tâm) và các vùng nghiệp vụ phải kết nối vào vùng backbone này."
    ],
    "correct": [
      0,
      1,
      2,
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Khi trạng thái một kết nối mạng bị thay đổi, LSA được lan tỏa và cập nhật đến LS Database của tất cả các router. Cần chạy thuật toán Dijkstra trên mỗi router cho tất cả các mạng đích trong hệ thống để cập nhật đường định tuyến mới. Cơ chế này của OSPF khiến các router quá tải và không khả thi với mạng lớn, có số router nhiều.; Nếu chia hệ thống mạng thành các vùng, những vùng xa nhau có thể không cần \"vẽ lại đồ thị\" và cập nhật đường đi khi có thay đổi về trạng thái mạng, bởi vì đường đi giữa các vùng này có thể luôn cố định.; Router đặc biệt nằm ở rìa của một vùng (gọi là ABR) có vai trò tương tự như Gateway khi nối một mạng riêng với mạng Internet. ABR chịu trách nhiệm chuyển tiếp tất cả các gói tin IP qua lại giữa nội vùng và ngoại vùng. Điều này cho phép ngoại vùng không cần phải biết nội vùng có cấu trúc mạng hoặc trạng thái các đường truyền thay đổi thế nào.; Cần quy định phương pháp chia vùng để router tự động xác định ai là ABR cũng như hạn chế lan truyền các LSA giữa các vùng một cách không cần thiết. Giải pháp OSPF multi area yêu cầu chia vùng theo một backbone (vùng trung tâm) và các vùng nghiệp vụ phải kết nối vào vùng backbone này.**."
  },
  {
    "uid": "Q-162",
    "orig_ids": [
      "mooc_p047_q2"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Lựa chọn các nhận định đúng về Summary LSA",
    "options": [
      "Do các ABR tạo ra và lan truyền vào vùng ngoài, khi ABR nhận được Router LSA hoặc Network LSA ở vùng trong.",
      "Số lượng Summary LSA được ABR tạo ra bằng với số network prefix ở vùng trong. Một cách cụ thể hơn, khi ABR nhận được một Router LSA hoặc Network LSA ở vùng trong, nó phải chạy thuật toán SPF (Dijkstra) để tính toán cost đến tất cả các network prefix trong vùng trong, và nếu có thay đổi về cost đến một network prefix nào đó, ABR lan tỏa ra vùng ngoài thông tin network prefix này bằng một Summary LSA cùng với giá trị cost mới (được đưa vào trường metric). Nếu Router LSA hoặc Network LSA làm thay đổi cost đi từ ABR đến tất cả các network trong nội vùng, thì ABR lan tỏa Summary LSA cho tất cả các network prefix của nội vùng.",
      "Các router ở vùng ngoài nhận được Summary LSA sẽ không cần \"vẽ lại\" đồ thị mạng cũng như chạy lại thuật toán SPF",
      "Đường đi từ một router vùng ngoài đến các network prefix ở vùng trong vẫn phải đi qua ABR, nhưng được cập nhật với giá trị cost mới (lấy từ metric trong Summary LSA)"
    ],
    "correct": [
      0,
      1,
      2,
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Do các ABR tạo ra và lan truyền vào vùng ngoài, khi ABR nhận được Router LSA hoặc Network LSA ở vùng trong.; Số lượng Summary LSA được ABR tạo ra bằng với số network prefix ở vùng trong. Một cách cụ thể hơn, khi ABR nhận được một Router LSA hoặc Network LSA ở vùng trong, nó phải chạy thuật toán SPF (Dijkstra) để tính toán cost đến tất cả các network prefix trong vùng trong, và nếu có thay đổi về cost đến một network prefix nào đó, ABR lan tỏa ra vùng ngoài thông tin network prefix này bằng một Summary LSA cùng với giá trị cost mới (được đưa vào trường metric). Nếu Router LSA hoặc Network LSA làm thay đổi cost đi từ ABR đến tất cả các network trong nội vùng, thì ABR lan tỏa Summary LSA cho tất cả các network prefix của nội vùng.; Các router ở vùng ngoài nhận được Summary LSA sẽ không cần \"vẽ lại\" đồ thị mạng cũng như chạy lại thuật toán SPF; Đường đi từ một router vùng ngoài đến các network prefix ở vùng trong vẫn phải đi qua ABR, nhưng được cập nhật với giá trị cost mới (lấy từ metric trong Summary LSA)**."
  },
  {
    "uid": "Q-163",
    "orig_ids": [
      "mooc_p048_q3"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Trong video bài giảng, giả sử Router R thuộc Area 0 đang duy trì bảng routing chứa đường đi đến network N đâu đó trong Area 1. Hiện tại hệ thống các router OSPF đang vận hành với đường đi tối ưu từ R đến N là qua ABR R1 với tổng cost 150. Area 1 có thay đổi trạng thái mạng ở network #1 làm kích hoạt summary-LSA từ 2 ABR lan truyền sang Area 0. R nhận được các summary-LSA này với thông số lần lượt là R1:(prefix_N, sum_N = 55) và R2:(prefix_N, sum_N = 65). Biết rằng Area 0 không có thay đổi trạng thái, và cost đường đi từ R đến các ABR R1 và R2 vẫn duy trì lần lượt là 100 và 80. Hãy xác định đường đi tối ưu từ R đến N theo trạng thái mới của hệ thống mạng và tính toán giá trị cost của đường đi này.",
    "options": [],
    "correct": "145",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi nhận Summary-LSA (Type 3), router KHÔNG chạy lại SPF mà tính trực tiếp: Cost mới = Cost(R → ABR) + sum_N (chọn min nếu qua nhiều ABR) = 145."
  },
  {
    "uid": "Q-164",
    "orig_ids": [
      "mooc_p051_q1"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Hãy lựa chọn các nhận định đúng của tính năng kết nối với hệ thống ngoài thông qua External-LSA.",
    "options": [
      "External-LSA được các router liên vùng ABR kích hoạt và lan tỏa vào trong vùng.",
      "Mỗi network prefix ở hệ thống ngoài được loan báo bằng một External-LSA vào trong hệ thống OSPF.",
      "Khi nhận được External-LSA chứa một network prefix ở hệ thống ngoài, các router OSPF đưa network prefix vào bảng routing với next hop là router khởi phát LSA (Advertising router)",
      "Cú pháp redistribute dùng để khai báo tự động cập nhật thông tin định tuyến của một hệ thống ngoài vào OSPF."
    ],
    "correct": [
      1,
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Mỗi network prefix ở hệ thống ngoài được loan báo bằng một External-LSA vào trong hệ thống OSPF.; Cú pháp redistribute dùng để khai báo tự động cập nhật thông tin định tuyến của một hệ thống ngoài vào OSPF.**."
  },
  {
    "uid": "Q-165",
    "orig_ids": [
      "mooc_p051_q2a"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Cho sơ đồ mạng OSPF kết nối hệ thống ngoài:\nR1 (10.1.0.1/24) --- (10.1.0.2/24) R2 (10.2.0.1/24) --- (10.2.0.2/24) R3 (10.3.0.1/24) --- [External AS: 192.168.56.0/24]\n\nRouter R3 kích hoạt External-LSA với network prefix nào?",
    "options": [
      "0.0.0.0/0",
      "10.3.0.1/24",
      "10.3.0.0/24",
      "192.168.56.0/24"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **192.168.56.0/24**."
  },
  {
    "uid": "Q-166",
    "orig_ids": [
      "mooc_p051_q2b"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Cho sơ đồ mạng OSPF kết nối hệ thống ngoài:\nR1 (10.1.0.1/24) --- (10.1.0.2/24) R2 (10.2.0.1/24) --- (10.2.0.2/24) R3 (10.3.0.1/24) --- [External AS: 192.168.56.0/24]\n\nRouter R3 kích hoạt External-LSA với địa chỉ Advertising Router là gì?",
    "options": [
      "10.2.0.2/24",
      "10.3.0.1/24",
      "10.3.0.0/24",
      "192.168.56.0/24"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **10.2.0.2/24**."
  },
  {
    "uid": "Q-167",
    "orig_ids": [
      "mooc_p052_q2c"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Cho sơ đồ mạng OSPF kết nối hệ thống ngoài:\nR1 (10.1.0.1/24) --- (10.1.0.2/24) R2 (10.2.0.1/24) --- (10.2.0.2/24) R3 (10.3.0.1/24) --- [External AS: 192.168.56.0/24]\n\nRouter R1 nhận được External-LSA lan truyền qua R2 với Advertising Router là địa chỉ nào?",
    "options": [
      "10.1.0.2/24",
      "10.2.0.1/24",
      "10.2.0.2/24",
      "10.3.0.1/24"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **10.2.0.2/24**."
  },
  {
    "uid": "Q-168",
    "orig_ids": [
      "mooc_p052_q2d"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Cho sơ đồ mạng OSPF kết nối hệ thống ngoài:\nR1 (10.1.0.1/24) --- (10.1.0.2/24) R2 (10.2.0.1/24) --- (10.2.0.2/24) R3 (10.3.0.1/24) --- [External AS: 192.168.56.0/24]\n\nRouter R1 cập nhật thông tin định tuyến đến network prefix từ External-LSA với next hop là địa chỉ nào?",
    "options": [
      "10.1.0.1/24",
      "10.1.0.2/24",
      "10.2.0.1/24",
      "10.2.0.2/24"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **10.1.0.2/24**."
  },
  {
    "uid": "Q-169",
    "orig_ids": [
      "mooc_p054_q1"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Tối ưu routing OSPF theo stub area được thể hiện qua các nhận định nào đúng sau đây?",
    "options": [
      "Số lượng network ở hệ thống ngoài có thể là rất nhiều, không thể lan tỏa bằng External-LSA cho mỗi mạng ngoài được.",
      "External-LSA cho network prefix 0.0.0.0/0 được lan truyền để đại diện cho tất cả các network ở ngoài hệ thống.",
      "Áp dụng cơ chế default gateway để gộp tất cả các mạng ngoài, thay vì phải tạo từng dòng trong bảng routing.",
      "Cơ chế default gateway đòi hỏi chỉ có 1 router làm cửa ngõ (gateway đi ra bên ngoài), nên stub area chỉ được phép có 1 router liên vùng (ABR)"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Số lượng network ở hệ thống ngoài có thể là rất nhiều, không thể lan tỏa bằng External-LSA cho mỗi mạng ngoài được.; External-LSA cho network prefix 0.0.0.0/0 được lan truyền để đại diện cho tất cả các network ở ngoài hệ thống.; Áp dụng cơ chế default gateway để gộp tất cả các mạng ngoài, thay vì phải tạo từng dòng trong bảng routing.**."
  },
  {
    "uid": "Q-170",
    "orig_ids": [
      "mooc_p058_q9"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Cho sơ đồ cấu hình phân vùng OSPF:\n- Area 1: mạng 192.168.0.0/24 nối với R1 (.1)\n- Area 0: R1 (.1) nối qua mạng 192.168.1.0/24 đến R2 (.2); R2 (.1) nối qua mạng 192.168.2.0/24 đến R3 (.2) và R4 (.3)\n- Area 2: R3 (.1) và R4 (.1) cùng nối vào mạng 192.168.3.0/24\n\nHãy cho biết số lượng các LSA (Router LSA, Network LSA, Summary LSA) trong mỗi Area (Area 0, Area 1, Area 2) là bao nhiêu?",
    "options": [],
    "correct": "Area 0: Router LSA = 4, Network LSA = 2, Summary LSA = 3; Area 1: Router LSA = 1, Network LSA = 0, Summary LSA = 2; Area 2: Router LSA = 2, Network LSA = 1, Summary LSA = 6",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **Area 0: Router LSA = 4, Network LSA = 2, Summary LSA = 3; Area 1: Router LSA = 1, Network LSA = 0, Summary LSA = 2; Area 2: Router LSA = 2, Network LSA = 1, Summary LSA = 6**."
  },
  {
    "uid": "Q-171",
    "orig_ids": [
      "hw2_1_p125_c22"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Cho sơ đồ mạng gồm các router R và các host H1, H2:\n                   /----- H1: 192.168.1.10/24\nR1 -- R ----- .... ----- R2 ---- R3\n       \\                       / \\----- H2: 192.168.2.20/24\n        R4 ----------------- R5\n(Kết nối R1 <--> R2 được xây dựng bằng một trục các router R kết nối đôi một trực tiếp với nhau: R1--R--...--R--R--R2).\n\nMột số RIP message trên hệ thống như sau:\nR3 gửi: (192.168.2.0/24, metric: 0)\nR2 gửi: (192.168.1.0/24, metric: 0)\nR1 nhận: (192.168.2.0/24, metric: 3)\n         (192.168.2.0/24, metric: ???)\n         (192.168.1.0/24, metric: 4)\n         (192.168.1.0/24, metric: 2)\n\nHãy xác định giá trị metric (???) còn thiếu.",
    "options": [],
    "correct": "3",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **3**."
  },
  {
    "uid": "Q-172",
    "orig_ids": [
      "hw2_1_p128_c30"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Khi một kết nối mạng giữa 2 router RIP bị đứt, các router sẽ loan báo và cập nhật lại bảng routing như thế nào?",
    "options": [
      "Router tự động phát hiện kết nối mạng bị đứt và cập nhật bảng routing tức thời",
      "Quản trị mạng cấu hình lại router RIP để thông báo kết nối mạng không dùng được",
      "Router tự động (sau một khoảng thời gian định kỳ) lan truyền cập nhật bảng routing",
      "Tự động lan truyền bảng routing định kỳ, kể cả trường hợp không có kết nối mạng bị đứt"
    ],
    "correct": [
      2,
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Router tự động (sau một khoảng thời gian định kỳ) lan truyền cập nhật bảng routing; Tự động lan truyền bảng routing định kỳ, kể cả trường hợp không có kết nối mạng bị đứt**."
  },
  {
    "uid": "Q-173",
    "orig_ids": [
      "hw2_2_p130_s1_q1"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Trên một đường truyền vật lý kết nối các router có các traffic RIP sau:\n- 04:58:20.104263: 192.168.56.12.520 > 224.0.0.9.520: RIPv2 Request (0.0.0.0/0, metric 16)\n- 04:58:20.105281: 192.168.56.13.520 > 192.168.56.12.520: RIPv2 Response (192.168.3.0/24, metric 1)\n- 04:58:20.105614: 192.168.56.11.520 > 192.168.56.12.520: RIPv2 Response (192.168.1.0/24, metric 1)\n- 04:58:31.046380: 192.168.56.13.520 > 224.0.0.9.520: RIPv2 Response (192.168.3.0/24, metric 1)\n- 04:58:35.679746: 192.168.56.11.520 > 224.0.0.9.520: RIPv2 Response (192.168.1.0/24, metric 1)\n\nCó bao nhiêu router RIP kết nối với đường truyền vật lý này?",
    "options": [],
    "correct": "3",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **3**."
  },
  {
    "uid": "Q-174",
    "orig_ids": [
      "hw2_2_p130_s1_q2"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Dựa trên traffic RIP giữa các router 192.168.56.11, 192.168.56.12, 192.168.56.13 trên cùng một đường truyền vật lý, các router RIP kết nối với đường truyền vật lý này được cấu hình các địa chỉ IP theo dải mạng bao nhiêu (cú pháp a.b.c.d/n)?",
    "options": [],
    "correct": "192.168.56.0/24",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **192.168.56.0/24**."
  },
  {
    "uid": "Q-175",
    "orig_ids": [
      "hw2_2_p130_s1_q3"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Dựa trên traffic RIPv2 (192.168.56.12.520 > 224.0.0.9.520: RIPv2 Request), Router RIP yêu cầu nhận thông tin RIP bằng cách gửi RIP request đến địa chỉ IP nào?",
    "options": [],
    "correct": "224.0.0.9",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **224.0.0.9**."
  },
  {
    "uid": "Q-176",
    "orig_ids": [
      "hw2_2_p130_s1_q4"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Dựa trên traffic RIPv2 (192.168.56.12 gửi Request; 192.168.56.13 và 192.168.56.11 gửi Response đến 192.168.56.12), các router RIP trả lời bằng bản tin RIP response gửi trực tiếp (unicast) đến địa chỉ IP của router đã gửi request. IP đó là bao nhiêu?",
    "options": [],
    "correct": "192.168.56.12",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **192.168.56.12**."
  },
  {
    "uid": "Q-177",
    "orig_ids": [
      "hw2_2_p130_s1_q5"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Ngoài việc gửi unicast trực tiếp đến router RIP đã gửi request, các router RIP còn gửi trả lời đến tất cả các router RIP khác trên kết nối vật lý này bằng một IP đặc biệt. IP đó là bao nhiêu?",
    "options": [],
    "correct": "224.0.0.9",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **224.0.0.9**."
  },
  {
    "uid": "Q-178",
    "orig_ids": [
      "hw2_2_p131_s2_q1"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Cho log traffic RIPv2:\n- 04:58:20.104263: 192.168.56.12 > 224.0.0.9: RIPv2 Request (0.0.0.0/0, metric: 16)\n- 04:58:31.046380: 192.168.56.13 > 224.0.0.9: RIPv2 Response (192.168.3.0/24, metric: 1)\n- 04:58:35.679746: 192.168.56.11 > 224.0.0.9: RIPv2 Response (192.168.1.0/24, metric: 1)\n- 05:27:25.642964: 192.168.56.11 > 224.0.0.9: RIPv2 Response (192.168.1.0/24, metric: 16)\n- 05:27:36.461904: 192.168.56.12 > 224.0.0.9: RIPv2 Response (192.168.2.0/24, metric: 1)\n- 05:27:37.104528: 192.168.56.11 > 224.0.0.9: RIPv2 Response (192.168.1.0/24, metric: 16)\n- 05:27:38.855759: 192.168.56.13 > 224.0.0.9: RIPv2 Response (192.168.3.0/24, metric: 1)\n- 05:27:47.653487: 192.168.56.13 > 224.0.0.9: RIPv2 Response (192.168.3.0/24, metric: 16)\n\nHệ thống xuất hiện sự cố đường truyền và cơ chế route poisoning được kích hoạt. Thời điểm đầu tiên lan tỏa thông tin route poisoning có timestamp bao nhiêu?",
    "options": [],
    "correct": "05:27:25.642964",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **05:27:25.642964**."
  },
  {
    "uid": "Q-179",
    "orig_ids": [
      "hw2_2_p131_s2_q2"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Trong log traffic RIPv2 route poisoning (05:27:25.642964: 192.168.56.11 > 224.0.0.9: RIPv2 Response 192.168.1.0/24 metric 16), router có kết nối mạng gặp sự cố có địa chỉ IP bằng bao nhiêu?",
    "options": [],
    "correct": "192.168.56.11",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **192.168.56.11**."
  },
  {
    "uid": "Q-180",
    "orig_ids": [
      "hw2_2_p131_s2_q3"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Trong log traffic RIPv2 route poisoning (05:27:25.642964: 192.168.56.11 > 224.0.0.9: RIPv2 Response 192.168.1.0/24 metric 16), prefix liên quan đến sự cố mạng là gì (cú pháp a.b.c.d/n)?",
    "options": [],
    "correct": "192.168.1.0/24",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **192.168.1.0/24**."
  },
  {
    "uid": "Q-181",
    "orig_ids": [
      "hw2_2_p131_s2_q4"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Trong log traffic RIPv2 trên, sự cố đầu tiên là từ 192.168.56.11 với prefix 192.168.1.0/24 (metric 16), còn traffic ở timestamp cuối cùng (05:27:47.653487) là từ 192.168.56.13 với prefix 192.168.3.0/24 (metric 16). Traffic ở timestamp cuối cùng liên quan thế nào đến sự cố đầu tiên?",
    "options": [
      "Có liên quan",
      "Chính là sự cố nói đến ở câu hỏi số 1",
      "Không liên quan",
      "không đủ thông tin để xác định"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Không liên quan**."
  },
  {
    "uid": "Q-182",
    "orig_ids": [
      "hw2_2_p132_s2_q5"
    ],
    "chapter": 2,
    "type": "boolean",
    "question": "Traffic ở timestamp đầu tiên (04:58:20.104263: 192.168.56.12 > 224.0.0.9: RIPv2 Request, AFI 0, 0.0.0.0/0, metric: 16) có phải là một thông báo route poisoning không?",
    "options": [
      "Đúng, đó là một thông báo route poisoning",
      "Không phải"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **Không phải**."
  },
  {
    "uid": "Q-183",
    "orig_ids": [
      "hw3_1_p136_c43"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Mạng trục backbone nối chung 4 router R1, R2, R3, R4 để nối với 4 mạng nghiệp vụ (192.169.1.0/24 .. 192.169.4.0/24). Các router khai báo quảng bá thông tin OSPF cho tất cả các mạng mà nó kết nối trực tiếp. Các LSA được quảng bá trong hệ thống là:",
    "options": [
      "1 router-LSA",
      "4 router-LSA",
      "1 network-LSA",
      "4 network-LSA"
    ],
    "correct": [
      1,
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **4 router-LSA; 1 network-LSA**."
  },
  {
    "uid": "Q-184",
    "orig_ids": [
      "hw3_2_p139_s1_q1"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Cho log OSPF Hello:\n- 192.168.1.2 > 224.0.0.5: OSPFv2 Hello, Router-ID 2.2.2.2, Area 0.0.0.1, DR 192.168.1.1, BDR 192.168.1.2, Neighbor List: 1.1.1.1\n- 192.168.1.1 > 224.0.0.5: OSPFv2 Hello, Router-ID 1.1.1.1, Area 0.0.0.1, DR 192.168.1.1, BDR 192.168.1.2, Neighbor List: 2.2.2.2\n\nRouter láng giềng của router 192.168.1.1 có địa chỉ IP là gì?",
    "options": [],
    "correct": "192.168.1.2",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **192.168.1.2**."
  },
  {
    "uid": "Q-185",
    "orig_ids": [
      "hw3_2_p139_s1_q2"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Từ log OSPF Hello giữa 192.168.1.1 (Router-ID 1.1.1.1) và 192.168.1.2 (Router-ID 2.2.2.2), router láng giềng của router 192.168.1.1 có Router-ID là gì?",
    "options": [],
    "correct": "2.2.2.2",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **2.2.2.2**."
  },
  {
    "uid": "Q-186",
    "orig_ids": [
      "hw3_2_p139_s1_q3"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Từ log OSPF Hello trên, các router láng giềng trao đổi với nhau bằng phương pháp multicast theo địa chỉ IP nào?",
    "options": [],
    "correct": "224.0.0.5",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **224.0.0.5**."
  },
  {
    "uid": "Q-187",
    "orig_ids": [
      "hw3_2_p139_s1_q4"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Từ log OSPF Hello giữa 2 router 192.168.1.1 (DR) và 192.168.1.2 (BDR) trên mạng broadcast, để giám sát trạng thái kết nối giữa 2 router này, hệ thống sẽ có những LSA nào?",
    "options": [
      "1 router LSA",
      "2 router LSA",
      "1 network LSA",
      "2 network LSA"
    ],
    "correct": [
      1,
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **2 router LSA; 1 network LSA**."
  },
  {
    "uid": "Q-188",
    "orig_ids": [
      "hw3_2_p140_s2_q1"
    ],
    "chapter": 2,
    "type": "short",
    "question": "OSPF database của một router có nội dung như sau:\nRouter Link States (Area 0.0.0.1):\n- Link ID 1.1.1.1, ADV Router 1.1.1.1, Link count 2\n- Link ID 2.2.2.2, ADV Router 2.2.2.2, Link count 2\n- Link ID 3.3.3.3, ADV Router 3.3.3.3, Link count 2\n- Link ID 4.4.4.4, ADV Router 4.4.4.4, Link count 2\nNet Link States (Area 0.0.0.1):\n- Link ID 192.168.56.13, ADV Router 2.2.2.2\n\nHệ thống có bao nhiêu router?",
    "options": [],
    "correct": "4",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **4**."
  },
  {
    "uid": "Q-189",
    "orig_ids": [
      "hw3_2_p140_s2_q2"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Dựa vào OSPF database gồm 4 Router Link States (1.1.1.1 .. 4.4.4.4, mỗi router có Link count = 2) và 1 Net Link State (192.168.56.13), hệ thống có bao nhiêu mạng nghiệp vụ (business network)? (coi mạng nghiệp vụ là mạng chỉ kết nối vào 1 router làm gateway phục vụ các máy trạm làm việc trong mạng nghiệp vụ này)",
    "options": [],
    "correct": "4",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **4**."
  },
  {
    "uid": "Q-190",
    "orig_ids": [
      "hw3_2_p140_s2_q3"
    ],
    "chapter": 2,
    "type": "single",
    "question": "Dựa vào OSPF database gồm 4 Router Link States (Link count = 2 cho mỗi router) và 1 Net Link State (192.168.56.13), các router kết nối với nhau như thế nào?",
    "options": [
      "kết nối vòng",
      "kết nối đôi một (point-to-point)",
      "tất cả router cùng kết nối vào một đường trục",
      "không đủ thông tin để xác định sơ đồ kết nối"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 2 (IGP — RIP & OSPF Single/Multi-Area): Đáp án chính xác là **tất cả router cùng kết nối vào một đường trục**."
  },
  {
    "uid": "Q-191",
    "orig_ids": [
      "hw4_1_p145_c54"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Hệ thống OSPF multi area gồm Area 0 (R1 -- R2(ABR)) và Area 1 (R2(ABR) nối song song qua 2 mạng net1 và net2 đến R3, R3 nối mạng net3). Từng router khai báo kích hoạt OSPF trên tất cả các kết nối mạng của nó.\nHãy cho biết số lượng các summary-LSA được ABR quảng bá vào Area 0 để cung cấp các thông tin network trong Area 1 trong 4 trường hợp:\n1. Khi khởi tạo hệ thống\n2. Khi xuất hiện thay đổi trạng thái của net3\n3. Khi tốc độ kết nối của net2 tăng dần đều\n4. Khi tốc độ kết nối của net2 giảm dần đều",
    "options": [],
    "correct": "Khi khởi tạo hệ thống: 3; Khi xuất hiện thay đổi trạng thái của net3: 1; Khi tốc độ kết nối của net2 tăng dần đều: 2; Khi tốc độ kết nối net2 giảm dần đều: 1",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **Khi khởi tạo hệ thống: 3; Khi xuất hiện thay đổi trạng thái của net3: 1; Khi tốc độ kết nối của net2 tăng dần đều: 2; Khi tốc độ kết nối net2 giảm dần đều: 1**."
  },
  {
    "uid": "Q-192",
    "orig_ids": [
      "hw4_2_p147_s1_a"
    ],
    "chapter": 2,
    "type": "boolean",
    "question": "Hệ thống gồm 3 router R1, R2, R3 cùng dùng OSPF Area 0: (172.16.100.0/24)--R2--(192.168.1.0/24)--R1--(192.168.2.0/24)--R3--(172.16.200.0/24), và R1 nối NAT Gateway (Internet) qua mạng 10.0.2.0/24. R1 khai báo `redistribute connected`. Nhận định nào đúng?",
    "options": [
      "Khai báo redistribute connected làm thay đổi bảng routing của R1",
      "Khai báo redistribute connected không làm thay đổi bảng routing của R1"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: Khai báo redistribute connected không làm thay đổi bảng routing của R1."
  },
  {
    "uid": "Q-193",
    "orig_ids": [
      "hw4_2_p147_s1_b"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Trong sơ đồ trên (R1 nối NAT Gateway qua 10.0.2.0/24 và khai báo `redistribute connected`), bảng routing của R2 cập nhật thêm dòng:\nDestination: 10.0.2.0, Gateway: 192.168.0.1, Genmask: 255.255.255.0.\nDòng \"Destination\" nào được cập nhật thêm vào bảng routing của R2 so với khi không khai báo `redistribute connected` trên R1 (chỉ nhập vào địa chỉ IP cột \"Destination\")?",
    "options": [],
    "correct": "10.0.2.0",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **10.0.2.0**."
  },
  {
    "uid": "Q-194",
    "orig_ids": [
      "hw4_2_p147_s1_c"
    ],
    "chapter": 2,
    "type": "short",
    "question": "Trong sơ đồ trên (R1 nối 1 mạng ngoài 10.0.2.0/24 qua NAT Gateway), khai báo `redistribute connected` trên R1 tạo ra bao nhiêu external-LSA lan tỏa vào hệ thống?",
    "options": [],
    "correct": "1",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **1**."
  },
  {
    "uid": "Q-195",
    "orig_ids": [
      "hw4_2_p147_s1_d"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Trong sơ đồ trên (R1 nối NAT Gateway qua 10.0.2.0/24), khai báo `redistribute connected` trên R1 có tác dụng gì?",
    "options": [
      "lan truyền External LSA 10.0.2.0 vào hệ thống OSPF",
      "lan truyền các LSA lên kết nối mạng 10.0.2.0 của R1",
      "thiết lập đường đi đến prefix 10.0.2.0 trong bảng routing của R2 và R3: next hop là R1",
      "thiết lập default gateway của R2 và R3 là R1"
    ],
    "correct": [
      0,
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: lan truyền External LSA 10.0.2.0 vào hệ thống OSPF; thiết lập đường đi đến prefix 10.0.2.0 trong bảng routing của R2 và R3: next hop là R1."
  },
  {
    "uid": "Q-196",
    "orig_ids": [
      "hw4_2_p148_s1_e"
    ],
    "chapter": 2,
    "type": "boolean",
    "question": "Với khai báo `redistribute connected` trên R1 (chỉ lan truyền 10.0.2.0/24, không lan truyền default route 0.0.0.0/0), nhận định nào sau đây đúng?",
    "options": [
      "R1 kết nối thành công ra Internet (check bằng lệnh ping 8.8.8.8) thì R2 cũng kết nối thành công ra Internet",
      "R1 kết nối thành công ra Internet (check bằng lệnh ping 8.8.8.8) nhưng R2 không kết nối thành công ra Internet"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: R1 kết nối thành công ra Internet (check bằng lệnh ping 8.8.8.8) nhưng R2 không kết nối thành công ra Internet."
  },
  {
    "uid": "Q-197",
    "orig_ids": [
      "hw4_2_p148_s3"
    ],
    "chapter": 2,
    "type": "multi",
    "question": "Router R kết nối 2 hệ thống mạng sử dụng 2 IGP khác nhau là OSPF (có 2 prefix 172.1.0.0/16, 172.2.0.0/16) và RIP (có 3 prefix 192.168.1.0/24, 192.168.2.0/24, 192.168.3.0/24). Khai báo `redistribute rip` trong cấu hình OSPF của router R sẽ có những tác dụng gì?",
    "options": [
      "khai báo hệ thống OSPF được kết nối với một hệ thống ngoài (external) mà hệ thống ngoài này đang sử dụng RIP",
      "khai báo hệ thống RIP được kết nối với một hệ thống ngoài (external) mà hệ thống ngoài này đang sử dụng OSPF",
      "lan truyền 1 external-LSA 172.x.0.0/16",
      "lan truyền 2 external-LSA 172.x.0.0/16",
      "lan truyền 1 external-LSA 192.168.x.0/24",
      "lan truyền 2 external-LSA 192.168.x.0/24",
      "lan truyền 3 external-LSA 192.168.x.0/24"
    ],
    "correct": [
      0,
      6
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: khai báo hệ thống OSPF được kết nối với một hệ thống ngoài (external) mà hệ thống ngoài này đang sử dụng RIP; lan truyền 3 external-LSA 192.168.x.0/24."
  },
  {
    "uid": "Q-198",
    "orig_ids": [
      "#dce42a",
      "#f5ef5a",
      "hw5_p153_c55"
    ],
    "chapter": 3,
    "type": "single",
    "question": "Quá trình phát hiện và kết nối láng giềng của các router BGP được thực hiện như thế nào?",
    "options": [
      "Admin phải khai báo địa chỉ IP của từng router láng giềng",
      "Bằng giao thức ICMP",
      "Bằng giao thức BGP",
      "Không có phương án nào kể trên là đúng"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 3 (EGP — BGP & Chính sách liên AS): Đáp án chính xác là **Admin phải khai báo địa chỉ IP của từng router láng giềng**."
  },
  {
    "uid": "Q-199",
    "orig_ids": [
      "#337995",
      "#37995b",
      "#e33799",
      "hw5_p155_c59"
    ],
    "chapter": 3,
    "type": "multi",
    "question": "Thông tin nào để một router BGP quyết định loan báo thông điệp BGP đến router BGP láng giềng bằng iBGP hay eBGP?",
    "options": [
      "dựa vào địa chỉ IP láng giềng",
      "dựa vào số hiệu cổng kết nối",
      "dựa vào AS number khi khai báo router BGP láng giềng",
      "dựa vào kết nối IGP giữa các router"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 3 (EGP — BGP & Chính sách liên AS): Đáp án chính xác là **dựa vào AS number khi khai báo router BGP láng giềng**."
  },
  {
    "uid": "Q-200",
    "orig_ids": [
      "#4e208a",
      "#a4ad32",
      "hw5_p156_c65"
    ],
    "chapter": 3,
    "type": "multi",
    "question": "```\n--------------------------\n     Internet Backbone\n--------------------------\n            |\n         [ ISP ]\n            |\n      ------------------\n         My backbone\n      ------------------\n```\nTrong kết nối các backbone Internet với BGP, giả sử APNIC cung cấp block địa chỉ 221.30.48.0 - 221.30.63.255 cho ISP. ISP lại cung cấp block địa chỉ 221.30.48.0 - 221.30.50.255 cho My backbone. Những prefix nào được quảng bá lên hệ thống BGP?",
    "options": [
      "3 block /24",
      "một block /23 và một block /24",
      "một block /22",
      "một block /20",
      "một block /19",
      "không có câu trả lời bên trên nào đúng"
    ],
    "correct": [
      1,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "ISP nhận dải 221.30.48.0–221.30.63.255 (16 mạng /24 = 1 block /20) nên quảng bá 1 block /20. My backbone nhận 221.30.48.0–221.30.50.255 (3 mạng /24: .48, .49, .50) gộp tối ưu thành 1 block /23 (.48–.49) và 1 block /24 (.50)."
  },
  {
    "uid": "Q-201",
    "orig_ids": [
      "#74b584",
      "#a874b5",
      "#d367e5",
      "hw5_p156_c66"
    ],
    "chapter": 3,
    "type": "boolean",
    "question": "Nhận định sau đúng hay sai? Trong kiến trúc kết nối BGP, các router láng giềng eBGP kết nối trực tiếp. Còn các router iBGP có thể kết nối không trực tiếp.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 3 (EGP — BGP & Chính sách liên AS): Đáp án chính xác là **Đúng**."
  },
  {
    "uid": "Q-202",
    "orig_ids": [
      "#a2adf5",
      "#adf54a",
      "#f54ad4",
      "hw5_p158_c69"
    ],
    "chapter": 3,
    "type": "single",
    "question": "Khi nhận được một thông điệp iBGP chứa thông tin một prefix, router BGP thực hiện hoạt động nào sau đây?",
    "options": [
      "Ghi nhận nội dung và quảng bá prefix này đến router láng giềng tiếp theo",
      "Cập nhật AS path cho prefix vừa nhận",
      "Kích hoạt thông tin prefix vừa nhận vào hệ thống các router IGP của AS",
      "Không làm gì"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 3 (EGP — BGP & Chính sách liên AS): Đáp án chính xác là **Ghi nhận nội dung và quảng bá prefix này đến router láng giềng tiếp theo**."
  },
  {
    "uid": "Q-203",
    "orig_ids": [
      "#0def66",
      "#def661",
      "hw5_p153_c56"
    ],
    "chapter": 3,
    "type": "single",
    "question": "Dữ liệu control plane của một router BGP như sau:\n```\nBGP table version is 20, local router ID is 192.168.156.11, vrf id 0\nDefault local pref 100, local AS 65100\n\n   Network          Next Hop       Weight  Path\n*> 10.0.0.0/8       0.0.0.0        32768   i\n*> 11.0.0.0/8       192.168.1.2    10      65200 65300 65400 ?\n*. 172.16.0.0/16    192.168.4.2    0       65500 i\n*>                  192.168.1.2    10      65200 65300 65400 i\n```\nnext hop cho prefix `172.16.0.0/16` trong routing tabel là:",
    "options": [
      "192.168.1.2",
      "10.0.0.0",
      "192.168.4.2",
      "11.0.0.0",
      "không xác định được"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "BGP xét Weight cao nhất trước (bước 1), rồi mới đến Local Preference (bước 2) và AS_PATH ngắn nhất (bước 4). Nếu Weight bằng nhau thì tuyến có AS_PATH ngắn hơn thắng; nếu một tuyến có Weight lớn hơn thì tuyến đó thắng dù AS_PATH dài hơn."
  },
  {
    "uid": "Q-204",
    "orig_ids": [
      "#2d28bd",
      "#b9dc14",
      "hw5_p154_c58"
    ],
    "chapter": 3,
    "type": "multi",
    "question": "Dữ liệu control plane của một router BGP như sau:\n```\nKernel IP routing table\n\nB>* 10.0.0.0/8 [20/0] via 192.168.3.1, enp0s9, 03:12:10\nS>* 11.0.0.0/8 [1/0] via 192.168.41.2, enp0s10, 00:00:06\nC>* 192.168.3.0/24 is directly connected, enp0s9, 03:12:12\nC>* 192.168.41.0/24 is directly connected, enp0s10, 03:12:12\nO>* 192.168.42.0/24 [110/200] via 192.168.41.2, enp0s10, 03:06:34\n```\nKhai báo BGP như sau:\n```\nexport 172.16.0.0/24\nredistribute OSPF\n```\nCác router BGP sẽ loan báo thông tin 2 prefix nào?",
    "options": [
      "10.0.0.0/8",
      "11.0.0.0/8",
      "172.16.0.0/24",
      "192.168.3.0/24",
      "192.168.41.0/24",
      "192.168.42.0/24"
    ],
    "correct": [
      2,
      5
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: 172.16.0.0/24; 192.168.42.0/24."
  },
  {
    "uid": "Q-205",
    "orig_ids": [
      "#1cf4e0",
      "#b2fed0",
      "hw5_p155_c60"
    ],
    "chapter": 3,
    "type": "multi",
    "question": "Bảng routing của một router BGP có thể được tính toán lại và cập nhật trong 2 trường hợp nào?",
    "options": [
      "router nhận được bản ghi iBGP",
      "router nhận được bản ghi eBGP",
      "router nhận được bản ghi IGP"
    ],
    "correct": [
      1,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 3 (EGP — BGP & Chính sách liên AS): Đáp án chính xác là **router nhận được bản ghi eBGP; router nhận được bản ghi IGP**."
  },
  {
    "uid": "Q-206",
    "orig_ids": [
      "#6d7d1e",
      "#986d7d",
      "hw5_p155_c61"
    ],
    "chapter": 3,
    "type": "multi",
    "question": "Dữ liệu control plane của một router BGP như sau:\n```\nKernel IP routing table\nB>* 10.0.0.0/8 [20/0] via 192.168.3.1, enp0s9, 03:12:10\nS>* 11.0.0.0/8 [1/0] via 192.168.41.2, enp0s10, 00:00:06\nC>* 192.168.3.0/24 is directly connected, enp0s9, 03:12:12\nC>* 192.168.41.0/24 is directly connected, enp0s10, 03:12:12\nO>* 192.168.42.0/24 [110/200] via 192.168.41.2, enp0s10, 03:06:34\n```\nKhai báo BGP như sau:\n```\nexport 172.16.0.0/24\nredistribute connected\n```\nCác router BGP sẽ loan báo thông tin prefix nào?",
    "options": [
      "10.0.0.0/8",
      "11.0.0.0/8",
      "172.16.0.0/24",
      "192.168.3.0/24",
      "192.168.41.0/24",
      "192.168.42.0/24"
    ],
    "correct": [
      2,
      3,
      4
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: 172.16.0.0/24; 192.168.3.0/24; 192.168.41.0/24."
  },
  {
    "uid": "Q-207",
    "orig_ids": [
      "#26c94b",
      "#30c682",
      "#f3bc30"
    ],
    "chapter": 3,
    "type": "boolean",
    "question": "Tương tự như RIP, quá trình loan báo thông tin một prefix bằng các thông điệp BGP cho phép xác định đường định tuyến đến network này qua các AS bằng cách đi ngược lại đường loan báo thông điệp BGP. Như vậy có thể khẳng định đường routing từ một router đến một prefix chính là bằng đường đi qua các router BGP ngược theo thứ tự thông điệp BGP đã đi qua?",
    "options": [
      "đúng",
      "sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 3 (EGP — BGP & Chính sách liên AS): Đáp án chính xác là **sai**."
  },
  {
    "uid": "Q-208",
    "orig_ids": [
      "#5e0cb2",
      "#e3ea37",
      "#ea37d6"
    ],
    "chapter": 3,
    "type": "single",
    "question": "Khi lựa chọn đường đi theo qui tắc policy, ưu tiên nào được các router BGP áp dụng theo mặc định?",
    "options": [
      "Local preference, AS path, multi-exit discriminator",
      "AS path, local preference, multi-exit discriminator",
      "AS path, multi-exit discriminator, local preference",
      "Multi-exit discriminator, AS path, local preference",
      "Tất cả đều sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Theo thứ tự BGP Decision Process mặc định (bỏ qua Weight cục bộ): Local Preference (cao hơn) → AS Path (ngắn hơn) → Multi-Exit Discriminator / MED (nhỏ hơn)."
  },
  {
    "uid": "Q-209",
    "orig_ids": [
      "#2cb91d",
      "#91d811",
      "hw5_p156_c64"
    ],
    "chapter": 3,
    "type": "multi",
    "question": "Khi nhận được bản ghi eBGP, router sẽ thực hiện 3 công việc nào sau đây?",
    "options": [
      "cập nhật AS Path",
      "chuyển tiếp thông tin cho router BGP láng giềng",
      "lan truyền thông tin prefix từ BGP vào nội bộ AS với giao thức IGP",
      "tính toán đường đi tối ưu theo thuật toán distance vector hoặc Dijsktra"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 3 (EGP — BGP & Chính sách liên AS): Đáp án chính xác là **cập nhật AS Path; chuyển tiếp thông tin cho router BGP láng giềng; lan truyền thông tin prefix từ BGP vào nội bộ AS với giao thức IGP**."
  },
  {
    "uid": "Q-210",
    "orig_ids": [
      "#171f1b",
      "#71f1b3",
      "hw5_p157_c67"
    ],
    "chapter": 3,
    "type": "multi",
    "question": "Dữ liệu control plane của một router BGP như sau:\n```\nKernel IP routing table\nB>* 10.0.0.0/8 [20/0] via 192.168.3.1, enp0s9, 03:12:10\nS>* 11.0.0.0/8 [1/0] via 192.168.41.2, enp0s10, 00:00:06\nC>* 192.168.3.0/24 is directly connected, enp0s9, 03:12:12\nC>* 192.168.41.0/24 is directly connected, enp0s10, 03:12:12\nO>* 192.168.42.0/24 [110/200] via 192.168.41.2, enp0s10, 03:06:34\n```\nKhai báo BGP như sau:\n```\nexport 172.16.0.0/24\nredistribute static\n```\nCác router BGP sẽ loan báo thông tin prefix nào?",
    "options": [
      "10.0.0.0/8",
      "11.0.0.0/8",
      "172.16.0.0/24",
      "192.168.3.0/24",
      "192.168.41.0/24",
      "192.168.42.0/24"
    ],
    "correct": [
      1,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: 11.0.0.0/8; 172.16.0.0/24."
  },
  {
    "uid": "Q-211",
    "orig_ids": [
      "#e87685",
      "#fe8768",
      "hw5_p157_c68"
    ],
    "chapter": 3,
    "type": "single",
    "question": "Dữ liệu control plane của một router BGP như sau:\n```\nBGP table version is 20, local router ID is 192.168.156.11, vrf id 0\nDefault local pref 100, local AS 65100\n\n   Network          Next Hop       Weight  Path\n*> 10.0.0.0/8       0.0.0.0        32768   i\n*> 11.0.0.0/8       192.168.1.2    10      65200 65300 65400 ?\n*. 172.16.0.0/16    192.168.4.2    10      65500 i\n*>                  192.168.1.2    10      65200 65300 65400 i\n```\nnext hop của prefix `172.16.0.0/16` trong routing tabel là:",
    "options": [
      "10.0.0.0",
      "192.168.1.2",
      "192.168.4.2",
      "11.0.0.0",
      "không xác định được"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "BGP xét Weight cao nhất trước (bước 1), rồi mới đến Local Preference (bước 2) và AS_PATH ngắn nhất (bước 4). Nếu Weight bằng nhau thì tuyến có AS_PATH ngắn hơn thắng; nếu một tuyến có Weight lớn hơn thì tuyến đó thắng dù AS_PATH dài hơn."
  },
  {
    "uid": "Q-212",
    "orig_ids": [
      "#f65603-1"
    ],
    "chapter": 3,
    "type": "short",
    "question": "```\n----------------------------------------\n        Internet Backbone\n----------------------------------------\n       |                 |\n  [ ISP #1 ]        [ ISP #2 ]\n        \\            /\n         \\          /            |--------------\n----------- R -------- (peer) ------- | other net\n  OSPF net  |                    |--------------\n-------------\n```\nMột hệ thống kết nối như mô tả trong hình trên. Internet backbone kết nối BGP với tổng prefix là 77000. Router R là gateway duy nhất (default gateway) của network OSPF để kết nối ra ngoài. Do yêu cầu đảm bảo kết nối, R sử dụng 2 đường kết nối Internet thông qua 2 ISP (ISP #1 và ISP #2). Router R cũng kết nối peering với một network khác có 8000 prefix. Biết rằng số prefix trong mạng OSPF là 3000.\nHãy tính số đường đi (route) được xây dựng trong control plan của router R.",
    "options": [],
    "correct": "165000",
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Công thức Control Plane (RIB): nhận toàn bộ prefix từ từng nguồn kết nối riêng lẻ = (số prefix Internet × 2 ISP) + số prefix Peer + số prefix OSPF nội bộ = 165000."
  },
  {
    "uid": "Q-213",
    "orig_ids": [
      "#f65603-2"
    ],
    "chapter": 3,
    "type": "short",
    "question": "[Cùng sơ đồ BGP của router R ở câu #f65603: Internet backbone 77000 prefix qua 2 ISP, peering other net 8000 prefix, OSPF net 3000 prefix]\nDữ liệu các đường đi từ control plan trong router R được lựa chọn và quyết định đưa xuống data plan. Hãy tính số đường đi trong data plan (routing table) của R.",
    "options": [],
    "correct": "88000",
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Công thức Control Plane (RIB): nhận toàn bộ prefix từ từng nguồn kết nối riêng lẻ = (số prefix Internet × 2 ISP) + số prefix Peer + số prefix OSPF nội bộ = 88000."
  },
  {
    "uid": "Q-214",
    "orig_ids": [
      "#2fed01"
    ],
    "chapter": 3,
    "type": "multi",
    "question": "Bảng routing của một router BGP có thể được tính toán lại và cập nhật trong các trường hợp nào?",
    "options": [
      "router nhận được bản ghi iBGP",
      "router nhận được bản ghi eBGP",
      "router nhận được bản ghi IGP"
    ],
    "correct": [
      1,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 3 (EGP — BGP & Chính sách liên AS): Đáp án chính xác là **router nhận được bản ghi eBGP; router nhận được bản ghi IGP**."
  },
  {
    "uid": "Q-215",
    "orig_ids": [
      "#11bbba"
    ],
    "chapter": 3,
    "type": "multi",
    "question": "Khi nhận được bản ghi eBGP, router sẽ thực hiện những công việc nào sau đây?",
    "options": [
      "cập nhật AS Path",
      "chuyển tiếp thông tin cho router BGP láng giềng",
      "lan truyền thông tin prefix từ BGP vào nội bộ AS với giao thức IGP",
      "tính toán đường đi tối ưu theo thuật toán distance vector hoặc Dijkstra"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 3 (EGP — BGP & Chính sách liên AS): Đáp án chính xác là **cập nhật AS Path; chuyển tiếp thông tin cho router BGP láng giềng; lan truyền thông tin prefix từ BGP vào nội bộ AS với giao thức IGP**."
  },
  {
    "uid": "Q-216",
    "orig_ids": [
      "#f8f656-1"
    ],
    "chapter": 3,
    "type": "short",
    "question": "----------------------------------------\n           Internet Backbone\n----------------------------------------\n       |                    |\n   [ ISP #1 ]          [ ISP #2 ]\n        \\                  /\n         \\                /          |--------------\n----------- R -------- (peer) ------ |  other net\n OSPF net  |                         |--------------\n-------------\n\nMột hệ thống kết nối như mô tả trong hình trên. Internet backbone kết nối BGP với tổng prefix là 89000. Router R là gateway duy nhất (default gateway) của network OSPF để kết nối ra ngoài. Do yêu cầu đảm bảo kết nối, R sử dụng 2 đường kết nối Internet thông qua 2 ISP (ISP #1 và ISP #2). Router R cũng kết nối peering với một network khác có 9000 prefix. Biết rằng số prefix trong mạng OSPF là 5000.\nHãy tính số đường đi (route) được xây dựng trong control plane của router R.",
    "options": [],
    "correct": "192000",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **192000**."
  },
  {
    "uid": "Q-217",
    "orig_ids": [
      "#f8f656-2"
    ],
    "chapter": 3,
    "type": "short",
    "question": "Trong hệ thống router R kết nối 2 ISP ra Internet Backbone (89000 prefix), peering với other net (9000 prefix), và mạng nội bộ OSPF (5000 prefix):\nDữ liệu các đường đi từ control plane trong router R được lựa chọn và quyết định đưa xuống data plane. Hãy tính số đường đi trong data plane (routing table) của R.",
    "options": [],
    "correct": "103000",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **103000**."
  },
  {
    "uid": "Q-218",
    "orig_ids": [
      "#47b9dc"
    ],
    "chapter": 3,
    "type": "multi",
    "question": "Dữ liệu control plane của một router BGP gồm: B>* 10.0.0.0/8; S>* 11.0.0.0/8; C>* 192.168.3.0/24; C>* 192.168.41.0/24; O>* 192.168.42.0/24. Khai báo BGP: `export 172.16.0.0/24` và `redistribute OSPF`. Router BGP sẽ loan báo thông tin 2 prefix nào?",
    "options": [
      "10.0.0.0/8",
      "11.0.0.0/8",
      "172.16.0.0/24",
      "192.168.3.0/24",
      "192.168.41.0/24",
      "192.168.42.0/24"
    ],
    "correct": [
      2,
      5
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: 172.16.0.0/24; 192.168.42.0/24."
  },
  {
    "uid": "Q-219",
    "orig_ids": [
      "#539e17"
    ],
    "chapter": 3,
    "type": "multi",
    "question": "Dữ liệu control plane của một router BGP gồm: B>* 10.0.0.0/8; S>* 11.0.0.0/8; C>* 192.168.3.0/24; C>* 192.168.41.0/24; O>* 192.168.42.0/24. Khai báo BGP: `export 172.16.0.0/24` và `redistribute static`. Router BGP sẽ loan báo thông tin prefix nào?",
    "options": [
      "10.0.0.0/8",
      "11.0.0.0/8",
      "172.16.0.0/24",
      "192.168.3.0/24",
      "192.168.41.0/24",
      "192.168.42.0/24"
    ],
    "correct": [
      1,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: 11.0.0.0/8; 172.16.0.0/24."
  },
  {
    "uid": "Q-220",
    "orig_ids": [
      "#6d7d1e"
    ],
    "chapter": 3,
    "type": "multi",
    "question": "Dữ liệu control plane của một router BGP gồm: B>* 10.0.0.0/8; S>* 11.0.0.0/8; C>* 192.168.3.0/24; C>* 192.168.41.0/24; O>* 192.168.42.0/24. Khai báo BGP: `export 172.16.0.0/24` và `redistribute connected`. Router BGP sẽ loan báo thông tin prefix nào?",
    "options": [
      "10.0.0.0/8",
      "11.0.0.0/8",
      "172.16.0.0/24",
      "192.168.3.0/24",
      "192.168.41.0/24",
      "192.168.42.0/24"
    ],
    "correct": [
      2,
      3,
      4
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Lệnh `redistribute <nguồn>` chỉ lấy các tuyến thuộc đúng nguồn khai báo (static = S, connected = C, ospf = O, rip = R) từ bảng định tuyến để quảng bá sang giao thức đích, kèm các prefix khai báo tường minh (export/network). Đáp án đúng: 172.16.0.0/24; 192.168.3.0/24; 192.168.41.0/24."
  },
  {
    "uid": "Q-221",
    "orig_ids": [
      "#e87685"
    ],
    "chapter": 3,
    "type": "single",
    "question": "BGP table (Default local pref 100, local AS 65100):\n172.16.0.0/16: Next Hop 192.168.4.2, Weight 10, Path 65500 i\n172.16.0.0/16: Next Hop 192.168.1.2, Weight 10, Path 65200 65300 65400 i\nNext hop của prefix 172.16.0.0/16 trong routing table là:",
    "options": [
      "10.0.0.0",
      "192.168.4.2",
      "192.168.1.2",
      "11.0.0.0",
      "không xác định được"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "BGP xét Weight cao nhất trước (bước 1), rồi mới đến Local Preference (bước 2) và AS_PATH ngắn nhất (bước 4). Nếu Weight bằng nhau thì tuyến có AS_PATH ngắn hơn thắng; nếu một tuyến có Weight lớn hơn thì tuyến đó thắng dù AS_PATH dài hơn."
  },
  {
    "uid": "Q-222",
    "orig_ids": [
      "mooc_p064_q1"
    ],
    "chapter": 3,
    "type": "multi",
    "question": "Cấu trúc backbone của Internet được hình thành bằng việc liên kết các backbone của nhiều Autonomous System (AS). Xét về cơ chế định tuyến và trao đổi thông tin giữa các AS, phát biểu nào sau đây là chính xác?",
    "options": [
      "Trong nội bộ một AS, các router sử dụng Interior Gateway Protocol (IGP) như OSPF hoặc RIP để tìm đường đi tối ưu dựa trên metric nội bộ.",
      "Giữa các AS, Exterior Gateway Protocol (EGP) – cụ thể là BGP – được dùng để trao đổi thông tin định tuyến, đồng thời hỗ trợ áp dụng chính sách định tuyến theo quan hệ peering hoặc uplink/downlink.",
      "Các router biên của AS (border routers) có thể sử dụng đồng thời cả IGP và EGP, trong đó IGP đóng vai trò chính trong việc trao đổi thông tin định tuyến giữa các AS.",
      "Trong kiến trúc backbone, BGP đóng vai trò thiết yếu giúp các AS quảng bá prefix mạng của mình ra Internet, từ đó hình thành một bảng định tuyến toàn cầu."
    ],
    "correct": [
      0,
      1,
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 3 (EGP — BGP & Chính sách liên AS): Đáp án chính xác là **Trong nội bộ một AS, các router sử dụng Interior Gateway Protocol (IGP) như OSPF hoặc RIP để tìm đường đi tối ưu dựa trên metric nội bộ.; Giữa các AS, Exterior Gateway Protocol (EGP) – cụ thể là BGP – được dùng để trao đổi thông tin định tuyến, đồng thời hỗ trợ áp dụng chính sách định tuyến theo quan hệ peering hoặc uplink/downlink.; Trong kiến trúc backbone, BGP đóng vai trò thiết yếu giúp các AS quảng bá prefix mạng của mình ra Internet, từ đó hình thành một bảng định tuyến toàn cầu.**."
  },
  {
    "uid": "Q-223",
    "orig_ids": [
      "mooc_p066_q1"
    ],
    "chapter": 3,
    "type": "multi",
    "question": "Kết nối các AS dựa trên một backbone kết nối các BGP. Hãy chọn các phát biểu đúng sau đây:",
    "options": [
      "Các router BGP thuộc các AS được admin khai báo cấu hình kết nối đôi một láng giềng với nhau, theo cơ chế TCP Socket cổng 179. Mạng lưới kết nối các BGP này tạo nên một backbone kết nối các AS.",
      "Các network prefix trong một AS được loan báo bằng các thông điệp BGP đến các AS khác thông qua mạng lưới BGP. Cơ chế loan báo dựa trên quá trình trao đổi thông điệp BGP giữa các router láng giềng",
      "Thông điệp eBGP được sử dụng để trao đổi thông tin định tuyến giữa các BGP thuộc AS khác nhau, trong khi iBGP hoạt động giữa các BGP thuộc cùng một AS.",
      "Khi chuyển thông điệp iBGP, các router BGP luôn được kết nối trực tiếp bằng liên kết vật lý để trao đổi thông tin định tuyến một cách đáng tin cậy."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 3 (EGP — BGP & Chính sách liên AS): Đáp án chính xác là **Các router BGP thuộc các AS được admin khai báo cấu hình kết nối đôi một láng giềng với nhau, theo cơ chế TCP Socket cổng 179. Mạng lưới kết nối các BGP này tạo nên một backbone kết nối các AS.; Các network prefix trong một AS được loan báo bằng các thông điệp BGP đến các AS khác thông qua mạng lưới BGP. Cơ chế loan báo dựa trên quá trình trao đổi thông điệp BGP giữa các router láng giềng; Thông điệp eBGP được sử dụng để trao đổi thông tin định tuyến giữa các BGP thuộc AS khác nhau, trong khi iBGP hoạt động giữa các BGP thuộc cùng một AS.**."
  },
  {
    "uid": "Q-224",
    "orig_ids": [
      "mooc_p066_q2"
    ],
    "chapter": 3,
    "type": "multi",
    "question": "Hệ thống kết nối BGP gồm nhiều router thuộc cùng một AS hoặc kết nối giữa các AS khác nhau. Phát biểu nào sau đây về iBGP và eBGP là không đúng?",
    "options": [
      "Các router BGP chuyển tiếp gói tin BGP trên tầng TCP Socket, độc lập với tầng IP bên dưới. Cho nên eBGP với iBGP đều được chuyển tiếp giống nhau giữa các router BGP.",
      "Để ngăn chặn việc lan tỏa các thông điệp BGP theo một vòng (loop) giữa các router BGP, eBGP dựa vào AS_PATH trong khi iBGP dựa vào cơ chế nội bộ của AS (ví dụ split-horizon của RIP, hay thuật toán đường đi ngắn nhất SPF của OSPF).",
      "Khi loan báo iBGP, mọi router IGP trong AS phải mở phiên socket BGP trực tiếp với nhau để luân chuyển gói tin BGP.",
      "Các router loan báo gói tin eBGP thường sử dụng TTL=1 vì kết nối trực tiếp, còn khi loan báo iBGP thường sử dụng TTL cao để đảm bảo vượt qua nhiều bước nhảy (hop) nội bộ trong AS."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 3 (EGP — BGP & Chính sách liên AS): Đáp án chính xác là **Các router BGP chuyển tiếp gói tin BGP trên tầng TCP Socket, độc lập với tầng IP bên dưới. Cho nên eBGP với iBGP đều được chuyển tiếp giống nhau giữa các router BGP.; Để ngăn chặn việc lan tỏa các thông điệp BGP theo một vòng (loop) giữa các router BGP, eBGP dựa vào AS_PATH trong khi iBGP dựa vào cơ chế nội bộ của AS (ví dụ split-horizon của RIP, hay thuật toán đường đi ngắn nhất SPF của OSPF).; Khi loan báo iBGP, mọi router IGP trong AS phải mở phiên socket BGP trực tiếp với nhau để luân chuyển gói tin BGP.**."
  },
  {
    "uid": "Q-225",
    "orig_ids": [
      "mooc_p069_q1"
    ],
    "chapter": 3,
    "type": "multi",
    "question": "Trong cơ chế policy-based routing của BGP, router lựa chọn đường đi dựa trên các chính sách định tuyến (routing policies) thay vì chỉ dựa vào khoảng cách hoặc metric. Phát biểu nào sau đây là đúng về cách BGP thực hiện định tuyến theo chính sách?",
    "options": [
      "BGP cho phép quản trị viên ưu tiên đường đi ra khỏi AS bằng cách tăng giá trị LOCAL_PREF, giúp kiểm soát lưu lượng đi ra (outbound traffic).",
      "Thuộc tính MED (Multi-Exit Discriminator) được dùng để gợi ý cho AS lân cận chọn đường vào AS của mình (inbound traffic) qua cổng mong muốn.",
      "Khi lựa chọn đường đi, BGP luôn ưu tiên tuyến có độ dài AS_PATH dài hơn, nhằm đảm bảo tính ổn định và tránh lệ thuộc vào ít nhà cung cấp hơn.",
      "Các chính sách BGP có thể được triển khai thông qua route-maps hoặc policy filters, cho phép chấp nhận, loại bỏ hoặc sửa đổi các thuộc tính route theo ý muốn của quản trị viên mạng."
    ],
    "correct": [
      0,
      1,
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 3 (EGP — BGP & Chính sách liên AS): Đáp án chính xác là **BGP cho phép quản trị viên ưu tiên đường đi ra khỏi AS bằng cách tăng giá trị LOCAL_PREF, giúp kiểm soát lưu lượng đi ra (outbound traffic).; Thuộc tính MED (Multi-Exit Discriminator) được dùng để gợi ý cho AS lân cận chọn đường vào AS của mình (inbound traffic) qua cổng mong muốn.; Các chính sách BGP có thể được triển khai thông qua route-maps hoặc policy filters, cho phép chấp nhận, loại bỏ hoặc sửa đổi các thuộc tính route theo ý muốn của quản trị viên mạng.**."
  },
  {
    "uid": "Q-226",
    "orig_ids": [
      "mooc_p071_q1"
    ],
    "chapter": 3,
    "type": "multi",
    "question": "Khi một router BGP nhận được thông điệp eBGP từ một router BGP láng giềng, nó sẽ xử lý và quyết định một đường định tuyến (mới hoặc update trong bảng routing) đến network prefix nằm ngoài AS thông qua các hoạt động nào sau đây?",
    "options": [
      "Router BGP khi nhận loan báo từ láng giềng, trước tiên là nó xác minh thông điệp eBGP, kiểm tra tính hợp lệ của các thuộc tính như AS_PATH, hay ebgp-requires-policy trước khi chấp nhận.",
      "Nếu là một thông điệp eBGP hợp lệ, nó sẽ được lưu vào Adj-RIB-In; sau đó router BGP áp dụng chính sách (policy) để chọn đường định tuyến phù hợp đến network prefix (ở bên ngoài AS) có trong eBGP này. Trường hợp được chọn, đường định tuyến có next hop chính là router BGP láng giềng đã gửi thông điệp eBGP.",
      "Sau khi được thiết lập, đường định tuyến đến network prefix ở bên ngoài AS sẽ chỉ được lưu trong bảng định tuyến của router BGP mà không được BGP lan tỏa đến các router khác trong AS. Có nghĩa là các router khác trong AS không được cập nhật đường đi đến network prefix này.",
      "BGP tiếp tục quảng bá đường định tuyến tối ưu vừa lựa chọn đến tất cả các router trong AS bằng giao thức BGP để tất cả các router cập nhật đường đi đến network prefix nằm ngoài AS này."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 3 (EGP — BGP & Chính sách liên AS): Đáp án chính xác là **Router BGP khi nhận loan báo từ láng giềng, trước tiên là nó xác minh thông điệp eBGP, kiểm tra tính hợp lệ của các thuộc tính như AS_PATH, hay ebgp-requires-policy trước khi chấp nhận.; Nếu là một thông điệp eBGP hợp lệ, nó sẽ được lưu vào Adj-RIB-In; sau đó router BGP áp dụng chính sách (policy) để chọn đường định tuyến phù hợp đến network prefix (ở bên ngoài AS) có trong eBGP này. Trường hợp được chọn, đường định tuyến có next hop chính là router BGP láng giềng đã gửi thông điệp eBGP.; Sau khi được thiết lập, đường định tuyến đến network prefix ở bên ngoài AS sẽ chỉ được lưu trong bảng định tuyến của router BGP mà không được BGP lan tỏa đến các router khác trong AS. Có nghĩa là các router khác trong AS không được cập nhật đường đi đến network prefix này.**."
  },
  {
    "uid": "Q-227",
    "orig_ids": [
      "mooc_p074_q2"
    ],
    "chapter": 3,
    "type": "multi",
    "question": "Sơ đồ mạng như bên dưới. AS123 kết nối với AS456 thông qua 2 BGP R1 và R2. Trong các AS này có các network 10.1.2.0/24 và 192.168.1.0/24 và nhiều network khác. AS123 sử dụng RIP cho IGP. AS456 sử dụng OSPF cho IGP.\n\n[10.1.2.0/24]....... R1 ---- (BGP) ---- R2 ........[192.168.1.0/24]\n\\--------- AS123: RIP ----/            \\---- AS456: OSPF ------------/\n\nĐể các router ở cả 2 AS có thể chuyển tiếp gói tin IP đến tất cả các network nội bộ trong 2 AS. Những thao tác gì dưới đây cần được thực hiện?",
    "options": [
      "Tại AS123 cần quảng bá toàn bộ local network từ IGP vào BGP, nên sử dụng cú pháp redistribute rip cho cấu hình BGP.",
      "Tại AS123 cần quảng bá toàn bộ external network từ BGP vào IGP, nên sử dụng cú pháp redistribute bgp cho cấu hình RIP.",
      "Tại AS456 cần quảng bá toàn bộ local network từ IGP vào BGP, nên sử dụng cú pháp redistribute ospf cho cấu hình BGP.",
      "Tại AS456 cần quảng bá toàn bộ external network từ BGP vào IGP, nên sử dụng cú pháp redistribute bgp cho cấu hình OSPF."
    ],
    "correct": [
      0,
      1,
      2,
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 3 (EGP — BGP & Chính sách liên AS): Đáp án chính xác là **Tại AS123 cần quảng bá toàn bộ local network từ IGP vào BGP, nên sử dụng cú pháp redistribute rip cho cấu hình BGP.; Tại AS123 cần quảng bá toàn bộ external network từ BGP vào IGP, nên sử dụng cú pháp redistribute bgp cho cấu hình RIP.; Tại AS456 cần quảng bá toàn bộ local network từ IGP vào BGP, nên sử dụng cú pháp redistribute ospf cho cấu hình BGP.; Tại AS456 cần quảng bá toàn bộ external network từ BGP vào IGP, nên sử dụng cú pháp redistribute bgp cho cấu hình OSPF.**."
  },
  {
    "uid": "Q-228",
    "orig_ids": [
      "hw5_p154_c57"
    ],
    "chapter": 3,
    "type": "short",
    "question": "Một hệ thống có Internet backbone kết nối BGP với tổng prefix là 77.000. Router R là gateway duy nhất của mạng OSPF nội bộ (có 3.000 prefix), kết nối Internet qua 2 ISP (ISP #1 và ISP #2) và peering với một network khác có 8.000 prefix.\nHãy tính:\n1. Số đường đi (route) được xây dựng trong control plane của router R\n2. Số đường đi trong data plane (routing table) của R",
    "options": [],
    "correct": "Control plane: 165.000 (77.000*2 + 8.000 + 3.000); Data plane: 88.000 (77.000 + 8.000 + 3.000)",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **Control plane: 165.000 (77.000*2 + 8.000 + 3.000); Data plane: 88.000 (77.000 + 8.000 + 3.000)**."
  },
  {
    "uid": "Q-229",
    "orig_ids": [
      "hw5_p156_c62"
    ],
    "chapter": 3,
    "type": "boolean",
    "question": "Có thể khẳng định đường routing từ một router đến một prefix chính là bằng đường đi qua các router BGP ngược theo thứ tự thông điệp BGP đã đi qua?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 3 (EGP — BGP & Chính sách liên AS): Đáp án chính xác là **Sai**."
  },
  {
    "uid": "Q-230",
    "orig_ids": [
      "hw5_p156_c63"
    ],
    "chapter": 3,
    "type": "single",
    "question": "Khi lựa chọn đường đi theo quy tắc policy, ưu tiên nào được các router BGP áp dụng theo mặc định?",
    "options": [
      "Local preference, AS path, multi-exit discriminator",
      "AS path, local preference, multi-exit discriminator",
      "AS path, multi-exit discriminator, local preference",
      "Multi-exit discriminator, AS path, local preference"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Theo thứ tự BGP Decision Process mặc định (bỏ qua Weight cục bộ): Local Preference (cao hơn) → AS Path (ngắn hơn) → Multi-Exit Discriminator / MED (nhỏ hơn)."
  },
  {
    "uid": "Q-231",
    "orig_ids": [
      "#c3a215",
      "#da2bdd",
      "#e08fc2",
      "hw6_1_p160_c70"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Nhân viên của công ty X đi công tác, ngồi tại sân bay và kết nối wifi sân bay để truy nhập Internet. Máy tính cô ấy được tự động cấu hình địa chỉ IP 10.1.2.123 và Gateway 10.0.0.1. Cô ấy kết nối VPN về công ty X theo mô hình host-to-net và nhận được địa chỉ IP 192.168.1.20 với gateway 192.168.1.1. Đồng nghiệp của cô ấy cũng đang đi công tác và kết nối VPN về công ty, và đang trao đổi (chat) với nhân viên này. Chương trình chat cho phép hiện địa chỉ IP của người đang \"nói chuyện\" với mình. Hãy chọn các nhận định đúng sau đây:",
    "options": [
      "Địa chỉ IP của người đang nói chuyện bị che bởi gateway 10.0.0.1",
      "Địa chỉ IP của người đang nói chuyện bị che bởi gateway 192.168.1.1",
      "Địa chỉ IP của người đang nói chuyện nằm cùng mạng với IP của mình",
      "Địa chỉ IP của người đang nói chuyện là địa chỉ IP của \"đường hầm\" giữa hai trạm làm việc"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong VPN IP Tunneling: bên trong mạng nội bộ các máy thấy IP private nội bộ của nhau; còn trên đường truyền Internet bên ngoài (hacker nghe lén), chỉ thấy cặp IP public của 2 đầu hầm Gateway (nếu Host-to-Net đi qua thêm Site-to-Site sẽ tạo gói IP lồng 3 lớp). Đáp án: Địa chỉ IP của người đang nói chuyện nằm cùng mạng với IP của mình."
  },
  {
    "uid": "Q-232",
    "orig_ids": [
      "#27f77a",
      "#7f77a7",
      "#82eb4d",
      "hw6_1_p161_c72"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Trong mô hình VPN sử dụng giải pháp IP-in-IP, điều gì xảy ra khi một gói tin được truyền qua tunnel IP-in-IP?",
    "options": [
      "Gói tin được mã hóa bằng SSL/TLS để đảm bảo an toàn.",
      "Một header IP mới được thêm vào gói tin gốc, tạo ra một tunnel và chuyển gói tin qua mạng Internet.",
      "Một giao thức định tuyến đặc biệt được sử dụng để định tuyến gói tin đến đích.",
      "Gói tin được chuyển trực tiếp từ nguồn đến đích với giải thuật mã họa do tầng ứng dụng qui định."
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong VPN IP Tunneling: bên trong mạng nội bộ các máy thấy IP private nội bộ của nhau; còn trên đường truyền Internet bên ngoài (hacker nghe lén), chỉ thấy cặp IP public của 2 đầu hầm Gateway (nếu Host-to-Net đi qua thêm Site-to-Site sẽ tạo gói IP lồng 3 lớp). Đáp án: Một header IP mới được thêm vào gói tin gốc, tạo ra một tunnel và chuyển gói tin qua mạng Internet.."
  },
  {
    "uid": "Q-233",
    "orig_ids": [
      "#8a8c2b",
      "#a07449",
      "#ca328a",
      "hw6_1_p161_c74"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "Lựa chọn đúng hay sai: gói tin DHCPOFFER được máy chủ DHCP gửi cho client để đề xuất địa chỉ IP và các thống số liên quan như gateway, DNS server",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Đúng**."
  },
  {
    "uid": "Q-234",
    "orig_ids": [
      "#6c7c89",
      "#7d30f8",
      "#cf6c7c",
      "hw6_1_p162_c77"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Cơ chế nào sau đây có thể hỗ trợ trạm làm việc tìm được đúng DHCP server khi tham gia kết nối vào mạng nội bộ để tránh nhận được các thông tin cấu hình sai (chọn các câu trả lời đúng)",
    "options": [
      "DHCP kết hợp với hệ thống khóa công khai của người sử dụng (PKI)",
      "IP security",
      "DHCP server cấu hình sẵn trong trạm làm việc",
      "danh sách máy chủ DHCP giả mạo (blacklist DHCP)",
      "Không có cơ chế nào. DHCP được thiết kế không tính đến việc tránh giả mạo máy chủ"
    ],
    "correct": [
      4
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Không có cơ chế nào. DHCP được thiết kế không tính đến việc tránh giả mạo máy chủ**."
  },
  {
    "uid": "Q-235",
    "orig_ids": [
      "#269746",
      "#90a55a",
      "#bc7e2d",
      "hw6_1_p163_c80"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Mạng nội bộ của một tổ chức ở Việt Nam kết nối Internet thông qua một ISP bằng những phương án khả thi nào sau đây?",
    "options": [
      "như một AS nối vào Internet backbone tier 1",
      "như một prefix của ISP, được ISP export đến các AS backbone Internet",
      "như một AS kết nối BGP với ISP",
      "như một mạng LAN độc lập (tự chủ admin) và kết nối với backbone của ISP bằng một router"
    ],
    "correct": [
      1,
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **như một prefix của ISP, được ISP export đến các AS backbone Internet; như một AS kết nối BGP với ISP; như một mạng LAN độc lập (tự chủ admin) và kết nối với backbone của ISP bằng một router**."
  },
  {
    "uid": "Q-236",
    "orig_ids": [
      "#103059",
      "#8d887d",
      "#dbd660",
      "hw6_1_p163_c84"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "DHCP có thể cung cấp cấu hình cố định địa chỉ IP cho máy trạm dựa trên địa chỉ MAC được không?",
    "options": [
      "Có thể",
      "Không thể"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Có thể**."
  },
  {
    "uid": "Q-237",
    "orig_ids": [
      "#1e4398-a",
      "#3b6f75-a",
      "#6f63b6-a",
      "hw6_2_p165_s1_a"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Trong bài thực hành, hệ thống mạng riêng gồm 2 máy trạm A, B và router R1 được giả lập bằng Virtualbox trên máy host và kết nối Internet thông qua máy host bằng NAT. Máy host cũng được được kết nối Internet bằng NAT. Sơ đồ kết nối và địa chỉ IP của các trạm như bên dưới (các địa chỉ IP còn thiếu cần tự suy luận từ môi trường thực hành).\nCác trạm A và B thực hiện 2 phiên truyền thông `ping 8.8.8.8` đồng thời đến Google.\n```\n192.168.1.25\n  B ----------\\ 10.0.0.15                   203.162.15.38                 8.8.8.8\n               R1 ----------- Host ---------- gateway -------- (Internet) ------- Google\n  A ----------/                192.168.1.15\n192.168.1.20\n```\nCâu hỏi (a): Cùng một thời điểm, các lệnh ping trên máy A và B cùng gửi ICMP Echo request đến máy Google. Máy Google phân biệt 2 gói tin ICMP này từ A và B bằng cách nào?",
    "options": [
      "dựa vào địa chỉ đích của gói tin IP",
      "dựa vào địa chỉ nguồn của gói tin IP",
      "dựa vào đường đi qua các máy trung gian",
      "không phân biết được theo các yêu tố trên"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Theo cơ chế NAT nhiều tầng (A → R1 → Host → Gateway → Google): Ở chiều đi, mỗi thiết bị NAT thay IP nguồn bằng IP mặt ngoài của nó (đích luôn là 8.8.8.8). Ở chiều về, mỗi thiết bị NAT tra bảng ánh xạ và đổi ngược IP đích về IP nội bộ tương ứng. Đáp án: không phân biết được theo các yêu tố trên."
  },
  {
    "uid": "Q-238",
    "orig_ids": [
      "#5c6cbe-a",
      "#974d24-a",
      "#d974d2-a",
      "hw6_2_p167_s3_a"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "Trong bài thực hành, một hệ thống mạng riêng gồm máy trạm A và router R1 được giả lập bằng Virtualbox trên máy host kết nối Internet (thông qua máy host) bằng NAT. Máy host cũng được kết nối Internet bằng NAT. Sơ đồ kết nối và địa chỉ IP của các trạm như bên dưới (các địa chỉ IP còn thiếu cần tự suy luận từ môi trường thực hành).\nMáy A thực hiện một phiên truyền thông `ping 8.8.8.8` đến máy chủ Google.\n```\n              10.0.0.15                     203.162.15.38                 8.8.8.8\n  A -------- R1 ------ Host ------- gateway -------- (Internet) ------- Google\n192.168.1.20            192.168.1.15\n```\nCâu hỏi (a): Địa chỉ máy A (máy ảo) và địa chỉ máy Host (máy thật) cùng dải địa chỉ IP private 192.168.1.0/24. Như vậy là cấu hình sai phải không?",
    "options": [
      "Đúng. Cấu hình sai, cần đổi máy A sang địa chỉ IP khác cho phù hợp",
      "Không phải. Hệ thống vẫn chạy với cấu hình này"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Theo cơ chế NAT nhiều tầng (A → R1 → Host → Gateway → Google): Ở chiều đi, mỗi thiết bị NAT thay IP nguồn bằng IP mặt ngoài của nó (đích luôn là 8.8.8.8). Ở chiều về, mỗi thiết bị NAT tra bảng ánh xạ và đổi ngược IP đích về IP nội bộ tương ứng. Đáp án: Không phải. Hệ thống vẫn chạy với cấu hình này."
  },
  {
    "uid": "Q-239",
    "orig_ids": [
      "#5c6cbe-b",
      "#974d24-b",
      "#d974d2-b",
      "hw6_2_p167_s3_b"
    ],
    "chapter": 4,
    "type": "single",
    "question": "[Cùng sơ đồ A (192.168.1.20) -- R1 (10.0.0.15) -- Host (192.168.1.15) -- gateway (203.162.15.38) -- Internet -- Google (8.8.8.8) ở câu #974d24]\nCâu hỏi (b): Máy trạm A kết nối Internet cần được khai báo gateway. Địa chỉ gateway nào phù hợp?",
    "options": [
      "10.0.0.15",
      "203.162.15.38",
      "192.168.1.1",
      "192.168.1.15"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **192.168.1.1**."
  },
  {
    "uid": "Q-240",
    "orig_ids": [
      "#3374bc",
      "#374bc0",
      "hw1_4_p119_c19"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Cho sơ đồ kết nối mạng như sau: [Host 10.0.0.100/24 (default gateway 10.0.0.1) nối qua Switch đến G1 (10.0.0.1/24, static route đến Network X via 10.0.0.2) và G2 (10.0.0.2/24, nối Network X).]\nGiải thích:\n1. Gateway G1 có địa chỉ 10.0.0.1 nhận gói tin IP từ nguồn phát (là máy Host có địa chỉ 10.0.0.100) để gửi đến một máy trong Network X\n2. Gateway G1 kiểm tra bảng định tuyến của nó và phát hiện next hop là G2 (có địa chỉ 10.0.0.2).\n3. Địa chỉ next hop (G2) được xác định nằm cùng mạng với địa chỉ nguồn của gói tin IP (10.0.0.0/24). Như vậy là xuất hiện tình huống routing vòng vì trạm nguồn có thể gửi gói tin IP đến ngay G2 mà không cần đi qua G1). Kết quả là gói tin ICPM redirect được gửi đến nguồn phát, thông báo trạm nguồn có thể gửi trực tiếp gói tin qua gateway G2 (là đường không bị routing vòng).\n4. Gateway G1 vẫn tiếp tục chuyển tiếp gói tin đến G2 theo qui tắc như là next hop.\nHãy chọn các nhận định đúng:",
    "options": [
      "quá trình routing vòng vẫn tiếp diễn nhưng gói tin vẫn gửi đến đích",
      "Gói tin trả lời từ Network X về máy Host, đi qua G2 và vòng qua G1 rồi mới đến máy Host",
      "Máy Host gửi gói tin đến Network X phải chuyển tiếp qua G1 vì tại máy Host khai báo G1 là default gateway",
      "G1 xác định next hop cho gói tin gửi đến Network X là G2 vì nó được khai báo trong bảng routing của G1"
    ],
    "correct": [
      0,
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-241",
    "orig_ids": [
      "#3cb738",
      "#8b6b0c",
      "#bc00cc"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Trong mô hình VPN sử dụng giải pháp đường hầm IP-in-IP, các biện pháp bảo mật thông tin nào được triển khai để đảm bảo an toàn cho dữ liệu khi đi qua kết nối đường hầm trên mạng Internet?",
    "options": [
      "VPN IP-in-IP có thể sử dụng mô hình chứng thực hai yếu tố để tăng cường lớp bảo mật, yêu cầu người dùng cung cấp cả mật khẩu và mã xác thực để truy cập vào kết nối VPN.",
      "IP-in-IP trong VPN thường kết hợp mã hóa SSL/TLS và giao thức HMAC để đảm bảo tính toàn vẹn và xác thực của dữ liệu truyền tải qua kết nối đường hầm Internet.",
      "Việc sử dụng IP-in-IP trong VPN tự nó đã đảm bảo an toàn cho dữ liệu mà không cần các biện pháp bảo mật bổ sung.",
      "Phương pháp chính để bảo vệ an toàn dữ liệu là sử dụng mã hóa end-to-end, với các thuật toán phức tạp như AES (Advanced Encryption Standard) trong quá trình truyền dữ liệu qua tunnel IP-in-IP."
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong VPN IP Tunneling: bên trong mạng nội bộ các máy thấy IP private nội bộ của nhau; còn trên đường truyền Internet bên ngoài (hacker nghe lén), chỉ thấy cặp IP public của 2 đầu hầm Gateway (nếu Host-to-Net đi qua thêm Site-to-Site sẽ tạo gói IP lồng 3 lớp). Đáp án: IP-in-IP trong VPN thường kết hợp mã hóa SSL/TLS và giao thức HMAC để đảm bảo tính toàn vẹn và xác thực của dữ liệu truyền tải qua kết nối đường hầm Internet.."
  },
  {
    "uid": "Q-242",
    "orig_ids": [
      "#b5f97b",
      "#f97bd4",
      "hw6_1_p161_c75"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "So sánh mô hình Customer Provision VPN và Provider Provision VPN, hãy chọn các phương án đúng:",
    "options": [
      "Customer Provision VPN và Provider Provision VPN đều tập trung vào việc cung cấp dịch vụ VPN cho người dùng.",
      "Một mô hình nào đặc trưng bởi việc khách hàng tự quản lý và duy trì kết nối VPN của mình, trong khi mô hình kia là do nhà cung cấp dịch vụ quản lý.",
      "Customer Provision VPN thường sử dụng giao thức routing riêng, trong khi Provider Provision VPN thường sử dụng giao thức routing chuẩn.",
      "Provider Provision VPN được xem xét là giải pháp linh hoạt hơn, trong khi Customer Provision VPN thường được chọn để tối ưu hóa hiệu suất."
    ],
    "correct": [
      0,
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Customer Provision VPN và Provider Provision VPN đều tập trung vào việc cung cấp dịch vụ VPN cho người dùng.; Một mô hình nào đặc trưng bởi việc khách hàng tự quản lý và duy trì kết nối VPN của mình, trong khi mô hình kia là do nhà cung cấp dịch vụ quản lý.**."
  },
  {
    "uid": "Q-243",
    "orig_ids": [
      "#7b44b1",
      "hw6_1_p162_c76"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Chọn các nhận định đúng dưới đây về mạng nội bộ (private network)",
    "options": [
      "là một mạng LAN",
      "là một Autonomous System (AS)",
      "sử dụng địa chỉ IP private khi kết nối Internet",
      "tách rời khỏi Internet để đảm bảo an toàn",
      "phục vụ các hoạt động nghiệp vụ trên mạng của một tổ chức"
    ],
    "correct": [
      2,
      4
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **sử dụng địa chỉ IP private khi kết nối Internet; phục vụ các hoạt động nghiệp vụ trên mạng của một tổ chức**."
  },
  {
    "uid": "Q-244",
    "orig_ids": [
      "#0e5d03",
      "#e0e5d0",
      "hw6_1_p162_c78"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Một người sử dụng máy tính xách tay kết nối WIFI tại một cửa hàng cafe internet. Sau khi kết nối WIFI, người sử dụng mở trình duyệt Web nhưng không truy nhập được đến trang web www.hust.edu.vn. Người sử dụng mở terminal và kiểm tra kết nối đến máy chủ Web bằng cách chạy lệnh `ping www.hust.edu.vn` thì có kết quả như sau:\n```\nping www.hust.edu.vn\n\nPinging hust.edu.vn [202.191.57.199] with 32 bytes of data:\nReply from 202.191.57.199: bytes=32 time=2ms TTL=60\nReply from 202.191.57.199: bytes=32 time=3ms TTL=60\nReply from 202.191.57.199: bytes=32 time=4ms TTL=60\n```\nTình huống như trên có thể đưa ra các nhận định nào sau đây?",
    "options": [
      "Kết nối WIFI không thành công",
      "ping vào `www.hust.edu.vn` thấy thành công, có nghĩa là đường truyền từ máy client đến máy chủ web thông suốt",
      "Đường truyền thông mà truy nhập trang web www.hust.edu.vn không được thì có thể dịch vụ trang web đang không hoạt động",
      "Có thể dịch vụ DNS đang không hoạt động"
    ],
    "correct": [
      1,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **ping vào `www.hust.edu.vn` thấy thành công, có nghĩa là đường truyền từ máy client đến máy chủ web thông suốt; Đường truyền thông mà truy nhập trang web www.hust.edu.vn không được thì có thể dịch vụ trang web đang không hoạt động**."
  },
  {
    "uid": "Q-245",
    "orig_ids": [
      "#3ca2e3",
      "#d35877",
      "hw6_1_p162_c79"
    ],
    "chapter": 4,
    "type": "short",
    "question": "Để kết nối Internet, mạng nội bộ sử dụng một thiết bị có tên là (hãy nhập text tiếng Anh, chữ thường):",
    "options": [],
    "correct": "router",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Đáp án chuẩn được đối chiếu từ hệ thống bài tập IT5651 của thầy Hoàng: **router**."
  },
  {
    "uid": "Q-246",
    "orig_ids": [
      "#8e7e84",
      "#e5e765",
      "hw6_1_p163_c82"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "Nhân viên của công ty X đi công tác, ngồi tại sân bay và kết nối wifi sân bay để truy nhập Internet. Máy tính cô ấy được tự động cấu hình địa chỉ IP 10.1.2.123 và Gateway 10.0.0.1. Cô ấy kết nối VPN về công ty X theo mô hình host-to-net và nhận được địa chỉ IP 192.168.1.20. Đồng nghiệp của cô ấy cũng đang đi công tác và kết nối VPN về công ty, trao đổi (chat) với nhân viên này. Trong chương trình \"chat\", đồng nghiệp \"nhìn thấy\" nhân viên đang kết nối tại địa chỉ 10.1.2.123\nNhận định trên đúng hay sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong VPN IP Tunneling: bên trong mạng nội bộ các máy thấy IP private nội bộ của nhau; còn trên đường truyền Internet bên ngoài (hacker nghe lén), chỉ thấy cặp IP public của 2 đầu hầm Gateway (nếu Host-to-Net đi qua thêm Site-to-Site sẽ tạo gói IP lồng 3 lớp). Đáp án: Sai."
  },
  {
    "uid": "Q-247",
    "orig_ids": [
      "#266af5",
      "#92be50",
      "hw6_1_p163_c83"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Cấu hình các Internet gateway và default gateway của một mạng nội bộ được triển khai thế nào?",
    "options": [
      "Được quy hoạch dựa theo sơ đồ kết nối mạng nội bộ và phù hợp với kết nối ra Internet",
      "Là một router BGP để nối mạng nội bộ với các mạng bên ngoài",
      "Được thiết lập cấu hình trên từng trạm làm việc",
      "Có thể được thiết lập chung cho toàn bộ trạm thông qua dịch vụ DHCP",
      "Luôn đóng vai trò là bước nhảy đầu tiên (First-Hop Router) khi một trạm gửi gói tin IP ra Internet"
    ],
    "correct": [
      0,
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Được quy hoạch dựa theo sơ đồ kết nối mạng nội bộ và phù hợp với kết nối ra Internet; Được thiết lập cấu hình trên từng trạm làm việc; Có thể được thiết lập chung cho toàn bộ trạm thông qua dịch vụ DHCP**."
  },
  {
    "uid": "Q-248",
    "orig_ids": [
      "#3b6f75-b",
      "#6f63b6-b",
      "hw6_2_p165_s1_b"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "[Cùng sơ đồ A (192.168.1.20), B (192.168.1.25) -- R1 (10.0.0.15) -- Host (192.168.1.15) -- gateway (203.162.15.38) -- Internet -- Google (8.8.8.8) ở câu #6f63b6]\nCâu hỏi (b): Chức năng NAT đang được vận hành trên các máy nào trong hệ thống?",
    "options": [
      "A và B",
      "R1",
      "Host",
      "gateway Internet",
      "Google server"
    ],
    "correct": [
      1,
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **R1; Host; gateway Internet**."
  },
  {
    "uid": "Q-249",
    "orig_ids": [
      "#044bc9-a",
      "#8044bc-a",
      "hw6_2_p166_s2_a"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Một tổ chức có 2 office ở 2 thành phố khác nhau. Các mạng private của 2 office này kết nối Internet bằng 2 NAT gateway R1 và R2. Ngoài ra, 2 office này được cấu hình VPN net-to-net theo kỹ thuật IP tunneling. Sơ đồ hệ thống mạng với các địa chỉ IP được mô tả như trong hình bên dưới:\n```\n192.168.1.25/24                                         10.10.1.25/24\n  B ----------\\                                         /---------- C\n               R1 (NAT) ---- Internet ----- R2 (NAT)\n  A ----------/                                         \\---------- D\n192.168.1.20/24                                         10.10.1.20/24\nĐịa chỉ IP public của R1 và R2 lần lượt là 203.162.0.11 và 210.126.15.34\n```\nCâu hỏi (a): Qui hoạch địa chỉ IP nội bộ của các gateway có thể là là:",
    "options": [
      "R1: 10.10.1.1/24, R2: 192.168.1.1/24",
      "R2: 10.10.1.1/24, R1: 192.168.1.1/24",
      "R2: 10.10.0.1/16, R1: 192.168.0.1/16",
      "không cấu hình, để ISP cấp địa chỉ IP động"
    ],
    "correct": [
      1,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong VPN IP Tunneling: bên trong mạng nội bộ các máy thấy IP private nội bộ của nhau; còn trên đường truyền Internet bên ngoài (hacker nghe lén), chỉ thấy cặp IP public của 2 đầu hầm Gateway (nếu Host-to-Net đi qua thêm Site-to-Site sẽ tạo gói IP lồng 3 lớp). Đáp án: R2: 10.10.1.1/24, R1: 192.168.1.1/24; R2: 10.10.0.1/16, R1: 192.168.0.1/16."
  },
  {
    "uid": "Q-250",
    "orig_ids": [
      "#044bc9-b",
      "#8044bc-b",
      "hw6_2_p166_s2_b"
    ],
    "chapter": 4,
    "type": "single",
    "question": "[Cùng sơ đồ 2 office VPN net-to-net ở câu #8044bc: Office #1 (A:192.168.1.20/24, B:192.168.1.25/24, R1 public 203.162.0.11), Office #2 (C:10.10.1.25/24, D:10.10.1.20/24, R2 public 210.126.15.34)]\nCâu hỏi (b): Hãy cho biết địa chỉ IP của gói tin khi trạm A nhận dữ liệu từ trạm C qua VPN",
    "options": [
      "nguồn: 192.168.1.20, đích: 10.10.1.25",
      "nguồn: 10.10.1.25, đích: 192.168.1.20",
      "nguồn: 210.126.15.34, đích: 203.162.0.11",
      "nguồn: 203.162.0.11, đích: 210.126.15.34"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong VPN IP Tunneling: bên trong mạng nội bộ các máy thấy IP private nội bộ của nhau; còn trên đường truyền Internet bên ngoài (hacker nghe lén), chỉ thấy cặp IP public của 2 đầu hầm Gateway (nếu Host-to-Net đi qua thêm Site-to-Site sẽ tạo gói IP lồng 3 lớp). Đáp án: nguồn: 10.10.1.25, đích: 192.168.1.20."
  },
  {
    "uid": "Q-251",
    "orig_ids": [
      "#34469b-d",
      "#8044bc-d",
      "hw6_2_p166_s2_d"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "[Cùng sơ đồ 2 office VPN net-to-net ở câu #8044bc]\nCâu hỏi (d): Các office cung cấp VPN host-to-net để nhân viên có thể làm việc từ xa. Các gateway R1 và R2 có thêm vai trò là Access server/VPN server và sử dụng giải pháp IP tunneling. Điều gì xảy ra khi máy X trên Internet truy nhập VPN của office #1 và kết nối đến máy C tại office #2 ?",
    "options": [
      "X nhận địa chỉ local 192.168.1.x khi tham gia VPN với office #1",
      "X nhận địa chỉ local 10.10.1.x khi kết nối VPN với C tại office #2",
      "gói tin gửi từ X đến C được đi vòng qua R1 và R2",
      "tồn tại một gói tin IP 3 lớp được truyển trên Internet (IP trong IP và trong một IP khác nữa)"
    ],
    "correct": [
      0,
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **X nhận địa chỉ local 192.168.1.x khi tham gia VPN với office #1; gói tin gửi từ X đến C được đi vòng qua R1 và R2; tồn tại một gói tin IP 3 lớp được truyển trên Internet (IP trong IP và trong một IP khác nữa)**."
  },
  {
    "uid": "Q-252",
    "orig_ids": [
      "#897dfd-a",
      "#8f9897-a",
      "hw1_4_p118_c18a"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "Cho sơ đồ kết nối mạng như sau: [Host (10.0.0.100/24, default gateway 10.0.0.1) nối qua Switch đến G1 (10.0.0.1/24) và G2 (10.0.0.2/24 nối Network X). G1 có static route đến Network X via 10.0.0.2. Hoạt động: (1) DATA Host->G1; (2) G1 tra route; (3) ICMP Redirect G1->Host; (4) DATA G1->G2.]\nCác hoạt động đánh số từ 1 đến 4 trên hình vẽ là kết quả của lệnh `ping` sau đây:\n```\n$ ping 203.162.0.11\nPING 203.162.0.11 56(84) bytes of data.\nFrom 10.0.0.1: icmp_seq=1 Redirect Host(New nexthop: a.b.c.d)\n64 bytes from 203.162.0.11: icmp_seq=1 ttl=62 time=4.24 ms\nFrom 10.0.0.1: icmp_seq=1 Redirect Host(New nexthop: a.b.c.d)\n64 bytes from 203.162.0.11: icmp_seq=2 ttl=62 time=5.05 ms\n```\nCâu hỏi (a): Giá trị của a.b.c.d là 10.0.0.1",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-253",
    "orig_ids": [
      "#5c6cbe-d",
      "#d974d2-d",
      "hw6_2_p168_s3_d"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Sơ đồ: A(192.168.1.20) -- R1(10.0.0.15) -- Host(192.168.1.15) -- gateway(203.162.15.38) -- Internet -- Google(8.8.8.8).\nCâu hỏi (d): Gói tin ICMP Echo Request nhận được trên máy Google trong lệnh ping từ máy A có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 203.162.15.38, đích: 8.8.8.8)",
      "(nguồn: 10.0.0.15, đích: 8.8.8.8)",
      "(nguồn: 192.168.1.20, đích: 8.8.8.8)",
      "(nguồn: 192.168.1.15, đích: 8.8.8.8)"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **(nguồn: 203.162.15.38, đích: 8.8.8.8)**."
  },
  {
    "uid": "Q-254",
    "orig_ids": [
      "#f1e85f",
      "hw6_1_p163_c81"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Khi một trạm kết nối vào mạng nội bộ, nó gửi yêu cầu đến DHCP server xin cấp địa chỉ IP. Máy chủ DHCP được xác định thế nào để nhận yêu cầu DHCP từ máy trạm?",
    "options": [
      "Địa chỉ DHCP server được cấu hình trước trong máy trạm",
      "Gói tin DHCP được IP broadcast đến toàn bộ hệ thống mạng nội bộ",
      "Gói tin DHCP được broadcast ở tầng data link đến toàn bộ broadcast zone tầng 2",
      "Gói tin DHCP được multicast đến các DHCP server theo dải địa chỉ IP multicast"
    ],
    "correct": [
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Gói tin DHCP được broadcast ở tầng data link đến toàn bộ broadcast zone tầng 2; Gói tin DHCP được multicast đến các DHCP server theo dải địa chỉ IP multicast**."
  },
  {
    "uid": "Q-255",
    "orig_ids": [
      "#d974d2-c",
      "hw6_2_p167_s3_c"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Sơ đồ: A(192.168.1.20) -- R1(10.0.0.15) -- Host(192.168.1.15) -- gateway(203.162.15.38) -- Internet -- Google(8.8.8.8).\nCâu hỏi (c): Gói tin ICMP Echo Request được gửi từ lệnh ping trên máy A đến máy Google có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 10.0.0.15, đích: 8.8.8.8)",
      "(nguồn: 192.168.1.20, đích: 8.8.8.8)",
      "(nguồn: 192.168.1.20, đích: 10.0.0.15)",
      "(nguồn: 192.168.1.20, đích: 192.168.1.15)"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **(nguồn: 192.168.1.20, đích: 8.8.8.8)**."
  },
  {
    "uid": "Q-256",
    "orig_ids": [
      "#d974d2-e",
      "hw6_2_p168_s3_e"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Sơ đồ: A(192.168.1.20) -- R1(10.0.0.15) -- Host(192.168.1.15) -- gateway(203.162.15.38) -- Internet -- Google(8.8.8.8).\nCâu hỏi (e): Gói tin ICMP Echo Request khi đi ra khỏi R1 trong lệnh ping từ máy A có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 203.162.15.38, đích: 8.8.8.8)",
      "(nguồn: 192.168.1.15, đích: 8.8.8.8)",
      "(nguồn: 10.0.0.15, đích: 8.8.8.8)",
      "(nguồn: 192.168.1.20, đích: 8.8.8.8)"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **(nguồn: 10.0.0.15, đích: 8.8.8.8)**."
  },
  {
    "uid": "Q-257",
    "orig_ids": [
      "#d974d2-f",
      "hw6_2_p168_s3_f"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Sơ đồ: A(192.168.1.20) -- R1(10.0.0.15) -- Host(192.168.1.15) -- gateway(203.162.15.38) -- Internet -- Google(8.8.8.8).\nCâu hỏi (f): Gói tin ICMP Echo Reply gửi từ Google trong lệnh ping từ máy A khi đi đến Internet gateway có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 8.8.8.8, đích: 203.162.15.38)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.15)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.20)",
      "(nguồn: 8.8.8.8, đích: 10.0.0.15)"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **(nguồn: 8.8.8.8, đích: 203.162.15.38)**."
  },
  {
    "uid": "Q-258",
    "orig_ids": [
      "#d974d2-g",
      "hw6_2_p168_s3_g"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Sơ đồ: A(192.168.1.20) -- R1(10.0.0.15) -- Host(192.168.1.15) -- gateway(203.162.15.38) -- Internet -- Google(8.8.8.8).\nCâu hỏi (g): Gói tin ICMP Echo Reply gửi từ Google trong lệnh ping từ máy A khi đi đến máy R1 có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 8.8.8.8, đích: 192.168.1.20)",
      "(nguồn: 8.8.8.8, đích: 203.162.15.38)",
      "(nguồn: 8.8.8.8, đích: 10.0.0.15)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.15)"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **(nguồn: 8.8.8.8, đích: 10.0.0.15)**."
  },
  {
    "uid": "Q-259",
    "orig_ids": [
      "#d974d2-h",
      "hw6_2_p168_s3_h"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Sơ đồ: A(192.168.1.20) -- R1(10.0.0.15) -- Host(192.168.1.15) -- gateway(203.162.15.38) -- Internet -- Google(8.8.8.8).\nCâu hỏi (h): Gói tin ICMP Echo Reply gửi từ Google trong lệnh ping từ máy A khi đi đến máy A có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 8.8.8.8, đích: 10.0.0.15)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.20)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.15)",
      "(nguồn: 8.8.8.8, đích: 203.162.15.38)"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **(nguồn: 8.8.8.8, đích: 192.168.1.20)**."
  },
  {
    "uid": "Q-260",
    "orig_ids": [
      "#044bc9-c",
      "hw6_2_p166_s2_c"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Mô hình VPN net-to-net IP tunneling giữa Office #1 (A: 192.168.1.20/24, B: 192.168.1.25/24, R1 public: 203.162.0.11) và Office #2 (C: 10.10.1.25/24, D: 10.10.1.20/24, R2 public: 210.126.15.34).\nCâu hỏi (c): Hacker ngồi ngoài office của công ty đang nghe lén dữ liệu A đang gửi cho C. Hãy cho biết địa chỉ IP của gói tin mà hacker nhận được",
    "options": [
      "nguồn: 203.162.0.11, đích: 210.126.15.34",
      "nguồn: 192.168.1.20, đích: 10.10.1.25",
      "nguồn: 10.10.1.25, đích: 192.168.1.20",
      "nguồn: 210.126.15.34, đích: 203.162.0.11"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong VPN IP Tunneling: bên trong mạng nội bộ các máy thấy IP private nội bộ của nhau; còn trên đường truyền Internet bên ngoài (hacker nghe lén), chỉ thấy cặp IP public của 2 đầu hầm Gateway (nếu Host-to-Net đi qua thêm Site-to-Site sẽ tạo gói IP lồng 3 lớp). Đáp án: nguồn: 203.162.0.11, đích: 210.126.15.34."
  },
  {
    "uid": "Q-261",
    "orig_ids": [
      "#044bc9-e",
      "hw6_2_p167_s2_e"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "Trong mô hình VPN net-to-net IP tunneling giữa 2 office (Office #1: 192.168.1.0/24; Office #2: 10.10.1.0/24), A và B chia sẻ một số thư mục và máy in trong mạng nội bộ của office #1. Máy C và D có thể truy nhập đến các tài nguyên này thông qua VPN đã thiết lập giữa 2 office hay không?",
    "options": [
      "Có thể",
      "Không thể"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Không thể**."
  },
  {
    "uid": "Q-262",
    "orig_ids": [
      "#3b6f75-c",
      "hw6_2_p165_s1_c"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Sơ đồ NAT nhiều lớp: A(192.168.1.20), B(192.168.1.25) -- R1(10.0.0.15) -- Host(192.168.1.15) -- gateway(203.162.15.38) -- Internet -- Google(8.8.8.8).\nCâu hỏi (c): Các máy A, B và Host có địa chỉ IP thuộc cùng dải net id là 192.168.1.0/24. Khi máy A gửi gói tin broadcast đến địa chỉ 192.168.1.255 thì các máy nào nhận được?",
    "options": [
      "B",
      "R1",
      "Host",
      "gateway Internet",
      "Google server"
    ],
    "correct": [
      0,
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **B; R1**."
  },
  {
    "uid": "Q-263",
    "orig_ids": [
      "#3b6f75-d",
      "hw6_2_p165_s1_d"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Sơ đồ NAT nhiều lớp: A(192.168.1.20), B(192.168.1.25) -- R1(10.0.0.15) -- Host(192.168.1.15) -- gateway(203.162.15.38) -- Internet -- Google(8.8.8.8).\nCâu hỏi (d): Gói tin ICMP Echo Reply được gửi Google về đến máy R1 trong các lệnh ping trên máy A và B có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 8.8.8.8, đích: 192.168.1.20)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.25)",
      "(nguồn: 8.8.8.8, đích: 10.0.0.15)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.15)"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Theo cơ chế NAT nhiều tầng (A → R1 → Host → Gateway → Google): Ở chiều đi, mỗi thiết bị NAT thay IP nguồn bằng IP mặt ngoài của nó (đích luôn là 8.8.8.8). Ở chiều về, mỗi thiết bị NAT tra bảng ánh xạ và đổi ngược IP đích về IP nội bộ tương ứng. Đáp án: (nguồn: 8.8.8.8, đích: 10.0.0.15)."
  },
  {
    "uid": "Q-264",
    "orig_ids": [
      "#3b6f75-e",
      "hw6_2_p166_s1_e"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Sơ đồ NAT nhiều lớp: A(192.168.1.20), B(192.168.1.25) -- R1(10.0.0.15) -- Host(192.168.1.15) -- gateway(203.162.15.38) -- Internet -- Google(8.8.8.8).\nCâu hỏi (e): Gói tin ICMP Echo Reply được gửi Google về đến máy Host trong các lệnh ping trên máy A và B có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 8.8.8.8, đích: 192.168.1.25)",
      "(nguồn: 8.8.8.8, đích: 10.0.0.15)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.20)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.15)"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Theo cơ chế NAT nhiều tầng (A → R1 → Host → Gateway → Google): Ở chiều đi, mỗi thiết bị NAT thay IP nguồn bằng IP mặt ngoài của nó (đích luôn là 8.8.8.8). Ở chiều về, mỗi thiết bị NAT tra bảng ánh xạ và đổi ngược IP đích về IP nội bộ tương ứng. Đáp án: (nguồn: 8.8.8.8, đích: 192.168.1.15)."
  },
  {
    "uid": "Q-265",
    "orig_ids": [
      "#1e85ff"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Khi một trạm kết nối vào mạng nội bộ, nó gửi yêu cầu đến DHCP server xin cấp địa chỉ IP. Máy chủ DHCP được xác định thế nào để nhận yêu cầu DHCP từ máy trạm?",
    "options": [
      "địa chỉ DHCP server được cấu hình trước trong máy trạm",
      "gói tin DHCP được IP broadcast đến toàn bộ hệ thống mạng nội bộ",
      "gói tin HDCP được broadcast ở tầng data link đến toàn bộ broadcast zone tầng 2",
      "gói tin HDCP được multicast đến các DHCP server theo dải địa chỉ IP multicast"
    ],
    "correct": [
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **gói tin HDCP được broadcast ở tầng data link đến toàn bộ broadcast zone tầng 2; gói tin HDCP được multicast đến các DHCP server theo dải địa chỉ IP multicast**."
  },
  {
    "uid": "Q-266",
    "orig_ids": [
      "#6f63b6-c"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "[Cùng sơ đồ ở câu #6f63b6]\nCâu hỏi (c): Các máy A, B và Host có địa chỉ IP thuộc cùng dải net id là 192.168.1.0/24. Khi máy A gửi gói tin broadcast đến địa chỉ 192.168.1.255 thì các máy nào nhận được?",
    "options": [
      "B",
      "R1",
      "Host",
      "gateway Internet",
      "Google server"
    ],
    "correct": [
      0,
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **B; R1**."
  },
  {
    "uid": "Q-267",
    "orig_ids": [
      "#6f63b6-d"
    ],
    "chapter": 4,
    "type": "single",
    "question": "[Cùng sơ đồ ở câu #6f63b6]\nCâu hỏi (d): Gói tin ICMP Echo Reply được gửi Google về đến máy R1 trong các lệnh ping trên máy A và B có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 8.8.8.8, đích: 192.168.1.20)",
      "(nguồn: 8.8.8.8, đích: 10.0.0.15)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.25)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.15)"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **(nguồn: 8.8.8.8, đích: 10.0.0.15)**."
  },
  {
    "uid": "Q-268",
    "orig_ids": [
      "#6f63b6-e"
    ],
    "chapter": 4,
    "type": "single",
    "question": "[Cùng sơ đồ ở câu #6f63b6]\nCâu hỏi (e): Gói tin ICMP Echo Reply được gửi Google về đến máy Host trong các lệnh ping trên máy A và B có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 8.8.8.8, đích: 192.168.1.25)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.15)",
      "(nguồn: 8.8.8.8, đích: 10.0.0.15)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.20)"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **(nguồn: 8.8.8.8, đích: 192.168.1.15)**."
  },
  {
    "uid": "Q-269",
    "orig_ids": [
      "#8044bc-c"
    ],
    "chapter": 4,
    "type": "single",
    "question": "[Cùng sơ đồ 2 office VPN net-to-net ở câu #8044bc]\nCâu hỏi (c): Hacker ngồi ngoài office của công ty đang nghe lén dữ liệu A đang gửi cho C. Hãy cho biết địa chỉ IP của gói tin mà hacker nhận được",
    "options": [
      "nguồn: 10.10.1.25, đích: 192.168.1.20",
      "nguồn: 203.162.0.11, đích: 210.126.15.34",
      "nguồn: 210.126.15.34, đích: 203.162.0.11",
      "nguồn: 192.168.1.20, đích: 10.10.1.25"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **nguồn: 203.162.0.11, đích: 210.126.15.34**."
  },
  {
    "uid": "Q-270",
    "orig_ids": [
      "#8044bc-e"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "[Cùng sơ đồ 2 office VPN net-to-net ở câu #8044bc]\nCâu hỏi (e): A và B chia sẻ một số thư mục và máy in trong mạng nội bộ của office #1. Máy C và D có thể truy nhập đến các tài nguyên này thông qua VPN đã thiết lập giữa 2 office hay không?",
    "options": [
      "Có thể",
      "Không thể"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Không thể**."
  },
  {
    "uid": "Q-271",
    "orig_ids": [
      "#974d24-c"
    ],
    "chapter": 4,
    "type": "single",
    "question": "[Cùng sơ đồ ở câu #974d24]\nCâu hỏi (c): Gói tin ICMP Echo Request được gửi từ lệnh ping trên máy A đến máy Google có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 192.168.1.20, đích: 10.0.0.15)",
      "(nguồn: 10.0.0.15, đích: 8.8.8.8)",
      "(nguồn: 192.168.1.20, đích: 8.8.8.8)",
      "(nguồn: 192.168.1.20, đích: 192.168.1.15)"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **(nguồn: 192.168.1.20, đích: 8.8.8.8)**."
  },
  {
    "uid": "Q-272",
    "orig_ids": [
      "#974d24-d"
    ],
    "chapter": 4,
    "type": "single",
    "question": "[Cùng sơ đồ ở câu #974d24]\nCâu hỏi (d): Gói tin ICMP Echo Request nhận được trên máy Google trong lệnh ping từ máy A có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 203.162.15.38, đích: 8.8.8.8)",
      "(nguồn: 192.168.1.15, đích: 8.8.8.8)",
      "(nguồn: 192.168.1.20, đích: 8.8.8.8)",
      "(nguồn: 10.0.0.15, đích: 8.8.8.8)"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **(nguồn: 203.162.15.38, đích: 8.8.8.8)**."
  },
  {
    "uid": "Q-273",
    "orig_ids": [
      "#974d24-e"
    ],
    "chapter": 4,
    "type": "single",
    "question": "[Cùng sơ đồ ở câu #974d24]\nCâu hỏi (e): Gói tin ICMP Echo Request khi đi ra khỏi R1 trong lệnh ping từ máy A có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 192.168.1.20, đích: 8.8.8.8)",
      "(nguồn: 192.168.1.15, đích: 8.8.8.8)",
      "(nguồn: 203.162.15.38, đích: 8.8.8.8)",
      "(nguồn: 10.0.0.15, đích: 8.8.8.8)"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **(nguồn: 10.0.0.15, đích: 8.8.8.8)**."
  },
  {
    "uid": "Q-274",
    "orig_ids": [
      "#974d24-f"
    ],
    "chapter": 4,
    "type": "single",
    "question": "[Cùng sơ đồ ở câu #974d24]\nCâu hỏi (f): Gói tin ICMP Echo Reply gửi từ Google trong lệnh ping từ máy A khi đi đến Internet gateway có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 8.8.8.8, đích: 192.168.1.15)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.20)",
      "(nguồn: 8.8.8.8, đích: 10.0.0.15)",
      "(nguồn: 8.8.8.8, đích: 203.162.15.38)"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **(nguồn: 8.8.8.8, đích: 203.162.15.38)**."
  },
  {
    "uid": "Q-275",
    "orig_ids": [
      "#974d24-g"
    ],
    "chapter": 4,
    "type": "single",
    "question": "[Cùng sơ đồ ở câu #974d24]\nCâu hỏi (g): Gói tin ICMP Echo Reply gửi từ Google trong lệnh ping từ máy A khi đi đến máy R1 có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 8.8.8.8, đích: 192.168.1.20)",
      "(nguồn: 8.8.8.8, đích: 203.162.15.38)",
      "(nguồn: 8.8.8.8, đích: 10.0.0.15)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.15)"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **(nguồn: 8.8.8.8, đích: 10.0.0.15)**."
  },
  {
    "uid": "Q-276",
    "orig_ids": [
      "#974d24-h"
    ],
    "chapter": 4,
    "type": "single",
    "question": "[Cùng sơ đồ ở câu #974d24]\nCâu hỏi (h): Gói tin ICMP Echo Reply gửi từ Google trong lệnh ping từ máy A khi đi đến máy A có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 8.8.8.8, đích: 203.162.15.38)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.20)",
      "(nguồn: 8.8.8.8, đích: 10.0.0.15)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.15)"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **(nguồn: 8.8.8.8, đích: 192.168.1.20)**."
  },
  {
    "uid": "Q-277",
    "orig_ids": [
      "#897dfd-b"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "[Cùng sơ đồ và kết quả ping 203.162.0.11 ở câu #897dfd]\nCâu hỏi (b): Gói tin số 1 trong hình vẽ là ICMP Echo Request có địa chỉ nguồn là 10.0.0.100 và đích là 203.162.0.11",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Đúng**."
  },
  {
    "uid": "Q-278",
    "orig_ids": [
      "#897dfd-c"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "[Cùng sơ đồ và kết quả ping 203.162.0.11 ở câu #897dfd]\nCâu hỏi (c): Gói tin số 4 và gói tin số 1 là giống nhau",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Đúng**."
  },
  {
    "uid": "Q-279",
    "orig_ids": [
      "#897dfd-d"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "[Cùng sơ đồ và kết quả ping 203.162.0.11 ở câu #897dfd]\nCâu hỏi (d): Gói tin ICMP Echo Reply không được thể hiện trên hình vẽ",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Đúng**."
  },
  {
    "uid": "Q-280",
    "orig_ids": [
      "#897dfd-e"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "[Cùng sơ đồ và kết quả ping 203.162.0.11 ở câu #897dfd]\nCâu hỏi (e): ICMP Redirect thông báo đang có hiện tượng routing đi vòng. Để loại bỏ tình huống này, cần thêm một gateway nữa vào routing table của máy Host",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-281",
    "orig_ids": [
      "#8f9897-b"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "Cho sơ đồ ICMP Redirect (Host 10.0.0.100 -> G1 10.0.0.1 -> G2 10.0.0.2 -> Network X) với lệnh `ping 203.162.0.11`.\nCâu hỏi (b): Gói tin số 1 trong hình vẽ là ICMP Echo Request có địa chỉ nguồn là 10.0.0.100 và đích là 203.162.0.11. Đúng hay Sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-282",
    "orig_ids": [
      "#8f9897-c"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "Cho sơ đồ ICMP Redirect (Host 10.0.0.100 -> G1 10.0.0.1 -> G2 10.0.0.2 -> Network X) với lệnh `ping 203.162.0.11`.\nCâu hỏi (c): Gói tin số 4 và gói tin số 1 là giống nhau. Đúng hay Sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-283",
    "orig_ids": [
      "#8f9897-d"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "Cho sơ đồ ICMP Redirect (Host 10.0.0.100 -> G1 10.0.0.1 -> G2 10.0.0.2 -> Network X) với lệnh `ping 203.162.0.11`.\nCâu hỏi (d): Gói tin ICMP Echo Reply không được thể hiện trên hình vẽ. Đúng hay Sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-284",
    "orig_ids": [
      "#8f9897-e"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "Cho sơ đồ ICMP Redirect (Host 10.0.0.100 -> G1 10.0.0.1 -> G2 10.0.0.2 -> Network X) với lệnh `ping 203.162.0.11`.\nCâu hỏi (e): ICMP Redirect thông báo đang có hiện tượng routing đi vòng. Để loại bỏ tình huống này, cần thêm một gateway nữa vào routing table của máy Host. Đúng hay Sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-285",
    "orig_ids": [
      "#044bc9-d"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Mô hình VPN net-to-net IP tunneling giữa Office #1 (192.168.1.0/24, R1 public: 203.162.0.11) và Office #2 (10.10.1.0/24, R2 public: 210.126.15.34).\nCâu hỏi (d): Các office cung cấp VPN host-to-net để nhân viên có thể làm việc từ xa. Các gateway R1 và R2 có thêm vai trò là Access server/VPN server và sử dụng giải pháp IP tunneling. Điều gì xảy ra khi máy X trên Internet truy nhập VPN của office #1 và kết nối đến máy C tại office #2?",
    "options": [
      "X nhận địa chỉ local 192.168.1.x khi tham gia VPN với office #1",
      "X nhận địa chỉ local 10.10.1.x khi kết nối VPN với C tại office #2",
      "gói tin gửi từ X đến C được đi vòng qua R1 và R2",
      "tồn tại một gói tin IP 3 lớp được truyền trên Internet (IP trong IP và trong một IP khác nữa)"
    ],
    "correct": [
      0,
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong VPN IP Tunneling: bên trong mạng nội bộ các máy thấy IP private nội bộ của nhau; còn trên đường truyền Internet bên ngoài (hacker nghe lén), chỉ thấy cặp IP public của 2 đầu hầm Gateway (nếu Host-to-Net đi qua thêm Site-to-Site sẽ tạo gói IP lồng 3 lớp). Đáp án: X nhận địa chỉ local 192.168.1.x khi tham gia VPN với office #1; gói tin gửi từ X đến C được đi vòng qua R1 và R2; tồn tại một gói tin IP 3 lớp được truyền trên Internet (IP trong IP và trong một IP khác nữa)."
  },
  {
    "uid": "Q-286",
    "orig_ids": [
      "#2b0bfa"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Chọn 2 nhận định đúng dưới đây về mạng nội bộ (private network):",
    "options": [
      "là một mạng LAN",
      "là một Autonomous System (AS)",
      "sử dụng địa chỉ IP private khi kết nối Internet",
      "tách rời khỏi Internet để đảm bảo an toàn",
      "phục vụ các hoạt động nghiệp vụ trên mạng của một tổ chức"
    ],
    "correct": [
      2,
      4
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **sử dụng địa chỉ IP private khi kết nối Internet; phục vụ các hoạt động nghiệp vụ trên mạng của một tổ chức**."
  },
  {
    "uid": "Q-287",
    "orig_ids": [
      "#9e9ca2"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "So sánh mô hình Customer Provision VPN và Provider Provision VPN, hãy chọn 2 phương án đúng:",
    "options": [
      "Customer Provision VPN và Provider Provision VPN đều tập trung vào việc cung cấp dịch vụ VPN cho người dùng.",
      "Một mô hình đặc trưng bởi việc khách hàng tự quản lý và duy trì kết nối VPN của mình, trong khi mô hình kia là do nhà cung cấp dịch vụ quản lý.",
      "Customer Provision VPN thường sử dụng giao thức routing riêng, trong khi Provider Provision VPN thường sử dụng giao thức routing chuẩn.",
      "Provider Provision VPN được xem xét là giải pháp linh hoạt hơn, trong khi Customer Provision VPN thường được chọn để tối ưu hóa hiệu suất."
    ],
    "correct": [
      0,
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Customer Provision VPN và Provider Provision VPN đều tập trung vào việc cung cấp dịch vụ VPN cho người dùng.; Một mô hình đặc trưng bởi việc khách hàng tự quản lý và duy trì kết nối VPN của mình, trong khi mô hình kia là do nhà cung cấp dịch vụ quản lý.**."
  },
  {
    "uid": "Q-288",
    "orig_ids": [
      "#8a52c6"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Laptop kết nối WiFi quán cafe, mở web www.hust.edu.vn không được nhưng chạy `ping www.hust.edu.vn` phân giải ra 202.191.57.199 và nhận Reply bình thường. Đưa ra các nhận định đúng:",
    "options": [
      "Kết nối WIFI không thành công",
      "ping vào www.hust.edu.vn thấy thành công, có nghĩa là đường truyền từ máy client đến máy chủ web thông suốt",
      "Đường truyền thông mà truy nhập trang web www.hust.edu.vn không được thì có thể dịch vụ trang web đang không hoạt động",
      "Có thể dịch vụ DNS đang không hoạt động"
    ],
    "correct": [
      1,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **ping vào www.hust.edu.vn thấy thành công, có nghĩa là đường truyền từ máy client đến máy chủ web thông suốt; Đường truyền thông mà truy nhập trang web www.hust.edu.vn không được thì có thể dịch vụ trang web đang không hoạt động**."
  },
  {
    "uid": "Q-289",
    "orig_ids": [
      "#5f39fb"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "Nhân viên công ty X dùng WiFi sân bay (IP 10.1.2.123) kết nối VPN host-to-net về công ty nhận IP 192.168.1.20. Đồng nghiệp cũng VPN về công ty và chat với cô. Trong chương trình chat, đồng nghiệp \"nhìn thấy\" nhân viên đang kết nối tại địa chỉ 10.1.2.123. Đúng hay sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong VPN IP Tunneling: bên trong mạng nội bộ các máy thấy IP private nội bộ của nhau; còn trên đường truyền Internet bên ngoài (hacker nghe lén), chỉ thấy cặp IP public của 2 đầu hầm Gateway (nếu Host-to-Net đi qua thêm Site-to-Site sẽ tạo gói IP lồng 3 lớp). Đáp án: Sai."
  },
  {
    "uid": "Q-290",
    "orig_ids": [
      "#34469b-a"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Hai văn phòng kết nối VPN net-to-net (IP tunneling) qua R1 (public 203.162.0.11, nội bộ có A 192.168.1.20/24, B 192.168.1.25/24) và R2 (public 210.126.15.34, nội bộ có C 10.10.1.25/24, D 10.10.1.20/24). Câu (a): Quy hoạch địa chỉ IP nội bộ của các gateway có thể là:",
    "options": [
      "R1: 10.10.1.1/24, R2: 192.168.1.1/24",
      "R2: 10.10.1.1/24, R1: 192.168.1.1/24",
      "R2: 10.10.0.1/16, R1: 192.168.0.1/16",
      "không cấu hình, để ISP cấp địa chỉ IP động"
    ],
    "correct": [
      1,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong VPN IP Tunneling: bên trong mạng nội bộ các máy thấy IP private nội bộ của nhau; còn trên đường truyền Internet bên ngoài (hacker nghe lén), chỉ thấy cặp IP public của 2 đầu hầm Gateway (nếu Host-to-Net đi qua thêm Site-to-Site sẽ tạo gói IP lồng 3 lớp). Đáp án: R2: 10.10.1.1/24, R1: 192.168.1.1/24; R2: 10.10.0.1/16, R1: 192.168.0.1/16."
  },
  {
    "uid": "Q-291",
    "orig_ids": [
      "#34469b-b"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Trong mô hình VPN net-to-net (A 192.168.1.20 -- R1 203.162.0.11 -- Internet -- R2 210.126.15.34 -- C 10.10.1.25), câu (b): Địa chỉ IP của gói tin khi trạm A nhận dữ liệu từ trạm C qua VPN là:",
    "options": [
      "nguồn: 192.168.1.20, đích: 10.10.1.25",
      "nguồn: 10.10.1.25, đích: 192.168.1.20",
      "nguồn: 210.126.15.34, đích: 203.162.0.11",
      "nguồn: 203.162.0.11, đích: 210.126.15.34"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong VPN IP Tunneling: bên trong mạng nội bộ các máy thấy IP private nội bộ của nhau; còn trên đường truyền Internet bên ngoài (hacker nghe lén), chỉ thấy cặp IP public của 2 đầu hầm Gateway (nếu Host-to-Net đi qua thêm Site-to-Site sẽ tạo gói IP lồng 3 lớp). Đáp án: nguồn: 10.10.1.25, đích: 192.168.1.20."
  },
  {
    "uid": "Q-292",
    "orig_ids": [
      "#34469b-c"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Trong mô hình VPN net-to-net (A 192.168.1.20 -- R1 203.162.0.11 -- Internet -- R2 210.126.15.34 -- C 10.10.1.25), câu (c): Hacker ngồi ngoài office nghe lén dữ liệu A đang gửi cho C sẽ thấy địa chỉ IP của gói tin là:",
    "options": [
      "nguồn: 192.168.1.20, đích: 10.10.1.25",
      "nguồn: 10.10.1.25, đích: 192.168.1.20",
      "nguồn: 210.126.15.34, đích: 203.162.0.11",
      "nguồn: 203.162.0.11, đích: 210.126.15.34"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong VPN IP Tunneling: bên trong mạng nội bộ các máy thấy IP private nội bộ của nhau; còn trên đường truyền Internet bên ngoài (hacker nghe lén), chỉ thấy cặp IP public của 2 đầu hầm Gateway (nếu Host-to-Net đi qua thêm Site-to-Site sẽ tạo gói IP lồng 3 lớp). Đáp án: nguồn: 203.162.0.11, đích: 210.126.15.34."
  },
  {
    "uid": "Q-293",
    "orig_ids": [
      "#34469b-e"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "A và B chia sẻ một số thư mục và máy in trong mạng nội bộ của office #1 (dựa trên broadcast LAN). Máy C và D ở office #2 có thể truy nhập đến các tài nguyên này thông qua VPN IP-in-IP layer 3 giữa 2 office hay không?",
    "options": [
      "Có thể",
      "Không thể"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong VPN IP Tunneling: bên trong mạng nội bộ các máy thấy IP private nội bộ của nhau; còn trên đường truyền Internet bên ngoài (hacker nghe lén), chỉ thấy cặp IP public của 2 đầu hầm Gateway (nếu Host-to-Net đi qua thêm Site-to-Site sẽ tạo gói IP lồng 3 lớp). Đáp án: Không thể."
  },
  {
    "uid": "Q-294",
    "orig_ids": [
      "#5c6cbe-c"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Trong sơ đồ NAT nhiều tầng (A 192.168.1.20 ping 8.8.8.8), gói tin ICMP Echo Request được gửi từ máy A có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 10.0.0.15, đích: 8.8.8.8)",
      "(nguồn: 192.168.1.20, đích: 8.8.8.8)",
      "(nguồn: 192.168.1.20, đích: 10.0.0.15)",
      "(nguồn: 192.168.1.20, đích: 192.168.1.15)"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Theo cơ chế NAT nhiều tầng (A → R1 → Host → Gateway → Google): Ở chiều đi, mỗi thiết bị NAT thay IP nguồn bằng IP mặt ngoài của nó (đích luôn là 8.8.8.8). Ở chiều về, mỗi thiết bị NAT tra bảng ánh xạ và đổi ngược IP đích về IP nội bộ tương ứng. Đáp án: (nguồn: 192.168.1.20, đích: 8.8.8.8)."
  },
  {
    "uid": "Q-295",
    "orig_ids": [
      "#5c6cbe-e"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Trong sơ đồ NAT nhiều tầng trên, gói tin ICMP Echo Request khi đi ra khỏi R1 có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 203.162.15.38, đích: 8.8.8.8)",
      "(nguồn: 192.168.1.15, đích: 8.8.8.8)",
      "(nguồn: 10.0.0.15, đích: 8.8.8.8)",
      "(nguồn: 192.168.1.20, đích: 8.8.8.8)"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Theo cơ chế NAT nhiều tầng (A → R1 → Host → Gateway → Google): Ở chiều đi, mỗi thiết bị NAT thay IP nguồn bằng IP mặt ngoài của nó (đích luôn là 8.8.8.8). Ở chiều về, mỗi thiết bị NAT tra bảng ánh xạ và đổi ngược IP đích về IP nội bộ tương ứng. Đáp án: (nguồn: 10.0.0.15, đích: 8.8.8.8)."
  },
  {
    "uid": "Q-296",
    "orig_ids": [
      "#5c6cbe-f"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Trong sơ đồ NAT nhiều tầng trên, gói tin ICMP Echo Reply gửi từ Google khi đi đến Internet gateway có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 8.8.8.8, đích: 203.162.15.38)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.15)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.20)",
      "(nguồn: 8.8.8.8, đích: 10.0.0.15)"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Theo cơ chế NAT nhiều tầng (A → R1 → Host → Gateway → Google): Ở chiều đi, mỗi thiết bị NAT thay IP nguồn bằng IP mặt ngoài của nó (đích luôn là 8.8.8.8). Ở chiều về, mỗi thiết bị NAT tra bảng ánh xạ và đổi ngược IP đích về IP nội bộ tương ứng. Đáp án: (nguồn: 8.8.8.8, đích: 203.162.15.38)."
  },
  {
    "uid": "Q-297",
    "orig_ids": [
      "#5c6cbe-g"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Trong sơ đồ NAT nhiều tầng trên, gói tin ICMP Echo Reply gửi từ Google khi đi đến máy R1 có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 8.8.8.8, đích: 192.168.1.20)",
      "(nguồn: 8.8.8.8, đích: 203.162.15.38)",
      "(nguồn: 8.8.8.8, đích: 10.0.0.15)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.15)"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Theo cơ chế NAT nhiều tầng (A → R1 → Host → Gateway → Google): Ở chiều đi, mỗi thiết bị NAT thay IP nguồn bằng IP mặt ngoài của nó (đích luôn là 8.8.8.8). Ở chiều về, mỗi thiết bị NAT tra bảng ánh xạ và đổi ngược IP đích về IP nội bộ tương ứng. Đáp án: (nguồn: 8.8.8.8, đích: 10.0.0.15)."
  },
  {
    "uid": "Q-298",
    "orig_ids": [
      "#5c6cbe-h"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Trong sơ đồ NAT nhiều tầng trên, gói tin ICMP Echo Reply gửi từ Google khi đi đến máy A có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 8.8.8.8, đích: 10.0.0.15)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.20)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.15)",
      "(nguồn: 8.8.8.8, đích: 203.162.15.38)"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Theo cơ chế NAT nhiều tầng (A → R1 → Host → Gateway → Google): Ở chiều đi, mỗi thiết bị NAT thay IP nguồn bằng IP mặt ngoài của nó (đích luôn là 8.8.8.8). Ở chiều về, mỗi thiết bị NAT tra bảng ánh xạ và đổi ngược IP đích về IP nội bộ tương ứng. Đáp án: (nguồn: 8.8.8.8, đích: 192.168.1.20)."
  },
  {
    "uid": "Q-299",
    "orig_ids": [
      "#1e4398-b"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Trong hệ thống NAT nhiều tầng (A, B -- R1 -- Host -- gateway Internet -- Google), chức năng NAT đang được vận hành trên các máy nào trong hệ thống?",
    "options": [
      "A và B",
      "R1",
      "Host",
      "gateway Internet",
      "Google server"
    ],
    "correct": [
      1,
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **R1; Host; gateway Internet**."
  },
  {
    "uid": "Q-300",
    "orig_ids": [
      "#1e4398-c"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Trong hệ thống NAT nhiều tầng trên, A (192.168.1.20), B (192.168.1.25) và Host (192.168.1.15) có IP cùng dải net id 192.168.1.0/24. Khi máy A gửi gói tin broadcast đến địa chỉ 192.168.1.255 thì các máy nào nhận được?",
    "options": [
      "B",
      "R1",
      "Host",
      "gateway Internet",
      "Google server"
    ],
    "correct": [
      0,
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **B; R1**."
  },
  {
    "uid": "Q-301",
    "orig_ids": [
      "#1e4398-d"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Trong hệ thống NAT nhiều tầng trên, gói tin ICMP Echo Reply từ Google về đến máy R1 có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 8.8.8.8, đích: 192.168.1.20)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.15)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.25)",
      "(nguồn: 8.8.8.8, đích: 10.0.0.15)"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Theo cơ chế NAT nhiều tầng (A → R1 → Host → Gateway → Google): Ở chiều đi, mỗi thiết bị NAT thay IP nguồn bằng IP mặt ngoài của nó (đích luôn là 8.8.8.8). Ở chiều về, mỗi thiết bị NAT tra bảng ánh xạ và đổi ngược IP đích về IP nội bộ tương ứng. Đáp án: (nguồn: 8.8.8.8, đích: 10.0.0.15)."
  },
  {
    "uid": "Q-302",
    "orig_ids": [
      "#1e4398-e"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Trong hệ thống NAT nhiều tầng trên, gói tin ICMP Echo Reply từ Google về đến máy Host có địa chỉ nguồn và đích là:",
    "options": [
      "(nguồn: 8.8.8.8, đích: 192.168.1.15)",
      "(nguồn: 8.8.8.8, đích: 10.0.0.15)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.25)",
      "(nguồn: 8.8.8.8, đích: 192.168.1.20)"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Theo cơ chế NAT nhiều tầng (A → R1 → Host → Gateway → Google): Ở chiều đi, mỗi thiết bị NAT thay IP nguồn bằng IP mặt ngoài của nó (đích luôn là 8.8.8.8). Ở chiều về, mỗi thiết bị NAT tra bảng ánh xạ và đổi ngược IP đích về IP nội bộ tương ứng. Đáp án: (nguồn: 8.8.8.8, đích: 192.168.1.15)."
  },
  {
    "uid": "Q-303",
    "orig_ids": [
      "mooc_p079_q1"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "Mạng riêng (private network) chỉ có thể sử dụng private IP để cấu hình cho các máy trong mạng. Đúng hay sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Sai**."
  },
  {
    "uid": "Q-304",
    "orig_ids": [
      "mooc_p079_q2a"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Chọn và điền vào chỗ trống từ thích hợp: Kết nối giữa mạng private với public luôn bằng một thiết bị router, và nó được gọi là ___",
    "options": [
      "VPN",
      "NAT",
      "DMZ",
      "Firewall",
      "Gateway"
    ],
    "correct": [
      4
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Gateway**."
  },
  {
    "uid": "Q-305",
    "orig_ids": [
      "mooc_p079_q2b"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Chọn và điền vào chỗ trống từ thích hợp: Để bảo vệ tài nguyên mạng private khỏi truy nhập từ public Internet, giải pháp thông thường là bổ sung cơ chế đặc biệt tại gateway để lọc (filter) các gói tin đi vào và đi ra mạng private. Cơ chế này gọi là ___",
    "options": [
      "VPN",
      "NAT",
      "DMZ",
      "Firewall",
      "Gateway"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Firewall**."
  },
  {
    "uid": "Q-306",
    "orig_ids": [
      "mooc_p079_q2c"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Chọn và điền vào chỗ trống từ thích hợp: Khu vực đặc biệt trong mạng private mà cần phải cho phép truy nhập có kiểm soát từ public Internet gọi là khu vực ___",
    "options": [
      "VPN",
      "NAT",
      "DMZ",
      "Firewall",
      "Gateway"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **DMZ**."
  },
  {
    "uid": "Q-307",
    "orig_ids": [
      "mooc_p080_q2d"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Chọn và điền vào chỗ trống từ thích hợp: Các trạm trong private network sử dụng địa chỉ IP riêng nên khi kết nối public Internet cần cơ chế hỗ trợ trên Gateway gọi là ___",
    "options": [
      "VPN",
      "NAT",
      "DMZ",
      "Firewall",
      "Gateway"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **NAT**."
  },
  {
    "uid": "Q-308",
    "orig_ids": [
      "mooc_p080_q2e"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Chọn và điền vào chỗ trống từ thích hợp: Các mạng private xa nhau sử dụng mạng public Internet để chia sẻ tài nguyên với nhau một cách an toàn, tạo nên một mạng private to hơn gọi là ___",
    "options": [
      "VPN",
      "NAT",
      "DMZ",
      "Firewall",
      "Gateway"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **VPN**."
  },
  {
    "uid": "Q-309",
    "orig_ids": [
      "mooc_p082_q1"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Trong DHCP, những thông số nào có thể được server cấp phát cho client?",
    "options": [
      "Default Gateway",
      "DNS Server",
      "MAC Address mới",
      "Địa chỉ IP và subnet Mask"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Default Gateway; DNS Server; Địa chỉ IP và subnet Mask**."
  },
  {
    "uid": "Q-310",
    "orig_ids": [
      "mooc_p082_q2"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Trong hình thức tấn công giả mạo DHCP server (gọi là Rogue DHCP), kẻ tấn công khai thác điểm yếu nào của DHCP client?",
    "options": [
      "Client luôn chọn DHCP server trả lời đầu tiên",
      "Client bỏ qua tất cả DHCP Offer trừ server với MAC đã biết",
      "Client không kiểm tra tính hợp lệ của gateway",
      "Client từ chối lease có thời hạn > 12h"
    ],
    "correct": [
      0,
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Giao thức DHCP chuẩn hoạt động theo cơ chế broadcast không có xác thực máy chủ, do đó bản thân DHCP không có cơ chế chống Fake/Rogue DHCP (trong thực tế phải dùng DHCP Snooping trên Switch)."
  },
  {
    "uid": "Q-311",
    "orig_ids": [
      "mooc_p084_q1"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Trong mạng có nhiều router đóng vai trò là gateway, ICMP Redirect giúp gì cho host?",
    "options": [
      "Tự động cập nhật bảng định tuyến",
      "Chuyển từ IPv4 sang IPv6",
      "Thay đổi qui hoạch và cấu hình gateway của mạng",
      "Tăng tốc ARP resolution"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-312",
    "orig_ids": [
      "mooc_p086_q1"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Hãy chọn các nhận định đúng về private IP",
    "options": [
      "Các thiết bị (router, switch, server, v.v..) không phân biệt xử lý public IP với private IP.",
      "Private IP là một số vùng địa chỉ IP mà được xử lý đặc biệt về mặt cấp phát địa chỉ. Nó hoàn toàn chỉ là vấn đề quản lý không gian địa chỉ, không liên quan đến các vấn đề kỹ thuật mạng.",
      "Các mạng private khác nhau có thể sử dụng cùng một không gian địa chỉ IP private. Có nghĩa là 2 trạm làm việc ở 2 mạng private đều có cùng địa chỉ 192.168.1.1 mà chúng vẫn có thể kết nối với nhau để trao đổi thông tin.",
      "Theo quy định của IETF (RFC1918, RFC6598), địa chỉ IP private không được phép xuất hiện hoặc được định tuyến trên Internet backbone."
    ],
    "correct": [
      0,
      1,
      2,
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Các thiết bị (router, switch, server, v.v..) không phân biệt xử lý public IP với private IP.; Private IP là một số vùng địa chỉ IP mà được xử lý đặc biệt về mặt cấp phát địa chỉ. Nó hoàn toàn chỉ là vấn đề quản lý không gian địa chỉ, không liên quan đến các vấn đề kỹ thuật mạng.; Các mạng private khác nhau có thể sử dụng cùng một không gian địa chỉ IP private. Có nghĩa là 2 trạm làm việc ở 2 mạng private đều có cùng địa chỉ 192.168.1.1 mà chúng vẫn có thể kết nối với nhau để trao đổi thông tin.; Theo quy định của IETF (RFC1918, RFC6598), địa chỉ IP private không được phép xuất hiện hoặc được định tuyến trên Internet backbone.**."
  },
  {
    "uid": "Q-313",
    "orig_ids": [
      "mooc_p088_q1"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Hãy chọn các nhận định đúng về NAT (Network Address Translation)",
    "options": [
      "Cơ chế NAT dùng để giải quyết bài toán khi một trạm ở mạng private, sử dụng địa chỉ IP private, chủ động kết nối với một trạm ở public Internet.",
      "Khi gửi gói tin IP từ một trạm ở mạng private đến một trạm ở public Internet, do việc chuyển tiếp gói tin IP chỉ dựa vào địa chỉ IP của trạm nhận, nên gói tin từ trạm private (sử dụng IP private) có thể đi đến trạm nhận ở vùng public Internet.",
      "Ở chiều quay về, gói tin trả lời từ trạm public Internet không thể đi đến trạm private do địa chỉ IP của trạm nhận lúc này là private IP (các router trên Internet backbone không được cấu hình để chuyển tiếp các gói tin theo địa chỉ IP private)",
      "NAT xử lý thay đổi địa chỉ IP nguồn của gói tin khi nó được gửi từ private ra public, giúp cho gói tin trả lời sẽ quay về được đến Gateway nằm giữa private và public"
    ],
    "correct": [
      0,
      1,
      2,
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Cơ chế NAT dùng để giải quyết bài toán khi một trạm ở mạng private, sử dụng địa chỉ IP private, chủ động kết nối với một trạm ở public Internet.; Khi gửi gói tin IP từ một trạm ở mạng private đến một trạm ở public Internet, do việc chuyển tiếp gói tin IP chỉ dựa vào địa chỉ IP của trạm nhận, nên gói tin từ trạm private (sử dụng IP private) có thể đi đến trạm nhận ở vùng public Internet.; Ở chiều quay về, gói tin trả lời từ trạm public Internet không thể đi đến trạm private do địa chỉ IP của trạm nhận lúc này là private IP (các router trên Internet backbone không được cấu hình để chuyển tiếp các gói tin theo địa chỉ IP private); NAT xử lý thay đổi địa chỉ IP nguồn của gói tin khi nó được gửi từ private ra public, giúp cho gói tin trả lời sẽ quay về được đến Gateway nằm giữa private và public**."
  },
  {
    "uid": "Q-314",
    "orig_ids": [
      "mooc_p088_q2"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Trong NAPT, tại sao router (gateway) có thể cho phép nhiều thiết bị nội bộ cùng chia sẻ một địa chỉ IP public?",
    "options": [
      "Vì sử dụng MAC address để phân biệt",
      "Vì IP công cộng không giới hạn số kết nối",
      "Vì sử dụng số Port nguồn để ánh xạ từng phiên",
      "Vì sử dụng TTL khác nhau"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Vì sử dụng số Port nguồn để ánh xạ từng phiên**."
  },
  {
    "uid": "Q-315",
    "orig_ids": [
      "mooc_p088_q3"
    ],
    "chapter": 4,
    "type": "multi",
    "question": "Với cơ chế thay đổi các thông tin địa chỉ IP và Port trong gói tin IP, cơ chế NAT và NAPT tạo ra một số những vấn đề gì cho các ứng dụng khi kết nối trên mạng Internet? (hãy chọn các nhận định đúng)",
    "options": [
      "Giới hạn về số lượng Port. NAPT sử dụng port nguồn để phân biệt các kết nối. Gateway chỉ có khoảng 64.000 port có thể sử dụng, dẫn đến số kết nối tối đa từ private ra public bị giới hạn. Đặc biệt ảnh hưởng đối với các mạng private lớn hoặc khi có NAT chồng NAT.",
      "Vấn đề với các giao thức nhúng thông tin IP/Port. Một số giao thức trao đổi địa chỉ IP trong phần payload của gói tin tầng ứng dụng, ví dụ SIP (Session Initiation Protocol), FTP (Active Mode) hay Một số VPN. Gateway NAT không sửa được địa chỉ trong payload dẫn đến gây lỗi kết nối tầng ứng dụng.",
      "Vấn đề với IP Reputation / GeoIP. Do toàn bộ mạng private chia sẻ 1 IP public dẫn đến nếu một người vi phạm (spam, quét cổng) thì IP public sẽ bị đưa vào blacklisted, dẫn đến tất cả người dùng trong private network bị ảnh hưởng.",
      "NAT gây khó khăn cho an ninh mạng. Logs khó phân tích vì nhiều người dùng dùng chung 1 IP. Khó truy tìm nguồn gốc tấn công. Các hệ thống IDS/IPS khó theo dõi vì không thấy IP thật của client."
    ],
    "correct": [
      0,
      1,
      2,
      3
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Giới hạn về số lượng Port. NAPT sử dụng port nguồn để phân biệt các kết nối. Gateway chỉ có khoảng 64.000 port có thể sử dụng, dẫn đến số kết nối tối đa từ private ra public bị giới hạn. Đặc biệt ảnh hưởng đối với các mạng private lớn hoặc khi có NAT chồng NAT.; Vấn đề với các giao thức nhúng thông tin IP/Port. Một số giao thức trao đổi địa chỉ IP trong phần payload của gói tin tầng ứng dụng, ví dụ SIP (Session Initiation Protocol), FTP (Active Mode) hay Một số VPN. Gateway NAT không sửa được địa chỉ trong payload dẫn đến gây lỗi kết nối tầng ứng dụng.; Vấn đề với IP Reputation / GeoIP. Do toàn bộ mạng private chia sẻ 1 IP public dẫn đến nếu một người vi phạm (spam, quét cổng) thì IP public sẽ bị đưa vào blacklisted, dẫn đến tất cả người dùng trong private network bị ảnh hưởng.; NAT gây khó khăn cho an ninh mạng. Logs khó phân tích vì nhiều người dùng dùng chung 1 IP. Khó truy tìm nguồn gốc tấn công. Các hệ thống IDS/IPS khó theo dõi vì không thấy IP thật của client.**."
  },
  {
    "uid": "Q-316",
    "orig_ids": [
      "mooc_p091_q1"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Khi VPN Host-to-Net được bật, máy client sẽ được cấp thêm thông tin nào từ VPN server?",
    "options": [
      "Virtual IP thuộc mạng nội bộ",
      "VLAN ID",
      "MAC address mới",
      "Public IP của nhà mạng"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Virtual IP thuộc mạng nội bộ**."
  },
  {
    "uid": "Q-317",
    "orig_ids": [
      "mooc_p091_q2"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Trong net-to-net VPN, thiết bị chịu trách nhiệm tạo đường hầm IP (tunnel) là gì?",
    "options": [
      "Switch Layer 3 trong các private network",
      "Load Balancer chung cho 2 private network",
      "Gateway tại hai đầu site (các private network)",
      "Laptop người dùng"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 4 (Mạng riêng, DHCP, NAT & VPN): Đáp án chính xác là **Gateway tại hai đầu site (các private network)**."
  },
  {
    "uid": "Q-318",
    "orig_ids": [
      "hw1_4_p118_c18b"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "Trong sơ đồ ICMP Redirect (Host 10.0.0.100/24 ping 203.162.0.11 qua G1 10.0.0.1 -> G2 10.0.0.2 -> Network X; bước 1: DATA từ Host đến G1). Nhận định sau Đúng hay Sai: Gói tin số 1 trong hình vẽ là ICMP Echo Request có địa chỉ nguồn là 10.0.0.100 và đích là 203.162.0.11.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-319",
    "orig_ids": [
      "hw1_4_p118_c18c"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "Trong sơ đồ ICMP Redirect (bước 1: DATA Host->G1; bước 4: DATA G1->G2). Nhận định sau Đúng hay Sai: Các địa chỉ IP và dữ liệu trong gói tin số 4 và gói tin số 1 là giống nhau.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-320",
    "orig_ids": [
      "hw1_4_p118_c18d"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "Trong sơ đồ ICMP Redirect (chỉ vẽ 1: DATA Host->G1, 2: G1 tra bảng route, 3: ICMP Redirect G1->Host, 4: DATA G1->G2). Nhận định sau Đúng hay Sai: Gói tin ICMP Echo Reply không được thể hiện trên hình vẽ.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-321",
    "orig_ids": [
      "hw1_4_p118_c18e"
    ],
    "chapter": 4,
    "type": "boolean",
    "question": "Trong sơ đồ ICMP Redirect (Host 10.0.0.100/24 gửi tới Network X qua G1 10.0.0.1 rồi vòng sang G2 10.0.0.2). Nhận định sau Đúng hay Sai: ICMP Redirect thông báo đang có hiện tượng routing đi vòng. Để loại bỏ tình huống này, cần thêm một gateway nữa vào routing table của máy Host.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Khi Gateway G1 nhận gói từ Host nhưng thấy next-hop tối ưu (G2) nằm trên CÙNG mạng LAN với Host, G1 vẫn chuyển tiếp gói IP sang G2 (giữ nguyên IP nguồn/đích & dữ liệu), đồng thời gửi ICMP Redirect báo New nexthop = IP của G2 (10.0.0.2) về Host."
  },
  {
    "uid": "Q-322",
    "orig_ids": [
      "hw6_1_p161_c73"
    ],
    "chapter": 4,
    "type": "single",
    "question": "Trong mô hình VPN sử dụng giải pháp đường hầm IP-in-IP, các biện pháp bảo mật thông tin nào được triển khai để đảm bảo an toàn cho dữ liệu khi đi qua kết nối đường hầm trên mạng Internet?",
    "options": [
      "VPN IP-in-IP có thể sử dụng mô hình chứng thực hai yếu tố để tăng cường lớp bảo mật.",
      "IP-in-IP trong VPN thường kết hợp mã hóa SSL/TLS và giao thức HMAC để đảm bảo tính toàn vẹn và xác thực của dữ liệu.",
      "Việc sử dụng IP-in-IP trong VPN tự nó đã đảm bảo an toàn cho dữ liệu mà không cần các biện pháp bổ sung.",
      "Phương pháp chính để bảo vệ an toàn dữ liệu là sử dụng mã hóa end-to-end, với các thuật toán phức tạp như AES trong quá trình truyền dữ liệu qua tunnel."
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong VPN IP Tunneling: bên trong mạng nội bộ các máy thấy IP private nội bộ của nhau; còn trên đường truyền Internet bên ngoài (hacker nghe lén), chỉ thấy cặp IP public của 2 đầu hầm Gateway (nếu Host-to-Net đi qua thêm Site-to-Site sẽ tạo gói IP lồng 3 lớp). Đáp án: IP-in-IP trong VPN thường kết hợp mã hóa SSL/TLS và giao thức HMAC để đảm bảo tính toàn vẹn và xác thực của dữ liệu.."
  },
  {
    "uid": "Q-323",
    "orig_ids": [
      "#37364c",
      "#7364c6",
      "#b16211",
      "hw7_1_p171_c85"
    ],
    "chapter": 5,
    "type": "multi",
    "question": "Để cấm các máy trạm trong private network sử dụng DNS trên public (như là 8.8.8.8) mà phải dùng DNS server nội bộ thì sử dụng phương pháp nào?",
    "options": [
      "DHCP thiết lập tự động DNS server",
      "Firewall cấm cổng outbound 53 cho vùng các máy trạm",
      "Firewall cấm cổng inbound 53 tới vùng các máy trạm",
      "Xử lý cấu hình liên quan DNS tại các switch vùng máy trạm"
    ],
    "correct": [
      1,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 5 (Dịch vụ IP cơ bản, Firewall & IDS/IPS): Đáp án chính xác là **Firewall cấm cổng outbound 53 cho vùng các máy trạm; Xử lý cấu hình liên quan DNS tại các switch vùng máy trạm**."
  },
  {
    "uid": "Q-324",
    "orig_ids": [
      "#48abab",
      "#e8248a",
      "hw7_1_p171_c86"
    ],
    "chapter": 5,
    "type": "single",
    "question": "Kiển bản ghi nào gắn với chức năng Reverse DNS?",
    "options": [
      "SRV record",
      "SPF record",
      "AAAA record",
      "PTR record",
      "TXT record"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Bản ghi PTR (Pointer Record) dùng cho Reverse DNS — ánh xạ ngược từ địa chỉ IP sang tên miền."
  },
  {
    "uid": "Q-325",
    "orig_ids": [
      "#93af67",
      "#abaca9",
      "#af6781",
      "hw7_1_p171_c87"
    ],
    "chapter": 5,
    "type": "single",
    "question": "Đâu là từ khóa để khai báo domain alias trong dịch vụ DNS?",
    "options": [
      "NS",
      "MX",
      "PTR",
      "CNAME"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Bản ghi CNAME (Canonical Name) dùng để khai báo tên miền bí danh (alias) trỏ sang một tên miền chính khác."
  },
  {
    "uid": "Q-326",
    "orig_ids": [
      "#26e308",
      "#8a03e2",
      "#c26e30",
      "hw7_1_p171_c88"
    ],
    "chapter": 5,
    "type": "boolean",
    "question": "Một email đính kèm tập tin chứa mã độc được gửi đến cho bạn. Nếu bạn đọc email mà chưa mở tập tin đính kèm thì máy tính của bạn còn an toàn không?",
    "options": [
      "An toàn",
      "Không an toàn"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 5 (Dịch vụ IP cơ bản, Firewall & IDS/IPS): Đáp án chính xác là **An toàn**."
  },
  {
    "uid": "Q-327",
    "orig_ids": [
      "#7f800e",
      "#80fb7f",
      "#b7f800",
      "hw7_1_p171_c89"
    ],
    "chapter": 5,
    "type": "single",
    "question": "Đâu là bản ghi cần được đăng ký tại TLD name server?",
    "options": [
      "SRV records",
      "A records",
      "SOA records",
      "NS records",
      "CNAME records"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 5 (Dịch vụ IP cơ bản, Firewall & IDS/IPS): Đáp án chính xác là **NS records**."
  },
  {
    "uid": "Q-328",
    "orig_ids": [
      "#20519c",
      "#732542",
      "#9c932c",
      "hw7_1_p171_c90"
    ],
    "chapter": 5,
    "type": "boolean",
    "question": "Có thể dùng Gmail để gửi và nhận các email khác với domain @gmail.com (ví dụ user@soict.hust.edu.vn).\nĐể làm được điều này, Google Gmail được ủy quyền quản trị domain của người dùng. Đúng hay sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Sai! Tổ chức vẫn tự giữ quyền quản trị tên miền của mình trên DNS, chỉ cần trỏ bản ghi MX (Mail Exchange) về máy chủ mail của Google là dùng được Gmail với tên miền riêng."
  },
  {
    "uid": "Q-329",
    "orig_ids": [
      "#b96262",
      "#d31fae",
      "hw7_1_p171_c91"
    ],
    "chapter": 5,
    "type": "multi",
    "question": "Chọn các nhận định đúng sau đây về các giao thức email",
    "options": [
      "SMTP, POP3, IMAP, MIME là các giao thức liên quan đến dịch vụ email",
      "POP3 và IMAP là 2 giao thức liên lạc giữa email client và email server",
      "POP3 dùng để gửi email, IMAP dùng để nhận email",
      "SMTP dùng để vừa nhận mail và gửi mail giữa các server"
    ],
    "correct": [
      1,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 5 (Dịch vụ IP cơ bản, Firewall & IDS/IPS): Đáp án chính xác là **POP3 và IMAP là 2 giao thức liên lạc giữa email client và email server; SMTP dùng để vừa nhận mail và gửi mail giữa các server**."
  },
  {
    "uid": "Q-330",
    "orig_ids": [
      "#362613",
      "#568813",
      "#a06cb8",
      "hw7_1_p172_c92"
    ],
    "chapter": 5,
    "type": "single",
    "question": "Bản ghi nào trong DNS chứa thông tin ánh xạ từ domain sang địa chỉ IP?",
    "options": [
      "A record",
      "HTTP Redirection record",
      "SPF record",
      "MX record",
      "NS record"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 5 (Dịch vụ IP cơ bản, Firewall & IDS/IPS): Đáp án chính xác là **A record**."
  },
  {
    "uid": "Q-331",
    "orig_ids": [
      "#664ca4",
      "#ca4f9d",
      "#d6d82c",
      "hw7_1_p172_c93"
    ],
    "chapter": 5,
    "type": "multi",
    "question": "Chọn các nhận định đúng sau đây về dịch vụ email?",
    "options": [
      "Giống như trong dịch vụ bưu chính, dịch vụ Email được thiết kế để server người gửi chuyển tiếp email qua nhiều server trung gian, dựa theo tên miềm của email người nhận, cho đến khi email được chuyển đến server người nhận",
      "Các máy chủ chuyển tiếp email bằng sử dụng giao thức SMTP",
      "Một cách mặc định, máy chủ email chỉ nhận chuyển tiếp email từ các người dùng địa phương, không nhận chuyển tiếp email từ người dùng lạ",
      "Giống như trong dịch vụ bưu chính, email không được tự động chuyển ngay đến người nhận mà dừng tại máy chủ email địa phương của người nhận (như là bưu cục địa phương). Người nhận phải chủ động kết nối đến máy chủ email địa phương này để lấy email về đọc"
    ],
    "correct": [
      1,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 5 (Dịch vụ IP cơ bản, Firewall & IDS/IPS): Đáp án chính xác là **Các máy chủ chuyển tiếp email bằng sử dụng giao thức SMTP; Giống như trong dịch vụ bưu chính, email không được tự động chuyển ngay đến người nhận mà dừng tại máy chủ email địa phương của người nhận (như là bưu cục địa phương). Người nhận phải chủ động kết nối đến máy chủ email địa phương này để lấy email về đọc**."
  },
  {
    "uid": "Q-332",
    "orig_ids": [
      "#19d76b",
      "#9d76b7",
      "#b69119",
      "hw7_1_p172_c94"
    ],
    "chapter": 5,
    "type": "multi",
    "question": "Tại sao user không truy nhập được đến dịch vụ FTP trên Internet thông qua NAT Gateway?",
    "options": [
      "Do FTP hoạt động theo cơ chế không xác định cổng",
      "Do FTP sử dụng 2 cổng riêng rẽ cho 2 kết nối: control và data",
      "Do chế độ Active, server chủ động thiết lập kết nối data với client mà client lại nằm trong private network",
      "Do chế độ Pasive, client nhận được địa chỉ IP của server thông qua gói tin FTP tầng ứng dụng"
    ],
    "correct": [
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "FTP tách 2 kênh Control (21) và Data (20) và nhúng IP/Port vào payload ứng dụng. Ở Active mode, Server chủ động kết nối ngược vào Client sau NAT nên bị chặn; ở Passive mode, Client nhận IP server qua payload tầng ứng dụng (nếu server cũng sau NAT sẽ lỗi IP private)."
  },
  {
    "uid": "Q-333",
    "orig_ids": [
      "#1d53e9",
      "#26d1d5",
      "#e9a795",
      "hw7_1_p172_c95"
    ],
    "chapter": 5,
    "type": "single",
    "question": "Đâu là thông tin được định nghĩa trong SOA (Start of Authority) để báo cho secondary DNS thời điểm cần kết nối và cập nhật dữ liệu từ primary DNS?",
    "options": [
      "Expiry",
      "Refresh",
      "Retry",
      "Serial"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong bản ghi SOA: Refresh quy định chu kỳ để Secondary DNS kết nối kiểm tra/cập nhật zone từ Primary DNS; Retry là thời gian thử lại nếu lỗi; Expiry là thời hạn hết hiệu lực dữ liệu cũ; Serial là số phiên bản zone."
  },
  {
    "uid": "Q-334",
    "orig_ids": [
      "#3bb048",
      "#55b3bb",
      "hw7_1_p172_c96"
    ],
    "chapter": 5,
    "type": "boolean",
    "question": "Trong dịch vụ FTP, chế độ Active được áp dụng cho trường hợp client nằm trên Internet public, còn chế độ Pasive được áp dụng cho trường hợp client nằm trong private network. Đúng hay sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 5 (Dịch vụ IP cơ bản, Firewall & IDS/IPS): Đáp án chính xác là **Đúng**."
  },
  {
    "uid": "Q-335",
    "orig_ids": [
      "#47855b",
      "#7855b2",
      "#855b27",
      "hw7_1_p173_c97"
    ],
    "chapter": 5,
    "type": "single",
    "question": "Bản ghi nào trong hệ thống DNS xác định máy chủ dịch vụ Mail?",
    "options": [
      "NS",
      "PTR",
      "MX",
      "CNAME"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 5 (Dịch vụ IP cơ bản, Firewall & IDS/IPS): Đáp án chính xác là **MX**."
  },
  {
    "uid": "Q-336",
    "orig_ids": [
      "#584902",
      "#84902a",
      "#a314b5",
      "hw7_1_p173_c98"
    ],
    "chapter": 5,
    "type": "boolean",
    "question": "Biết rằng dịch vụ email hoạt động ở cổng 25. Để chặn sử dụng Gmail, firewall cần chặn cổng 25. Đúng hay sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Sai! Cổng 25 dùng cho giao thức SMTP chuyển thư giữa các Mail Server. Người dùng truy cập Gmail qua trình duyệt web (HTTP/HTTPS cổng 80/443) hoặc ứng dụng mail (IMAPS 993 / SMTPS 465, 587), nên chặn cổng 25 không chặn được Gmail."
  },
  {
    "uid": "Q-337",
    "orig_ids": [
      "#42e533",
      "#b3b242",
      "hw7_2_p177_c103"
    ],
    "chapter": 5,
    "type": "single",
    "question": "Một firewall hoạt động ở tầng network còn được gọi là?",
    "options": [
      "Stateful Filters",
      "Packet Filters",
      "personal firewall",
      "Area Filters"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 5 (Dịch vụ IP cơ bản, Firewall & IDS/IPS): Đáp án chính xác là **Packet Filters**."
  },
  {
    "uid": "Q-338",
    "orig_ids": [
      "#216683",
      "#668363",
      "hw7_2_p176_c102"
    ],
    "chapter": 5,
    "type": "boolean",
    "question": "Một gateway ở tầng ứng dụng (Application-level gateway) được coi là một proxy firewall. Đúng hay sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 5 (Dịch vụ IP cơ bản, Firewall & IDS/IPS): Đáp án chính xác là **Đúng**."
  },
  {
    "uid": "Q-339",
    "orig_ids": [
      "#c1ecd6",
      "#cd60d9",
      "hw7_2_p177_c105"
    ],
    "chapter": 5,
    "type": "single",
    "question": "....... là một vùng trung lập trên hệ thống mạng, nằm giữa vùng tin cậy và vùng không tin cậy. Hãy điền từ thích hợp vào chỗ trống.",
    "options": [
      "Domain",
      "Gateway",
      "Firewall",
      "DMZ"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 5 (Dịch vụ IP cơ bản, Firewall & IDS/IPS): Đáp án chính xác là **DMZ**."
  },
  {
    "uid": "Q-340",
    "orig_ids": [
      "#3226b7",
      "#5e7322"
    ],
    "chapter": 5,
    "type": "multi",
    "question": "Một mạng private sử dụng firewall tại Gateway để đảm bảo an toàn như trong hình dưới:\n[Sơ đồ 4 vùng qua Gateway firewall: Public/Internet (vùng 'red' - không tin cậy), Wifi users (vùng 'blue' - tin cậy thấp), DMZ zone (vùng 'orange' - Servers truy nhập public, đảm bảo an toàn), Intranet zone (vùng 'green' - Local users tin cậy).]\nFirewall cần được cấu hình cho phép local user (vùng 'green') gửi và nhận gói tin với các server dịch vụ (vùng DMZ) và trạm Internet (vùng 'red'). Các cấu hình nào sau đây cần được áp dụng?",
    "options": [
      "red => green: Open",
      "green => red: NAT",
      "green => orange: Open",
      "orange => green: Open"
    ],
    "correct": [
      1,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 5 (Dịch vụ IP cơ bản, Firewall & IDS/IPS): Đáp án chính xác là **green => red: NAT; green => orange: Open**."
  },
  {
    "uid": "Q-341",
    "orig_ids": [
      "#69be39",
      "#e39b2d"
    ],
    "chapter": 5,
    "type": "multi",
    "question": "Một mạng private sử dụng firewall tại Gateway để đảm bảo an toàn như trong hình dưới:\n[Sơ đồ 4 vùng qua Gateway firewall: Public/Internet ('red'), Wifi users ('blue'), DMZ zone ('orange'), Intranet zone ('green').]\nFirewall được cấu hình luật chuyển tiếp gói tin từ public Internet (vùng 'red') đến các server dịch vụ (vùng DMZ) như sau:\n```\nred => orange: Closed. Use port forwarding\n```\nCác nhận định nào sau đây là đúng?",
    "options": [
      "Các truy nhập từ public Internet đến Web server tại DMZ luôn bị cấm",
      "DNS server đặt tại DMS có thể tham gia vào hệ thống DNS toàn cầu để cung cấp địa chỉ IP của các máy thuộc mạng private",
      "Email server đặt tại DMZ là hợp lý",
      "Người dùng wife và local luôn truy nhập được đến các server tại DMZ"
    ],
    "correct": [
      1,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 5 (Dịch vụ IP cơ bản, Firewall & IDS/IPS): Đáp án chính xác là **DNS server đặt tại DMS có thể tham gia vào hệ thống DNS toàn cầu để cung cấp địa chỉ IP của các máy thuộc mạng private; Email server đặt tại DMZ là hợp lý**."
  },
  {
    "uid": "Q-342",
    "orig_ids": [
      "#3fe92f",
      "hw7_2_p175_c99"
    ],
    "chapter": 5,
    "type": "multi",
    "question": "Một mạng private sử dụng firewall tại Gateway chia thành 4 vùng: red (Public Internet), blue (Wifi users - tin cậy thấp), orange (DMZ zone - Servers), green (Intranet zone - Local users tin cậy).\nNgười dùng wifi (vùng 'blue') mặc dù thuộc mạng private nhưng không tin cậy. Vì vậy chỉ được phép truy nhập đến các server dịch vụ (vùng DMZ), mà không được truy nhập đến vùng local user (vùng 'green') và Internet (vùng 'red'). Các cấu hình nào sau đây cần được áp dụng?",
    "options": [
      "blue => red: NAT",
      "blue => red: Close",
      "blue => green: Close",
      "blue => orange: Open"
    ],
    "correct": [
      1,
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 5 (Dịch vụ IP cơ bản, Firewall & IDS/IPS): Đáp án chính xác là **blue => red: Close; blue => green: Close; blue => orange: Open**."
  },
  {
    "uid": "Q-343",
    "orig_ids": [
      "#f8ad5a",
      "hw7_2_p176_c101"
    ],
    "chapter": 5,
    "type": "single",
    "question": "Loại firewall nào cung cấp khả năng an toàn kém hơn cho private network?",
    "options": [
      "Application/Proxy Firewall",
      "Packet Filtering Firewall"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Lưu ý quan trọng: Hệ thống Daotao.ai từng có lỗi đáp án chọn nhầm Application/Proxy Firewall, nhưng theo bản chất kỹ thuật mạng, Packet Filtering Firewall (chỉ lọc header L3/L4, không kiểm tra payload) cung cấp độ an toàn KÉM hơn Application/Proxy Firewall (kiểm tra sâu tầng ứng dụng L7)."
  },
  {
    "uid": "Q-344",
    "orig_ids": [
      "hw7_2_p176_c100"
    ],
    "chapter": 5,
    "type": "multi",
    "question": "Một mạng private sử dụng firewall tại Gateway (vùng 'red' là Public Internet, 'orange' là DMZ, 'blue' là Wifi, 'green' là Local users). Firewall được cấu hình luật chuyển tiếp gói tin từ public Internet (vùng 'red') đến các server dịch vụ (vùng DMZ) như sau:\n`red => orange: Closed. Use port forwarding`\nCác nhận định nào sau đây là đúng?",
    "options": [
      "Các truy nhập từ public Internet đến Web server tại DMZ luôn bị cấm",
      "DNS server đặt tại DMZ có thể tham gia vào hệ thống DNS toàn cầu để cung cấp địa chỉ IP của các máy thuộc mạng private",
      "Email server đặt tại DMZ là hợp lý",
      "Người dùng wifi và local luôn truy nhập được đến các server tại DMZ"
    ],
    "correct": [
      1,
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 5 (Dịch vụ IP cơ bản, Firewall & IDS/IPS): Đáp án chính xác là **DNS server đặt tại DMZ có thể tham gia vào hệ thống DNS toàn cầu để cung cấp địa chỉ IP của các máy thuộc mạng private; Email server đặt tại DMZ là hợp lý**."
  },
  {
    "uid": "Q-345",
    "orig_ids": [
      "hw7_2_p177_c104"
    ],
    "chapter": 5,
    "type": "multi",
    "question": "Một mạng private sử dụng firewall tại Gateway (red: Internet, orange: DMZ, blue: Wifi, green: Local users). Firewall cần được cấu hình cho phép local user (vùng 'green') gửi và nhận gói tin với các server dịch vụ (vùng DMZ) và trạm Internet (vùng 'red'). Các cấu hình nào sau đây cần được áp dụng?",
    "options": [
      "red => green: Open",
      "green => red: NAT",
      "green => orange: Open",
      "orange => green: Open"
    ],
    "correct": [
      1,
      2
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 5 (Dịch vụ IP cơ bản, Firewall & IDS/IPS): Đáp án chính xác là **green => red: NAT; green => orange: Open**."
  },
  {
    "uid": "Q-346",
    "orig_ids": [
      "#b2564b",
      "#cbb9b2",
      "#fc0290",
      "hw8_p179_q2"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Các router hỗ trợ xử lý gói tin IP multicast như thế nào?",
    "options": [
      "dựa trên routing table",
      "dựa trên multicast routing table",
      "địa chỉ nguồn được sử dụng để xác định đường chuyển tiếp gói tin",
      "địa chỉ đích được sử dụng để xác định đường chuyển tiếp gói tin",
      "địa chỉ nguồn và địa chỉ đích được sử dụng để xác định đường chuyển tiếp gói tin"
    ],
    "correct": [
      1,
      4
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **dựa trên multicast routing table; địa chỉ nguồn và địa chỉ đích được sử dụng để xác định đường chuyển tiếp gói tin**."
  },
  {
    "uid": "Q-347",
    "orig_ids": [
      "#57301e",
      "#ac2d8a",
      "#dac2d8",
      "hw8_p179_q3"
    ],
    "chapter": 6,
    "type": "single",
    "question": "Lệnh sau đây trên Windows command lines sẽ cho kết quả gì?\n`netsh / int ip / show joins`",
    "options": [
      "hiển thị tất cả các địa chỉ IP multicast của máy tính",
      "hiển thị tất cả các địa chỉ IP unicast lớp 224 của máy tính",
      "hiển thị tất cả các địa chỉ IP multicast đã liên lạc với máy tính",
      "hiển thị thông tin joins trong các địa chỉ IP multicast"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **hiển thị tất cả các địa chỉ IP multicast của máy tính**."
  },
  {
    "uid": "Q-348",
    "orig_ids": [
      "#6c211a",
      "#82f016",
      "#f1b3c8",
      "hw8_p179_q4"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Trường TTL trong gói tin IP multicast được xử lý thế nào?",
    "options": [
      "Giống như xử lý TTL trong gói tin IP unicast",
      "Mỗi khi gói tin đi qua router, trường TTL được giảm đi 1",
      "Khi \"nhân bản\" gói tin IP multicast tại các nhánh cây multicast, router reset TTL về giá trị ban đầu",
      "Khi TTL giảm về 0, router gửi ICMP \"TTL time exceeded\" về gốc cây multicast"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **Giống như xử lý TTL trong gói tin IP unicast; Mỗi khi gói tin đi qua router, trường TTL được giảm đi 1; Khi TTL giảm về 0, router gửi ICMP \"TTL time exceeded\" về gốc cây multicast**."
  },
  {
    "uid": "Q-349",
    "orig_ids": [
      "#333774-b",
      "#3774e6-b",
      "#ee25fc-b",
      "hw8_p180_q6b"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "[Cùng sơ đồ cây multicast 226.92.1.1: H1 -- R1 -- {R2--H2, R3--H3, R4--H4}, tại H1 chạy `ping 226.92.1.1` ở câu #3774e6]\nCâu b: Điều gì xảy ra tại các trạm nhận trong phiên truyền thông khi chạy lệnh `ping`?",
    "options": [
      "Nhận được gói tin `ping 226.92.1.1` và trả lời bằng một gói tin multicast gửi về trạm truyền",
      "Nhận được gói tin `ping 226.92.1.1` và trả lời bằng một gói tin multicast gửi về 226.92.1.1",
      "Nhận được gói tin `ping 226.92.1.1` và trả lời bằng một gói tin IP gửi về H1",
      "Các gói tin trả lời được gửi từ H2, H3, H4 về H1 theo kiểu unicast"
    ],
    "correct": [
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Gói Echo Request đi theo cây Multicast (được router nhân bản đến H2, H3, H4); nhưng khi trả lời Echo Reply, các trạm nhận H2, H3, H4 gửi trực tiếp về IP nguồn H1 theo kiểu Unicast bình thường (nằm ngoài cây multicast)."
  },
  {
    "uid": "Q-350",
    "orig_ids": [
      "#333774-c",
      "#3774e6-c",
      "#ee25fc-c",
      "hw8_p180_q6c"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "[Cùng sơ đồ cây multicast 226.92.1.1: H1 -- R1 -- {R2--H2, R3--H3, R4--H4} ở câu #3774e6]\nCâu c: Từ trạm H2 chạy lệnh `ping` đến các trạm khác (H1, H3, H4). Điều gì xảy ra?",
    "options": [
      "Gói tin ICMP đi theo các nhánh của cây multicast từ H2 để đến các trạm còn lại",
      "Chỉ riêng H2 `ping` về trạm gốc (H1) là hoạt động theo cây multicast. H2 `ping` đến H2, H4 là nằm ngoài cây multicast",
      "Tất cả các gói tin `ping` gửi đi từ H2 đều nằm ngoài cây multicast",
      "Gói tin H2 gửi đến H1 trong lệnh `ping` và gói tin H2 trả lời H1 trong lệnh `ping` ở câu (a) luôn được các router chuyển tiếp theo cùng một đường đi"
    ],
    "correct": [
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **Tất cả các gói tin `ping` gửi đi từ H2 đều nằm ngoài cây multicast; Gói tin H2 gửi đến H1 trong lệnh `ping` và gói tin H2 trả lời H1 trong lệnh `ping` ở câu (a) luôn được các router chuyển tiếp theo cùng một đường đi**."
  },
  {
    "uid": "Q-351",
    "orig_ids": [
      "#76748b",
      "#8b2ca3",
      "#a32bf1",
      "hw8_p180_q7"
    ],
    "chapter": 6,
    "type": "single",
    "question": "Trong bảng multicast routing của một router có một luật chuyển tiếp gói tin như bên dưới:\n```\nRouter# show ip mroute\nSource          Group         Proto Input    Output  TTL Uptime\n192.168.1.120   226.96.1.1    S     enp0s8   enp0s3  1   00:00:05 default\n```\nGói tin IP địa chỉ nguồn 192.168.1.125 gửi đến 226.96.1.1 đi vào router tại kết nối mạng `enp0s8`. Điều gì sẽ xảy ra?",
    "options": [
      "gói tin multicast được router chuyển tiếp sang kết nối enp0s3",
      "gói tin multicast không được router chuyển tiếp"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **gói tin multicast không được router chuyển tiếp**."
  },
  {
    "uid": "Q-352",
    "orig_ids": [
      "#a00dad",
      "#d468a0",
      "hw8_p181_q8"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Phiên đấu giá online được thực hiện bằng giải pháp multicast giữa người điều khiển tại máy A và 3 người tham gia đấu giá tại các máy X,Y,Z. Các gói tin IP nào được gửi và nhận giữa các trạm A, X, Y, Z?",
    "options": [
      "Gói tin IP có địa chỉ nguồn là A và địa chỉ đích là X,Y,Z",
      "Gói tin IP có địa chỉ nguồn là X và địa chỉ đích là A",
      "Gói tin IP có địa chỉ nguồn là A và đích là X",
      "Gói tin IP có địa chỉ nguồn là A và địa chỉ đích là địa chỉ lớp D",
      "Gói tin IP có địa chỉ nguồn là Y và đích là A",
      "Gói tin IP có địa chỉ nguồn là Z và đích là X"
    ],
    "correct": [
      1,
      3,
      4
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **Gói tin IP có địa chỉ nguồn là X và địa chỉ đích là A; Gói tin IP có địa chỉ nguồn là A và địa chỉ đích là địa chỉ lớp D; Gói tin IP có địa chỉ nguồn là Y và đích là A**."
  },
  {
    "uid": "Q-353",
    "orig_ids": [
      "#5930f4",
      "#6b6c3c",
      "#f4d36b",
      "hw8_p181_q9a"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Một router OSPF kết nối vào mạng backbone của một ISP (nhà cung cấp kết nối Internet). Các địa chỉ multicast nào sau đây được tự động gán cho router này?",
    "options": [
      "224.0.0.1",
      "224.0.0.2",
      "224.0.0.3",
      "224.0.0.5",
      "224.0.0.12",
      "224.0.0.13",
      "224.0.0.22",
      "224.0.0.23"
    ],
    "correct": [
      0,
      1,
      3,
      6
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Router OSPF trong backbone tự động join: 224.0.0.1 (All Hosts), 224.0.0.2 (All Routers), 224.0.0.5 (All OSPF Routers) và 224.0.0.22 (IGMPv3)."
  },
  {
    "uid": "Q-354",
    "orig_ids": [
      "#0fe4a4",
      "#7320fe",
      "#fe4a4d",
      "hw8_p181_q9b"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Để thực hiện phiên truyền thông multicast, cần cấu hình các địa chỉ IP. Hãy chọn các nhận định đúng sau đây",
    "options": [
      "Cần cấu hình địa chỉ IP Multicast thay cho địa chỉ IP unicast thông thường",
      "Sử dụng DHCP để nhận các địa chỉ IP ở máy trạm",
      "Cấu hình tĩnh các địa chỉ IP vì multicast không làm việc được với địa chỉ IP động",
      "Join các kết nối mạng của máy trạm vào địa chỉ nhóm"
    ],
    "correct": [
      1,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **Sử dụng DHCP để nhận các địa chỉ IP ở máy trạm; Join các kết nối mạng của máy trạm vào địa chỉ nhóm**."
  },
  {
    "uid": "Q-355",
    "orig_ids": [
      "#8cacf9",
      "#a55a78",
      "#c08cac",
      "hw8_p181_q10"
    ],
    "chapter": 6,
    "type": "boolean",
    "question": "Để gán địa chỉ IP multicast cho một trạm, sử dụng các phương pháp gán IP thông thường như là `ifconfig`, `ip addr`, dịch vụ DHCP, v.v.. Đúng hay sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **Sai**."
  },
  {
    "uid": "Q-356",
    "orig_ids": [
      "#14990e",
      "#6fb5aa",
      "#990eca",
      "hw8_p182_q11"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Gói tin multicast được mô tả như sau. Hãy chọn các câu mô tả đúng.",
    "options": [
      "Là một gói tin của giao thức IP",
      "Là một gói tin của giao thức Multicats",
      "Có trường multicast=1 trong gói tin",
      "Có địa chỉ nguồn là trạm gửi",
      "Có địa chỉ đích là các trạm nhận",
      "Có địa chỉ đích là nhóm các trạm nhận",
      "Có trường TTL (time to live) để tránh lỗi routing",
      "Được xử lý tại các router, dựa trên bảng multicast routing"
    ],
    "correct": [
      0,
      3,
      5,
      6,
      7
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **Là một gói tin của giao thức IP; Có địa chỉ nguồn là trạm gửi; Có địa chỉ đích là nhóm các trạm nhận; Có trường TTL (time to live) để tránh lỗi routing; Được xử lý tại các router, dựa trên bảng multicast routing**."
  },
  {
    "uid": "Q-357",
    "orig_ids": [
      "#6a8d6d",
      "#d6d4b6",
      "hw9_1_p184_q1"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Hai chế độ nào được IGMP sử dụng để quản lý thành viên của nhóm máy multicast?",
    "options": [
      "preclude",
      "join",
      "include",
      "rendezvous",
      "exclude",
      "leave"
    ],
    "correct": [
      2,
      4
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **include; exclude**."
  },
  {
    "uid": "Q-358",
    "orig_ids": [
      "#1643a9",
      "#43a9cc",
      "#643a9c",
      "hw9_1_p185_q3"
    ],
    "chapter": 6,
    "type": "single",
    "question": "Một hệ thống multicast đang hoạt động theo sơ đồ như sau:\n```\nS ---> .... ---> R ---> H1\n                  \\\n                   \\----> H2\n```\nNguồn phát S đang gửi multicast theo địa chỉ nhóm G đến các trạm nhận, trong đó H1 và H2 là 2 trạm nhận có kết nối trực tiếp với router R.\nĐâu là hành động đúng để H1 dừng nhận tin multicast đang phát trong nhóm (S,G)?",
    "options": [
      "H1 --> R: `igmp v3 report, 1 group record(s) [gaddr G to_in { }]`",
      "H1 --> 224.0.0.22: `igmp v3 report, 1 group record(s) [gaddr G to_ex {(S,G)}]`",
      "H1 --> 224.0.0.22: `igmp v3 report, 1 group record(s) [gaddr G to_ex { }]`",
      "H1 --> 224.0.0.22: `igmp v3 report, 1 group record(s) [gaddr G to_in {(S,G)}]`"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Lưu ý chuẩn RFC 3376 vs đề thi: Theo RFC 3376, rời nhóm là gửi `to_in { }` (hoặc `block { S }`) tới 224.0.0.22; tuy nhiên trong bộ đề kỳ 20251/20252 phương án được chấm điểm tối đa là dòng gửi tới 224.0.0.22 có `to_ex { }` (vì phương án `to_in { }` lại ghi đích là R thay vì 224.0.0.22)."
  },
  {
    "uid": "Q-359",
    "orig_ids": [
      "#68299a",
      "#6c6829",
      "#c68299",
      "hw9_1_p186_q4"
    ],
    "chapter": 6,
    "type": "single",
    "question": "Một hệ thống multicast đang hoạt động theo sơ đồ như sau:\n```\nS ---> .... ---> R ---> H1\n                  \\\n                   \\----> H2\n```\nNguồn phát S đang gửi multicast theo địa chỉ nhóm G đến các trạm nhận, trong đó có H1. Trạm H2 muốn tham gia nhận tin trong phiên multicast này.\nĐâu là hành động đúng của H2:",
    "options": [
      "H2 --> 224.0.0.22: `igmp v3 report, 1 group record(s) [gaddr G to_ex {(S,G)}]`",
      "H2 --> 224.0.0.22: `igmp v3 report, 1 group record(s) [gaddr G allow { S }]`",
      "H2 --> 224.0.0.22: `igmp v3 report, 1 group record(s) [gaddr G block { S }]`",
      "H2 --> R: `igmp v3 report, 1 group record(s) [gaddr G allow { S }]`"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **H2 --> 224.0.0.22: `igmp v3 report, 1 group record(s) [gaddr G allow { S }]`**."
  },
  {
    "uid": "Q-360",
    "orig_ids": [
      "#0e43ed",
      "#80e43e",
      "#ed8071",
      "hw9_2_p188_c124"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Trong PIM SSM (Source Specific), các router sử dụng cơ chế Reverse Path để tự động xác định các router upstream và gửi PIM Join (yêu cầu gắn cành) để xây dựng cây multicast. Giả sử hệ thống đang sử dụng một giao thức routing protocol IGP. Việc tối ưu cây multicast như vậy được diễn ra như thế nào?",
    "options": [
      "Mở rộng OSPF để tối ưu theo trạng thái đường truyền.",
      "Mở rộng RIP để tối ưu theo đường đi ngắn nhất từ router đến gốc cây multicast.",
      "Tối ưu đường Reverse Path được thiết lập sẵn trong bảng unicast routing.",
      "PIM là giao thực không phụ thuộc (IGP Protocol Independent) nên không xử lý tối ưu multicast gì với IGP như RIP hay OSPF."
    ],
    "correct": [
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **Tối ưu đường Reverse Path được thiết lập sẵn trong bảng unicast routing.; PIM là giao thực không phụ thuộc (IGP Protocol Independent) nên không xử lý tối ưu multicast gì với IGP như RIP hay OSPF.**."
  },
  {
    "uid": "Q-361",
    "orig_ids": [
      "#14e7b4",
      "#214e7b",
      "#4f42f3",
      "hw9_2_p188_c125"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Đâu là một đặc điểm của giao thức PIM sparse mode?",
    "options": [
      "Nó sử dụng một cơ chế \"cắt cành\" (prun) khi tối ưu cây multicast để hủy bỏ các luồng gói tin multicast đến các giao diện kết nối mạng mà không có các trạm nghe vùng hạ lưu.",
      "Nó cần xác lập trước một điểm Rendez-Vouse Point (RP) để đóng vai trò là gốc cây multicast khi nguồn phát chưa xác định.",
      "Nó xây dựng cây multicast bằng cách phát tràn (flooding) các dòng multicast lên tất cả các giao diện kết nối mạng.",
      "Nó được sử dụng trong môi trường mạng diện rộng, có mật độ trạm nhận thưa thớt",
      "Nó được thiết kế để áp dụng cho các môi trường mạng mà trạm thu xuất hiện trên mạng con trong hệ thống."
    ],
    "correct": [
      1,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **Nó cần xác lập trước một điểm Rendez-Vouse Point (RP) để đóng vai trò là gốc cây multicast khi nguồn phát chưa xác định.; Nó được sử dụng trong môi trường mạng diện rộng, có mật độ trạm nhận thưa thớt**."
  },
  {
    "uid": "Q-362",
    "orig_ids": [
      "#2564fc",
      "#2f6925",
      "#e2f692",
      "hw9_2_p188_c126"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Câu nào dưới đây mô tả đúng một đặc điểm của quá trình định tuyến multicast trên IP?",
    "options": [
      "PIM hello message dùng để thiết lập quan hệ láng giềng (neighbour) giữa các router PIM.",
      "Phương pháp tràn (flood) và tỉa cành (prun) của PIM dense mode lặp lại ba phút một lần.",
      "PIM sparse mode xây dựng cây multicast bằng việc gửi tràn (flooding) các lưu lượng multicast trên mọi giao diện kết nối mạng.",
      "PIM spare mode và dense mode đều yêu cầu có Rendez-Vous Point (RP)."
    ],
    "correct": [
      0,
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **PIM hello message dùng để thiết lập quan hệ láng giềng (neighbour) giữa các router PIM.; Phương pháp tràn (flood) và tỉa cành (prun) của PIM dense mode lặp lại ba phút một lần.**."
  },
  {
    "uid": "Q-363",
    "orig_ids": [
      "#489bfb",
      "#9bfbcc",
      "#f489bf",
      "hw9_2_p188_c128"
    ],
    "chapter": 6,
    "type": "single",
    "question": "Trong khâu đầu tiên khi xây dựng cây multicast, RP đóng vai trò thay cho nguồn phát chưa được xác định. Cú pháp nào được sử dụng để mô tả cây multicast?",
    "options": [
      "(G,S)",
      "(S,G)",
      "(*,S)",
      "(*,G)"
    ],
    "correct": [
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **(*,G)**."
  },
  {
    "uid": "Q-364",
    "orig_ids": [
      "#73ce72",
      "#baa73c",
      "hw9_2_p189_c129"
    ],
    "chapter": 6,
    "type": "single",
    "question": "Đâu là cơ chế chuẩn, không phụ thuộc vào nhà cung cấp thiết bị, để các router trao đổi thông tin về Rendez-Vous Point (RP)",
    "options": [
      "RPF",
      "Auto-RP",
      "BSR",
      "Static RP"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "BSR (Bootstrap Router) là cơ chế chuẩn mở (IETF PIMv2) không phụ thuộc hãng thiết bị để quảng bá thông tin RP; trong khi Auto-RP là cơ chế độc quyền của Cisco."
  },
  {
    "uid": "Q-365",
    "orig_ids": [
      "#2b2fb7",
      "#7ffa23",
      "#b2b2fb",
      "hw9_2_p189_c130"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Đại học BKHN thực hiện truyền hình trực tuyến các buổi semina từ hội trường C2 đến toàn bộ các trạm làm việc trong khuôn viên nhà trường. Phương án nào nên được sử dụng?",
    "options": [
      "Multicast flooding với cây khung.",
      "PIM dense mode.",
      "PIM sparse mode.",
      "PIM nguồn phát xác định (SSM)."
    ],
    "correct": [
      0,
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **Multicast flooding với cây khung.; PIM dense mode.**."
  },
  {
    "uid": "Q-366",
    "orig_ids": [
      "#29dad7",
      "#ad7c01",
      "#dad7c0",
      "hw9_2_p189_c131"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Để cấu hình PIM-SSM (Source-Specific Multicast) và cho phép người dùng từ các miền khác nhau có thể truy cập vào một phiên truyền thông multicast trực tiếp, người quản trị cần thực hiện những hành động nào sau đây:?",
    "options": [
      "Kích hoạt IGMP trên các kết nối của router.",
      "Kích hoạt PIM dense mode trên các router.",
      "Kích hoạt PIM sparse mode trên các router.",
      "Cấu hình prefix-list cho phép SSM chứa địa chỉ multicast.",
      "Cấu hình Rendez-Vous Point (RP) cho các router."
    ],
    "correct": [
      0,
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **Kích hoạt IGMP trên các kết nối của router.; Kích hoạt PIM sparse mode trên các router.; Cấu hình prefix-list cho phép SSM chứa địa chỉ multicast.**."
  },
  {
    "uid": "Q-367",
    "orig_ids": [
      "#214658",
      "#2fba32",
      "hw8_p179_q1"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Trong bảng multicast routing của một router có một luật chuyển tiếp gói tin như bên dưới:\n```\nRouter# show ip mroute\nSource          Group         Proto Input    Output  TTL Uptime\n192.168.1.120   226.96.1.1    S     enp0s10  enp0s9  1   00:00:42\n192.168.1.120   226.96.1.1    S     enp0s10  enp0s3  1   00:00:42\n192.168.1.120   226.96.1.1    S     enp0s9   enp0s8  1   00:00:42\n```\nRouter phục vụ phiên multicast (192.168.1.120, 226.96.1.1). Hãy chọn những nhận định đúng sau đây:",
    "options": [
      "router thực hiện nhân bản gói tin multicast từ enp0s10 sang enp0s9 và enp0s3",
      "router thực hiện nhân bản gói tin multicast từ enp0s10 sang enp0s9, enp0s3 và enp0s8",
      "router thực hiện chuyển tiếp gói tin multicast enp0s9 sang enp0s8",
      "router bị cấu hình lỗi, không xử lý được gói tin multicast (192.168.1.120, 226.96.1.1)"
    ],
    "correct": [
      0,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **router thực hiện nhân bản gói tin multicast từ enp0s10 sang enp0s9 và enp0s3; router thực hiện chuyển tiếp gói tin multicast enp0s9 sang enp0s8**."
  },
  {
    "uid": "Q-368",
    "orig_ids": [
      "#c1d960",
      "#f34ac1",
      "hw8_p179_q5"
    ],
    "chapter": 6,
    "type": "single",
    "question": "Trong bảng multicast routing của một router có một luật chuyển tiếp gói tin như bên dưới:\n```\nRouter# show ip mroute\nSource          Group         Proto Input    Output  TTL Uptime\n*               226.96.1.1    S     enp0s8   enp0s3  1   00:00:05 default\n```\nGói tin IP địa chỉ nguồn 192.168.1.120 gửi đến 226.96.1.1 đi vào router tại kết nối mạng `enp0s3`. Điều gì sẽ xảy ra?",
    "options": [
      "gói tin multicast được router chuyển tiếp",
      "gói tin multicast không được router chuyển tiếp"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **gói tin multicast không được router chuyển tiếp**."
  },
  {
    "uid": "Q-369",
    "orig_ids": [
      "#3774e6-a",
      "#ee25fc-a",
      "hw8_p180_q6a"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Một cây multicast địa chỉ 226.92.1.1 được thiết lập trên hệ thống mạng theo sơ đồ sau:\n```\n  H1 ----- R1 ---- R2 ---- H2\n          / \\----- R3 ---- H3\n         /-------- R4 ---- H4\n- Trạm H1 là trạm phát, các trạm H2, H3, H4 là trạm nhận (join vào địa chỉ 226.92.1.1).\n- Các router R1, R2, R3, R4 được cấu hình hỗ trợ hệ thống chạy tốt\n```\nSử dụng môi trường thực hành, giả lập hệ thống bên trên. Tại H1 chạy lệnh `ping 226.92.1.1`\nCâu a: Điều gì xảy ra khi chạy lệnh `ping`?",
    "options": [
      "Báo lỗi lệnh `ping` không nhận địa chỉ multicast",
      "Các gói tin `ping multicast` được gửi đi và nhận về thay cho gói tin ICMP thông thường",
      "Gói tin Echo Request được gói trong gói tin IP multicast và chuyển từ H1 đến R1",
      "Các gói tin Echo Request được các router nhân bản và chuyển đến H2, H3, H4"
    ],
    "correct": [
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Gói Echo Request đi theo cây Multicast (được router nhân bản đến H2, H3, H4); nhưng khi trả lời Echo Reply, các trạm nhận H2, H3, H4 gửi trực tiếp về IP nguồn H1 theo kiểu Unicast bình thường (nằm ngoài cây multicast)."
  },
  {
    "uid": "Q-370",
    "orig_ids": [
      "#4e0c7f",
      "#704e0c",
      "hw8_p181_q8b"
    ],
    "chapter": 6,
    "type": "boolean",
    "question": "Join và Broadcast là hai pha của một phiên truyền thông multicast, hoạt động tương tự hai pha \"subscribe\" và \"publish\" trong dịch vụ mailing list (bạn đăng ký email của mình vào một mailing list sau đó sẽ nhận email định kỳ gửi trong mailing list này). Pha Join cho phép trạm nhận tham gia vào một địa chỉ IP lớp D. Pha Broadcast cho phép trạm truyền phát bản tin IP vào địa chỉ IP lớp D để gửi đến tất cả các trạm nhận. Như vậy, pha Join luôn được thực hiện trước pha Broadcast?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **Sai**."
  },
  {
    "uid": "Q-371",
    "orig_ids": [
      "#094ca6-b",
      "hw9_1_p184_q2b"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "[Cùng log tcpdump IGMPv3 #1..#17 giữa R1(10.10.1.1) và R2(10.10.1.2) ở câu #094ca6]\nCâu hỏi (b): Chọn các nhận định đúng về cây multicast tại R1 và R2, tại thời điểm sau dòng log #4:",
    "options": [
      "R1 và R2: đang tham gia vào cây",
      "R1 đang tham gia vào cây, R2 không tham gia",
      "R2 đang tham gia vào cây, R1 không tham gia",
      "R1 và R2 đều không tham gia vào cây"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **R1 đang tham gia vào cây, R2 không tham gia**."
  },
  {
    "uid": "Q-372",
    "orig_ids": [
      "#1c3b37",
      "#3b3746",
      "hw9_1_p186_q5"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Phát biểu nào sau đây về IGMPv3 là đúng?",
    "options": [
      "Nó gửi IGMP query có giá trị TTL là 1 đến nhóm các máy trạm hỗ trợ multicast (224.0.0.1).",
      "Nó chấp nhận IGMP query theo kiểu nhóm xác định (specific) mà được gửi từ trạm muốn tham gia nhóm multicast lên router thượng lưu.",
      "Nó cho phép một trạm gửi đến gateway (có vai trò là \"first hop router\") một IGMP report yêu cầu nhận luồng gói tin multicast",
      "Nó được sử dụng tại cả trạm làm việc và router, để gửi các yêu cầu tham gia hoặc rời khỏi một nhóm multicast."
    ],
    "correct": [
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **Nó cho phép một trạm gửi đến gateway (có vai trò là \"first hop router\") một IGMP report yêu cầu nhận luồng gói tin multicast; Nó được sử dụng tại cả trạm làm việc và router, để gửi các yêu cầu tham gia hoặc rời khỏi một nhóm multicast.**."
  },
  {
    "uid": "Q-373",
    "orig_ids": [
      "#b961c4",
      "hw9_2_p188_c127"
    ],
    "chapter": 6,
    "type": "short",
    "question": "PIM-SM hoạt động dựa trên Rendez-Vous Point (RP). RP có thể được cấu hình tĩnh trên từng router, hoặc được tự động cấu hình với phương pháp Auto-RP của Cisco. Phương pháp này sử dụng một well-know multicast IP để các router liên lạc với nhau và chia sẻ thông tin RP. Địa chỉ well-know multicast IP đó là gì?",
    "options": [],
    "correct": "224.0.1.40",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Cisco Auto-RP sử dụng 2 địa chỉ multicast well-known: 224.0.1.39 (Cisco-RP-Announce) và 224.0.1.40 (Cisco-RP-Discovery) để các router học thông tin Rendezvous Point (RP)."
  },
  {
    "uid": "Q-374",
    "orig_ids": [
      "#204e36",
      "#6da848"
    ],
    "chapter": 6,
    "type": "short",
    "question": "Trong bảng multicast routing của một router có một luật chuyển tiếp gói tin như bên dưới:\n```\nRouter# show ip mroute\nSource          Group         Proto Input    Output  TTL Uptime\n*               226.96.1.1    S     enp0s8   enp0s3  1   00:00:05 default\n```\nChữ 'S' trong cột 'Proto' thể hiện luật được thiết lập theo cơ chế gì?",
    "options": [],
    "correct": "STATIC",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong bảng `show ip mroute` của FRR: Proto `S` = STATIC (cấu hình tĩnh), `I` = IGMP, `P` = PIM."
  },
  {
    "uid": "Q-375",
    "orig_ids": [
      "#094ca6-a"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Một hệ thống multicast đang hoạt động theo sơ đồ như sau:\n```\nS ---> ... ---> R1(10.10.1.1) ---> (10.10.1.2)R2 --> ...\n```\nDòng multicast (S,G) từ nguồn phát S vào group G được gửi đến router R1 là thượng lưu (upstream) trực tiếp đến R2 là hạ lưu (downstream). Kết nối R1 - R2 triển khai bằng đường serial địa chỉ 10.10.1.0/24, với R1 là 10.10.1.1 và R2 là 10.10.1.2. Dùng `tcpdump` để log các thông điệp IGMP giữa R1 và R2 như sau:\n```\n~$ sudo tcpdump -i enp0s9 proto \\igmp -nvv\ntcpdump: listening on enp0s9, link-type EN10MB (Ethernet), capture size 262144 bytes\n#1 10.10.1.1 > 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr 226.96.1.1 allow { 192.168.1.120 }]\n#2 10.10.1.2 > 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr 226.96.1.1 allow { 192.168.1.120 }]\n#3 10.10.1.2 > 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr 226.96.1.1 allow { 192.168.1.120 }]\n#4 10.10.1.2 > 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr 226.96.1.1 block { 192.168.1.120 }]\n#5 10.10.1.1 > 226.96.1.1: igmp query v3 [max resp time 1.0s] [gaddr 226.96.1.1 { 192.168.1.120 }]\n#6 10.10.1.1 > 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr 226.96.1.1 is_in { 192.168.1.120 }]\n#7 10.10.1.2 > 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr 226.96.1.1 block { 192.168.1.120 }]\n#8 10.10.1.1 > 226.96.1.1: igmp query v3 [max resp time 1.0s] [gaddr 226.96.1.1 { 192.168.1.120 }]\n#9 10.10.1.1 > 226.96.1.1: igmp query v3 [max resp time 1.0s] [gaddr 226.96.1.1 { 192.168.1.120 }]\n#10 10.10.1.1 > 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr 226.96.1.1 is_in { 192.168.1.120 }]\n#11 10.10.1.2 > 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr 226.96.1.1 to_ex { }]\n#12 10.10.1.2 > 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr 226.96.1.1 to_in { }]\n#13 10.10.1.2 > 226.96.1.1: igmp query v3 [max resp time 1.0s] [gaddr 226.96.1.1 { 192.168.1.120 }]\n#14 10.10.1.2 > 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr 226.96.1.1 to_in { }]\n#15 10.10.1.1 > 226.96.1.1: igmp query v3 [max resp time 1.0s] [gaddr 226.96.1.1 { 192.168.1.120 }]\n#16 10.10.1.1 > 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr 226.96.1.1 is_in { 192.168.1.120 }]\n#17 10.10.1.1 > 224.0.0.22: igmp v3 report, 1 group record(s) [gaddr 226.96.1.1 is_in { 192.168.1.121 }]\n```\nCâu hỏi (a): Chọn các nhận định đúng sau đây về cây multicast (S, G):",
    "options": [
      "(S,G) = (192.168.1.120, 226.96.1.1)",
      "(S,G) = (192.168.1.121, 226.96.1.1)",
      "(S,G) = (192.168.1.120, 224.0.0.22)",
      "(S,G) = (192.168.1.121, 224.0.0.22)"
    ],
    "correct": [
      0,
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **(S,G) = (192.168.1.120, 226.96.1.1); (S,G) = (192.168.1.121, 226.96.1.1)**."
  },
  {
    "uid": "Q-376",
    "orig_ids": [
      "#094ca6-e"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "[Cùng log tcpdump IGMPv3 #1..#17 giữa R1(10.10.1.1) và R2(10.10.1.2) ở câu #094ca6]\nCâu hỏi (e): Hãy chú ý vào các thông điệp IGMP Query, chọn các nhận định đúng về mục đích của các thông điệp này:",
    "options": [
      "R1 muốn biết R2 có đang tham gia cây multicast hay không?",
      "R1 muốn biết những router downstream nào đang tham gia cây multicast",
      "R2 muốn đăng ký tham gia cây multicats với upstream là R1",
      "R muốn thông báo về tình trạng của mình trong cây multicast"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **R1 muốn biết những router downstream nào đang tham gia cây multicast**."
  },
  {
    "uid": "Q-377",
    "orig_ids": [
      "#094ca6-c",
      "hw9_1_p184_q2c"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Dựa vào log IGMPv3 giữa R1 và R2, tập trung khoảng thời gian từ #11 đến #14:\n#11 10.10.1.2 > 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 to_ex { }]\n#12 10.10.1.2 > 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 to_in { }]\n#13 10.10.1.2 > 226.96.1.1: igmp query v3 [gaddr 226.96.1.1 { 192.168.1.120 }]\n#14 10.10.1.2 > 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 to_in { }]\n\nCác nhận định nào sau đây đúng về các hoạt động của R2 đã thực hiện:",
    "options": [
      "R2 muốn tham gia vào cây không xác định nguồn phát",
      "R2 kết thúc tham gia vào cây không xác định nguồn phát",
      "R2 muốn tham gia vào cây xác định nguồn phát",
      "R2 kết thúc tham gia vào cây xác định nguồn phát"
    ],
    "correct": [
      0,
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **R2 muốn tham gia vào cây không xác định nguồn phát; R2 kết thúc tham gia vào cây không xác định nguồn phát**."
  },
  {
    "uid": "Q-378",
    "orig_ids": [
      "#094ca6-c"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "[Cùng log tcpdump IGMPv3 #1..#17 giữa R1(10.10.1.1) và R2(10.10.1.2) ở câu #094ca6]\nCâu hỏi (c): Tập trung khoảng thời gian từ #11 đến #14, các nhận định nào sau đây đúng về các hoạt động của R2 đã thực hiện:",
    "options": [
      "R2 muốn tham gia vào cây không xác định nguồn phát",
      "R2 kết thúc tham gia vào cây không xác định nguồn phát",
      "R2 muốn tham gia vào cây xác định nguồn phát",
      "R2 kết thúc tham gia vào cây xác định nguồn phát"
    ],
    "correct": [
      0,
      1,
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **R2 muốn tham gia vào cây không xác định nguồn phát; R2 kết thúc tham gia vào cây không xác định nguồn phát; R2 muốn tham gia vào cây xác định nguồn phát; R2 kết thúc tham gia vào cây xác định nguồn phát**."
  },
  {
    "uid": "Q-379",
    "orig_ids": [
      "#094ca6-d"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "[Cùng log tcpdump IGMPv3 #1..#17 giữa R1(10.10.1.1) và R2(10.10.1.2) ở câu #094ca6]\nCâu hỏi (d): Chọn các nhận định đúng về chế độ làm việc của R1 và R2 sau thời điểm log cuối cùng:",
    "options": [
      "R1: INCLUDE {1 nguồn phát}",
      "R1: INCLUDE {2 nguồn phát}",
      "R2: INCLUDE {1 nguồn phát}",
      "R2: INCLUDE {2 nguồn phát}"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **R1: INCLUDE {2 nguồn phát}**."
  },
  {
    "uid": "Q-380",
    "orig_ids": [
      "#094ca6-d"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Dựa vào log tcpdump IGMP giữa R1(10.10.1.1) và R2(10.10.1.2) ở #094ca6 (dòng #16 R1 is_in {192.168.1.120}, #17 R1 is_in {192.168.1.121}, R2 đã to_in {}):\nCâu hỏi (d): Chọn các nhận định đúng về chế độ làm việc của R1 và R2 sau thời điểm log cuối cùng:",
    "options": [
      "R1: INCLUDE {1 nguồn phát}",
      "R1: INCLUDE {2 nguồn phát}",
      "R2: INCLUDE {1 nguồn phát}",
      "R2: INCLUDE {2 nguồn phát}"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **R1: INCLUDE {2 nguồn phát}**."
  },
  {
    "uid": "Q-381",
    "orig_ids": [
      "#333774-a"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Cây multicast 226.92.1.1: H1 (trạm phát) -- R1 nối nhánh tới R2--H2, R3--H3, R4--H4 (H2, H3, H4 join 226.92.1.1). Tại H1 chạy `ping 226.92.1.1`. Điều gì xảy ra?",
    "options": [
      "Báo lỗi lệnh ping không nhận địa chỉ multicast",
      "Các gói tin ping multicast được gửi đi và nhận về thay cho gói tin ICMP thông thường",
      "Gói tin Echo Request được gói trong gói tin IP multicast và chuyển từ H1 đến R1",
      "Các gói tin Echo Request được các router nhân bản và chuyển đến H2, H3, H4"
    ],
    "correct": [
      2,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Gói Echo Request đi theo cây Multicast (được router nhân bản đến H2, H3, H4); nhưng khi trả lời Echo Reply, các trạm nhận H2, H3, H4 gửi trực tiếp về IP nguồn H1 theo kiểu Unicast bình thường (nằm ngoài cây multicast)."
  },
  {
    "uid": "Q-382",
    "orig_ids": [
      "#c1d960"
    ],
    "chapter": 6,
    "type": "boolean",
    "question": "Bảng mroute có luật: Source `*`, Group `226.96.1.1`, Proto `S`, Input `enp0s8`, Output `enp0s3`. Gói tin IP nguồn 192.168.1.120 gửi đến 226.96.1.1 đi vào router tại kết nối mạng `enp0s3`. Điều gì sẽ xảy ra?",
    "options": [
      "gói tin multicast được router chuyển tiếp",
      "gói tin multicast không được router chuyển tiếp"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **gói tin multicast không được router chuyển tiếp**."
  },
  {
    "uid": "Q-383",
    "orig_ids": [
      "#146583"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Bảng mroute có 3 luật cho (192.168.1.120, 226.96.1.1): Input enp0s10 -> Output enp0s9; Input enp0s10 -> Output enp0s3; Input enp0s9 -> Output enp0s8. Chọn các nhận định đúng:",
    "options": [
      "router thực hiện nhân bản gói tin multicast từ enp0s10 sang enp0s9 và enp0s3",
      "router thực hiện nhân bản gói tin multicast từ enp0s10 sang enp0s9, enp0s3 và enp0s8",
      "router thực hiện chuyển tiếp gói tin multicast enp0s9 sang enp0s8",
      "router bị cấu hình lỗi, không xử lý được gói tin multicast (192.168.1.120, 226.96.1.1)"
    ],
    "correct": [
      0,
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **router thực hiện nhân bản gói tin multicast từ enp0s10 sang enp0s9 và enp0s3; router thực hiện chuyển tiếp gói tin multicast enp0s9 sang enp0s8**."
  },
  {
    "uid": "Q-384",
    "orig_ids": [
      "#0c7f8e"
    ],
    "chapter": 6,
    "type": "boolean",
    "question": "Join và Broadcast là hai pha của một phiên truyền thông multicast. Pha Join cho phép trạm nhận tham gia vào địa chỉ IP lớp D, pha Broadcast cho phép trạm truyền phát vào địa chỉ lớp D. Như vậy, pha Join luôn được thực hiện trước pha Broadcast?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **Sai**."
  },
  {
    "uid": "Q-385",
    "orig_ids": [
      "#961c45"
    ],
    "chapter": 6,
    "type": "short",
    "question": "Phương pháp Auto-RP của Cisco sử dụng một địa chỉ well-known multicast IP để các router liên lạc và chia sẻ thông tin RP. Địa chỉ đó là gì?",
    "options": [],
    "correct": "224.0.1.40",
    "sources": [
      "IP - quiz thầy Hoàng kì 20252.pdf"
    ],
    "is_extra": false,
    "explanation": "Cisco Auto-RP sử dụng 2 địa chỉ multicast well-known: 224.0.1.39 (Cisco-RP-Announce) và 224.0.1.40 (Cisco-RP-Discovery) để các router học thông tin Rendezvous Point (RP)."
  },
  {
    "uid": "Q-386",
    "orig_ids": [
      "hw8_p182_q12"
    ],
    "chapter": 6,
    "type": "short",
    "question": "Trong bảng multicast routing của một router (`show ip mroute`):\nSource: *, Group: 226.96.1.1, Proto: S, Input: enp0s8, Output: enp0s3.\nChữ 'S' trong cột 'Proto' thể hiện luật được thiết lập theo cơ chế gì? (Tham khảo thêm: P = PIM, I = IGMP)",
    "options": [],
    "correct": "STATIC",
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Trong bảng `show ip mroute` của FRR: Proto `S` = STATIC (cấu hình tĩnh), `I` = IGMP, `P` = PIM."
  },
  {
    "uid": "Q-387",
    "orig_ids": [
      "hw9_1_p184_q2a"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Cho hệ thống multicast `S ---> ... ---> R1(10.10.1.1) ---> (10.10.1.2)R2 --> ...` và log tcpdump IGMP giữa R1 và R2:\n#1 10.10.1.1 > 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 allow { 192.168.1.120 }]\n#2 10.10.1.2 > 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 allow { 192.168.1.120 }]\n#3 10.10.1.2 > 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 allow { 192.168.1.120 }]\n#4 10.10.1.2 > 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 block { 192.168.1.120 }]\n#5 10.10.1.1 > 226.96.1.1: igmp query v3 [gaddr 226.96.1.1 { 192.168.1.120 }]\n#6 10.10.1.1 > 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 is_in { 192.168.1.120 }]\n#7 10.10.1.2 > 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 block { 192.168.1.120 }]\n#11 10.10.1.2 > 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 to_ex { }]\n#12 10.10.1.2 > 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 to_in { }]\n#13 10.10.1.2 > 226.96.1.1: igmp query v3 [gaddr 226.96.1.1 { 192.168.1.120 }]\n#14 10.10.1.2 > 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 to_in { }]\n#16 10.10.1.1 > 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 is_in { 192.168.1.120 }]\n#17 10.10.1.1 > 224.0.0.22: igmp v3 report [gaddr 226.96.1.1 is_in { 192.168.1.121 }]\n\nChọn các nhận định đúng sau đây về cây multicast (S, G):",
    "options": [
      "(S,G) = (192.168.1.120, 226.96.1.1)",
      "(S,G) = (192.168.1.121, 226.96.1.1)",
      "(S,G) = (192.168.1.120, 224.0.0.22)",
      "(S,G) = (192.168.1.121, 224.0.0.22)"
    ],
    "correct": [
      0,
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **(S,G) = (192.168.1.120, 226.96.1.1); (S,G) = (192.168.1.121, 226.96.1.1)**."
  },
  {
    "uid": "Q-388",
    "orig_ids": [
      "hw9_1_p185_q2d"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Dựa vào log IGMPv3 giữa R1 và R2 (#16 R1 is_in { 192.168.1.120 }, #17 R1 is_in { 192.168.1.121 }), chọn các nhận định đúng về chế độ làm việc của R1 và R2 sau thời điểm log cuối cùng:",
    "options": [
      "R1: INCLUDE {1 nguồn phát}",
      "R1: INCLUDE {2 nguồn phát}",
      "R2: INCLUDE {1 nguồn phát}",
      "R2: INCLUDE {2 nguồn phát}"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **R1: INCLUDE {2 nguồn phát}**."
  },
  {
    "uid": "Q-389",
    "orig_ids": [
      "hw9_1_p185_q2e"
    ],
    "chapter": 6,
    "type": "multi",
    "question": "Dựa vào log IGMPv3 giữa R1 (upstream) và R2 (downstream), hãy chú ý vào các thông điệp IGMP Query (từ R1 gửi đến 226.96.1.1), chọn các nhận định đúng về mục đích của các thông điệp này:",
    "options": [
      "R1 muốn biết R2 có đang tham gia cây multicast hay không?",
      "R1 muốn biết những router downstream nào đang tham gia cây multicast",
      "R2 muốn đăng ký tham gia cây multicast với upstream là R1",
      "R2 muốn thông báo về tình trạng của mình trong cây multicast"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 6 (IP Multicast, IGMP & PIM): Đáp án chính xác là **R1 muốn biết những router downstream nào đang tham gia cây multicast**."
  },
  {
    "uid": "Q-390",
    "orig_ids": [
      "#2f52f1",
      "#b86185",
      "#f52f1d",
      "hw10_p191_c106"
    ],
    "chapter": 7,
    "type": "single",
    "question": "Đâu không phải là một QoS PHB?",
    "options": [
      "Default Forwarding (DF)",
      "Best Effort (BE)",
      "Assured Forwarding (AF)",
      "Expedited Forwarding (EF)",
      "Class Selector (CS)"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Các PHB chuẩn trong DiffServ gồm: Default Forwarding (DF, DSCP 0), Class Selector (CS), Assured Forwarding (AF) và Expedited Forwarding (EF). 'Best Effort (BE)' là tên mô hình dịch vụ truyền thống chứ không phải tên chuẩn PHB (chuẩn gọi là DF)."
  },
  {
    "uid": "Q-391",
    "orig_ids": [
      "#10d1bd",
      "#af6822",
      "#d1bd2c",
      "hw10_p191_c107"
    ],
    "chapter": 7,
    "type": "multi",
    "question": "Một hộ giá định sử dụng gói thuê bao đường truyền Internet có tốc độ 10Mbps nhưng bị nghẽn kết nối mạng vào giờ xem phim buổi tối. Nhân viên công ty cung cấp đường truyền Internet tư vấn nâng cấp gói thuê bao lên 20Mpbs (giá cước thuê bao cũng tăng gấp đôi). Những câu nói nào sau đây của người nhân viên kia là đúng?",
    "options": [
      "nâng cấp gói thuê bao đảm bảo đường truyền sẽ không bao giờ bị nghẽn mạng nữa",
      "anh chị sử dụng tool đo tốc độ https://speedtest.vn sẽ thấy tốc độ tăng lên gấp đôi",
      "anh chị xem phim trong mạng Việt Nam đảm bảo lúc nào cũng tốt",
      "anh chị xem phim trên server nằm ngoài mạng Việt Nam thì tốc độ chúng tôi không đảm bảo"
    ],
    "correct": [
      1,
      3
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Gói cước ISP chỉ giới hạn băng thông ở chặng truy nhập từ nhà đến máy chủ trong nước (đo trên speedtest.vn sẽ thấy tăng gấp đôi), nhưng không đảm bảo băng thông quốc tế/server ngoài Việt Nam (nguyên lý QoS end-to-end)."
  },
  {
    "uid": "Q-392",
    "orig_ids": [
      "#1bc9f2",
      "#1bd264",
      "#81bc9f",
      "hw10_p191_c108"
    ],
    "chapter": 7,
    "type": "single",
    "question": "Những bộ chỉ số nào sau đây được áp dụng cho QoS?",
    "options": [
      "Jitter, Delay, Packet-loss.",
      "SNR, Delay, WRED.",
      "Latency, WRED, Attenuation.",
      "AIS, Latency, NEXT."
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "3 chỉ số cốt lõi đo lường chất lượng dịch vụ IP QoS là: Độ trễ (Delay/Latency), Biến thiên độ trễ (Jitter) và Tỷ lệ mất gói (Packet Loss)."
  },
  {
    "uid": "Q-393",
    "orig_ids": [
      "#7c87dd",
      "#8df1df",
      "hw10_p191_c109"
    ],
    "chapter": 7,
    "type": "multi",
    "question": "DiffServ triển khai QoS theo các tư tưởng nào (hãy chọn các nhận định đúng)?",
    "options": [
      "xử lý độc lập trên từng router (gọi là PHB - Per Hop Behavior)",
      "dựa trên IntServ nhưng bỏ đi per-flow vì nó đòi hỏi xử lý quá nặng đối với các router",
      "sử dụng giao thức RSVP",
      "sử dụng trường ToS để phân loại các gói tin IP",
      "có thể hỗ trợ QoS cho từng ứng dụng trên tầng Application",
      "giữ lại 2 modul là Classifier và Scheduler trong IntServ"
    ],
    "correct": [
      0,
      1,
      3,
      5
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 7 (IP QoS — IntServ, DiffServ, MPLS): Đáp án chính xác là **xử lý độc lập trên từng router (gọi là PHB - Per Hop Behavior); dựa trên IntServ nhưng bỏ đi per-flow vì nó đòi hỏi xử lý quá nặng đối với các router; sử dụng trường ToS để phân loại các gói tin IP; giữ lại 2 modul là Classifier và Scheduler trong IntServ**."
  },
  {
    "uid": "Q-394",
    "orig_ids": [
      "#c074fa",
      "#dcec3d",
      "#ec3dcc",
      "hw10_p191_c110"
    ],
    "chapter": 7,
    "type": "single",
    "question": "Đâu là mô hình QoS đang được cài đặt và sử dụng phổ biến nhất?",
    "options": [
      "IntServ",
      "Best effort",
      "DiffServ",
      "RSVP"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 7 (IP QoS — IntServ, DiffServ, MPLS): Đáp án chính xác là **DiffServ**."
  },
  {
    "uid": "Q-395",
    "orig_ids": [
      "#083146",
      "#31468d",
      "#8d6957",
      "hw10_p191_c111"
    ],
    "chapter": 7,
    "type": "single",
    "question": "Chức năng nào sau đây của module QoS được thực hiện đầu tiên, mỗi khi router nhận được một gói tin từ một kết nối mạng?",
    "options": [
      "Packet Classification",
      "Packet Scheduling",
      "Buffer Management",
      "Congestion Management"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Ngay khi gói tin đến router QoS, bước đầu tiên luôn là Packet Classification (phân loại gói tin dựa trên header/DSCP/5-tuple) rồi mới đến các bước đánh dấu, quản lý bộ đệm và lập lịch."
  },
  {
    "uid": "Q-396",
    "orig_ids": [
      "#5569b9",
      "#69b9ce",
      "#e46801",
      "hw10_p192_c113"
    ],
    "chapter": 7,
    "type": "single",
    "question": "Những yếu tố thông tin nào sau đây KHÔNG được sử dụng cho QoS?",
    "options": [
      "MPLS EXP bits.",
      "DSCP bits.",
      "802.1X",
      "802.1P"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "DSCP bits (L3), 802.1p (L2 VLAN priority) và MPLS EXP bits (L2.5) đều dùng đánh dấu ưu tiên QoS. Còn 802.1X là chuẩn kiểm soát truy cập/xác thực cổng mạng (Port-based NAC), KHÔNG dùng cho QoS."
  },
  {
    "uid": "Q-397",
    "orig_ids": [
      "#128221",
      "#2dd31d",
      "#31dee4",
      "hw10_p192_c114"
    ],
    "chapter": 7,
    "type": "multi",
    "question": "Mô hình IntServ có tham vọng hỗ trợ QoS theo từng dòng truyền giữa trạm nguồn và trạm đích (per-flow). Các thông số nào trong gói tin IP cho phép xác định dòng truyền này?",
    "options": [
      "trường ToS",
      "địa chỉ IP nguồn và IP đích",
      "số hiệu cổng (port) TCP/UDP",
      "trường Protocol"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Trên hệ thống Daotao.ai (kỳ 20251/20252), đáp án chấm điểm là 'địa chỉ IP nguồn và IP đích' (1/1 điểm). Mở rộng theo chuẩn RFC 1633 đầy đủ, một flow được nhận diện bởi bộ 5 thông số (5-tuple: IP nguồn/đích, cổng TCP/UDP nguồn/đích, giao thức)."
  },
  {
    "uid": "Q-398",
    "orig_ids": [
      "#53a355",
      "#7b76c5",
      "#8f47b7",
      "hw10_p192_c115"
    ],
    "chapter": 7,
    "type": "single",
    "question": "Giao thức nào ở tầng Transport phù hợp với dịch vụ voice?",
    "options": [
      "UDP",
      "XNS",
      "HTTP",
      "TCP"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 7 (IP QoS — IntServ, DiffServ, MPLS): Đáp án chính xác là **UDP**."
  },
  {
    "uid": "Q-399",
    "orig_ids": [
      "#456b77",
      "#861e3e",
      "hw10_p192_c116"
    ],
    "chapter": 7,
    "type": "single",
    "question": "Mô hình QoS nào sau đây tập trung xử lý vấn đề tài nguyên mạng để cung cấp mức độ đảm bảo QoS cao nhất?",
    "options": [
      "best-effort",
      "IntServ",
      "soft QoS",
      "DiffServ"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 7 (IP QoS — IntServ, DiffServ, MPLS): Đáp án chính xác là **IntServ**."
  },
  {
    "uid": "Q-400",
    "orig_ids": [
      "#08e785",
      "#8e7856",
      "#d2ce1c",
      "hw10_p192_c117"
    ],
    "chapter": 7,
    "type": "single",
    "question": "QoS có thể xử lý vấn đề nào?",
    "options": [
      "Kết nối không ổn định",
      "Thiếu băng thông",
      "Cuộc gọi thoại trên mạng IP (VoIP) bị rớt (dropped) khi mạng có nhiều người truy nhập",
      "Vùng nhớ đệm (buffer) lưu trữ gói tin được gửi đến tại một kết nối mạng bị tràn"
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 7 (IP QoS — IntServ, DiffServ, MPLS): Đáp án chính xác là **Cuộc gọi thoại trên mạng IP (VoIP) bị rớt (dropped) khi mạng có nhiều người truy nhập**."
  },
  {
    "uid": "Q-401",
    "orig_ids": [
      "#0ed7e3",
      "#7e3423",
      "#c24b52",
      "hw10_p193_c118"
    ],
    "chapter": 7,
    "type": "multi",
    "question": "Các tính chất nào sau đây của một dòng streaming được gọi là QoS",
    "options": [
      "tốc độ trung bình 9.6Mbps",
      "sử dụng UDP thay cho TCP để tăng tốc độ truyền dữ liệu",
      "tỷ lệ mất mát gói tin (drop) là 5%",
      "có thể thay UDP bằng TCP để giảm tỷ lệ mất mát gói tin",
      "độ lệch xử lý giữa các gói tin (jitter) là 2.5ms",
      "số lượng gói tin được truyền là 150 gói tin"
    ],
    "correct": [
      0,
      2,
      4
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 7 (IP QoS — IntServ, DiffServ, MPLS): Đáp án chính xác là **tốc độ trung bình 9.6Mbps; tỷ lệ mất mát gói tin (drop) là 5%; độ lệch xử lý giữa các gói tin (jitter) là 2.5ms**."
  },
  {
    "uid": "Q-402",
    "orig_ids": [
      "#386e33",
      "#3b01e4",
      "#b01e43",
      "hw10_p193_c119"
    ],
    "chapter": 7,
    "type": "multi",
    "question": "Những thông tin nào được sử dụng cho modul Classifier trong router?",
    "options": [
      "Source and Destination Address",
      "Source or Destination Port",
      "Advertising Router",
      "IP TTL"
    ],
    "correct": [
      0,
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 7 (IP QoS — IntServ, DiffServ, MPLS): Đáp án chính xác là **Source and Destination Address; Source or Destination Port**."
  },
  {
    "uid": "Q-403",
    "orig_ids": [
      "#03b343",
      "#8e770b",
      "#b34380",
      "hw10_p193_c120"
    ],
    "chapter": 7,
    "type": "single",
    "question": "Khẳng định nào sau đây hàm lý mạng hỗ trợ QoS?",
    "options": [
      "Hệ thống mạng cần có khả năng mở rộng để đáp ứng nhu cầu của người dùng.",
      "Dữ liệu gửi qua mạng không bị thay đổi trong quá trình truyền.",
      "Hệ thống mạng cung cấp được dịch vụ theo các mức độ ổn định cho từng loại lưu lượng khác nhau.",
      "Dữ liệu truyền qua mạng không bị giám sát bởi một bên thứ ba."
    ],
    "correct": [
      2
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 7 (IP QoS — IntServ, DiffServ, MPLS): Đáp án chính xác là **Hệ thống mạng cung cấp được dịch vụ theo các mức độ ổn định cho từng loại lưu lượng khác nhau.**."
  },
  {
    "uid": "Q-404",
    "orig_ids": [
      "#7821b2",
      "#821b26",
      "hw10_p193_c121"
    ],
    "chapter": 7,
    "type": "single",
    "question": "Mô hình QoS nào sau đây sử dụng DSCP bits để phân loại các gói tin IP thành 64 possible nhóm dịch vụ?",
    "options": [
      "DiffServ",
      "FIFO",
      "best-effort",
      "IntServ"
    ],
    "correct": [
      0
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "DiffServ sử dụng 6 bit DSCP trong trường ToS của IPv4 header, tạo ra 2^6 = 64 mức/nhóm dịch vụ khác nhau."
  },
  {
    "uid": "Q-405",
    "orig_ids": [
      "#725939",
      "#7eff19",
      "#93903e",
      "hw10_p193_c122"
    ],
    "chapter": 7,
    "type": "multi",
    "question": "Những yếu tố nào sau đây là các nguyên nhân chính tạo ra các vấn đề QoS?",
    "options": [
      "Bad hardware",
      "Lack of bandwidth",
      "Latency and jitter",
      "Copper cables",
      "Packet loss"
    ],
    "correct": [
      1,
      2,
      4
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Kiến thức Chương 7 (IP QoS — IntServ, DiffServ, MPLS): Đáp án chính xác là **Lack of bandwidth; Latency and jitter; Packet loss**."
  },
  {
    "uid": "Q-406",
    "orig_ids": [
      "#8d8164",
      "#a28d81",
      "#ab8a28",
      "hw10_p193_c123"
    ],
    "chapter": 7,
    "type": "single",
    "question": "Mô hình toán học nào được sử dụng để cài đặt giải pháp điều khiển lưu lượng mạng?\nGợi ý: cũng được cài đặt như một phần của `qdisc` trong nhân Linux",
    "options": [
      "FIFO metering",
      "Token bucket",
      "Predictor or stacker",
      "RED"
    ],
    "correct": [
      1
    ],
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf",
      "IP - quiz thầy Hoàng kì 20252.pdf",
      "IP - quiz trong video MOOC thầy Hoàng.pdf"
    ],
    "is_extra": false,
    "explanation": "Token Bucket (thùng thẻ bài — cài đặt qua `tbf`/`htb` trong Linux TC qdisc) là mô hình toán học chuẩn để điều khiển tốc độ trung bình và lưu lượng bùng nổ (burst)."
  },
  {
    "uid": "Q-407",
    "orig_ids": [
      "#35b58f-1",
      "#5b58f3-1"
    ],
    "chapter": 7,
    "type": "short",
    "question": "Mô hình IntServ yêu cầu mỗi router cần được thiết kế và vận hành dựa trên 4 module. Hãy kể tên 4 module đó theo các mô tả:\nModule 1: cho phép router giao tiếp với các thành phần khác trên mạng để thiết lập các thông số QoS cho từng luồng truyền tin.",
    "options": [],
    "correct": "RSVP",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "4 module bắt buộc trên mỗi router IntServ (RFC 1633): RSVP (báo hiệu đặt chỗ), Scheduler (lập lịch hàng đợi), Classifier (phân loại gói), và Admission Control / Admin (quản trị kiểm soát chấp nhận)."
  },
  {
    "uid": "Q-408",
    "orig_ids": [
      "#35b58f-2",
      "#5b58f3-2"
    ],
    "chapter": 7,
    "type": "short",
    "question": "Mô hình IntServ yêu cầu mỗi router cần được thiết kế và vận hành dựa trên 4 module. Hãy kể tên 4 module đó theo các mô tả:\nModule 2: cho phép xử lý các gói tin theo các hàng đợi khác nhau",
    "options": [],
    "correct": "Scheduler",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "4 module bắt buộc trên mỗi router IntServ (RFC 1633): RSVP (báo hiệu đặt chỗ), Scheduler (lập lịch hàng đợi), Classifier (phân loại gói), và Admission Control / Admin (quản trị kiểm soát chấp nhận)."
  },
  {
    "uid": "Q-409",
    "orig_ids": [
      "#35b58f-3",
      "#5b58f3-3"
    ],
    "chapter": 7,
    "type": "short",
    "question": "Mô hình IntServ yêu cầu mỗi router cần được thiết kế và vận hành dựa trên 4 module. Hãy kể tên 4 module đó theo các mô tả:\nModule 3: cho phép router xác định các gói tin IP để đưa vào các hàng đợi phù hợp.",
    "options": [],
    "correct": "Classifier",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "4 module bắt buộc trên mỗi router IntServ (RFC 1633): RSVP (báo hiệu đặt chỗ), Scheduler (lập lịch hàng đợi), Classifier (phân loại gói), và Admission Control / Admin (quản trị kiểm soát chấp nhận)."
  },
  {
    "uid": "Q-410",
    "orig_ids": [
      "#35b58f-4",
      "#5b58f3-4"
    ],
    "chapter": 7,
    "type": "short",
    "question": "Mô hình IntServ yêu cầu mỗi router cần được thiết kế và vận hành dựa trên 4 module. Hãy kể tên 4 module đó theo các mô tả:\nModule 4: cho phép quản trị router",
    "options": [],
    "correct": "Admin / Admission Control",
    "sources": [
      "IP - quiz thầy Hoàng kì 20242.pdf",
      "IP - quiz thầy Hoàng kì 20251.pdf"
    ],
    "is_extra": false,
    "explanation": "Theo chuẩn RFC 1633 tên đầy đủ là Admission Control; trên hệ thống Daotao.ai (kỳ 20251/20252) đáp án ngắn gọn được chấm đúng là 'Admin'."
  },
  {
    "uid": "EXT-001",
    "orig_ids": [],
    "chapter": 1,
    "type": "single",
    "question": "Đặc điểm cốt lõi nhất để định nghĩa một nhà mạng thuộc tầng Tier 1 (Tier 1 Internet Backbone) là gì?",
    "options": [
      "Sở hữu cáp quang biển và bán Internet trực tiếp cho hộ gia đình (FTTH)",
      "Có thể kết nối tới mọi mạng khác trên Internet thông qua peering ngang hàng mà không phải mua transit (Default-free)",
      "Bắt buộc sử dụng giao thức OSPF để kết nối với các quốc gia khác",
      "Quản lý cấp phát địa chỉ IP toàn cầu thay cho IANA"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Bản chất của Tier 1 Network (như AT&T, CenturyLink/Level3, NTT, Telia...) là vùng lõi Default-free: họ kết nối peering ngang hàng với các Tier 1 khác dựa trên Peering Policy để vươn tới toàn bộ Internet mà không phải trả tiền mua transit từ cấp cao hơn."
  },
  {
    "uid": "EXT-002",
    "orig_ids": [],
    "chapter": 1,
    "type": "single",
    "question": "Tại sao các ISP cấp quốc gia (Tier 3 như FPT, VNPT, Viettel) thường kết nối peering với nhau thông qua IXP (Internet Exchange Point, ví dụ VNIX)?",
    "options": [
      "Để thay thế hoàn toàn nhu cầu mua kết nối quốc tế từ Tier 2",
      "Để lưu lượng trao đổi nội địa đi trực tiếp giữa các ISP trong nước, giảm độ trễ và tiết kiệm chi phí thuê băng thông quốc tế (transit)",
      "Vì giao thức BGP không cho phép hai ISP kết nối gián tiếp qua Tier 2",
      "Để chia sẻ chung một bảng định tuyến OSPF Area 0"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Kết nối peering qua IXP giúp lưu lượng giữa các khách hàng của các ISP khác nhau trong cùng quốc gia trao đổi trực tiếp tại điểm trung chuyển nội địa, giảm phụ thuộc đường truyền quốc tế (uplink Tier 2), hạ độ trễ và tối ưu chi phí."
  },
  {
    "uid": "EXT-003",
    "orig_ids": [],
    "chapter": 1,
    "type": "single",
    "question": "Khi máy tính A (IP: 192.168.1.10, MAC: AA-AA) gửi một gói tin IP tới máy chủ S (IP: 10.0.0.20, MAC: SS-SS) đi qua Switch S1 → Router R (cổng e0: 192.168.1.1/MAC R0; cổng e1: 10.0.0.1/MAC R1) → Switch S2 → S. Trên đoạn cáp từ Switch S2 đến máy chủ S, thông tin địa chỉ trong khung dữ liệu là gì?",
    "options": [
      "MAC nguồn: AA-AA, MAC đích: SS-SS | IP nguồn: 192.168.1.10, IP đích: 10.0.0.20",
      "MAC nguồn: R1, MAC đích: SS-SS | IP nguồn: 10.0.0.1, IP đích: 10.0.0.20",
      "MAC nguồn: R1, MAC đích: SS-SS | IP nguồn: 192.168.1.10, IP đích: 10.0.0.20",
      "MAC nguồn: R0, MAC đích: SS-SS | IP nguồn: 192.168.1.10, IP đích: 10.0.0.20"
    ],
    "correct": [
      2
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Nguyên lý bất biến của IP Internetworking (không NAT): Địa chỉ IP nguồn/đích giữ nguyên end-to-end (192.168.1.10 → 10.0.0.20). Chỉ có địa chỉ MAC thay đổi theo từng bước nhảy (hop): trên chặng cuối từ Router R ra cổng e1 tới S, MAC nguồn là R1 và MAC đích là SS-SS (Switch tầng 2 không đổi MAC)."
  },
  {
    "uid": "EXT-004",
    "orig_ids": [],
    "chapter": 1,
    "type": "single",
    "question": "Hiện tượng chồng lấn địa chỉ IP (IP Overlapping) xảy ra khi máy X có cấu hình 192.168.3.100/22 thực hiện ping tới máy A có IP 192.168.1.20/24 (ở một LAN khác qua router). Điều gì xảy ra ngay tại máy X?",
    "options": [
      "Máy X gửi gói tin ra Default Gateway và router sẽ báo lỗi ICMP Redirect",
      "Máy X tính Net ID của cả chính nó và đích A đều là 192.168.0.0/22 nên tưởng A cùng LAN, phát ARP tìm A thay vì gửi ra Gateway",
      "Gói tin đến được A nhưng gói Echo Reply từ A bị rơi tại router",
      "Hệ điều hành trên X tự động thu hẹp mặt nạ mạng xuống /24 để gửi gói tin"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Dải /22 chứa 192.168.3.100 có địa chỉ mạng là 192.168.0.0/22 (từ 192.168.0.0 đến 192.168.3.255), trùm lên cả 192.168.1.20! Do đó giải thuật gửi gói IP tại trạm X xác định đích thuộc 'nội bộ' và không đẩy gói tin lên Gateway."
  },
  {
    "uid": "EXT-005",
    "orig_ids": [],
    "chapter": 1,
    "type": "single",
    "question": "Trong giao thức ICMP, cặp thông điệp nào dùng để thông báo lỗi 'Hết thời gian sống TTL của gói tin IP' (nền tảng của công cụ traceroute/tracepath)?",
    "options": [
      "Type 0, Code 0",
      "Type 3, Code 1",
      "Type 8, Code 0",
      "Type 11, Code 0"
    ],
    "correct": [
      3
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "ICMP Type 11 (Time Exceeded), Code 0 thông báo TTL của gói tin IP đã giảm về 0 tại router trung gian. Công cụ traceroute tăng dần TTL = 1, 2, 3... để thu thập IP của từng router dọc đường từ các gói Type 11 Code 0 trả về."
  },
  {
    "uid": "EXT-006",
    "orig_ids": [],
    "chapter": 1,
    "type": "multi",
    "question": "Trong Linux `iptables`, một gói tin IP đi XUYÊN QUA router (từ mạng A sang mạng B, không có đích là chính router) sẽ lần lượt đi qua những Chain nào?",
    "options": [
      "PREROUTING",
      "INPUT",
      "FORWARD",
      "OUTPUT",
      "POSTROUTING"
    ],
    "correct": [
      0,
      2,
      4
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Gói tin đi qua router (routing forwarding path) đi theo trình tự: PREROUTING (vừa vào card mạng, trước bước routing) → Quyết định Routing → FORWARD (đi xuyên qua router) → POSTROUTING (chuẩn bị ra card mạng đích). Hai chain INPUT và OUTPUT chỉ dành cho gói tin tới hoặc phát từ tiến trình cục bộ trên chính máy đó."
  },
  {
    "uid": "EXT-007",
    "orig_ids": [],
    "chapter": 1,
    "type": "single",
    "question": "Khi router nhận một gói tin IP mà địa chỉ đích không khớp với bất kỳ dòng nào trong bảng định tuyến (kể cả không có Default Route / Gateway of Last Resort), router sẽ làm gì?",
    "options": [
      "Broadcast gói tin ra tất cả các cổng để tìm mạng đích",
      "Giữ gói tin trong hàng đợi 30 giây chờ giao thức định tuyến động cập nhật",
      "Hủy gói tin (Drop) và gửi thông điệp ICMP Destination Unreachable về địa chỉ IP nguồn",
      "Trả gói tin ngược lại đúng cổng vừa nhận vào"
    ],
    "correct": [
      2
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Theo giải thuật chuyển tiếp gói tin IP chuẩn: kiểm tra Directly Connected → Remote Network (Longest Prefix Match) → Gateway of Last Resort (0.0.0.0/0). Nếu tất cả đều không khớp, router Drop gói tin và gửi ICMP Destination Unreachable (Type 3) về trạm nguồn."
  },
  {
    "uid": "EXT-008",
    "orig_ids": [],
    "chapter": 1,
    "type": "boolean",
    "question": "Nếu máy A gửi gói tin IP đến máy X thành công (đường định tuyến chiều đi A → X thông suốt), thì chắc chắn gói tin trả lời từ X về A cũng sẽ đến được A.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Sai! Định tuyến IP là độc lập trên từng router (hop-by-hop) và không có kết nối (connectionless). Đường đi chiều A → X thông hoàn toàn không đảm bảo các router có route cho chiều về X → A (đây là nguyên nhân phổ biến gây lỗi 'Request timed out' khi ping)."
  },
  {
    "uid": "EXT-009",
    "orig_ids": [],
    "chapter": 1,
    "type": "single",
    "question": "Một mạng con có địa chỉ IP một máy trạm là 172.16.45.130/26. Địa chỉ mạng (Net ID) và địa chỉ quảng bá (Broadcast) của mạng con này lần lượt là:",
    "options": [
      "172.16.45.0 và 172.16.45.255",
      "172.16.45.128 và 172.16.45.191",
      "172.16.45.128 và 172.16.45.255",
      "172.16.45.64 và 172.16.45.191"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Với /26, số bit host = 32 - 26 = 6 → bước nhảy (block size) ở octet thứ 4 là 2^6 = 64. Các dải con là .0–.63, .64–.127, .128–.191, .192–.255. Vì 130 nằm trong [128, 191] nên Net ID = 172.16.45.128 và Broadcast = 172.16.45.191."
  },
  {
    "uid": "EXT-010",
    "orig_ids": [],
    "chapter": 1,
    "type": "single",
    "question": "Vì sao nói kiến trúc Internet về mặt quản trị là 'phân cấp' (AS, LAN, Backbone) nhưng về mặt truyền gói tin IP thực tế lại là mô hình 'phẳng' (flat)?",
    "options": [
      "Vì mọi máy tính trên Internet đều nằm chung một miền broadcast tầng 2",
      "Vì gói tin IP chỉ chứa địa chỉ đích phẳng và được chuyển tiếp lần lượt store-and-forward từng bước nhảy (hop-by-hop) qua các router mà không cần biết cấu trúc phân cấp quản lý",
      "Vì mọi router trên thế giới đều chạy chung một tiến trình OSPF",
      "Vì IPv4 chỉ hỗ trợ tối đa 3 cấp mạng"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Dù tổ chức hành chính chia thành LAN, AS, Tier 1/2/3, ở mặt phẳng chuyển tiếp (Data Plane), mỗi router chỉ làm duy nhất một việc: nhận gói IP, tra bảng định tuyến tìm next-hop, và đẩy tiếp (store & forward) cho đến tận đích."
  },
  {
    "uid": "EXT-011",
    "orig_ids": [],
    "chapter": 2,
    "type": "single",
    "question": "Trong kiến trúc bên trong một router hiện đại, sự khác biệt cốt lõi giữa RIB (Routing Information Base) và FIB (Forwarding Information Base) là gì?",
    "options": [
      "RIB nằm ở Data Plane còn FIB nằm ở Control Plane",
      "RIB (Control Plane) lưu tất cả các tuyến học được từ giao thức định tuyến (kể cả tuyến dự phòng); FIB (Data Plane) chỉ trích xuất các tuyến tối ưu nhất để chuyển tiếp gói tin tốc độ cao",
      "RIB chỉ dùng cho RIP, còn FIB chỉ dùng cho OSPF",
      "RIB lưu địa chỉ MAC, còn FIB lưu địa chỉ IP"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Control Plane vận hành các giao thức định tuyến động để xây dựng RIB (chứa toàn bộ tuyến ứng viên). Từ RIB, router chọn ra tuyến tốt nhất (best path) nạp xuống FIB ở Data Plane để thực hiện chuyển tiếp gói tin IP."
  },
  {
    "uid": "EXT-012",
    "orig_ids": [],
    "chapter": 2,
    "type": "single",
    "question": "Cơ chế Split Horizon trong RIP giải quyết được vòng lặp định tuyến trong trường hợp nào và KHÔNG giải quyết được trường hợp nào?",
    "options": [
      "Giải quyết được mọi vòng lặp trong mạng bất kể số lượng router",
      "Chặn được vòng lặp giữa 2 router trực tiếp (loop bé), nhưng KHÔNG chặn được vòng lặp lớn từ 3 router trở lên (Big Loop Case)",
      "Chỉ chặn được vòng lặp lớn từ 3 router trở lên, không chặn được loop 2 router",
      "Chỉ hoạt động trên RIPv1, bị loại bỏ trên RIPv2"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Split Horizon cấm router gửi lại một RTE về chính láng giềng đã dạy nó RTE đó → chặn đứng loop 2 router (R6 ↔ Rn). Tuy nhiên với vòng 3+ router (R6 → Rn → R7 → R6), tin đi vòng qua R7 quay lại R6 nên Split Horizon không phát hiện được — cần kết hợp Max Metric = 16, Route Poisoning và Holddown Timer (180s)."
  },
  {
    "uid": "EXT-013",
    "orig_ids": [],
    "chapter": 2,
    "type": "single",
    "question": "Trong cơ chế Route Poisoning của RIP, khi một router nhận được bản tin RTE có Metric = 16 (∞) từ láng giềng đang là next-hop của tuyến đó, ngoại lệ xử lý quan trọng xảy ra là gì?",
    "options": [
      "Router bỏ qua ngay vì 16 lớn hơn metric hiện tại trong RIB",
      "Router BẮT BUỘC cập nhật tuyến đó thành Metric = ∞ (trái với quy tắc thông thường chỉ nhận metric nhỏ hơn) và kích hoạt Holddown Timer (180s)",
      "Router lập tức gửi ICMP Redirect về nguồn",
      "Router tắt toàn bộ tiến trình ripd trong 180 giây"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Bình thường RIP chỉ thay thế RTE cũ bằng RTE mới nếu metric mới NHỎ HƠN. Riêng Route Poisoning là ngoại lệ bắt buộc: khi nhận metric = 16 từ láng giềng cấp tuyến, router phải ghi nhận ngay tuyến hỏng và bật Holddown Timer (180s) để bỏ qua các tin cập nhật cũ sai lệch từ router khác."
  },
  {
    "uid": "EXT-014",
    "orig_ids": [],
    "chapter": 2,
    "type": "single",
    "question": "Tại sao với băng thông tham chiếu mặc định (10^8 bps = 100 Mbps), OSPF lại gặp vấn đề định tuyến dưới tối ưu trên các mạng backbone hiện đại có cả Fast Ethernet (100 Mbps), Gigabit Ethernet (1 Gbps) và 10 Gbps?",
    "options": [
      "Vì công thức Cost = 10^8 / Bandwidth làm tất cả các đường truyền ≥ 100 Mbps đều bị làm tròn thành Cost = 1, khiến OSPF không phân biệt được đường 100 Mbps với đường 10 Gbps",
      "Vì OSPF không hỗ trợ cổng Ethernet tốc độ trên 100 Mbps",
      "Vì đường 10 Gbps sẽ cho Cost = 0 gây lỗi chia cho 0 trong Dijkstra",
      "Vì Cost tỷ lệ thuận với băng thông nên đường 10 Gbps bị ưu tiên thấp nhất"
    ],
    "correct": [
      0
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Theo công thức chuẩn Cost = max(1, floor(10^8 / BW_bps)), cả 100 Mbps (10^8/10^8 = 1), 1 Gbps (0.1 → 1) và 10 Gbps (0.01 → 1) đều nhận Cost = 1! Trong thực tế quản trị viên phải nâng Reference Bandwidth (auto-cost reference-bandwidth) hoặc gán `ospf cost` thủ công."
  },
  {
    "uid": "EXT-015",
    "orig_ids": [],
    "chapter": 2,
    "type": "single",
    "question": "Khi router OSPF nhận được một LSA đã tồn tại trong LSDB nhưng có giá trị `LS Sequence Number` NHỎ HƠN (cũ hơn) bản ghi đang lưu trong LSDB của chính nó, router sẽ xử lý thế nào?",
    "options": [
      "Cập nhật đè vào LSDB và chạy lại thuật toán SPF",
      "Bỏ qua (Ignore) và không gửi bất kỳ gói tin nào",
      "Gửi ngược lại một gói LSU (OSPF Type 4) chứa bản LSA mới hơn từ LSDB của mình cho láng giềng đó",
      "Xóa bản ghi trong LSDB và gửi gói Hello mới"
    ],
    "correct": [
      2
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Theo lưu đồ xử lý nhận LSA (Slide 37 Chương 2): Nếu Seq# nhận được == Seq# hiện có → Ignore; Nếu lớn hơn → cập nhật LSDB, gửi LSAck, Flood và chạy lại SPF; Nếu NHỎ hơn (láng giềng đang giữ bản cũ) → gửi trả LSU chứa bản mới hơn từ LSDB của mình để đồng bộ cho láng giềng."
  },
  {
    "uid": "EXT-016",
    "orig_ids": [],
    "chapter": 2,
    "type": "single",
    "question": "Tại sao trong một mạng transit (ví dụ 4 router cùng nối vào một Switch Ethernet), OSPF bắt buộc phải bầu Designated Router (DR) và phát Network-LSA (Type 2)?",
    "options": [
      "Để DR thay thế hoàn toàn chức năng chuyển tiếp gói tin IP ở Data Plane cho cả 4 router",
      "Để tạo một nút giả (pseudonode) đại diện cho mạng transit trên đồ thị LSDB, tránh việc mô tả sai topo thành kết nối full-mesh điểm-điểm giữa mọi cặp router và giảm số lượng quan hệ adjacency",
      "Vì Router-LSA (Type 1) không thể chứa thông tin Cost của cổng Ethernet",
      "Để chặn gói tin OSPF không tràn sang Area khác"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Network-LSA (Type 2) không mang trường Cost (cost vẫn nằm trong Router-LSA của từng router), nhưng nó liệt kê danh sách Attached Routers nối vào cùng mạng transit giúp mọi router vẽ chính xác đồ thị hình sao quanh mạng transit thay vì full-mesh, đồng thời giảm số phiên đồng bộ từ N(N-1)/2 xuống O(N)."
  },
  {
    "uid": "EXT-017",
    "orig_ids": [],
    "chapter": 2,
    "type": "single",
    "question": "Sự khác biệt bản chất giữa External Metric Type E1 (bit E = 0) và E2 (bit E = 1 — mặc định) trong OSPF External-LSA (Type 5) là gì?",
    "options": [
      "E1 chỉ chạy trong Area 0, còn E2 chạy ở Stub Area",
      "E1 cộng dồn cả chi phí nội vùng đến ASBR lẫn chi phí ngoài; E2 chỉ so sánh chi phí ngoài (coi chi phí ngoài thống trị và không cộng chi phí nội vùng vào metric hiển thị)",
      "E1 dùng cho RIP, còn E2 dùng cho BGP",
      "E2 luôn được ưu tiên chọn trước E1 khi có cùng prefix"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Trong Type 5 LSA: E=0 (E1) cộng tổng (Internal OSPF Cost đến ASBR + External Cost), phù hợp khi có nhiều ASBR cùng quảng bá một mạng ngoài để chọn ASBR gần hơn. E=1 (E2, mặc định) giữ nguyên External Cost không cộng Internal Cost (chỉ xét Internal Cost khi External Cost bằng nhau), và luôn ưu tiên E1 hơn E2."
  },
  {
    "uid": "EXT-018",
    "orig_ids": [],
    "chapter": 2,
    "type": "single",
    "question": "Trường `Forwarding Address` trong OSPF External-LSA (Type 5) có giá trị KHÁC `0.0.0.0` (ví dụ bằng IP của router ngoài Rx) nhằm giải quyết vấn đề thực tế nào?",
    "options": [
      "Cho phép các router OSPF gửi gói tin trực tiếp tới Rx (khi nằm trên cùng mạng transit/switch chung với ASBR) để tránh đi vòng (sub-optimal routing) qua ASBR",
      "Bắt buộc mọi gói tin phải đi vòng qua ABR trước khi tới ASBR",
      "Thay thế cho trường Router ID của ASBR khi ASBR bị lỗi",
      "Cho phép External-LSA đi xuyên vào Totally Stubby Area"
    ],
    "correct": [
      0
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Nếu Forwarding Address = 0.0.0.0, các router OSPF phải đẩy gói tin về ASBR. Khi ASBR và router ngoại Rx nằm chung một segment Ethernet với một router OSPF khác (như R3 trong câu hỏi #64ad4a), ASBR điền IP của Rx vào Forwarding Address để R3 đẩy thẳng sang Rx không cần đi vòng qua ASBR!"
  },
  {
    "uid": "EXT-019",
    "orig_ids": [],
    "chapter": 2,
    "type": "single",
    "question": "Tại sao OSPF Multi-Area cần đến ASBR-Summary-LSA (Type 4) và ai là thiết bị tạo ra Type 4 LSA?",
    "options": [
      "Do ASBR tạo ra để quảng bá dải mạng ngoài AS vào Area 0",
      "Do ABR tạo ra và phát vào các Area khác để chỉ đường đi tới ASBR (vì Router-LSA Type 1 của ASBR bị chặn lại ở ranh giới Area)",
      "Do DR tạo ra để quảng bá địa chỉ các router trong Stub Area",
      "Do Backbone Router tạo ra để thay thế cho Summary-LSA Type 3"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "External-LSA (Type 5) tràn qua toàn AS nhưng chỉ ghi Advertising Router = Router ID của ASBR. Các router nằm khác Area với ASBR không nhận được Router-LSA của ASBR nên không biết ASBR ở đâu → ABR phải sinh ra Type 4 (Link State ID = ASBR Router ID) để dẫn đường tới ASBR."
  },
  {
    "uid": "EXT-020",
    "orig_ids": [],
    "chapter": 2,
    "type": "single",
    "question": "So sánh bảng định tuyến của một router nội vùng nằm trong **Stub Area** với **Totally Stubby Area (TSA)** của OSPF:",
    "options": [
      "Stub Area chặn cả Type 3 và Type 5; TSA chỉ chặn Type 5",
      "Stub Area chặn Type 5 (thay bằng default route 0.0.0.0/0) nhưng VẪN nhận Type 3 của các Area khác; TSA chặn cả Type 5 lẫn Type 3 và thay toàn bộ đường ra ngoài vùng bằng duy nhất 1 tuyến 0.0.0.0/0 từ ABR",
      "Cả hai đều có thể áp dụng cho Area 0 (Backbone Area)",
      "TSA không nhận Type 1 và Type 2 nội vùng"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Cả Stub và TSA đều không thể là Area 0 và đều giữ Type 1, Type 2 nội vùng. Điểm khác biệt: Stub Area chặn External-LSA (Type 5/4) nhưng vẫn giữ Summary-LSA (Type 3); Totally Stubby Area (`area X stub no-summary`) chặn luôn cả Type 3, thu gọn bảng định tuyến tối đa chỉ còn mạng nội vùng + 1 dòng 0.0.0.0/0."
  },
  {
    "uid": "EXT-021",
    "orig_ids": [],
    "chapter": 3,
    "type": "single",
    "question": "BGP sử dụng giao thức tầng giao vận và số hiệu cổng nào để thiết lập phiên làm việc giữa các BGP peers?",
    "options": [
      "UDP cổng 520",
      "Chạy trực tiếp trên IP với Protocol Number 89",
      "TCP cổng 179",
      "UDP và TCP cổng 646"
    ],
    "correct": [
      2
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "BGP chạy trên TCP cổng 179 để tận dụng cơ chế truyền tin cậy, kiểm soát luồng và cho phép hai router iBGP không nối trực tiếp vật lý vẫn thiết lập phiên BGP xuyên qua mạng IGP nội bộ."
  },
  {
    "uid": "EXT-022",
    "orig_ids": [],
    "chapter": 3,
    "type": "single",
    "question": "Dải số hiệu AS (ASN 16-bit) nào được quy hoạch dành riêng cho Private AS (dùng nội bộ, không quảng bá ra Internet công cộng)?",
    "options": [
      "1 – 1023",
      "1024 – 32767",
      "64512 – 65535",
      "49152 – 64511"
    ],
    "correct": [
      2
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Trong không gian ASN 16-bit (0–65535), dải 64512–65535 được dành làm Private ASN (tương tự ý tưởng Private IPv4), thường dùng trong bài lab và mạng nội bộ không trực tiếp quảng bá độc lập ra Internet."
  },
  {
    "uid": "EXT-023",
    "orig_ids": [],
    "chapter": 3,
    "type": "single",
    "question": "Trong 4 loại bản tin BGP (`OPEN`, `UPDATE`, `NOTIFICATION`, `KEEPALIVE`), thông tin về `Withdrawn Routes`, `Path Attributes` (AS_PATH, NEXT_HOP, LOCAL_PREF...) và `NLRI` nằm trong loại bản tin nào?",
    "options": [
      "OPEN (Type 1)",
      "UPDATE (Type 2)",
      "NOTIFICATION (Type 3)",
      "KEEPALIVE (Type 4)"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Bản tin BGP UPDATE (Type 2) thực hiện cả hai nhiệm vụ cốt lõi: rút bỏ các tuyến không còn khả dụng (Withdrawn Routes) và quảng bá các prefix mới (NLRI) kèm các thuộc tính đường đi (Path Attributes)."
  },
  {
    "uid": "EXT-024",
    "orig_ids": [],
    "chapter": 3,
    "type": "single",
    "question": "Theo quy trình chọn đường tốt nhất của BGP (BGP Decision Process), nếu một router học được 2 tuyến tới cùng prefix 203.162.0.0/16 với các thuộc tính sau:\n- Tuyến 1: Weight = 100, Local Pref = 150, AS_PATH = [65200 65300 65400], Origin = ?\n- Tuyến 2: Weight = 100, Local Pref = 100, AS_PATH = [65500], Origin = i\nRouter BGP sẽ chọn tuyến nào?",
    "options": [
      "Tuyến 2 vì AS_PATH ngắn hơn (1 hop so với 3 hop)",
      "Tuyến 2 vì Origin là IGP (i) tốt hơn Incomplete (?)",
      "Tuyến 1 vì Local Preference cao hơn (150 > 100) được xét trước AS_PATH và Origin",
      "Cân bằng tải đều cả 2 tuyến"
    ],
    "correct": [
      2
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Thứ tự ưu tiên BGP Decision Process: (1) Weight cao hơn → (2) Local Preference cao hơn → (3) Local route → (4) AS_PATH ngắn hơn → (5) Origin (i > e > ?) → (6) MED nhỏ hơn. Ở đây Weight bằng nhau (100), nên Local Preference (150 > 100) quyết định chọn Tuyến 1 ngay ở bước 2!"
  },
  {
    "uid": "EXT-025",
    "orig_ids": [],
    "chapter": 3,
    "type": "single",
    "question": "Thứ tự ưu tiên của thuộc tính `ORIGIN` (bước 5 trong BGP Decision Process) từ cao xuống thấp là gì?",
    "options": [
      "Incomplete (?) > EGP (e) > IGP (i)",
      "IGP (i) > EGP (e) > Incomplete (?)",
      "EGP (e) > IGP (i) > Incomplete (?)",
      "IGP (i) > Incomplete (?) > EGP (e)"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "BGP ưu tiên mã Origin thấp nhất theo thứ tự: IGP (`i` — tuyến khai báo gốc bằng lệnh `network`) > EGP (`e` — giao thức EGP cổ) > Incomplete (`?` — tuyến đưa vào bằng `redistribute`)."
  },
  {
    "uid": "EXT-026",
    "orig_ids": [],
    "chapter": 3,
    "type": "single",
    "question": "Khi router biên R4.3 (AS 65400) nhận prefix `10.0.0.0/8` từ router R3 (AS 65300, IP 192.168.3.1) qua eBGP rồi chuyển tiếp qua **iBGP** cho router R4 (cùng AS 65400), các thuộc tính `NEXT_HOP` và `AS_PATH` mà R4 nhận được sẽ thay đổi như thế nào?",
    "options": [
      "NEXT_HOP đổi thành IP của R4.3 và AS_PATH thêm 65400 vào đầu",
      "NEXT_HOP đổi thành IP của R4.3 nhưng AS_PATH giữ nguyên",
      "Cả NEXT_HOP (vẫn là 192.168.3.1) và AS_PATH đều được GIỮ NGUYÊN",
      "NEXT_HOP giữ nguyên nhưng AS_PATH thêm 65400 vào đầu"
    ],
    "correct": [
      2
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Nguyên tắc vàng của iBGP: Khi quảng bá trong nội bộ cùng một AS, router KHÔNG đổi NEXT_HOP (vẫn là 192.168.3.1 của R3) và KHÔNG thêm ASN của mình vào AS_PATH. Do đó R4 phải nhờ IGP nội bộ tìm đường tới 192.168.3.1 (Next-hop BGP ≠ Next-hop IP routing)."
  },
  {
    "uid": "EXT-027",
    "orig_ids": [],
    "chapter": 3,
    "type": "single",
    "question": "Vấn đề **BGP Synchronization (Đồng bộ hóa BGP – IGP)** trong một AS trung chuyển (Transit AS) gây ra hậu quả gì nếu không được xử lý?",
    "options": [
      "Các router BGP không thiết lập được kết nối TCP 179",
      "Gây hố đen mất gói tin (Black-hole): router biên đã quảng bá prefix ra eBGP cho AS kế tiếp, nhưng các router chỉ chạy IGP ở lõi AS trung chuyển chưa biết tuyến tới prefix đó nên drop gói tin",
      "Làm bảng định tuyến OSPF bị tràn lặp vô hạn",
      "Làm mất địa chỉ IPv4 của các RIR"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Vì iBGP chạy xuyên qua các router lõi IGP nên tin BGP có thể lan tới biên bên kia và quảng bá ra eBGP trước khi các router lõi IGP biết đường đi tới mạng đích. Khi lưu lượng từ AS ngoài đổ vào, các router lõi IGP không có route trong FIB nên hủy gói tin."
  },
  {
    "uid": "EXT-028",
    "orig_ids": [],
    "chapter": 3,
    "type": "single",
    "question": "Trình tự 3 cấu trúc bảng xử lý bên trong một router BGP từ lúc nhận bản tin UPDATE đến lúc phát bản tin UPDATE sang peer tiếp theo là:",
    "options": [
      "FIB → Loc-RIB → Adj-RIB-In → Adj-RIB-Out",
      "Adj-RIB-In → (Import Policy) → Loc-RIB (Best Route) → (Export Policy) → Adj-RIB-Out",
      "Adj-RIB-Out → Loc-RIB → Adj-RIB-In",
      "LSDB → Adj-RIB-In → FIB → Adj-RIB-Out"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "6 bước xử lý nội bộ BGP router: Nhận UPDATE vào Adj-RIB-In → áp dụng Import Policy → chọn tuyến tốt nhất vào Loc-RIB → đẩy xuống FIB & redistribute IGP nếu cần → áp dụng Export Policy đưa vào Adj-RIB-Out để gửi peer kế tiếp."
  },
  {
    "uid": "EXT-029",
    "orig_ids": [],
    "chapter": 3,
    "type": "single",
    "question": "Nguyên nhân nào khiến bảng định tuyến BGP toàn cầu (FIB) phình to vượt mốc 1 triệu prefix và ngày càng khó gộp tuyến (Route Aggregation) từ sau năm 2011?",
    "options": [
      "Vì chuẩn BGP-4 không hỗ trợ CIDR",
      "Vì cạn kiệt IPv4 khiến xuất hiện thị trường mua bán và chính sách chuyển nhượng xuyên vùng (Inter-RIR Transfer Policy), làm phá vỡ tính liên tục địa lý của các khối địa chỉ IP",
      "Vì giao thức BGP tự động tách mọi block /16 thành các /24",
      "Vì IPv6 bắt buộc mỗi máy tính có 1 dòng riêng trong bảng BGP"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Gộp tuyến (Route Aggregation) đòi hỏi các khối IP phân bổ liên tục theo phân cấp IANA → 5 RIR → ISP. Khi IANA/APNIC/RIPE cạn kiệt IPv4 (2011–2012) và mở Inter-RIR Transfer mua bán lẻ block IPv4 khắp thế giới, các prefix bị phân mảnh không thể gộp được nữa."
  },
  {
    "uid": "EXT-030",
    "orig_ids": [],
    "chapter": 3,
    "type": "single",
    "question": "Cơ quan quản lý tài nguyên Internet cấp khu vực (RIR) phụ trách phân bổ địa chỉ IP và ASN cho khu vực Châu Á – Thái Bình Dương (bao gồm Việt Nam thông qua VNNIC) là:",
    "options": [
      "ARIN",
      "RIPE NCC",
      "APNIC",
      "LACNIC"
    ],
    "correct": [
      2
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "IANA phân bổ tài nguyên cho 5 RIR: APNIC (Châu Á – Thái Bình Dương, nơi VNNIC xin cấp IP cho Việt Nam), ARIN (Bắc Mỹ), RIPE NCC (Châu Âu/Trung Đông), LACNIC (Mỹ Latinh), AFRINIC (Châu Phi)."
  },
  {
    "uid": "EXT-031",
    "orig_ids": [],
    "chapter": 4,
    "type": "single",
    "question": "Thứ tự 4 thông điệp chuẩn (DORA) và các cổng UDP sử dụng trong quá trình cấp phát địa chỉ IP động bằng giao thức DHCP là gì?",
    "options": [
      "DISCOVER → REQUEST → OFFER → ACK (TCP cổng 67/68)",
      "DISCOVER → OFFER → REQUEST → ACK (UDP: Client cổng 68, Server cổng 67)",
      "OFFER → DISCOVER → REQUEST → ACK (UDP: Client cổng 67, Server cổng 68)",
      "DISCOVER → OFFER → ACK → REQUEST (UDP cổng 53)"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Quy trình DORA của DHCP chạy trên UDP (Client port 68 ↔ Server port 67): Client broadcast DHCPDISCOVER (0.0.0.0:68 → 255.255.255.255:67) → Server gửi DHCPOFFER → Client broadcast DHCPREQUEST → Server chốt DHCPACK → Client kiểm tra trùng bằng ARP (nếu trùng gửi DHCPDECLINE)."
  },
  {
    "uid": "EXT-032",
    "orig_ids": [],
    "chapter": 4,
    "type": "single",
    "question": "Trong chuẩn IEEE 802.1Q Tagged VLAN, thẻ 802.1Q chèn vào khung Ethernet có kích thước bao nhiêu byte, gồm các trường nào và đẩy kích thước khung Ethernet tối đa lên bao nhiêu byte?",
    "options": [
      "2 bytes (TPID + VID), kích thước khung tối đa 1520 bytes",
      "4 bytes (TPID 0x8100 [16b], User Priority 802.1p [3b], CFI [1b], VID [12b]), kích thước khung tối đa 1522 bytes",
      "8 bytes (TPID + MAC + VID), kích thước khung tối đa 1526 bytes",
      "4 bytes (IP + VID), kích thước khung tối đa 1500 bytes"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Thẻ 802.1Q dài đúng 4 byte nằm ngay sau Source MAC: TPID = 0x8100 (2B) + TCI (2B gồm Priority 3 bit, CFI 1 bit, VLAN ID 12 bit → tối đa 4096 giá trị). Nhờ cộng thêm 4 byte, max Ethernet frame tăng từ 1518 byte lên 1522 byte."
  },
  {
    "uid": "EXT-033",
    "orig_ids": [],
    "chapter": 4,
    "type": "single",
    "question": "Tại sao hai máy tính cắm cùng một Switch vật lý nhưng thuộc hai VLAN khác nhau (ví dụ VLAN 10 và VLAN 20) lại KHÔNG thể truyền dữ liệu trực tiếp cho nhau ở tầng 2 mà bắt buộc phải đi qua Router hoặc Layer 3 Switch?",
    "options": [
      "Vì VLAN thay đổi cấu trúc gói tin IP tầng 3",
      "Vì VLAN chia tách miền quảng bá (Broadcast Zone); giao thức ARP tìm địa chỉ MAC hoạt động bằng broadcast tầng 2 nên không thể vượt qua ranh giới giữa hai VLAN",
      "Vì Switch tự động mã hóa dữ liệu khác nhau cho từng VLAN",
      "Vì hai VLAN khác nhau bắt buộc phải dùng hai giao thức tầng vận chuyển khác nhau"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Bản chất cốt lõi của VLAN là phân tách Broadcast Zone tầng 2. Vì gói tin ARP Request là broadcast tầng 2 nên bị chặn lại trong phạm vi từng VLAN → các máy khác VLAN không thể phân giải MAC của nhau mà phải định tuyến liên VLAN (Inter-VLAN routing) ở tầng 3."
  },
  {
    "uid": "EXT-034",
    "orig_ids": [],
    "chapter": 4,
    "type": "single",
    "question": "Trong mô hình thiết kế mạng doanh nghiệp 3 tầng của Cisco sử dụng Layer 3 Switch, vai trò của 3 tầng theo thứ tự từ người dùng cuối lên lõi là:",
    "options": [
      "Core (cắm máy trạm) → Distribution (ra Internet) → Access (backbone tốc độ cao)",
      "Access (kết nối máy trạm, triển khai VLAN) → Distribution (tập trung các Access switch, định tuyến/chính sách) → Core (backbone tốc độ cao chịu tải lớn)",
      "Physical → Data Link → Network",
      "Edge → DMZ → Public"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Mô hình 3 tầng Cisco: Access Layer kết nối trực tiếp end-user và áp VLAN; Distribution Layer tổng hợp lưu lượng từ các Access Switch và áp đặt chính sách; Core Layer làm xương sống tốc độ cực cao nối giữa các khối Distribution và router biên."
  },
  {
    "uid": "EXT-035",
    "orig_ids": [],
    "chapter": 4,
    "type": "single",
    "question": "Sự khác biệt cơ bản giữa Basic NAT và NAPT (One-to-Many NAT / PAT) là gì?",
    "options": [
      "Basic NAT hoạt động ở tầng 2, còn NAPT hoạt động ở tầng 3",
      "Basic NAT ánh xạ 1-1 ở tầng 3 (1 IP public chỉ phục vụ 1 máy private tại một thời điểm); NAPT hoạt động ở tầng 3 & 4, ánh xạ cả cặp (IP : Port) giúp nhiều máy private dùng chung đồng thời 1 IP public",
      "Basic NAT hỗ trợ kết nối Inbound, còn NAPT chỉ hỗ trợ Outbound",
      "Basic NAT dùng cho IPv6, còn NAPT dùng cho IPv4"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Basic NAT chỉ sửa địa chỉ IP (tầng 3) nên cần 1 IP public cho mỗi máy private truy cập đồng thời. NAPT sửa đồng thời IP (tầng 3) và số cổng TCP/UDP (tầng 4) kết hợp bảng ánh xạ `(Private IP:Port) ⇔ (Public IP:Port)` nên hàng trăm máy trong LAN dùng chung được 1 IP public duy nhất."
  },
  {
    "uid": "EXT-036",
    "orig_ids": [],
    "chapter": 4,
    "type": "single",
    "question": "Để cho phép người dùng ngoài Internet chủ động truy cập vào một Web Server nội bộ (192.168.100.3:801) nằm sau NAT Gateway có IP public 203.162.11.25 (cổng 80), quản trị viên phải cấu hình kỹ thuật nào trên Gateway?",
    "options": [
      "ICMP Redirect",
      "NAT Port Forwarding (DNAT tĩnh tại bảng ánh xạ Gateway)",
      "DHCP Reserved IP",
      "Split Horizon"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "NAT/NAPT thông thường chỉ hỗ trợ chiều ra (Outbound). Để mở chiều vào (Inbound) tới dịch vụ nội bộ, cần cấu hình NAT Port Forwarding: ánh xạ tĩnh `203.162.11.25:80 → 192.168.100.3:801` trên Gateway (tương ứng DNAT ở chain PREROUTING)."
  },
  {
    "uid": "EXT-037",
    "orig_ids": [],
    "chapter": 4,
    "type": "single",
    "question": "Trong kiến trúc **Provider Provisioned VPN (PPVPN)** do nhà cung cấp dịch vụ triển khai, 4 thành phần thiết bị chuẩn `C, CE, PE, P` theo thứ tự từ bên trong mạng khách hàng đi vào lõi nhà mạng là:",
    "options": [
      "Customer (C) — Customer Edge (CE) — Provider Edge (PE) — Provider Core (P)",
      "Core (C) — Central Edge (CE) — Private Edge (PE) — Public (P)",
      "Client (C) — Client Encapsulator (CE) — Proxy Engine (PE) — Portal (P)",
      "Customer Edge (CE) — Customer (C) — Provider (P) — Provider Edge (PE)"
    ],
    "correct": [
      0
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Kiến trúc chuẩn PPVPN (Slide 41 Chương 4): C (thiết bị trong mạng khách hàng) → CE (router biên phía khách hàng) → PE (router biên phía nhà mạng cung cấp điểm đấu nối VPN) → P (router lõi bên trong VPN backbone của nhà mạng)."
  },
  {
    "uid": "EXT-038",
    "orig_ids": [],
    "chapter": 4,
    "type": "single",
    "question": "Ba tiêu chí an toàn thông tin cốt lõi (CIA) mà một hệ thống VPN bắt buộc phải đảm bảo khi truyền dữ liệu qua hạ tầng Internet công cộng là gì?",
    "options": [
      "Tốc độ cao (Bandwidth), Độ trễ thấp (Latency), Không mất gói (Zero Loss)",
      "Bảo mật/Mã hóa (Confidentiality), Xác thực (Authentication), Toàn vẹn dữ liệu (Integrity)",
      "Phân tán (Distribution), Tự động hóa (Automation), Định tuyến tĩnh (Static)",
      "Chia VLAN, Chạy DHCP, Chặn Port 25"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Vì VPN tận dụng mạng công cộng không tin cậy (Internet), nó bắt buộc phải đảm bảo 3 trụ cột: Confidentiality (mã hóa chống nghe lén), Authentication (xác thực người dùng/đầu cuối hợp lệ), và Integrity (đảm bảo dữ liệu không bị chỉnh sửa trên đường truyền)."
  },
  {
    "uid": "EXT-039",
    "orig_ids": [],
    "chapter": 4,
    "type": "single",
    "question": "Khi chạy lệnh `tracepath -n 192.168.1.20` từ máy `192.168.2.15` sang chi nhánh bên kia qua một đường hầm Net-to-Net VPN (`tun0`, đầu kia tunnel là `10.9.0.1`), kết quả sẽ hiển thị bao nhiêu bước nhảy (hop) đi qua các router Internet công cộng?",
    "options": [
      "Hiển thị đầy đủ tất cả 10–15 router ISP trên Internet",
      "Không hiển thị các router Internet trung gian: gói tin chỉ thấy Gateway nội bộ (192.168.2.1) → đầu kia tunnel (10.9.0.1) → đích (192.168.1.20)",
      "Báo lỗi TTL Exceeded ngay tại bước nhảy đầu tiên",
      "Chỉ hiển thị đúng 1 dòng duy nhất là 192.168.1.20"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Vì toàn bộ gói IP gốc được bọc trong gói IP ngoài (encapsulation) đi qua đường hầm giữa 2 Gateway, các router trên Internet chỉ giảm TTL của gói ngoài, không chạm tới gói gốc bên trong → với `tracepath`, toàn bộ Internet trông giống như đúng 1 hop ảo (tun0)!"
  },
  {
    "uid": "EXT-040",
    "orig_ids": [],
    "chapter": 4,
    "type": "single",
    "question": "Trong một mạng LAN có 2 router R2 (nối sang LAN nội bộ khác) và R3 (nối ra Internet). Nguyên tắc quy hoạch Default Gateway chuẩn nhất cho các máy trạm trong LAN này là gì?",
    "options": [
      "Luôn chọn router có địa chỉ IP nhỏ hơn",
      "Chọn router nằm trên hướng có lưu lượng kết nối lớn hơn/chính yếu (ví dụ R3 ra Internet), và có thể khai báo thêm route tĩnh sang R2 để tránh ICMP Redirect",
      "Cấu hình đồng thời cả hai địa chỉ vào 1 trường Default Gateway",
      "Không cấu hình Default Gateway để máy trạm tự chạy OSPF"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Khi LAN có từ 2 router trở lên, Default Gateway được chọn theo hướng có lưu lượng chính (thường là hướng ra Internet) để tối thiểu hóa hiện tượng routing vòng (ICMP Redirect); đối với các mạng nội bộ đi qua router phụ thì thêm tuyến tĩnh trên host."
  },
  {
    "uid": "EXT-041",
    "orig_ids": [],
    "chapter": 5,
    "type": "single",
    "question": "Trong kiến trúc kết nối Private DNS Server của doanh nghiệp với hệ thống DNS Internet, hai cơ chế tương tác cốt lõi `Forward` và `Delegation` có vai trò tương ứng là gì?",
    "options": [
      "Forward để DNS ngoài hỏi vào nội bộ; Delegation để DNS nội bộ hỏi ra Internet",
      "Forward để Private DNS chuyển tiếp các truy vấn tên miền Internet lên DNS cấp trên; Delegation để DNS cấp trên ủy quyền quản lý zone tên miền riêng cho Private DNS",
      "Cả hai đều dùng để đồng bộ giữa Primary DNS và Secondary DNS",
      "Forward dùng cho Email (MX), còn Delegation dùng cho Web (A)"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Private DNS dùng `Forward` khi máy trạm nội bộ hỏi tên miền bên ngoài Internet (như google.com), và dùng `Delegation` (bản ghi NS ở cấp trên) để thế giới bên ngoài biết cách tìm về Private DNS khi phân giải tên miền thuộc tổ chức."
  },
  {
    "uid": "EXT-042",
    "orig_ids": [],
    "chapter": 5,
    "type": "single",
    "question": "Theo mô hình phân vùng an toàn 4 màu trong mạng doanh nghiệp (Green, Orange, Blue, Red), vùng **Blue** đại diện cho đối tượng nào và tại sao có mức tin cậy thấp?",
    "options": [
      "Máy chủ dịch vụ công cộng (DMZ), tin cậy thấp vì nối Internet",
      "Mạng không dây (WiFi users), mức tin cậy thấp vì không kiểm soát chặt chẽ được kết nối vật lý và thiết bị cá nhân truy cập",
      "Trạm làm việc có dây nội bộ (Intranet), mức tin cậy cao nhất",
      "Các router biên BGP nối ra nhà mạng ISP"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "4 vùng màu chuẩn (Slide 11 Chương 5): Green (Intranet có dây — tin cậy cao nhất), Orange (DMZ — đặt public servers), Blue (WiFi — không kiểm soát được kết nối vật lý nên tin cậy thấp), Red (Public Internet — không tin cậy)."
  },
  {
    "uid": "EXT-043",
    "orig_ids": [],
    "chapter": 5,
    "type": "single",
    "question": "Theo ma trận thiết lập luật Firewall chuẩn cho mô hình 4 vùng (Slide 14 Chương 5), trạng thái mặc định cho chiều lưu lượng từ **Orange (DMZ) → Green (Intranet)** và **Orange (DMZ) → Firewall** là gì?",
    "options": [
      "Cả hai đều Open",
      "Orange → Green: Closed (dùng DMZ pinholes khi thật cần); Orange → Firewall: Closed (cấm hoàn toàn DNS và DHCP cho Orange)",
      "Orange → Green: Open; Orange → Firewall: Closed",
      "Orange → Green: NAT; Orange → Firewall: Open"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Máy chủ trong Orange (DMZ) tiếp xúc trực tiếp với Internet nên có nguy cơ bị chiếm quyền cao! Do đó Firewall mặc định ĐÓNG chiều Orange → Green (chỉ khoan lỗ cực hẹp gọi là DMZ pinholes nếu bắt buộc) và ĐÓNG hoàn toàn Orange → Firewall (không cấp DHCP/DNS từ firewall cho DMZ)."
  },
  {
    "uid": "EXT-044",
    "orig_ids": [],
    "chapter": 5,
    "type": "single",
    "question": "Loại tường lửa nào giải quyết được nhược điểm chống quét cổng (port scan / trinh sát) của Packet Filtering Firewall nhờ ghi nhớ ngữ cảnh và chuỗi trạng thái phiên kết nối?",
    "options": [
      "Stateless Packet Filtering Gateway",
      "Stateful Inspection Firewall",
      "Switch tầng 2",
      "DHCP Relay Agent"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Packet Filtering chỉ xét từng gói tin độc lập theo header nên dễ bị lạm dụng giao thức và quét cổng. Stateful Inspection Firewall duy trì bảng trạng thái (state/context) của từng dòng giao thông để phát hiện tần suất bất thường hoặc hành vi quét hàng loạt cổng."
  },
  {
    "uid": "EXT-045",
    "orig_ids": [],
    "chapter": 5,
    "type": "single",
    "question": "Sự khác biệt cốt lõi giữa **IDS (Intrusion Detection System)** và **IPS (Intrusion Prevention System)** là gì?",
    "options": [
      "IDS chỉ dùng Signature-based còn IPS chỉ dùng Anomaly-based",
      "IDS chỉ giám sát, phát hiện và cảnh báo hành vi xâm nhập (bị động, giống chuông báo cháy); IPS có thêm cơ chế phản ứng chủ động tự động ngăn chặn/cách ly lưu lượng độc hại ngay lập tức",
      "IDS bảo vệ phần cứng, còn IPS bảo vệ tầng IP",
      "IDS thay thế hoàn toàn Firewall, còn IPS thay thế Router"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "IDS hoạt động bị động (Detection — phát hiện & cảnh báo cho quản trị viên). IPS (IDS phản ứng nhanh) bổ sung chức năng Protection: chủ động drop gói tin, chặn IP hoặc cô lập máy nhiễm độc khi phát hiện dấu hiệu tấn công."
  },
  {
    "uid": "EXT-046",
    "orig_ids": [],
    "chapter": 5,
    "type": "single",
    "question": "Cho luật Snort sau:\n`alert tcp $HOME_NET any -> $EXTERNAL_NET 80 (msg:\"terrorism contact!\"; content:\"terrorism\"; nocase; sid:10003;)`\nLuật này thuộc cơ chế phát hiện nào và thực hiện hành động gì?",
    "options": [
      "Anomaly-based; tự động ngắt kết nối (drop) mọi gói tin UDP cổng 80",
      "Signature-based; phát cảnh báo (alert) khi phát hiện lưu lượng TCP từ mạng nội bộ ra cổng 80 bên ngoài có nội dung payload chứa chuỗi 'terrorism' không phân biệt chữ hoa/thường",
      "Stateful Inspection; chặn mọi kết nối SSH từ bên ngoài vào",
      "Application Proxy; mã hóa toàn bộ gói tin HTTP cổng 80"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Snort là hệ thống IDS/IPS điển hình theo cơ chế Signature-based (dấu hiệu nhận biết). Từ khóa `alert` phát cảnh báo, `tcp $HOME_NET any -> $EXTERNAL_NET 80` lọc hướng ra HTTP, `content:\"terrorism\"; nocase;` khớp chuỗi trong payload không phân biệt hoa/thường."
  },
  {
    "uid": "EXT-047",
    "orig_ids": [],
    "chapter": 5,
    "type": "single",
    "question": "Ưu điểm nổi trội của **Anomaly-based IDS** (phát hiện bất thường dựa trên thống kê CPU, NET I/O, DISK I/O) so với **Signature-based IDS** là gì?",
    "options": [
      "Không bao giờ tạo ra cảnh báo giả (False Positive)",
      "Có khả năng phát hiện các kiểu tấn công mới chưa từng có mẫu dấu hiệu trước đó (Zero-day) thông qua độ lệch so với hành vi bình thường",
      "Tốn rất ít tài nguyên tính toán hơn khớp chuỗi đơn giản",
      "Không cần giai đoạn huấn luyện hoặc xây dựng hồ sơ hành vi chuẩn (baseline)"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Signature-based rất chính xác với tấn công đã biết nhưng 'mù' trước tấn công mới chưa có luật. Anomaly-based phát hiện được tấn công lạ (Zero-day) dựa trên sai lệch thống kê khỏi baseline, nhưng đánh đổi bằng tỷ lệ cảnh báo giả (false positive) cao hơn."
  },
  {
    "uid": "EXT-048",
    "orig_ids": [],
    "chapter": 5,
    "type": "single",
    "question": "Tại sao dịch vụ truyền tệp FTP được gọi là giao thức có cơ chế điều khiển **Out-of-band (ngoài băng)**?",
    "options": [
      "Vì FTP dùng UDP cho điều khiển và TCP cho dữ liệu",
      "Vì FTP tách biệt hoàn toàn hai kết nối TCP riêng: kênh điều khiển (Control Connection — cổng 21) và kênh truyền dữ liệu tệp (Data Connection — cổng 20)",
      "Vì FTP truyền mật khẩu qua đường hầm IPsec riêng",
      "Vì FTP không sử dụng giao thức IP"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Khác với HTTP (gửi lệnh và dữ liệu trên cùng 1 kết nối TCP — in-band), FTP mở kết nối TCP cổng 21 riêng cho lệnh/đăng nhập (Control) và mở kết nối TCP cổng 20 riêng cho dữ liệu file (Data) → gọi là out-of-band."
  },
  {
    "uid": "EXT-049",
    "orig_ids": [],
    "chapter": 5,
    "type": "single",
    "question": "Trong kiến trúc dịch vụ Email, vai trò phân công đúng giữa **MUA**, **MTA**, **SMTP** và **POP3/IMAP** là gì?",
    "options": [
      "MUA là máy chủ gửi thư; MTA là ứng dụng đọc thư trên điện thoại",
      "MUA (ứng dụng người dùng) gửi thư lên MTA (Mail Server) và các MTA chuyển tiếp thư cho nhau bằng SMTP; MUA lấy thư từ Mailbox trên MTA về đọc bằng POP3 hoặc IMAP",
      "POP3 dùng để chuyển thư giữa hai Mail Server, còn SMTP dùng để tải thư về máy khách",
      "Mọi giao tiếp trong hệ thống Email đều chạy trên UDP"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Chuỗi chuẩn của dịch vụ Email: MUA gửi —(SMTP)→ MTA nguồn (Message Queue) —(SMTP)→ MTA đích (Mailbox) —(POP3/IMAP)→ MUA nhận. Cả SMTP, POP3, IMAP đều chạy trên TCP."
  },
  {
    "uid": "EXT-050",
    "orig_ids": [],
    "chapter": 5,
    "type": "single",
    "question": "Một doanh nghiệp muốn tách biệt rõ ràng và bảo vệ an toàn cao nhất cho máy trạm nhân viên. Theo mô hình phòng thủ chiều sâu (Chương 5), 3 lớp thành phần cốt lõi cần phối hợp là:",
    "options": [
      "RIP + OSPF + BGP",
      "Quy hoạch vùng an toàn (Green/Orange/Blue/Red) + Tường lửa (Firewall) + Hệ thống phát hiện/chống xâm nhập (IDS/IPS)",
      "DHCP + ARP + ICMP",
      "IntServ + DiffServ + MPLS"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Chương 5 (Slide 10) nhấn mạnh 3 lớp bảo vệ mạng nội bộ: (1) Quy hoạch phân vùng an toàn theo mức tin cậy, (2) Tường lửa kiểm soát biên giữa các vùng, và (3) IDS/IPS phát hiện & ngăn chặn các cuộc tấn công xuyên qua cổng hợp lệ hoặc xuất phát từ nội bộ."
  },
  {
    "uid": "EXT-051",
    "orig_ids": [],
    "chapter": 6,
    "type": "single",
    "question": "Không gian địa chỉ IPv4 Multicast (Class D) có đặc điểm cấu trúc nhị phân và dải địa chỉ như thế nào?",
    "options": [
      "3 bit đầu cố định `110`, dải `192.0.0.0 – 223.255.255.255`",
      "4 bit đầu cố định `1110`, 28 bit sau là Group ID, dải `224.0.0.0 – 239.255.255.255`",
      "4 bit đầu cố định `1111`, dải `240.0.0.0 – 255.255.255.255`",
      "2 bit đầu cố định `10`, dải `128.0.0.0 – 191.255.255.255`"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Class D (IPv4 Multicast) có 4 bit đầu cố định là `1110` (từ 224 = 11100000 đến 239 = 11101111) và 28 bit còn lại định danh nhóm multicast. Không có khái niệm Net ID/Host ID như địa chỉ Unicast."
  },
  {
    "uid": "EXT-052",
    "orig_ids": [],
    "chapter": 6,
    "type": "single",
    "question": "Trong bảng địa chỉ Multicast Link-Local (`224.0.0.0/24`, luôn có TTL = 1 và không định tuyến liên mạng), cặp ánh xạ địa chỉ – giao thức nào sau đây là ĐÚNG?",
    "options": [
      "`224.0.0.5`: RIPv2 | `224.0.0.9`: OSPF | `224.0.0.13`: IGMPv3",
      "`224.0.0.5`: All OSPF Routers | `224.0.0.9`: RIPv2 | `224.0.0.13`: All PIM Routers | `224.0.0.22`: IGMPv3",
      "`224.0.0.1`: All Routers | `224.0.0.2`: All Hosts | `224.0.0.22`: PIM",
      "`224.0.0.13`: OSPF DR | `224.0.0.22`: DHCP Server"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Các địa chỉ Link-Local cực hay hỏi thi: `224.0.0.1` (All Hosts), `224.0.0.2` (All Routers), `224.0.0.5` (All OSPF), `224.0.0.6` (OSPF DR), `224.0.0.9` (RIPv2), `224.0.0.12` (DHCP Server), `224.0.0.13` (PIM), `224.0.0.22` (IGMPv3), `224.0.0.251` (mDNS)."
  },
  {
    "uid": "EXT-053",
    "orig_ids": [],
    "chapter": 6,
    "type": "single",
    "question": "So sánh độ phức tạp lưu trữ trạng thái cây multicast tại router và tính tối ưu đường truyền giữa **Source-Based Tree `(S, G)`** và **Shared Tree `(*, G)`**:",
    "options": [
      "Source-Based Tree tốn bộ nhớ O(G) và đường đi không tối ưu; Shared Tree tốn O(S × G) và đường đi tối ưu",
      "Source-Based Tree có đường đi tối ưu (SPT) nhưng tốn trạng thái O(S × G); Shared Tree giảm trạng thái xuống O(G) nhưng lưu lượng có thể đi vòng qua RP (không tối ưu)",
      "Cả hai đều có độ phức tạp O(G) và đường đi tối ưu như nhau",
      "Shared Tree không cần RP còn Source-Based Tree bắt buộc cần RP"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Với S nguồn và G nhóm: Source-Based Tree tạo cây ngắn nhất riêng cho mỗi cặp (S, G) → tối ưu đường truyền nhưng router phải lưu O(S × G) mục. Shared Tree dùng chung 1 gốc RP cho mỗi nhóm G → chỉ tốn O(G) nhưng đường đi phải vòng qua RP dễ gây nghẽn cổ chai."
  },
  {
    "uid": "EXT-054",
    "orig_ids": [],
    "chapter": 6,
    "type": "single",
    "question": "Trong **PIM Dense Mode (PIM-DM)**, khi có 2 router R3 và R4 cùng nhận được luồng multicast và cùng kết nối xuống chung một mạng LAN downstream (gây nhân đôi gói tin trùng lặp vào LAN), cơ chế nào được kích hoạt để chọn duy nhất 1 router chuyển tiếp?",
    "options": [
      "PIM Graft",
      "PIM Assert",
      "PIM Register-Stop",
      "ICMP Redirect"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Trong PIM-DM có 4 thông điệp/cơ chế trọng tâm: (1) Prune (tỉa cành không có người nghe hoặc sai RPF), (2) Assert (bầu chọn duy nhất 1 router forward khi nhiều router cùng đổ vào chung 1 LAN), (3) Join Override (hủy Prune trên link chung khi vẫn còn router khác cần nghe), và (4) Graft (nối lại ngay nhánh đã tỉa khi có người nghe mới)."
  },
  {
    "uid": "EXT-055",
    "orig_ids": [],
    "chapter": 6,
    "type": "single",
    "question": "Trong **PIM Dense Mode (PIM-DM)**, khi một nhánh cây multicast trước đó đã bị cắt tỉa (Pruned) nhưng nay đột nhiên có host mới gửi IGMP Join, router lá sẽ gửi thông điệp gì ngược lên upstream để nhận lại luồng dữ liệu ngay lập tức thay vì đợi chu kỳ flood 3 phút?",
    "options": [
      "PIM Assert",
      "PIM Register",
      "PIM Graft",
      "IGMP General Query"
    ],
    "correct": [
      2
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Thông điệp **PIM Graft** cho phép router bị tỉa cành chủ động xin gắn lại nhánh vào cây multicast ngay lập tức mà không phải chờ hết bộ đếm thời gian (3 phút) của chu kỳ Flood & Prune."
  },
  {
    "uid": "EXT-056",
    "orig_ids": [],
    "chapter": 6,
    "type": "single",
    "question": "Trong **PIM Sparse Mode (PIM-SM)**, quy trình chuẩn từ khi nguồn H1 bắt đầu phát dữ liệu (qua FHR R1) đến khi chuyển sang đường ngắn nhất tối ưu (SPT Switchover) diễn ra theo trình tự nào?",
    "options": [
      "R1 flood toàn mạng → RP gửi Prune → LHR gửi Graft",
      "R1 gửi PIM-Register (unicast) tới RP → RP gửi (S,G) Join về R1 & gửi Register-Stop → LHR biết được S nên gửi (S,G) Join thẳng về R1 (SPT Switchover) → LHR gửi (S,G) RP-bit Prune cắt nhánh qua RP",
      "LHR gửi IGMP Query tới H1 → H1 gửi PIM-Register thẳng tới LHR",
      "RP luôn mãi mãi làm trung gian chuyển tiếp mọi gói tin dữ liệu, không bao giờ chuyển sang SPT"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Đây là 5 bước kinh điển của PIM-SM (Slides 46–50 Chương 6): Ban đầu LHR dựng `(*,G)` tới RP; FHR đóng gói Register gửi RP; RP kéo `(S,G)` về rồi gửi Register-Stop; khi LHR nhận gói đầu tiên và biết IP nguồn S, LHR kéo SPT `(S,G)` thẳng về FHR và gửi RP-bit Prune để giải phóng tải cho RP."
  },
  {
    "uid": "EXT-057",
    "orig_ids": [],
    "chapter": 6,
    "type": "single",
    "question": "Giao thức IGMP đóng gói trực tiếp trong gói tin IP với giá trị trường **Protocol Number** bằng bao nhiêu (so với ICMP = 1, TCP = 6, UDP = 17, OSPF = 89)?",
    "options": [
      "Protocol = 2",
      "Protocol = 47",
      "Protocol = 50",
      "Protocol = 103"
    ],
    "correct": [
      0
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "IGMP chạy trực tiếp trên tầng IP với Protocol Number = 2 (ICMP = 1, IGMP = 2, TCP = 6, UDP = 17, OSPF = 89, PIM = 103). Trên IPv6, chức năng tương đương IGMP là MLD (Multicast Listener Discovery) nằm trong ICMPv6."
  },
  {
    "uid": "EXT-058",
    "orig_ids": [],
    "chapter": 6,
    "type": "single",
    "question": "Trong IGMPv3 (RFC 3376), router sử dụng bản tin `Membership Query (Type 0x11)` với `Group Address = 0.0.0.0` gửi tới `224.0.0.1` nhằm mục đích gì?",
    "options": [
      "General Query: kiểm tra toàn bộ các nhóm multicast mà mọi host trên mạng cục bộ đang tham gia",
      "Group-Specific Query: chỉ kiểm tra một nhóm G cụ thể",
      "Source-Specific Query: chặn một nguồn S cụ thể",
      "Leave Group: buộc mọi host rời khỏi tất cả các nhóm"
    ],
    "correct": [
      0
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "IGMPv3 Query (`0x11`) gồm 3 loại: General Query (`Group = 0` gửi `224.0.0.1` để tổng kiểm tra định kỳ), Group-Specific Query (`Group = G`, `N = 0`), và Group-and-Source-Specific Query (`Group = G`, `N > 0` kèm danh sách nguồn)."
  },
  {
    "uid": "EXT-059",
    "orig_ids": [],
    "chapter": 6,
    "type": "single",
    "question": "Khi một router PIM-SM kiểm tra bảng định tuyến multicast để chuyển tiếp gói tin đến `(S, G)`, quy tắc ưu tiên tra cứu giữa trạng thái `(S, G)` và `(*, G)` là gì?",
    "options": [
      "Luôn ưu tiên trạng thái (*, G) trước (S, G)",
      "Ưu tiên sử dụng trạng thái (S, G) nếu tồn tại; nếu không mới dùng trạng thái (*, G)",
      "Nhân bản gói tin theo cả hai mục (S, G) và (*, G) cùng lúc",
      "Chỉ kiểm tra địa chỉ đích G, bỏ qua địa chỉ nguồn S"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Nguyên tắc Longest/Most-Specific Match trong Multicast: Router kiểm tra RPF và tra cứu trạng thái `(S, G)` (cây SPT tối ưu cho nguồn cụ thể) trước; chỉ khi chưa có `(S, G)` mới dùng trạng thái chia sẻ `(*, G)`."
  },
  {
    "uid": "EXT-060",
    "orig_ids": [],
    "chapter": 6,
    "type": "single",
    "question": "Trong bảng phân loại thuật toán dựng cây multicast, giao thức **MOSPF** và **DVMRP** thuộc nhóm nào và vì sao chúng kém linh hoạt hơn **PIM** trên Internet rộng lớn?",
    "options": [
      "Thuộc nhóm Core-Based Tree; không chạy được trên Ethernet",
      "Thuộc nhóm Reverse Path Broadcasting (RPB) phụ thuộc chặt vào một giao thức Unicast cụ thể (MOSPF phụ thuộc OSPF, DVMRP phụ thuộc RIP); còn PIM độc lập với giao thức Unicast nên hoạt động xuyên qua nhiều AS khác nhau",
      "MOSPF chạy trên BGP còn DVMRP chạy trên MPLS",
      "Chúng chỉ hỗ trợ Shared Tree không hỗ trợ Source-Based Tree"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "PIM có tên đầy đủ là Protocol-Independent Multicast — nó chỉ đọc bảng Unicast Routing (FIB) có sẵn dù bảng đó được tạo bởi RIP, OSPF, BGP hay Static Route. Nhờ đó PIM vượt trội hoàn toàn so với MOSPF (chỉ chạy trong mạng OSPF) và DVMRP (chỉ theo cơ chế RIP)."
  },
  {
    "uid": "EXT-061",
    "orig_ids": [],
    "chapter": 7,
    "type": "single",
    "question": "Tại sao mô hình **IntServ (Integrated Services + RSVP)** tuy cam kết mức đảm bảo QoS cao nhất (Hard QoS per-flow) nhưng lại thất bại khi triển khai trên mạng lõi Internet (Core Backbone)?",
    "options": [
      "Vì IntServ không hỗ trợ giao thức UDP",
      "Vì mọi router dọc đường (kể cả Core Router có hàng triệu luồng đi qua) đều phải lưu trạng thái cho từng luồng (per-flow state) và xử lý báo hiệu RSVP → quá tải bộ nhớ, CPU, không có khả năng mở rộng (Scalability)",
      "Vì IntServ không có thành phần Classifier và Scheduler",
      "Vì IntServ chỉ hoạt động trên mạng không dây WiFi"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Bản chất thất bại của IntServ nằm ở tính mở rộng (Scalability): lưu trạng thái 'nặng' per-flow tại hàng triệu dòng lưu lượng đi qua Core Router là bất khả thi. DiffServ ra đời giải quyết đúng điểm chết này bằng cách gom luồng thành vài lớp CoS (6-bit DSCP) xử lý không trạng thái per-flow tại từng hop (PHB)."
  },
  {
    "uid": "EXT-062",
    "orig_ids": [],
    "chapter": 7,
    "type": "single",
    "question": "Trong giao thức **RSVP**, chiều di chuyển của hai thông điệp `Path` và `Resv` là như thế nào?",
    "options": [
      "Cả Path và Resv đều đi từ Sender đến Receiver",
      "Path đi từ Sender → Receiver (để lưu vết đường đi tại các router trung gian); Resv đi ngược từ Receiver → Sender (đặt trước tài nguyên một chiều từ phía người nhận)",
      "Path đi từ Receiver → Sender; Resv đi từ Sender → Receiver",
      "Chỉ gửi giữa các router biên BGP, không liên quan đến Receiver"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "RSVP thực hiện đặt trước tài nguyên **một chiều khởi phát từ Receiver** (phù hợp với multicast nơi các receiver có nhu cầu băng thông khác nhau): Sender gửi `Path` xuôi xuống để router ghi nhớ hướng ngược lại, rồi Receiver gửi `Resv` ngược lên để đặt chỗ băng thông."
  },
  {
    "uid": "EXT-063",
    "orig_ids": [],
    "chapter": 7,
    "type": "single",
    "question": "Xét bài toán đặt trước tài nguyên RSVP qua 1 router nối 2 nguồn S1, S2 tới 2 nhánh ra: nhánh 1 (R1) và nhánh 2 (gồm R2 và R3). Yêu cầu: R1(S1:10, S2:2), R2(S1:5, S2:7), R3(S1:7). Với kiểu đặt trước **Fixed-Filter (FF — không chia sẻ băng thông giữa các sender)**, băng thông cần đặt trước trên nhánh đi về S1 và nhánh đi về S2 lần lượt là bao nhiêu?",
    "options": [
      "Về S1: 22 ; Về S2: 9",
      "Về S1: 10 ; Về S2: 7",
      "Về S1: 17 ; Về S2: 9",
      "Về S1: 10 ; Về S2: 10"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Trong Fixed-Filter (FF): các receiver nhận cùng 1 luồng multicast từ 1 sender sẽ lấy MAX trên mỗi nhánh, nhưng S1 và S2 tách riêng! Nhánh 1 cần (S1:10, S2:2); Nhánh 2 cần (S1:max(5,7)=7, S2:7). Gộp ngược lên nguồn: nhánh về S1 = max(10, 7) = 10; nhánh về S2 = max(2, 7) = 7."
  },
  {
    "uid": "EXT-064",
    "orig_ids": [],
    "chapter": 7,
    "type": "single",
    "question": "Trong DiffServ Assured Forwarding (AF — RFC 2597), giá trị DSCP 6-bit của lớp **AF32** là bao nhiêu, và giữa 3 mức trong Class 3 (`AF31`, `AF32`, `AF33`) thì gói tin mang nhãn nào sẽ bị router **hủy (drop) đầu tiên** khi xảy ra tắc nghẽn?",
    "options": [
      "AF32 = 28 (011100); gói tin bị hủy đầu tiên là AF33 (High Drop Precedence)",
      "AF32 = 28 (011100); gói tin bị hủy đầu tiên là AF31",
      "AF32 = 32 (100000); gói tin bị hủy đầu tiên là AF33",
      "AF32 = 26 (011010); gói tin bị hủy đầu tiên là AF32"
    ],
    "correct": [
      0
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Áp dụng công thức `DSCP(AFxy) = 8x + 2y`: với AF32 (x=3, y=2) → `8*3 + 2*2 = 28` (`011100`). Chữ số thứ hai (y = 1, 2, 3) là Drop Precedence: 1 = Low, 2 = Medium, 3 = High → khi nghẽn, router hủy `AF33` trước, rồi đến `AF32`, cuối cùng mới đến `AF31`."
  },
  {
    "uid": "EXT-065",
    "orig_ids": [],
    "chapter": 7,
    "type": "single",
    "question": "Theo khuyến nghị RFC 4594 của DiffServ, lưu lượng thoại thời gian thực (**Telephony / VoIP**) sử dụng mã DSCP nào và cơ chế lập lịch hàng đợi (Queuing) nào?",
    "options": [
      "DF (DSCP = 0) với Rate Queuing",
      "EF — Expedited Forwarding (DSCP = 46, nhị phân 101110) với Priority Queuing (làn xe ưu tiên tuyệt đối)",
      "AF13 (DSCP = 14) với Random Early Detection",
      "CS1 (DSCP = 8) với FIFO"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "VoIP cực kỳ nhạy cảm với Delay và Jitter nên dùng PHB Expedited Forwarding (**EF**, DSCP = 46) kết hợp **Strict Priority Queuing** (như làn xe ưu tiên: hễ có gói EF là xử lý ngay lập tức trước các hàng đợi khác)."
  },
  {
    "uid": "EXT-066",
    "orig_ids": [],
    "chapter": 7,
    "type": "single",
    "question": "Trong nhân Linux, phân hệ **Traffic Control (TC — qdisc/class/filter)** nằm ở vị trí nào trên đường đi của gói tin IP chuyển tiếp (egress)?",
    "options": [
      "Trước chuỗi PREROUTING của iptables",
      "Ngay sau bước Forwarding / chuỗi POSTROUTING của iptables, trước khi đẩy gói xuống driver card mạng vật lý (`hard_start_xmit`)",
      "Bên trong ứng dụng người dùng ở tầng Application",
      "Nằm giữa lớp vật lý và dây cáp Ethernet"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Chuỗi xử lý gói tin egress trong Linux Kernel: `POSTROUTING` → `sk_buff` → `dev_queue_xmit()` → đưa vào `qdisc` → `qdisc_run()` lập lịch → `hard_start_xmit()` đẩy ra NIC."
  },
  {
    "uid": "EXT-067",
    "orig_ids": [],
    "chapter": 7,
    "type": "single",
    "question": "Tại sao **MPLS (Multiprotocol Label Switching)** được gọi là giao thức **tầng 2.5** và cấu trúc 32-bit MPLS Header (Ethertype `0x8847`) gồm 4 trường theo đúng thứ tự và kích thước nào?",
    "options": [
      "Nằm giữa L2 và L3; gồm: Label (16b) | EXP (4b) | S (4b) | TTL (8b)",
      "Nằm giữa L2 và L3; gồm: Label (20 bits) | EXP/CoS (3 bits) | S - Bottom of Stack (1 bit) | TTL (8 bits)",
      "Nằm giữa L3 và L4; gồm: Label (20 bits) | DSCP (6 bits) | S (2 bits) | TTL (4 bits)",
      "Thay thế hoàn toàn L2 Ethernet; gồm: Label (24 bits) | TTL (8 bits)"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "MPLS chèn 4 byte (32-bit) header vào giữa L2 Header và L3 IP Header (Ethertype `0x8847`): Label 20 bit (giá trị 0–15 dành riêng), EXP 3 bit (mang mức ưu tiên QoS/DiffServ), S 1 bit (1 = đáy ngăn xếp nhãn, 0 = còn nhãn bên dưới), TTL 8 bit."
  },
  {
    "uid": "EXT-068",
    "orig_ids": [],
    "chapter": 7,
    "type": "single",
    "question": "Trong mạng MPLS, bộ ba thao tác xử lý nhãn `Push`, `Swap`, `Pop` được thực hiện lần lượt tại các thiết bị nào dọc theo một đường LSP?",
    "options": [
      "Push tại LSR lõi → Swap tại Ingress LER → Pop tại Egress LER",
      "Push (gắn nhãn theo FEC) tại Ingress LER → Swap (đổi nhãn theo LFIB) tại các LSR trung gian → Pop (gỡ nhãn trả về gói IP) tại Egress LER",
      "Push tại Host nguồn → Swap tại Switch L2 → Pop tại Host đích",
      "Mọi router LSR đều thực hiện cả Push và Pop trên cùng một gói tin"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Phân loại FEC chỉ thực hiện 1 lần duy nhất tại **Ingress LER** để **Push** nhãn MPLS. Các **LSR** lõi chỉ tra nhãn độ dài cố định trong LFIB để **Swap** nhãn siêu nhanh mà không cần Longest Prefix Match. Cuối cùng **Egress LER** thực hiện **Pop** gỡ nhãn."
  },
  {
    "uid": "EXT-069",
    "orig_ids": [],
    "chapter": 7,
    "type": "single",
    "question": "Trong giao thức phân phối nhãn **LDP** (UDP/TCP cổng 646, multicast discovery `224.0.0.2`), phần mềm định tuyến FRR mặc định vận hành theo tổ hợp 3 chế độ làm việc nào?",
    "options": [
      "Downstream on Demand (DoD) + Ordered Control + Conservative Retention",
      "Downstream Unsolicited (DU) + Independent Control + Liberal Label Retention",
      "Upstream Unsolicited + Ordered Control + Liberal Retention",
      "Downstream on Demand (DoD) + Independent Control + Conservative Retention"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "Theo Handout Chương 7: FRR (và hầu hết router IP/MPLS hiện đại) dùng bộ 3 chế độ: **Downstream Unsolicited** (downstream chủ động gửi nhãn lên upstream), **Independent** (tự tạo nhãn độc lập không đợi egress), và **Liberal** (giữ mọi nhãn học từ mọi neighbor để chuyển dự phòng cực nhanh khi đổi tuyến IGP)."
  },
  {
    "uid": "EXT-070",
    "orig_ids": [],
    "chapter": 7,
    "type": "single",
    "question": "Trong kiến trúc **MPLS L3VPN** (2 lớp nhãn trong MPLS Multi-Label Stack), vai trò của hai nhãn trên cùng (Outer Label, S=0) và dưới cùng (Inner Label, S=1) là gì, và lợi ích lớn nhất của kiến trúc này là gì?",
    "options": [
      "Nhãn ngoài là VPN Label, nhãn trong là IGP Label; dùng để nén băng thông video",
      "Nhãn ngoài là IGP Label (dẫn đường qua lõi P tới Egress PE), nhãn trong là VPN Label (phân biệt khách hàng/VRF tại PE); giúp nhiều khách hàng dùng TRÙNG dải IP riêng trên cùng hạ tầng backbone của nhà mạng",
      "Cả hai nhãn đều có S=1 và được tạo ra bởi giao thức DHCP",
      "Nhãn ngoài dùng cho IPv4, nhãn trong dùng cho IPv6"
    ],
    "correct": [
      1
    ],
    "sources": [
      "Câu hỏi bổ sung (AI biên soạn ôn tập)"
    ],
    "is_extra": true,
    "explanation": "MPLS VPN xếp chồng 2 nhãn: Nhãn ngoài (`S=0`, IGP Label) giúp các router lõi P đẩy gói đến đúng Egress PE mà lõi P không cần biết bảng routing khách hàng; Nhãn trong (`S=1`, VPN Label) giúp Egress PE nhận biết gói thuộc VRF của khách hàng nào — nhờ đó VPN_A và VPN_B dùng trùng dải `10.2.0.0/24` vẫn tách biệt hoàn toàn!"
  }
];

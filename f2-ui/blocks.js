/* F2 UI — thư viện Blocks. Mỗi khối là một trang đầy đủ (đặt class "blk-page" lên <body>).
   Nguồn duy nhất cho: trang docs (#docs-khoi-mau), trang xem riêng view/<id>.html, registry f2-ui/r/blocks/<id>.json.
   Sửa ở đây rồi chạy: node build-blocks.mjs */
(function (root) {
  var P = {
    home: 'M3 11l9-7 9 7M5 10v10h14V10', inbox: 'M3 13h5l2 3h4l2-3h5M5 5h14l2 8v6H3v-6z', chart: 'M4 20V10M10 20V4M16 20v-7M21 20H3',
    users: 'M16 20v-2a4 4 0 0 0-8 0v2M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', file: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5',
    cog: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1',
    cal: 'M4 6h16v14H4zM4 10h16M9 3v4M15 3v4', plane: 'M2 16l20-6-20-6 4 6zM6 10h8', map: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14',
    bell: 'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4', help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01',
    chev: 'M9 6l6 6-6 6', menu: 'M4 7h16M4 12h16M4 17h16', panel: 'M4 4h16v16H4zM9 4v16', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-3.5-3.5',
    up: 'M12 19V5M5 12l7-7 7 7', check: 'M5 12l5 5L20 7', bag: 'M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2', book: 'M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM20 19v2H6',
    swap: 'M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4'
  };
  var I = function (k) { return '<svg class="blk-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="' + P[k] + '"/></svg>'; };
  var J = function (o) { return JSON.stringify(o); };

  // ---- phần dùng chung ----
  var brand = function (name, sub) { return '  <div class="brand"><span class="blk-logo" aria-hidden="true">F2</span><span class="t">' + name + (sub ? '<small>' + sub + '</small>' : '') + '</span></div>\n'; };
  var link = function (ic, t, on, extra) { return '    <a href="#"' + (on ? ' aria-current="page"' : '') + '>' + I(ic) + '<span class="t">' + t + '</span>' + (extra || '') + '</a>\n'; };
  var user = '  <div class="foot"><span class="avatar" aria-hidden="true">NL</span><span class="t">Nguyễn Lan<small>lan@f2.vn</small></span></div>\n';
  var menuBtn = '<button class="blk-menu only-sm" type="button" aria-label="Mở thanh bên" onclick="this.closest(\'.blk-app\').classList.toggle(\'is-open\')">' + I('menu') + '</button>';
  var hdr = function (crumb, extra) { return '    <header class="blk-hdr">' + menuBtn + '<nav class="crumb" aria-label="Đường dẫn">' + crumb + '</nav><span class="sp"></span>' + (extra || '') + '</header>\n'; };
  var crumb2 = function (a, b) { return a + I('chev') + '<b aria-current="page">' + b + '</b>'; };
  var ph = '    <div class="blk-body">\n      <h1>Tổng quan</h1>\n      <div class="blk-grid3"><div class="blk-ph"></div><div class="blk-ph"></div><div class="blk-ph"></div></div>\n      <div class="blk-ph" style="min-height:320px"></div>\n    </div>\n';
  var app = function (cls, sb, main) { return '<div class="blk-app' + (cls ? ' ' + cls : '') + '">\n  <nav class="blk-sb" aria-label="Điều hướng chính">\n' + sb + '  </nav>\n  <main class="blk-main">\n' + main + '  </main>\n</div>'; };
  var nav1 = link('home', 'Tổng quan', 1) + link('plane', 'Chuyến bay') + link('map', 'Vùng bay') + link('bell', 'Cảnh báo', 0, '<span class="count">3</span>');

  var stats = '      <div class="blk-stats">\n' + [['Chuyến bay hôm nay', '128', '+12%', ''], ['Đang bay', '14', 'Ổn định', 'secondary'], ['Chờ cấp phép', '9', '+3 hồ sơ', 'warning'], ['Vi phạm vùng cấm', '2', '−1 so với hôm qua', 'destructive']]
    .map(function (s) { return '        <div class="card sm"><span class="desc">' + s[0] + '</span><b class="blk-n">' + s[1] + '</b><span class="badge ' + s[3] + '">' + s[2] + '</span></div>\n'; }).join('') + '      </div>\n';
  var lineChart = '<div data-f2-chart="line"><script type="application/json">' + J({ labels: ['T6', 'T7', 'T8', 'T9', 'T10', 'T11'], series: [{ name: 'Chuyến bay', values: [620, 710, 680, 820, 790, 940] }, { name: 'Bị từ chối', values: [40, 38, 52, 33, 30, 26] }], unit: 'chuyến', height: 220 }) + '<\/script></div>';
  var barChart = '<div data-f2-chart="bar"><script type="application/json">' + J({ name: 'Doanh thu', labels: ['T6', 'T7', 'T8', 'T9', 'T10', 'T11'], values: [312, 348, 336, 402, 389, 451], unit: 'triệu đồng', height: 220 }) + '<\/script></div>';
  var table = '      <div class="card">\n        <h2>Chuyến bay gần đây</h2>\n        <div class="table-wrap"><table><caption class="sr-only">Chuyến bay gần đây</caption>\n          <thead><tr><th scope="col">Mã</th><th scope="col">Thiết bị</th><th scope="col">Đơn vị</th><th scope="col">Trạng thái</th></tr></thead>\n          <tbody>\n' +
    [['FL-2041', 'DJI-M300 #07', 'Nông nghiệp A', '', 'Đang bay'], ['FL-2042', 'EVO-II #02', 'Trắc địa Bắc', 'secondary', 'Chờ cấp phép'], ['FL-2043', 'DJI-M30 #11', 'Điện lực Nam', 'destructive', 'Bị từ chối'], ['FL-2044', 'Mavic-3 #05', 'Truyền thông X', 'outline', 'Hoàn tất']]
      .map(function (r) { return '            <tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td><td><span class="badge ' + r[3] + '">' + r[4] + '</span></td></tr>\n'; }).join('') +
    '          </tbody></table></div>\n      </div>\n';

  var B = [];
  var add = function (id, cat, title, desc, h, html) { B.push({ id: id, cat: cat, title: title, desc: desc, h: h, html: html }); };

  // ===== Dashboard =====
  add('dashboard-01', 'dashboard', 'Bảng điều khiển có thanh bên', 'Thanh bên, chỉ số, biểu đồ đường hai chuỗi và bảng dữ liệu.', 860,
    app('', brand('UTM', 'Quản lý bay') + '    <p class="lbl">Vận hành</p>\n' + nav1 + '    <p class="lbl">Quản trị</p>\n' + link('users', 'Đơn vị') + link('file', 'Báo cáo') + link('cog', 'Cài đặt') + user,
      hdr(crumb2('UTM', 'Tổng quan'), '<button class="btn sm">Tạo chuyến bay</button>') +
      '    <div class="blk-body">\n      <h1>Tổng quan</h1>\n' + stats + '      <div class="card"><h2>Chuyến bay theo tháng</h2>\n        ' + lineChart + '\n      </div>\n' + table + '    </div>\n'));
  add('dashboard-02', 'dashboard', 'Bảng điều khiển thanh trên', 'Thanh điều hướng trên, biểu đồ cột và danh sách hoạt động.', 820,
    '<div class="blk-main" style="min-height:100vh">\n  <header class="blk-top"><span class="blk-logo" aria-hidden="true">F2</span><b>E-Menu</b>\n    <nav aria-label="Điều hướng chính"><a href="#" aria-current="page">Tổng quan</a><a href="#">Đơn hàng</a><a href="#">Thực đơn</a><a href="#">Bàn</a><a href="#">Báo cáo</a></nav>\n    <span style="flex:1"></span><span class="avatar" aria-hidden="true">TM</span>\n  </header>\n  <main class="blk-body">\n    <h1>Tổng quan hôm nay</h1>\n' +
    '    <div class="blk-stats">\n' + [['Đơn hôm nay', '187'], ['Đang chế biến', '12'], ['Chờ thanh toán', '7'], ['Doanh thu', '46,8 tr']].map(function (s) { return '      <div class="card sm"><span class="desc">' + s[0] + '</span><b class="blk-n">' + s[1] + '</b></div>\n'; }).join('') + '    </div>\n' +
    '    <div class="blk-grid2">\n      <div class="card"><h2>Doanh thu 6 tháng</h2>\n        ' + barChart + '\n      </div>\n      <div class="card"><h2>Hoạt động gần đây</h2>\n        <div>\n' +
    [['Bàn 03 gọi thêm món', '2 phút trước', '', 'Mới'], ['Đơn #1047 đã thanh toán', '9 phút trước', 'success', 'Xong'], ['Bàn 11 yêu cầu hóa đơn', '12 phút trước', 'warning', 'Chờ'], ['Hết nguyên liệu: chanh', '20 phút trước', 'destructive', 'Thiếu']]
      .map(function (a) { return '          <div class="blk-li"><span><b>' + a[0] + '</b><small>' + a[1] + '</small></span><span class="badge ' + a[2] + '">' + a[3] + '</span></div>\n'; }).join('') +
    '        </div>\n      </div>\n    </div>\n  </main>\n</div>');

  // ===== Sidebar =====
  add('sidebar-01', 'sidebar', 'Thanh bên chia nhóm', 'Thanh bên đơn giản, liên kết chia theo nhóm.', 560,
    app('', brand('HRM', 'Nhân sự') + '    <p class="lbl">Chung</p>\n' + link('home', 'Bảng tin', 1) + link('cal', 'Chấm công') + link('users', 'Nhân viên') + '    <p class="lbl">Tiền lương</p>\n' + link('file', 'Bảng lương') + link('chart', 'Báo cáo') + '    <p class="lbl">Hệ thống</p>\n' + link('cog', 'Cài đặt'), hdr(crumb2('HRM', 'Bảng tin')) + ph));
  add('sidebar-02', 'sidebar', 'Nhóm thu gọn được', 'Mỗi nhóm mở hoặc thu gọn, dùng thẻ details gốc nên không cần JavaScript.', 560,
    app('', brand('HRM', 'Nhân sự') +
      '    <details open><summary>' + I('users') + '<span class="t">Nhân viên</span>' + I('chev').replace('blk-ic', 'blk-ic chev') + '</summary>\n      <div class="blk-sub"><a href="#" aria-current="page">Danh sách</a><a href="#">Hợp đồng</a><a href="#">Phòng ban</a></div>\n    </details>\n' +
      '    <details><summary>' + I('cal') + '<span class="t">Chấm công</span>' + I('chev').replace('blk-ic', 'blk-ic chev') + '</summary>\n      <div class="blk-sub"><a href="#">Bảng công</a><a href="#">Nghỉ phép</a><a href="#">Tăng ca</a></div>\n    </details>\n' +
      '    <details><summary>' + I('file') + '<span class="t">Tiền lương</span>' + I('chev').replace('blk-ic', 'blk-ic chev') + '</summary>\n      <div class="blk-sub"><a href="#">Bảng lương</a><a href="#">Phụ cấp</a></div>\n    </details>\n' + user,
      hdr(crumb2('Nhân viên', 'Danh sách')) + ph));
  add('sidebar-03', 'sidebar', 'Thanh bên có menu con', 'Menu con luôn hiện, đường kẻ dọc thể hiện cấp.', 560,
    app('', brand('Maple', 'Trường học') + link('home', 'Tổng quan') + link('cal', 'Thời khóa biểu') + '    <div class="blk-sub"><a href="#">Khối 10</a><a href="#" aria-current="page">Khối 11</a><a href="#">Khối 12</a></div>\n' + link('users', 'Giáo viên') + '    <div class="blk-sub"><a href="#">Danh sách</a><a href="#">Phân công</a></div>\n' + link('book', 'Phòng học') + link('cog', 'Cài đặt'),
      hdr(crumb2('Thời khóa biểu', 'Khối 11')) + ph));
  add('sidebar-04', 'sidebar', 'Thu gọn thành biểu tượng', 'Bấm nút ở thanh trên để thu thanh bên còn biểu tượng.', 560,
    app('', brand('FinPay', 'Ví điện tử') + link('home', 'Tổng quan', 1) + link('swap', 'Giao dịch') + link('bag', 'Thanh toán') + link('chart', 'Báo cáo') + link('cog', 'Cài đặt') + user,
      '    <header class="blk-hdr"><button class="blk-menu" type="button" aria-label="Thu gọn thanh bên" aria-pressed="false" onclick="var a=this.closest(\'.blk-app\');a.classList.toggle(\'is-mini\');a.classList.toggle(\'is-open\');this.setAttribute(\'aria-pressed\',a.classList.contains(\'is-mini\'))">' + I('panel') + '</button><nav class="crumb" aria-label="Đường dẫn"><b aria-current="page">Tổng quan</b></nav></header>\n' + ph));
  add('sidebar-05', 'sidebar', 'Thanh bên nổi', 'Thanh bên và nội dung tách thành hai khung bo góc trên nền xám.', 560,
    app('is-float', brand('ChatBot', 'Tuyển sinh') + link('inbox', 'Hội thoại', 1, '<span class="count">24</span>') + link('file', 'Kịch bản') + link('book', 'Tri thức') + link('chart', 'Thống kê') + link('cog', 'Cài đặt'), hdr(crumb2('ChatBot', 'Hội thoại')) + ph));
  add('sidebar-06', 'sidebar', 'Chọn không gian làm việc', 'Nút chọn không gian làm việc ở đầu, ô tìm kiếm và tài khoản ở chân.', 600,
    app('', '    <button class="blk-ws" type="button" aria-haspopup="menu"><span class="blk-logo" aria-hidden="true">F2</span><span class="t">Công ty F2<small>Gói Doanh nghiệp</small></span>' + I('swap') + '</button>\n    <label class="sr-only" for="sb6-q">Tìm trong menu</label><input class="input" id="sb6-q" type="search" placeholder="Tìm…" style="margin-bottom:8px">\n' +
      link('home', 'Tổng quan', 1) + link('inbox', 'Hộp thư', 0, '<span class="count">8</span>') + link('cal', 'Lịch') + link('users', 'Thành viên') + '    <p class="lbl">Dự án</p>\n' + link('file', 'Quản lý bay') + link('file', 'Xét nghiệm') + link('file', 'Tuyển sinh') + link('help', 'Trợ giúp') + user,
      hdr(crumb2('Công ty F2', 'Tổng quan')) + ph));

  // ===== Đăng nhập =====
  var loginForm = function (pre) {
    return '  <form class="card blk-auth" onsubmit="event.preventDefault()">\n    <div><h1>Đăng nhập</h1><p class="desc">Nhập email công ty để tiếp tục.</p></div>\n' +
      '    <div class="field"><label for="' + pre + '-em">Email</label><input class="input" id="' + pre + '-em" type="email" autocomplete="email" placeholder="ten@congty.vn" required></div>\n' +
      '    <div class="field"><label for="' + pre + '-pw">Mật khẩu</label><input class="input" id="' + pre + '-pw" type="password" autocomplete="current-password" required></div>\n' +
      '    <label class="choice"><input class="check" type="checkbox"> Ghi nhớ đăng nhập</label>\n    <button class="btn block lg">Đăng nhập</button>\n    <div class="blk-or">hoặc</div>\n    <button class="btn outline block lg" type="button">Đăng nhập bằng tài khoản Google</button>\n' +
      '    <p class="blk-fine">Chưa có tài khoản? <a href="#">Đăng ký</a></p>\n  </form>\n';
  };
  add('login-01', 'login', 'Đăng nhập đơn giản', 'Một thẻ đăng nhập ở giữa trang.', 620, '<div class="blk-authpage">\n' + loginForm('l1') + '</div>');
  add('login-02', 'login', 'Đăng nhập hai cột', 'Cột trái mang màu thương hiệu và lời giới thiệu, cột phải là form.', 620,
    '<div class="blk-split">\n  <aside class="blk-cover"><div class="blk-brand" style="display:flex;gap:10px;align-items:center;font-weight:600"><span class="blk-logo" aria-hidden="true">F2</span>UTM · Quản lý bay</div>\n    <blockquote>“Cấp phép một chuyến bay giờ chỉ mất vài phút thay vì vài ngày.”<cite>Trần Minh, Điều phối viên vùng bay</cite></blockquote>\n  </aside>\n  <div class="blk-authpage">\n' + loginForm('l2').replace(/^/gm, '  ') + '  </div>\n</div>');
  add('login-03', 'login', 'Đăng nhập nền xám', 'Nền xám nhạt, logo phía trên thẻ đăng nhập.', 640, '<div class="blk-authpage muted">\n  <div class="blk-brand"><span class="blk-logo" aria-hidden="true">F2</span>F2 Workspace</div>\n' + loginForm('l3') + '  <p class="blk-fine">Khi tiếp tục, bạn đồng ý với <a href="#">Điều khoản</a> và <a href="#">Chính sách quyền riêng tư</a>.</p>\n</div>');
  add('login-04', 'login', 'Đăng nhập bằng mã', 'Nhập mã 6 số gửi qua email, không cần mật khẩu.', 560,
    '<div class="blk-authpage">\n  <form class="card blk-auth" onsubmit="event.preventDefault()" style="text-align:center">\n    <div><h1>Nhập mã xác thực</h1><p class="desc">Mã 6 số đã gửi tới lan@f2.vn. Mã có hiệu lực 10 phút.</p></div>\n    <fieldset style="border:0;padding:0;margin:0"><legend class="sr-only">Mã xác thực 6 số</legend><div class="blk-otp">' +
    [1, 2, 3, 4, 5, 6].map(function (n) { return '<input class="input" inputmode="numeric" maxlength="1" aria-label="Số thứ ' + n + '" autocomplete="' + (n === 1 ? 'one-time-code' : 'off') + '">'; }).join('') +
    '</div></fieldset>\n    <button class="btn block lg">Xác nhận</button>\n    <p class="blk-fine">Chưa nhận được mã? <a href="#">Gửi lại</a></p>\n  </form>\n</div>');

  // ===== Đăng ký =====
  var signupForm = function (pre) {
    return '  <form class="card blk-auth" onsubmit="event.preventDefault()">\n    <div><h1>Tạo tài khoản</h1><p class="desc">Dùng thử miễn phí 14 ngày, không cần thẻ.</p></div>\n' +
      '    <div class="blk-2col"><div class="field"><label for="' + pre + '-ho">Họ</label><input class="input" id="' + pre + '-ho" autocomplete="family-name"></div><div class="field"><label for="' + pre + '-ten">Tên</label><input class="input" id="' + pre + '-ten" autocomplete="given-name"></div></div>\n' +
      '    <div class="field"><label for="' + pre + '-em">Email công ty</label><input class="input" id="' + pre + '-em" type="email" autocomplete="email" required></div>\n' +
      '    <div class="field"><label for="' + pre + '-pw">Mật khẩu</label><input class="input" id="' + pre + '-pw" type="password" autocomplete="new-password" aria-describedby="' + pre + '-pwh" required><span class="hint" id="' + pre + '-pwh">Ít nhất 8 ký tự, có chữ và số.</span></div>\n' +
      '    <button class="btn block lg">Tạo tài khoản</button>\n    <p class="blk-fine">Đã có tài khoản? <a href="#">Đăng nhập</a></p>\n  </form>\n';
  };
  add('signup-01', 'signup', 'Đăng ký đơn giản', 'Form đăng ký ở giữa trang, họ tên chia hai cột.', 660, '<div class="blk-authpage">\n' + signupForm('s1') + '</div>');
  add('signup-02', 'signup', 'Đăng ký hai cột', 'Cột trái liệt kê lợi ích, cột phải là form.', 660,
    '<div class="blk-split">\n  <aside class="blk-cover"><div style="display:flex;gap:10px;align-items:center;font-weight:600"><span class="blk-logo" aria-hidden="true">F2</span>FinPay</div>\n    <ul>' +
    ['Mở ví trong 2 phút bằng CCCD gắn chip', 'Chuyển tiền miễn phí tới mọi ngân hàng', 'Theo dõi chi tiêu theo danh mục'].map(function (t) { return '<li>' + I('check') + t + '</li>'; }).join('') + '</ul>\n    <p style="margin:0;opacity:.9;font-size:14px">Hơn 120.000 người dùng tin tưởng.</p>\n  </aside>\n  <div class="blk-authpage">\n' + signupForm('s2').replace(/^/gm, '  ') + '  </div>\n</div>');
  add('signup-03', 'signup', 'Đăng ký nhiều bước', 'Thanh tiến trình 3 bước, mỗi bước một nhóm thông tin.', 620,
    '<div class="blk-authpage muted">\n  <form class="card blk-auth" onsubmit="event.preventDefault()">\n    <ol class="blk-steps" aria-label="Tiến trình đăng ký"><li class="done">1. Tài khoản</li><li aria-current="step">2. Doanh nghiệp</li><li>3. Xác nhận</li></ol>\n    <div><h1>Thông tin doanh nghiệp</h1><p class="desc">Bước 2 trên 3. Dùng để xuất hóa đơn.</p></div>\n' +
    '    <div class="field"><label for="s3-cty">Tên doanh nghiệp</label><input class="input" id="s3-cty" autocomplete="organization"></div>\n    <div class="field"><label for="s3-mst">Mã số thuế</label><input class="input" id="s3-mst" inputmode="numeric"></div>\n' +
    '    <div class="field"><label for="s3-qm">Quy mô</label><select class="input" id="s3-qm"><option>1–10 người</option><option>11–50 người</option><option>51–200 người</option><option>Trên 200 người</option></select></div>\n' +
    '    <div class="blk-actions"><button class="btn outline" type="button">Quay lại</button><button class="btn">Tiếp tục</button></div>\n  </form>\n</div>');

  // ===== Khác (từ trang Khối mẫu cũ) =====
  var wrap = function (inner, t) { return '<main class="blk-body" style="max-width:960px;margin:0 auto">\n<h1 class="sr-only">' + t + '</h1>\n' + inner + '\n</main>'; };
  add('stats-01', 'other', 'Tổng quan số liệu', 'Ba thẻ chỉ số và biểu đồ cột.', 520, wrap('<div class="blk-stack">\n  <div class="blk-stats">\n    <div class="card sm"><span class="desc">Doanh thu tháng</span><b class="blk-n">81 tr</b><span class="badge secondary">+17% so với T7</span></div>\n    <div class="card sm"><span class="desc">Đơn hàng</span><b class="blk-n">1.204</b><span class="badge secondary">+6%</span></div>\n    <div class="card sm"><span class="desc">Khách mới</span><b class="blk-n">312</b><span class="badge destructive">−4%</span></div>\n  </div>\n  <div class="card"><h2>Doanh thu 6 tháng</h2>\n    ' + barChart + '\n  </div>\n</div>', 'Tổng quan số liệu'));
  add('table-01', 'other', 'Bảng có lọc', 'Ô tìm kiếm, lọc trạng thái, bảng và phân trang.', 460, wrap('<div class="card blk-stack">\n  <div class="blk-toolbar">\n    <label class="sr-only" for="t1-q">Tìm đơn hàng</label><input class="input" id="t1-q" type="search" placeholder="Tìm mã đơn, khách hàng…">\n    <label class="sr-only" for="t1-st">Trạng thái</label><select class="input" id="t1-st"><option value="">Tất cả trạng thái</option><option>Đang giao</option><option>Đã giao</option><option>Đã hủy</option></select>\n    <button class="btn">Tạo đơn</button>\n  </div>\n  <div class="table-wrap"><table><caption class="sr-only">Danh sách đơn hàng</caption>\n    <thead><tr><th scope="col">Mã đơn</th><th scope="col">Khách hàng</th><th scope="col">Trạng thái</th><th scope="col" class="num">Giá trị</th></tr></thead>\n    <tbody>\n      <tr><td><b>#1048</b></td><td>Nguyễn Minh An</td><td><span class="badge">Đang giao</span></td><td class="num">1.250.000đ</td></tr>\n      <tr><td><b>#1047</b></td><td>Trần Hải Bình</td><td><span class="badge secondary">Đã giao</span></td><td class="num">480.000đ</td></tr>\n      <tr><td><b>#1046</b></td><td>Lê Thu Cúc</td><td><span class="badge destructive">Đã hủy</span></td><td class="num">320.000đ</td></tr>\n    </tbody></table></div>\n  <nav class="blk-pager" aria-label="Phân trang"><span class="desc">1–3 trên 48 đơn</span><div><button class="btn outline sm" disabled>Trước</button> <button class="btn outline sm">Sau</button></div></nav>\n</div>', 'Bảng có lọc'));
  add('settings-01', 'other', 'Cài đặt thông báo', 'Công tắc bật tắt, chọn ngôn ngữ và nút lưu.', 480, wrap('<form class="card blk-stack blk-settings" onsubmit="event.preventDefault()">\n  <div><h2>Cài đặt thông báo</h2><p class="desc">Chọn cách bạn muốn nhận cập nhật.</p></div>\n  <div class="blk-row"><div><b>Email hằng ngày</b><p class="desc">Tóm tắt hoạt động lúc 8 giờ sáng.</p></div><button class="switch" role="switch" aria-checked="true" aria-label="Email hằng ngày" type="button"></button></div>\n  <div class="blk-row"><div><b>Thông báo đẩy</b><p class="desc">Khi có người nhắc đến bạn.</p></div><button class="switch" role="switch" aria-checked="false" aria-label="Thông báo đẩy" type="button"></button></div>\n  <div class="field"><label for="st1-lang">Ngôn ngữ</label><select class="input" id="st1-lang"><option>Tiếng Việt</option><option>English</option></select></div>\n  <div class="blk-actions"><button class="btn outline" type="button">Hủy</button><button class="btn">Lưu thay đổi</button></div>\n</form>', 'Cài đặt thông báo'));
  add('empty-01', 'other', 'Trạng thái trống', 'Màn hình chưa có dữ liệu, kèm hai hành động.', 400, wrap('<div class="blk-empty">\n  <div class="blk-ico" aria-hidden="true">＋</div>\n  <h2>Chưa có dự án nào</h2>\n  <p class="desc">Tạo dự án đầu tiên để bắt đầu theo dõi công việc của nhóm.</p>\n  <div class="blk-actions"><button class="btn">Tạo dự án</button><button class="btn outline">Nhập từ Excel</button></div>\n</div>', 'Trạng thái trống'));

  root.F2_BLOCKS = B;
  root.F2_BLOCK_CATS = [['featured', 'Nổi bật', ['dashboard-01', 'sidebar-04', 'sidebar-03', 'login-03', 'login-02']], ['dashboard', 'Dashboard'], ['sidebar', 'Thanh bên'], ['login', 'Đăng nhập'], ['signup', 'Đăng ký'], ['other', 'Khác']];
})(typeof window !== 'undefined' ? window : globalThis);

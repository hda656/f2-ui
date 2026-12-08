/* F2 UI — thư viện Blocks. Mỗi khối là một trang đầy đủ (đặt class "blk-page" lên <body>).
   Nội dung mẫu chủ đề tài chính, có hai ngôn ngữ: tiếng Anh (mặc định) và tiếng Việt.
   Nguồn duy nhất cho: trang docs (#docs-khoi-mau), trang xem riêng view/<id>.html (+ view/<id>.vi.html),
   registry f2-ui/r/blocks/<id>.json. Sửa ở đây rồi chạy: node build-blocks.mjs */
(function (root) {
  var P = {
    home: 'M3 11l9-7 9 7M5 10v10h14V10', inbox: 'M3 13h5l2 3h4l2-3h5M5 5h14l2 8v6H3v-6z', chart: 'M4 20V10M10 20V4M16 20v-7M21 20H3',
    users: 'M16 20v-2a4 4 0 0 0-8 0v2M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', file: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5',
    cog: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1',
    cal: 'M4 6h16v14H4zM4 10h16M9 3v4M15 3v4', card: 'M3 6h18v12H3zM3 10h18M7 15h4', wallet: 'M4 7h15a1 1 0 0 1 1 1v11H4a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2h12v3M16 13h.01',
    bell: 'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4', help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01',
    chev: 'M9 6l6 6-6 6', menu: 'M4 7h16M4 12h16M4 17h16', panel: 'M4 4h16v16H4zM9 4v16', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-3.5-3.5',
    up: 'M12 19V5M5 12l7-7 7 7', check: 'M5 12l5 5L20 7', bag: 'M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2', book: 'M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM20 19v2H6',
    swap: 'M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4', pie: 'M12 3v9h9A9 9 0 1 1 12 3zM15 3.5A9 9 0 0 1 20.5 9H15z'
  };
  var I = function (k) { return '<svg class="blk-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="' + P[k] + '"/></svg>'; };
  var J = function (o) { return JSON.stringify(o); };

  function build(L) {
    var t = function (en, vi) { return L === 'vi' ? vi : en; };
    var MON = t(['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'], ['T6', 'T7', 'T8', 'T9', 'T10', 'T11']);

    // ---- phần dùng chung ----
    var brand = function (name, sub) { return '  <div class="brand"><span class="blk-logo" aria-hidden="true">F2</span><span class="t">' + name + (sub ? '<small>' + sub + '</small>' : '') + '</span></div>\n'; };
    var link = function (ic, tx, on, extra) { return '    <a href="#"' + (on ? ' aria-current="page"' : '') + '>' + I(ic) + '<span class="t">' + tx + '</span>' + (extra || '') + '</a>\n'; };
    var user = '  <div class="foot"><span class="avatar" aria-hidden="true">NL</span><span class="t">' + t('Lan Nguyen', 'Nguyễn Lan') + '<small>lan@f2.vn</small></span></div>\n';
    var menuBtn = '<button class="blk-menu only-sm" type="button" aria-label="' + t('Open sidebar', 'Mở thanh bên') + '" onclick="this.closest(\'.blk-app\').classList.toggle(\'is-open\')">' + I('menu') + '</button>';
    var hdr = function (crumb, extra) { return '    <header class="blk-hdr">' + menuBtn + '<nav class="crumb" aria-label="' + t('Breadcrumb', 'Đường dẫn') + '">' + crumb + '</nav><span class="sp"></span>' + (extra || '') + '</header>\n'; };
    var crumb2 = function (a, b) { return a + I('chev') + '<b aria-current="page">' + b + '</b>'; };
    var ph = '    <div class="blk-body">\n      <h1>' + t('Overview', 'Tổng quan') + '</h1>\n      <div class="blk-grid3"><div class="blk-ph"></div><div class="blk-ph"></div><div class="blk-ph"></div></div>\n      <div class="blk-ph" style="min-height:320px"></div>\n    </div>\n';
    var app = function (cls, sb, main) { return '<div class="blk-app' + (cls ? ' ' + cls : '') + '">\n  <nav class="blk-sb" aria-label="' + t('Main navigation', 'Điều hướng chính') + '">\n' + sb + '  </nav>\n  <main class="blk-main">\n' + main + '  </main>\n</div>'; };
    var OV = t('Overview', 'Tổng quan'), ST = t('Settings', 'Cài đặt'), RP = t('Reports', 'Báo cáo');

    var stats = '      <div class="blk-stats">\n' + [
      [t('Cash balance', 'Số dư tiền mặt'), t('$482.3K', '11,9 tỷ'), t('+4.2% this month', '+4,2% tháng này'), ''],
      [t('Open invoices', 'Hóa đơn chưa thu'), '18', t('Stable', 'Ổn định'), 'secondary'],
      [t('Awaiting approval', 'Chờ duyệt chi'), '9', t('+3 requests', '+3 đề nghị'), 'warning'],
      [t('Overdue payments', 'Khoản quá hạn'), '2', t('−1 vs yesterday', '−1 so với hôm qua'), 'destructive']]
      .map(function (s) { return '        <div class="card sm"><span class="desc">' + s[0] + '</span><b class="blk-n">' + s[1] + '</b><span class="badge ' + s[3] + '">' + s[2] + '</span></div>\n'; }).join('') + '      </div>\n';
    var lineChart = '<div data-f2-chart="line"><script type="application/json">' + J({ labels: MON, series: [{ name: t('Inflow', 'Tiền vào'), values: [620, 710, 680, 820, 790, 940] }, { name: t('Outflow', 'Tiền ra'), values: [540, 590, 610, 650, 700, 720] }], unit: t('USD thousand', 'triệu đồng'), height: 220 }) + '<\/script></div>';
    var barChart = '<div data-f2-chart="bar"><script type="application/json">' + J({ name: t('Revenue', 'Doanh thu'), labels: MON, values: [312, 348, 336, 402, 389, 451], unit: t('USD thousand', 'triệu đồng'), height: 220 }) + '<\/script></div>';
    var txTitle = t('Recent transactions', 'Giao dịch gần đây');
    var table = '      <div class="card">\n        <h2>' + txTitle + '</h2>\n        <div class="table-wrap"><table><caption class="sr-only">' + txTitle + '</caption>\n          <thead><tr><th scope="col">' + t('ID', 'Mã') + '</th><th scope="col">' + t('Account', 'Tài khoản') + '</th><th scope="col">' + t('Counterparty', 'Đối tác') + '</th><th scope="col">' + t('Status', 'Trạng thái') + '</th></tr></thead>\n          <tbody>\n' +
      [['TX-2041', t('Operating', 'Vận hành') + ' ••4821', 'Northwind Supply', '', t('Cleared', 'Đã ghi sổ')],
       ['TX-2042', t('Payroll', 'Lương') + ' ••1190', t('Staff payroll', 'Lương nhân viên'), 'secondary', t('Pending approval', 'Chờ duyệt')],
       ['TX-2043', t('Vendors', 'Nhà cung cấp') + ' ••7734', 'Acme Logistics', 'destructive', t('Rejected', 'Bị từ chối')],
       ['TX-2044', t('Savings', 'Tiết kiệm') + ' ••3307', t('Interest credit', 'Lãi tiền gửi'), 'outline', t('Settled', 'Hoàn tất')]]
        .map(function (r) { return '            <tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td><td><span class="badge ' + r[3] + '">' + r[4] + '</span></td></tr>\n'; }).join('') +
      '          </tbody></table></div>\n      </div>\n';

    var B = [];
    var add = function (id, cat, title, desc, h, html) { B.push({ id: id, cat: cat, title: title, desc: desc, h: h, html: html }); };

    // ===== Dashboard =====
    add('dashboard-01', 'dashboard', t('Dashboard with sidebar', 'Bảng điều khiển có thanh bên'), t('Sidebar, metrics, a two-series line chart and a data table.', 'Thanh bên, chỉ số, biểu đồ đường hai chuỗi và bảng dữ liệu.'), 860,
      app('', brand('Ledger', t('Finance', 'Tài chính')) + '    <p class="lbl">' + t('Operations', 'Vận hành') + '</p>\n' + link('home', OV, 1) + link('swap', t('Transactions', 'Giao dịch')) + link('pie', t('Budgets', 'Ngân sách')) + link('bell', t('Alerts', 'Cảnh báo'), 0, '<span class="count">3</span>') +
        '    <p class="lbl">' + t('Admin', 'Quản trị') + '</p>\n' + link('wallet', t('Accounts', 'Tài khoản')) + link('file', RP) + link('cog', ST) + user,
        hdr(crumb2('Ledger', OV), '<button class="btn sm">' + t('New transfer', 'Tạo lệnh chuyển') + '</button>') +
        '    <div class="blk-body">\n      <h1>' + OV + '</h1>\n' + stats + '      <div class="card"><h2>' + t('Cash flow by month', 'Dòng tiền theo tháng') + '</h2>\n        ' + lineChart + '\n      </div>\n' + table + '    </div>\n'));
    add('dashboard-02', 'dashboard', t('Dashboard with top bar', 'Bảng điều khiển thanh trên'), t('Top navigation bar, bar chart and activity list.', 'Thanh điều hướng trên, biểu đồ cột và danh sách hoạt động.'), 820,
      '<div class="blk-main" style="min-height:100vh">\n  <header class="blk-top"><span class="blk-logo" aria-hidden="true">F2</span><b>Billing</b>\n    <nav aria-label="' + t('Main navigation', 'Điều hướng chính') + '"><a href="#" aria-current="page">' + OV + '</a><a href="#">' + t('Invoices', 'Hóa đơn') + '</a><a href="#">' + t('Customers', 'Khách hàng') + '</a><a href="#">' + t('Payments', 'Thanh toán') + '</a><a href="#">' + RP + '</a></nav>\n    <span style="flex:1"></span><span class="avatar" aria-hidden="true">TM</span>\n  </header>\n  <main class="blk-body">\n    <h1>' + t("Today's overview", 'Tổng quan hôm nay') + '</h1>\n' +
      '    <div class="blk-stats">\n' + [[t('Invoices sent', 'Hóa đơn đã gửi'), '187'], [t('Due this week', 'Đến hạn tuần này'), '12'], [t('Overdue', 'Quá hạn'), '7'], [t('Collected', 'Đã thu'), t('$46.8K', '1,2 tỷ')]].map(function (s) { return '      <div class="card sm"><span class="desc">' + s[0] + '</span><b class="blk-n">' + s[1] + '</b></div>\n'; }).join('') + '    </div>\n' +
      '    <div class="blk-grid2">\n      <div class="card"><h2>' + t('Revenue, last 6 months', 'Doanh thu 6 tháng') + '</h2>\n        ' + barChart + '\n      </div>\n      <div class="card"><h2>' + t('Recent activity', 'Hoạt động gần đây') + '</h2>\n        <div>\n' +
      [[t('Invoice #1047 paid', 'Hóa đơn #1047 đã thanh toán'), t('2 min ago', '2 phút trước'), 'success', t('Paid', 'Đã thu')],
       [t('Card payment from Acme Co.', 'Acme Co. thanh toán bằng thẻ'), t('9 min ago', '9 phút trước'), '', t('New', 'Mới')],
       [t('Invoice #1039 is 5 days overdue', 'Hóa đơn #1039 quá hạn 5 ngày'), t('12 min ago', '12 phút trước'), 'warning', t('Due', 'Nhắc')],
       [t('Payment failed: card declined', 'Thanh toán lỗi: thẻ bị từ chối'), t('20 min ago', '20 phút trước'), 'destructive', t('Failed', 'Lỗi')]]
        .map(function (a) { return '          <div class="blk-li"><span><b>' + a[0] + '</b><small>' + a[1] + '</small></span><span class="badge ' + a[2] + '">' + a[3] + '</span></div>\n'; }).join('') +
      '        </div>\n      </div>\n    </div>\n  </main>\n</div>');

    // ===== Sidebar =====
    var chev = I('chev').replace('blk-ic', 'blk-ic chev');
    add('sidebar-01', 'sidebar', t('Grouped sidebar', 'Thanh bên chia nhóm'), t('A simple sidebar with links split into groups.', 'Thanh bên đơn giản, liên kết chia theo nhóm.'), 560,
      app('', brand('Ledger', t('Accounting', 'Kế toán')) + '    <p class="lbl">' + t('General', 'Chung') + '</p>\n' + link('home', t('Dashboard', 'Bảng tin'), 1) + link('book', t('Journal entries', 'Bút toán')) + link('wallet', t('Accounts', 'Tài khoản')) +
        '    <p class="lbl">' + t('Payables', 'Phải trả') + '</p>\n' + link('file', t('Bills', 'Hóa đơn mua')) + link('chart', RP) + '    <p class="lbl">' + t('System', 'Hệ thống') + '</p>\n' + link('cog', ST), hdr(crumb2('Ledger', t('Dashboard', 'Bảng tin'))) + ph));
    add('sidebar-02', 'sidebar', t('Collapsible groups', 'Nhóm thu gọn được'), t('Each group opens or collapses, using the native details element so no JavaScript is needed.', 'Mỗi nhóm mở hoặc thu gọn, dùng thẻ details gốc nên không cần JavaScript.'), 560,
      app('', brand('Ledger', t('Accounting', 'Kế toán')) +
        '    <details open><summary>' + I('wallet') + '<span class="t">' + t('Accounts', 'Tài khoản') + '</span>' + chev + '</summary>\n      <div class="blk-sub"><a href="#" aria-current="page">' + t('Chart of accounts', 'Hệ thống tài khoản') + '</a><a href="#">' + t('Bank accounts', 'Tài khoản ngân hàng') + '</a><a href="#">' + t('Cost centers', 'Trung tâm chi phí') + '</a></div>\n    </details>\n' +
        '    <details><summary>' + I('file') + '<span class="t">' + t('Payables', 'Phải trả') + '</span>' + chev + '</summary>\n      <div class="blk-sub"><a href="#">' + t('Bills', 'Hóa đơn mua') + '</a><a href="#">' + t('Vendors', 'Nhà cung cấp') + '</a><a href="#">' + t('Payment runs', 'Đợt thanh toán') + '</a></div>\n    </details>\n' +
        '    <details><summary>' + I('card') + '<span class="t">' + t('Receivables', 'Phải thu') + '</span>' + chev + '</summary>\n      <div class="blk-sub"><a href="#">' + t('Invoices', 'Hóa đơn bán') + '</a><a href="#">' + t('Credit notes', 'Giấy báo có') + '</a></div>\n    </details>\n' + user,
        hdr(crumb2(t('Accounts', 'Tài khoản'), t('Chart of accounts', 'Hệ thống tài khoản'))) + ph));
    add('sidebar-03', 'sidebar', t('Sidebar with submenus', 'Thanh bên có menu con'), t('Submenus are always visible; a vertical rule shows the level.', 'Menu con luôn hiện, đường kẻ dọc thể hiện cấp.'), 560,
      app('', brand('Treasury', t('Planning', 'Kế hoạch')) + link('home', OV) + link('pie', t('Budgets', 'Ngân sách')) + '    <div class="blk-sub"><a href="#">FY2025</a><a href="#" aria-current="page">FY2026</a><a href="#">FY2027</a></div>\n' +
        link('chart', t('Forecasts', 'Dự báo')) + '    <div class="blk-sub"><a href="#">' + t('Cash flow', 'Dòng tiền') + '</a><a href="#">' + t('Scenarios', 'Kịch bản') + '</a></div>\n' + link('wallet', t('Investments', 'Đầu tư')) + link('cog', ST),
        hdr(crumb2(t('Budgets', 'Ngân sách'), 'FY2026')) + ph));
    add('sidebar-04', 'sidebar', t('Collapse to icons', 'Thu gọn thành biểu tượng'), t('Press the button in the top bar to shrink the sidebar to icons.', 'Bấm nút ở thanh trên để thu thanh bên còn biểu tượng.'), 560,
      app('', brand('FinPay', t('Wallet', 'Ví điện tử')) + link('home', OV, 1) + link('swap', t('Transactions', 'Giao dịch')) + link('card', t('Cards', 'Thẻ')) + link('chart', RP) + link('cog', ST) + user,
        '    <header class="blk-hdr"><button class="blk-menu" type="button" aria-label="' + t('Collapse sidebar', 'Thu gọn thanh bên') + '" aria-pressed="false" onclick="var a=this.closest(\'.blk-app\');a.classList.toggle(\'is-mini\');a.classList.toggle(\'is-open\');this.setAttribute(\'aria-pressed\',a.classList.contains(\'is-mini\'))">' + I('panel') + '</button><nav class="crumb" aria-label="' + t('Breadcrumb', 'Đường dẫn') + '"><b aria-current="page">' + OV + '</b></nav></header>\n' + ph));
    add('sidebar-05', 'sidebar', t('Floating sidebar', 'Thanh bên nổi'), t('Sidebar and content split into two rounded panels on a gray background.', 'Thanh bên và nội dung tách thành hai khung bo góc trên nền xám.'), 560,
      app('is-float', brand('Expenses', t('Spend control', 'Kiểm soát chi')) + link('inbox', t('Claims', 'Đề nghị thanh toán'), 1, '<span class="count">24</span>') + link('file', t('Receipts', 'Chứng từ')) + link('book', t('Policies', 'Quy định chi')) + link('chart', t('Analytics', 'Phân tích')) + link('cog', ST),
        hdr(crumb2('Expenses', t('Claims', 'Đề nghị thanh toán'))) + ph));
    add('sidebar-06', 'sidebar', t('Workspace switcher', 'Chọn không gian làm việc'), t('A workspace switcher at the top, search and account at the bottom.', 'Nút chọn không gian làm việc ở đầu, ô tìm kiếm và tài khoản ở chân.'), 600,
      app('', '    <button class="blk-ws" type="button" aria-haspopup="menu"><span class="blk-logo" aria-hidden="true">F2</span><span class="t">F2 Capital<small>' + t('Enterprise plan', 'Gói Doanh nghiệp') + '</small></span>' + I('swap') + '</button>\n    <label class="sr-only" for="sb6-q">' + t('Search the menu', 'Tìm trong menu') + '</label><input class="input" id="sb6-q" type="search" placeholder="' + t('Search…', 'Tìm…') + '" style="margin-bottom:8px">\n' +
        link('home', OV, 1) + link('inbox', t('Inbox', 'Hộp thư'), 0, '<span class="count">8</span>') + link('cal', t('Calendar', 'Lịch')) + link('users', t('Members', 'Thành viên')) + '    <p class="lbl">' + t('Portfolios', 'Danh mục đầu tư') + '</p>\n' +
        link('file', t('Growth fund', 'Quỹ tăng trưởng')) + link('file', t('Fixed income', 'Trái phiếu')) + link('file', t('Real estate', 'Bất động sản')) + link('help', t('Help', 'Trợ giúp')) + user,
        hdr(crumb2('F2 Capital', OV)) + ph));

    // ===== Đăng nhập =====
    var LOGIN = t('Log in', 'Đăng nhập');
    var loginForm = function (pre) {
      return '  <form class="card blk-auth" onsubmit="event.preventDefault()">\n    <div><h1>' + LOGIN + '</h1><p class="desc">' + t('Enter your work email to continue.', 'Nhập email công ty để tiếp tục.') + '</p></div>\n' +
        '    <div class="field"><label for="' + pre + '-em">Email</label><input class="input" id="' + pre + '-em" type="email" autocomplete="email" placeholder="' + t('name@company.com', 'ten@congty.vn') + '" required></div>\n' +
        '    <div class="field"><label for="' + pre + '-pw">' + t('Password', 'Mật khẩu') + '</label><input class="input" id="' + pre + '-pw" type="password" autocomplete="current-password" required></div>\n' +
        '    <label class="choice"><input class="check" type="checkbox"> ' + t('Remember me', 'Ghi nhớ đăng nhập') + '</label>\n    <button class="btn block lg">' + LOGIN + '</button>\n    <div class="blk-or">' + t('or', 'hoặc') + '</div>\n    <button class="btn outline block lg" type="button">' + t('Log in with Google', 'Đăng nhập bằng tài khoản Google') + '</button>\n' +
        '    <p class="blk-fine">' + t("Don't have an account?", 'Chưa có tài khoản?') + ' <a href="#">' + t('Sign up', 'Đăng ký') + '</a></p>\n  </form>\n';
    };
    add('login-01', 'login', t('Simple login', 'Đăng nhập đơn giản'), t('A login card in the middle of the page.', 'Một thẻ đăng nhập ở giữa trang.'), 620, '<div class="blk-authpage">\n' + loginForm('l1') + '</div>');
    add('login-02', 'login', t('Two-column login', 'Đăng nhập hai cột'), t('Left column carries the brand color and an intro, right column is the form.', 'Cột trái mang màu thương hiệu và lời giới thiệu, cột phải là form.'), 620,
      '<div class="blk-split">\n  <aside class="blk-cover"><div class="blk-brand" style="display:flex;gap:10px;align-items:center;font-weight:600"><span class="blk-logo" aria-hidden="true">F2</span>Ledger · ' + t('Finance', 'Tài chính') + '</div>\n    <blockquote>' + t('“Month-end close now takes two days instead of two weeks.”', '“Khóa sổ cuối tháng giờ chỉ mất hai ngày thay vì hai tuần.”') + '<cite>' + t('Tran Minh, Finance controller', 'Trần Minh, Kiểm soát viên tài chính') + '</cite></blockquote>\n  </aside>\n  <div class="blk-authpage">\n' + loginForm('l2').replace(/^/gm, '  ') + '  </div>\n</div>');
    add('login-03', 'login', t('Login on gray', 'Đăng nhập nền xám'), t('Light gray background, logo above the login card.', 'Nền xám nhạt, logo phía trên thẻ đăng nhập.'), 640, '<div class="blk-authpage muted">\n  <div class="blk-brand"><span class="blk-logo" aria-hidden="true">F2</span>F2 Workspace</div>\n' + loginForm('l3') + '  <p class="blk-fine">' + t('By continuing, you agree to the', 'Khi tiếp tục, bạn đồng ý với') + ' <a href="#">' + t('Terms', 'Điều khoản') + '</a> ' + t('and', 'và') + ' <a href="#">' + t('Privacy Policy', 'Chính sách quyền riêng tư') + '</a>.</p>\n</div>');
    add('login-04', 'login', t('Login with code', 'Đăng nhập bằng mã'), t('Enter a 6-digit code sent by email, no password needed.', 'Nhập mã 6 số gửi qua email, không cần mật khẩu.'), 560,
      '<div class="blk-authpage">\n  <form class="card blk-auth" onsubmit="event.preventDefault()" style="text-align:center">\n    <div><h1>' + t('Enter verification code', 'Nhập mã xác thực') + '</h1><p class="desc">' + t('We sent a 6-digit code to lan@f2.vn. It expires in 10 minutes.', 'Mã 6 số đã gửi tới lan@f2.vn. Mã có hiệu lực 10 phút.') + '</p></div>\n    <fieldset style="border:0;padding:0;margin:0"><legend class="sr-only">' + t('6-digit verification code', 'Mã xác thực 6 số') + '</legend><div class="blk-otp">' +
      [1, 2, 3, 4, 5, 6].map(function (n) { return '<input class="input" inputmode="numeric" maxlength="1" aria-label="' + t('Digit ', 'Số thứ ') + n + '" autocomplete="' + (n === 1 ? 'one-time-code' : 'off') + '">'; }).join('') +
      '</div></fieldset>\n    <button class="btn block lg">' + t('Verify', 'Xác nhận') + '</button>\n    <p class="blk-fine">' + t("Didn't get a code?", 'Chưa nhận được mã?') + ' <a href="#">' + t('Resend', 'Gửi lại') + '</a></p>\n  </form>\n</div>');

    // ===== Đăng ký =====
    var CREATE = t('Create account', 'Tạo tài khoản');
    var signupForm = function (pre) {
      return '  <form class="card blk-auth" onsubmit="event.preventDefault()">\n    <div><h1>' + CREATE + '</h1><p class="desc">' + t('Free for 14 days, no card required.', 'Dùng thử miễn phí 14 ngày, không cần thẻ.') + '</p></div>\n' +
        '    <div class="blk-2col"><div class="field"><label for="' + pre + '-ho">' + t('Last name', 'Họ') + '</label><input class="input" id="' + pre + '-ho" autocomplete="family-name"></div><div class="field"><label for="' + pre + '-ten">' + t('First name', 'Tên') + '</label><input class="input" id="' + pre + '-ten" autocomplete="given-name"></div></div>\n' +
        '    <div class="field"><label for="' + pre + '-em">' + t('Work email', 'Email công ty') + '</label><input class="input" id="' + pre + '-em" type="email" autocomplete="email" required></div>\n' +
        '    <div class="field"><label for="' + pre + '-pw">' + t('Password', 'Mật khẩu') + '</label><input class="input" id="' + pre + '-pw" type="password" autocomplete="new-password" aria-describedby="' + pre + '-pwh" required><span class="hint" id="' + pre + '-pwh">' + t('At least 8 characters, with letters and numbers.', 'Ít nhất 8 ký tự, có chữ và số.') + '</span></div>\n' +
        '    <button class="btn block lg">' + CREATE + '</button>\n    <p class="blk-fine">' + t('Already have an account?', 'Đã có tài khoản?') + ' <a href="#">' + LOGIN + '</a></p>\n  </form>\n';
    };
    add('signup-01', 'signup', t('Simple signup', 'Đăng ký đơn giản'), t('Signup form in the middle of the page, name split into two columns.', 'Form đăng ký ở giữa trang, họ tên chia hai cột.'), 660, '<div class="blk-authpage">\n' + signupForm('s1') + '</div>');
    add('signup-02', 'signup', t('Two-column signup', 'Đăng ký hai cột'), t('Left column lists the benefits, right column is the form.', 'Cột trái liệt kê lợi ích, cột phải là form.'), 660,
      '<div class="blk-split">\n  <aside class="blk-cover"><div style="display:flex;gap:10px;align-items:center;font-weight:600"><span class="blk-logo" aria-hidden="true">F2</span>FinPay</div>\n    <ul>' +
      [t('Open a wallet in 2 minutes with your ID', 'Mở ví trong 2 phút bằng CCCD gắn chip'), t('Free transfers to any bank', 'Chuyển tiền miễn phí tới mọi ngân hàng'), t('Track spending by category', 'Theo dõi chi tiêu theo danh mục')].map(function (x) { return '<li>' + I('check') + x + '</li>'; }).join('') +
      '</ul>\n    <p style="margin:0;opacity:.9;font-size:14px">' + t('Trusted by more than 120,000 people.', 'Hơn 120.000 người dùng tin tưởng.') + '</p>\n  </aside>\n  <div class="blk-authpage">\n' + signupForm('s2').replace(/^/gm, '  ') + '  </div>\n</div>');
    add('signup-03', 'signup', t('Multi-step signup', 'Đăng ký nhiều bước'), t('A 3-step progress bar, one group of details per step.', 'Thanh tiến trình 3 bước, mỗi bước một nhóm thông tin.'), 620,
      '<div class="blk-authpage muted">\n  <form class="card blk-auth" onsubmit="event.preventDefault()">\n    <ol class="blk-steps" aria-label="' + t('Signup progress', 'Tiến trình đăng ký') + '"><li class="done">1. ' + t('Account', 'Tài khoản') + '</li><li aria-current="step">2. ' + t('Business', 'Doanh nghiệp') + '</li><li>3. ' + t('Confirm', 'Xác nhận') + '</li></ol>\n    <div><h1>' + t('Business details', 'Thông tin doanh nghiệp') + '</h1><p class="desc">' + t('Step 2 of 3. Used on your invoices.', 'Bước 2 trên 3. Dùng để xuất hóa đơn.') + '</p></div>\n' +
      '    <div class="field"><label for="s3-cty">' + t('Business name', 'Tên doanh nghiệp') + '</label><input class="input" id="s3-cty" autocomplete="organization"></div>\n    <div class="field"><label for="s3-mst">' + t('Tax ID', 'Mã số thuế') + '</label><input class="input" id="s3-mst" inputmode="numeric"></div>\n' +
      '    <div class="field"><label for="s3-qm">' + t('Company size', 'Quy mô') + '</label><select class="input" id="s3-qm"><option>' + t('1–10 people', '1–10 người') + '</option><option>' + t('11–50 people', '11–50 người') + '</option><option>' + t('51–200 people', '51–200 người') + '</option><option>' + t('Over 200 people', 'Trên 200 người') + '</option></select></div>\n' +
      '    <div class="blk-actions"><button class="btn outline" type="button">' + t('Back', 'Quay lại') + '</button><button class="btn">' + t('Continue', 'Tiếp tục') + '</button></div>\n  </form>\n</div>');

    // ===== Khác =====
    var wrap = function (inner, tt) { return '<main class="blk-body" style="max-width:960px;margin:0 auto">\n<h1 class="sr-only">' + tt + '</h1>\n' + inner + '\n</main>'; };
    var T1 = t('Metrics overview', 'Tổng quan số liệu');
    add('stats-01', 'other', T1, t('Three stat cards and a bar chart.', 'Ba thẻ chỉ số và biểu đồ cột.'), 520, wrap('<div class="blk-stack">\n  <div class="blk-stats">\n    <div class="card sm"><span class="desc">' + t('Monthly revenue', 'Doanh thu tháng') + '</span><b class="blk-n">' + t('$81K', '2,1 tỷ') + '</b><span class="badge secondary">' + t('+17% vs Jul', '+17% so với T7') + '</span></div>\n    <div class="card sm"><span class="desc">' + t('Transactions', 'Giao dịch') + '</span><b class="blk-n">' + t('1,204', '1.204') + '</b><span class="badge secondary">+6%</span></div>\n    <div class="card sm"><span class="desc">' + t('New customers', 'Khách mới') + '</span><b class="blk-n">312</b><span class="badge destructive">−4%</span></div>\n  </div>\n  <div class="card"><h2>' + t('Revenue, last 6 months', 'Doanh thu 6 tháng') + '</h2>\n    ' + barChart + '\n  </div>\n</div>', T1));
    var T2 = t('Filterable table', 'Bảng có lọc'), PEND = t('Pending', 'Chờ thu'), PAID = t('Paid', 'Đã thu'), OVD = t('Overdue', 'Quá hạn');
    add('table-01', 'other', T2, t('Search box, status filter, table and pagination.', 'Ô tìm kiếm, lọc trạng thái, bảng và phân trang.'), 460, wrap('<div class="card blk-stack">\n  <div class="blk-toolbar">\n    <label class="sr-only" for="t1-q">' + t('Search invoices', 'Tìm hóa đơn') + '</label><input class="input" id="t1-q" type="search" placeholder="' + t('Search invoice no., customer…', 'Tìm số hóa đơn, khách hàng…') + '">\n    <label class="sr-only" for="t1-st">' + t('Status', 'Trạng thái') + '</label><select class="input" id="t1-st"><option value="">' + t('All statuses', 'Tất cả trạng thái') + '</option><option>' + PEND + '</option><option>' + PAID + '</option><option>' + OVD + '</option></select>\n    <button class="btn">' + t('New invoice', 'Tạo hóa đơn') + '</button>\n  </div>\n  <div class="table-wrap"><table><caption class="sr-only">' + t('Invoice list', 'Danh sách hóa đơn') + '</caption>\n    <thead><tr><th scope="col">' + t('Invoice', 'Số hóa đơn') + '</th><th scope="col">' + t('Customer', 'Khách hàng') + '</th><th scope="col">' + t('Status', 'Trạng thái') + '</th><th scope="col" class="num">' + t('Amount', 'Số tiền') + '</th></tr></thead>\n    <tbody>\n' +
      '      <tr><td><b>INV-1048</b></td><td>' + t('Nguyen Minh An', 'Nguyễn Minh An') + '</td><td><span class="badge">' + PEND + '</span></td><td class="num">' + t('$1,250.00', '31.250.000đ') + '</td></tr>\n      <tr><td><b>INV-1047</b></td><td>' + t('Tran Hai Binh', 'Trần Hải Bình') + '</td><td><span class="badge secondary">' + PAID + '</span></td><td class="num">' + t('$480.00', '12.000.000đ') + '</td></tr>\n      <tr><td><b>INV-1046</b></td><td>' + t('Le Thu Cuc', 'Lê Thu Cúc') + '</td><td><span class="badge destructive">' + OVD + '</span></td><td class="num">' + t('$320.00', '8.000.000đ') + '</td></tr>\n    </tbody></table></div>\n  <nav class="blk-pager" aria-label="' + t('Pagination', 'Phân trang') + '"><span class="desc">' + t('1–3 of 48 invoices', '1–3 trên 48 hóa đơn') + '</span><div><button class="btn outline sm" disabled>' + t('Previous', 'Trước') + '</button> <button class="btn outline sm">' + t('Next', 'Sau') + '</button></div></nav>\n</div>', T2));
    var T3 = t('Notification settings', 'Cài đặt thông báo'), E1 = t('Daily summary email', 'Email tóm tắt hằng ngày'), E2 = t('Large payment alerts', 'Báo khoản chi lớn');
    add('settings-01', 'other', T3, t('Toggle switches, language picker and a save button.', 'Công tắc bật tắt, chọn ngôn ngữ và nút lưu.'), 480, wrap('<form class="card blk-stack blk-settings" onsubmit="event.preventDefault()">\n  <div><h2>' + T3 + '</h2><p class="desc">' + t('Choose how you get account updates.', 'Chọn cách bạn nhận cập nhật tài khoản.') + '</p></div>\n  <div class="blk-row"><div><b>' + E1 + '</b><p class="desc">' + t('Balances and activity at 8 AM.', 'Số dư và giao dịch lúc 8 giờ sáng.') + '</p></div><button class="switch" role="switch" aria-checked="true" aria-label="' + E1 + '" type="button"></button></div>\n  <div class="blk-row"><div><b>' + E2 + '</b><p class="desc">' + t('When a payment over your limit clears.', 'Khi có khoản chi vượt hạn mức.') + '</p></div><button class="switch" role="switch" aria-checked="false" aria-label="' + E2 + '" type="button"></button></div>\n  <div class="field"><label for="st1-lang">' + t('Language', 'Ngôn ngữ') + '</label><select class="input" id="st1-lang">' + t('<option>English</option><option lang="vi">Tiếng Việt</option>', '<option lang="vi">Tiếng Việt</option><option lang="en">English</option>') + '</select></div>\n  <div class="blk-actions"><button class="btn outline" type="button">' + t('Cancel', 'Hủy') + '</button><button class="btn">' + t('Save changes', 'Lưu thay đổi') + '</button></div>\n</form>', T3));
    var T4 = t('Empty state', 'Trạng thái trống');
    add('empty-01', 'other', T4, t('A screen with no data yet, with two actions.', 'Màn hình chưa có dữ liệu, kèm hai hành động.'), 400, wrap('<div class="blk-empty">\n  <div class="blk-ico" aria-hidden="true">＋</div>\n  <h2>' + t('No budgets yet', 'Chưa có ngân sách nào') + '</h2>\n  <p class="desc">' + t('Create your first budget to start tracking team spending.', 'Tạo ngân sách đầu tiên để bắt đầu theo dõi chi tiêu của nhóm.') + '</p>\n  <div class="blk-actions"><button class="btn">' + t('Create budget', 'Tạo ngân sách') + '</button><button class="btn outline">' + t('Import from Excel', 'Nhập từ Excel') + '</button></div>\n</div>', T4));

    var CATS = [['featured', t('Featured', 'Nổi bật'), ['dashboard-01', 'sidebar-04', 'sidebar-03', 'login-03', 'login-02']], ['dashboard', 'Dashboard'], ['sidebar', t('Sidebar', 'Thanh bên')], ['login', t('Login', 'Đăng nhập')], ['signup', t('Signup', 'Đăng ký')], ['other', t('Other', 'Khác')]];
    return { blocks: B, cats: CATS };
  }

  var BY = { en: build('en'), vi: build('vi') };
  var cur = function () { try { return root.document && root.document.documentElement.lang === 'vi' ? 'vi' : 'en'; } catch (e) { return 'en'; } };
  root.F2_BLOCKS_BY = BY;
  Object.defineProperty(root, 'F2_BLOCKS', { configurable: true, get: function () { return BY[cur()].blocks; } });
  Object.defineProperty(root, 'F2_BLOCK_CATS', { configurable: true, get: function () { return BY[cur()].cats; } });
})(typeof window !== 'undefined' ? window : globalThis);

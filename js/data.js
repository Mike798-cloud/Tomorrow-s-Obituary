/* 明日讣告 · 内容数据
   所有页面均为纯 HTML 字符串；导航统一走 .navlink[data-route]
*/
const L = (route, text, cls = '') => `<a href="#" class="navlink ${cls}" data-route="${route}">${text}</a>`;
const I = (id, text) => `<span class="info" role="button" tabindex="0" data-info="${id}">${text}</span>`;

const INFO_LABELS = {
  date_real: '2005-03-11（末班车停运日）',
  date_fake: '2005-03-18（集团标示的奠基日）',
  thread_real: 'NQ-1107（林秋删除帖编号）',
  thread_fake: 'NQ-1108（论坛回帖编号）',
  employee_id: '0311（赵国强工号）',
  admin_user: '郑维（zhengwei）',
  bus_time: '23:40（末班车）',
  victim_name: '赵国强（3·11事故死者）',
  page3: '第 3 页（消防验收记录）',
  red_umbrella: '红雨伞（相册照片里的红点）',
  zhaomin: '赵敏（论坛旧 ID）',
  pattern: '三个失踪夜（2006-03-11 / 2007-08-02 / 2008-12-19）',
  pour_log: '浇筑记录（22:40 停机后重启）',
  personnel: '人员登记（3 号楼夜班 11 人）',
  original: '最后一版原稿（待签）',
  fake_depression: '更正称“林秋有抑郁症”',
  fake_fire: '“夜间消防演练”（集团说法）',
  fake_rectify: '消防整改“完成”（2005-03-13）',
  eight_years: '赵敏寻人至 2026 年'
};

const INFO_SOURCES = {
  date_real: ['/bus', '17 路末班车与停运记录'],
  date_fake: ['/company/projects', '南桥花园一期项目大事记'],
  thread_real: ['/forum', '南桥站版面 · 林秋已删除主题'],
  thread_fake: ['/forum/thread/1', '南桥站到底怎么了？'],
  employee_id: ['/company/staff', '2005 年 3 月员工工资表'],
  admin_user: ['/portal/obituaries', '林秋同志讣告'],
  bus_time: ['/bus', '17 路末班车时刻表'],
  victim_name: ['/archive/2005-03-11', '2005-03-11 事故调查报告'],
  page3: ['/archive/2005-03-11', '事故调查报告 · 第 3 页'],
  red_umbrella: ['/company/gallery/2005', '2005 年工地合影'],
  zhaomin: ['/blog/guestbook', '夜班编辑室 · 留言本'],
  pattern: ['/archive/missing', 'B-09 · 三个失踪夜'],
  pour_log: ['/company/pour-log', '3 号楼浇筑原始记录'],
  personnel: ['/archive/personnel', '案卷 B-10 · 人员登记'],
  original: ['/admin', '晚报 CMS · 最后一版'],
  fake_depression: ['/portal/obituaries', '林秋同志讣告 · 更正'],
  fake_fire: ['/company/statement', '集团声明'],
  fake_rectify: ['/company/safety', '3 号楼消防整改回执'],
  eight_years: ['/archive/zhaoguoxiang', '赵国强寻人记录']
};

const SITE_MAP = {
  '/portal': { name: '沅川晚报', url: 'www.yuancheng-evening.com', site: 'portal' },
  '/forum': { name: '沅川论坛', url: 'bbs.yuancheng.cn', site: 'forum' },
  '/blog': { name: '夜班编辑室', url: 'blog.yuancheng.cn/linqiu', site: 'blog' },
  '/bus': { name: '南桥公交', url: 'www.nanqiao-bus.com', site: 'bus' },
  '/company': { name: '南桥建设集团', url: 'www.nanqiao-construction.com', site: 'company' },
  '/archive': { name: '市城建档案馆', url: 'archive.yuancheng.gov.cn', site: 'archive' },
  '/admin': { name: '晚报 CMS', url: 'www.yuancheng-evening.com/admin', site: 'admin' },
  '/last-edition': { name: '最后一版', url: 'www.yuancheng-evening.com/last-edition', site: 'last' }
};

const PAGES = {};
const HIDDEN = {};

/* ================= 晚报 ================= */
PAGES['/portal'] = {
  site: 'portal', title: '沅川晚报 · 今日 8 版',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast">
      <div class="portal-logo">沅川晚报<small>YUANCHUAN EVENING NEWS · 今日 8 版</small></div>
      <div class="portal-date">2009 年 11 月 7 日 星期六<br>农历九月廿一 · 沅川市 18—24℃</div>
    </div>
    <div class="portal-marquee"><span>南桥花园一期年底交付　·　南桥建设集团获评“优秀城市建设者”　·　明日晴，23:40 后有雾　·　本报值班编辑：林秋</span></div>
    <div class="portal-grid">
      <div class="portal-col">
        <div class="col-head"><span>本地新闻</span><span>LOCAL</span></div>
        <ul class="news-list">
          <li>${L('/portal/news', '南桥老街最后一户签约，改造进入扫尾')}<span class="date">11-07 · 头版</span></li>
          <li>${L('/portal/news', '17 号商住楼完成“安全隐患排查”')}<span class="date">11-06 · 民生</span></li>
          <li>${L('/portal/news', '南桥站末班车时间调整，市民反映不便')}<span class="date">11-05 · 交通</span></li>
          <li>${L('/bus', '公交公司：17 路末班车仍为 23:40')}<span class="date">11-04 · 服务</span></li>
          <li>${L('/forum/thread/1', '论坛热帖：南桥站的末班车')}<span class="date">11-07 · 网闻</span></li>
          <li>${L('/portal/news/2', '17 号楼入户测量本周开始')}<span class="date">11-03 · 民生</span></li>
          <li>${L('/portal/oldtown', '南桥旧事：最后一班渡船')}<span class="date">11-02 · 副刊</span></li>
        </ul>
        <div class="col-head" style="margin-top:14px"><span>友情链接</span><span>LINKS</span></div>
        <div class="portal-box">
          ${L('/forum', '沅川论坛')}　${L('/blog', '夜班编辑室')}<br>
          ${L('/bus', '南桥公交')}　${L('/company', '南桥建设集团')}<br>
          ${L('/archive', '市城建档案馆')}　${L('/search', '回响搜索')}
        </div>
      </div>
      <div class="portal-col">
        <div class="headline">${L('/portal/news', '南桥片区改造进入扫尾阶段')}</div>
        <div class="scene-note">本报记者 郑维　记者 林秋　2009-11-07</div>
        <div class="portal-photo"><img src="assets/portal_site_2009.jpg" alt="南桥片区工地"></div>
        <div class="portal-lead">
          <p>本报讯　南桥片区改造工程昨日进入扫尾阶段。南桥建设集团表示，南桥花园一期将于年内交付，老街 17 号商住楼已完成“安全隐患排查”，剩余住户将在月底前完成签约。</p>
          <p>在签约现场，集团董事长马国栋表示：“让城市更美好，是我们这一代建设者的责任。”据悉，南桥花园一期项目曾获“市优质工程”称号。</p>
          <p>本报提醒：南桥站末班 17 路为 23:40，夜间出行请注意安全。${I('bus_time', '23:40')} 后站台照明将减半。</p>
        </div>
        <div class="portal-ad"><b>南桥建设集团 · 致敬城市建设者</b><br>南桥花园一期 · 品质筑家 · 热线 8823-1107<br>${L('/company', '进入企业官网 →')}</div>
      </div>
      <div class="portal-col">
        <div class="col-head"><span>天气</span><span>WEATHER</span></div>
        <div class="weather"><div class="sun"></div><div><b>18—24℃</b><br><span class="scene-note">明日晴 · 南风 2 级</span></div></div>
        <div class="portal-box" style="margin-top:8px">${L('/portal/weather', '查看详细天气')}<br><span style="color:#6f6557">23:40 后有雾，能见度较低。</span></div>
        <div class="col-head" style="margin-top:14px"><span>分类广告</span><span>CLASSIFIEDS</span></div>
        <div class="portal-box">
          ${L('/portal/classifieds', '房屋出租 · 二手手机 · 疏通下水道')}<br>
          <span style="color:#6f6557">失物招领：红雨伞、雨鞋、公交卡。</span>
        </div>
        <div class="col-head" style="margin-top:14px"><span>讣告</span><span>OBITUARIES</span></div>
        <div class="portal-box">${L('/portal/obituaries', '林秋同志讣告')}<br><span style="color:#6f6557">明日讣告：郑维，男，71 岁。</span></div>
        <div class="col-head" style="margin-top:14px"><span>电视节目</span><span>TV</span></div>
        <div class="portal-box">${L('/portal/tv', '23:40 法治在线：南桥失踪案（重播）')}</div>
      </div>
    </div>
    <div class="portal-footer">
      <div>© 2009 沅川晚报社　值班编辑：林秋（2009-11-07 当班）<br>未经授权，不得转载。　${L('/admin', '本站管理')}　${L('/portal/archive', '旧刊')}　${L('/search', '搜索')}</div>
      <div class="badges"><span class="badge88">最佳浏览<br>1024×768</span><span class="badge88">本站已运行<br>3652 天</span><span class="badge88">沅川市<br>优秀网站</span></div>
      <div class="counter">本站访问量：000003</div>
    </div>
  </div>`
};

PAGES['/portal/news'] = {
  site: 'portal', title: '南桥片区改造进入扫尾阶段',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">沅川晚报<small>今日 8 版</small></div><div class="portal-date">2009 年 11 月 7 日 星期六</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.55);border:1px solid #c9bda8;padding:20px 24px">
      <div class="scene-note">头版 · 本地新闻 · 2009-11-07</div>
      <div class="headline" style="margin-top:6px">南桥片区改造进入扫尾阶段</div>
      <div class="scene-note" style="margin:6px 0 14px">本报记者 郑维　记者 林秋</div>
      <div class="portal-photo"><img src="assets/portal_site_2009.jpg" alt="南桥片区工地"></div>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:12px;text-align:justify">本报讯　南桥片区改造工程昨日进入扫尾阶段。南桥建设集团表示，南桥花园一期将于年内交付，老街 17 号商住楼已完成“安全隐患排查”，剩余住户将在月底前完成签约。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">在签约现场，集团董事长马国栋表示：“让城市更美好，是我们这一代建设者的责任。”据悉，南桥花园一期项目曾获“市优质工程”称号。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">本报提醒：南桥站末班 17 路为 ${I('bus_time', '23:40')}，夜间出行请注意安全。站台照明将于 23:40 后减半。</p>
      <p style="margin-top:14px">${L('/portal', '← 返回头版')}　${L('/portal/news/3', '记者手记：三个雾夜')}　${L('/portal/archive', '2005 年旧刊')}</p>
    </div>
  </div>`
};

PAGES['/portal/classifieds'] = {
  site: 'portal', title: '分类广告',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">分类广告<small>CLASSIFIEDS · 2009-11-07</small></div><div class="portal-date">广告热线 8823-1107</div></div>
      <div style="max-width:var(--article-max);margin:16px auto 0;background:rgba(255,252,245,.6);border:1px solid #c9bda8;padding:20px 24px">
      <div class="scene-photo"><img src="assets/bus_stop_2009.jpg" alt="阴天下的南桥站候车亭"><div class="cap">南桥站候车亭资料照 · 2009 年 10 月（分类广告配图）</div></div>
      <div class="col-head"><span>失物招领 / 寻人</span><span>LOST & FOUND</span></div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin-top:10px">
        <div style="border:1px solid #c9bda8;padding:12px;font-size:var(--fs-body);line-height:1.9">
          <b>红雨伞</b><br>2006 年 3 月 12 日，南桥站末班车，拾到红色雨伞一把。伞柄刻有字母。<br>联系人：夜班编辑　失物登记号 LF-2006-0312
        </div>
        <div style="border:1px solid #c9bda8;padding:12px;font-size:var(--fs-body);line-height:1.9">
          <b>雨鞋</b><br>2007 年 8 月 3 日，南桥站候车亭，拾到黑色雨鞋一双。<br>联系人：夜班编辑
        </div>
        <div style="border:1px solid #c9bda8;padding:12px;font-size:var(--fs-body);line-height:1.9">
          <b>公交卡</b><br>2008 年 12 月 20 日，17 路末班车，拾到公交卡一张。<br>联系人：夜班编辑
        </div>
        <div style="border:1px solid #c9bda8;padding:12px;font-size:var(--fs-body);line-height:1.9;background:#fbefd9">
          <b>寻人</b><br>赵国强，男，34 岁，2005 年 3 月 12 日在南桥工地失踪。知情者请联系本报。
        </div>
        <div style="border:1px solid #c9bda8;padding:12px;font-size:var(--fs-body);line-height:1.9">
          <b>寻人</b><br>周小云，女，23 岁，2006 年 3 月 12 日后未归。最后出现于南桥站。家属悬赏。
        </div>
        <div style="border:1px solid #c9bda8;padding:12px;font-size:var(--fs-body);line-height:1.9">
          <b>寻人</b><br>李红，女，31 岁，2007 年 8 月 3 日后未归。穿蓝色工装，黑色雨鞋。
        </div>
        <div style="border:1px solid #c9bda8;padding:12px;font-size:var(--fs-body);line-height:1.9">
          <b>寻人</b><br>陈静，女，27 岁，2008 年 12 月 20 日后未归。公交卡卡号 0311。
        </div>
        <div style="border:1px solid #c9bda8;padding:12px;font-size:var(--fs-body);line-height:1.9">
          <b>声明</b><br>南桥建设集团提醒：近期有人冒用集团名义发布不实信息，请勿轻信。举报电话 8823-1108。
        </div>
      </div>
      <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn-old" data-action="sort">按日期查看失物登记</button>
        ${L('/portal', '← 返回头版')}
      </div>
    </div>
  </div>`
};

PAGES['/portal/obituaries'] = {
  site: 'portal', title: '讣告',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">讣告<small>OBITUARIES</small></div><div class="portal-date">本报讣告栏 · 免费刊登</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:24px 28px">
      <div style="border:1px solid #2b2a26;padding:18px;margin-bottom:16px">
        <div style="text-align:center;font-size:var(--fs-h2);font-weight:900;letter-spacing:.12em">林秋同志讣告</div>
        <div style="text-align:center;font-family:var(--mono);font-size:var(--fs-xs);color:#6f6557;margin:6px 0 14px">2009-11-08 · 本报网站发布</div>
        <p style="font-size:var(--fs-body);line-height:2;text-align:justify">本报夜班编辑林秋同志，于 2009 年 11 月 7 日在本报印刷间因意外去世，享年 32 岁。林秋同志自 2004 年进入本报，长期负责夜班版面，工作认真，待人诚恳。</p>
        <p style="font-size:var(--fs-body);line-height:2;text-align:justify">治丧联系人：${I('admin_user', '郑维')}（报社同事）。丧事从简。</p>
      </div>
        <div style="border:1px solid #c9bda8;padding:12px 14px;font-size:var(--fs-sm);line-height:1.9;background:#fbefd9">
        <b>网站更正（11 月 9 日）</b>：编辑后台补录称，林秋同志生前有${I('fake_depression', '抑郁症')}病史，望外界勿过度猜测。该说法未附医疗证明或家属署名。
      </div>
      <div style="margin-top:16px;border-top:1px solid #c9bda8;padding-top:10px;font-size:var(--fs-sm);color:#6d685e">
        明日讣告（待签）：郑维，男，71 岁，原《沅川晚报》总编辑。
      </div>
      <p style="margin-top:8px;font-size:var(--fs-sm);color:#6f6557">讣告栏自 1987 年开设，共刊登 4,213 则。最后一则由系统自动生成，没有编辑署名。</p>
      <p style="margin-top:14px">${L('/portal/obituaries/linqiu', '网站发布稿：林秋同志生平 →')}　${L('/portal', '← 返回头版')}</p>
    </div>
  </div>`
};

PAGES['/portal/weather'] = {
  site: 'portal', title: '天气',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">天气<small>WEATHER · 沅川市</small></div><div class="portal-date">2009-11-07 18:00 发布</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:22px 26px">
      <div class="weather" style="border:0"><div class="sun"></div><div><b style="font-size:var(--fs-h1)">18—24℃</b><br><span class="scene-note">明日晴 · 南风 2 级 · 湿度 61%</span></div></div>
      <p style="font-size:var(--fs-body);line-height:1.9;margin-top:12px">明日白天晴到多云，夜间 ${I('bus_time', '23:40')} 后有雾，南桥站一带能见度较低，请注意出行安全。</p>
      <div style="margin-top:10px;padding:10px 12px;border-left:3px solid #a6492e;background:rgba(166,73,46,.07);font-size:var(--fs-sm);line-height:1.8;color:#5a4036">
        <b>大雾黄色预警</b>：市气象台 11-07 20:00 发布，预计 23:40 至次日 06:00 南桥站一带能见度不足 1 公里，请驾驶员减速慢行。
      </div>
      <table class="weather-table">
        <tr><th>日期</th><th>天气</th><th>气温</th><th>风向</th><th>能见度</th></tr>
        <tr class="last"><td>11-07 夜间</td><td>晴转雾</td><td>18—21℃</td><td>南风 2 级</td><td>23:40 后不足 1 公里</td></tr>
        <tr><td>11-08</td><td>晴到多云</td><td>18—24℃</td><td>南风 2 级</td><td>良好</td></tr>
        <tr><td>11-09</td><td>多云</td><td>17—23℃</td><td>东南风 1 级</td><td>良好</td></tr>
        <tr><td>11-10</td><td>阴有小雨</td><td>15—20℃</td><td>北风 3 级</td><td>一般</td></tr>
        <tr><td>11-11</td><td>多云转晴</td><td>14—21℃</td><td>北风 2 级</td><td>良好</td></tr>
      </table>
      <div style="margin-top:14px;border-top:1px dashed #b9ad99;padding-top:10px;font-size:var(--fs-sm);color:#5f5a50">
        历史天气：2005-03-11 雾；2006-03-11 雾；2007-08-02 雾；2008-12-19 雾。
      </div>
      ${s.info.includes('bus_time') ? `<p style="margin-top:12px">${L('/weather?t=2340', '查看 23:40 雾警记录 →')}</p>` : ''}
      <p style="margin-top:14px">${L('/portal', '← 返回头版')}</p>
    </div>
  </div>`
};

PAGES['/portal/tv'] = {
  site: 'portal', title: '电视节目',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">电视节目<small>TV GUIDE · 2009-11-07</small></div><div class="portal-date">沅川电视台 · 有线 8 频道</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:20px 24px">
      <table style="width:100%;border-collapse:collapse;font-size:var(--fs-body)">
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">06:30</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">早间新闻</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">08:00</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">电视剧《南桥人家》第 8 集</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">12:00</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">午间新闻 · 天气</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">14:00</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">戏曲欣赏：越剧选段</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">16:30</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">动画片</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">18:30</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">沅川新闻</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">19:00</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">转播中央台新闻联播</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">20:05</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">电视剧《雾中风景》第 12 集</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">21:00</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">经济半小时</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">22:30</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">晚间新闻</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">23:40</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">法治在线：南桥失踪案（重播）</td></tr>
      </table>
      <p style="margin-top:14px;font-size:var(--fs-sm);color:#6d685e">节目调整：2005 年 3 月 11 日《法治在线》因故停播，改为南桥建设集团专题片。该期节目从未重播。</p>
      <p style="margin-top:14px">${L('/portal', '← 返回头版')}</p>
    </div>
  </div>`
};

/* ================= 论坛 ================= */
PAGES['/forum'] = {
  site: 'forum', title: '沅川论坛 · 南桥站',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head">
      <div class="forum-logo">沅川论坛<small>BBS.YUANCHUAN.CN · 南桥站</small></div>
      <div class="forum-user">在线 7 人 · 今日发帖 47 · 昨日 51<br>游客，欢迎您　${L('/forum/recover', '登录')}　${L('/forum', '注册')}</div>
    </div>
    <div class="forum-nav">
      ${L('/forum', '论坛首页')}${L('/forum/board/demolition', '拆迁交流')}${L('/forum/board/rent', '租房信息')}${L('/forum/board/football', '足球版')}${L('/forum/recover', '站务公告')}${L('/portal', '返回晚报')}
    </div>
    <div class="forum-wrap">
      <div class="forum-panel left"><h3>版面导航</h3><div class="inner forum-boards">
        ${L('/forum', '南桥站<em>312 / 4806</em>')}
        ${L('/forum/board/demolition', '拆迁交流<em>486 / 7215</em>')}
        ${L('/forum/board/rent', '租房信息<em>231 / 1074</em>')}
        ${L('/forum/board/football', '足球版<em>158 / 962</em>')}
        ${L('/forum/recover', '站务公告<em>97 / 674</em>')}
        <div style="margin-top:8px;padding-top:8px;border-top:1px solid #c3d3df">
          <input id="forum-search" type="text" placeholder="筛选本页主题，回车" style="width:100%;box-sizing:border-box;padding:3px 6px;border:1px solid #9eb4c6">
        </div>
      </div></div>
      <div class="forum-panel">
        <h3>南桥站 · 主题列表</h3>
        <div class="forum-toolbar">
          <span>版主：夜班</span><span>主题 312 · 帖 4,806</span>
          <span class="sp"></span>
          <button class="btn-old" type="button">发新帖</button>
          <button class="btn-old" type="button">刷新</button>
        </div>
        <table class="forum-table">
          <tr><th>状态</th><th>主题</th><th>作者</th><th>回复 / 查看</th><th>最后发表</th></tr>
          <tr><td><span class="tag-top">置顶</span></td><td><span class="ttl">${L('/forum/thread/1', '南桥站到底怎么了？')}</span></td><td>老南桥</td><td>23 / 1,204</td><td class="meta">11-07 23:59<br>夜班</td></tr>
          <tr><td>—</td><td><span class="del">【已删除】南桥站到底怎么了 · ${I('thread_real', 'NQ-1107')}</span></td><td>linqiu</td><td>—</td><td class="meta">11-07 23:59</td></tr>
          <tr><td>—</td><td>拆迁办又来了，有人在家吗</td><td>桥头阿强</td><td>41 / 876</td><td class="meta">11-07 22:14<br>小周</td></tr>
          <tr><td>—</td><td>求租南桥附近一室一厅</td><td>小周</td><td>6 / 132</td><td class="meta">11-07 20:02<br>马先生</td></tr>
          <tr><td>—</td><td><span class="ttl">${L('/forum/thread/2', '17 路末班车到底几点')}</span></td><td>夜班工人</td><td>12 / 407</td><td class="meta">11-07 23:59<br>夜班工人</td></tr>
          <tr><td><span class="tag-good">精华</span></td><td><span class="ttl">${L('/forum/thread/7', '17 号楼住户联名信（置顶）')}</span></td><td>桥头阿强</td><td>4 / 168</td><td class="meta">11-07 23:54<br>老住户</td></tr>
          <tr><td>—</td><td><span class="ttl">${L('/forum/thread/3', '17 号楼墙里有水声')}</span></td><td>老住户</td><td>23 / 591</td><td class="meta">11-07 23:59<br>匿名</td></tr>
          <tr><td>—</td><td><span class="ttl">${L('/forum/thread/5', '3 号楼当年是不是出过事')}</span></td><td>老南桥</td><td>6 / 204</td><td class="meta">11-07 21:06<br>夜班工人</td></tr>
        </table>
        <div class="forum-pager"><span>共 312 主题 / 16 页</span><span class="sp"></span><span class="pg">上一页</span><span class="on">1</span><span class="pg">2</span><span class="pg">3</span><span class="pg">…</span><span class="pg">下一页</span></div>
      </div>
      <div class="forum-col-right">
        <div class="forum-panel"><h3>在线用户</h3><div class="inner">
          <ul class="online">
            <li><span><span class="dot"></span>夜班</span><span>23:58</span></li>
            <li><span><span class="dot"></span>老南桥</span><span>23:51</span></li>
            <li><span><span class="dot"></span>桥头阿强</span><span>23:47</span></li>
            <li><span class="ghost"><span class="dot"></span>linqiu</span><span>—</span></li>
            <li><span><span class="dot"></span>游客</span><span>23:59</span></li>
          </ul>
          <p style="margin-top:8px;font-size:var(--fs-xs);color:#66737d">linqiu 的账号已于 2009-11-07 注销。</p>
        </div></div>
        <div class="forum-panel" style="margin-top:10px"><h3>论坛统计</h3><div class="inner">
          <ul class="forum-stats">
            <li><span>今日发帖</span><b>47</b></li>
            <li><span>昨日发帖</span><b>51</b></li>
            <li><span>主题总数</span><b>1,284</b></li>
            <li><span>帖子总数</span><b>9,731</b></li>
            <li><span>会员总数</span><b>2,106</b></li>
            <li><span>最新会员</span><b>桥头阿强</b></li>
          </ul>
        </div></div>
      </div>
    </div>
    <div class="forum-panel forum-hot"><h3>今日热帖</h3><div class="inner">
      ${L('/forum/thread/1', '南桥站到底怎么了？')} ${L('/forum/thread/2', '17 路末班车到底几点')} ${L('/forum/thread/3', '17 号楼墙里有水声')} ${L('/forum/thread/7', '17 号楼住户联名信（置顶）')}
    </div></div>
    <div class="forum-foot"><span>Powered by 沅川论坛 2.0 · 2003—2009</span><span>今日发帖 47 · 昨日 51</span></div>
  </div>`
};

PAGES['/forum/thread/1'] = {
  site: 'forum', title: '南桥站到底怎么了？ - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">南桥站到底怎么了？<small>南桥站 · 第 3 页</small></div><div class="forum-user">${L('/forum', '返回版面')}</div></div>
    <div style="max-width:var(--article-max);margin:12px auto 0">
      <div class="thread-post"><div class="post-head"><span>楼主：老南桥</span><span>2009-11-07 22:03</span></div><div class="post-body">
        最近南桥站是不是不太对？我连着三个礼拜值夜班，末班车到站，站台上一个人都没有，但地上有伞、有鞋，还有一张公交卡。司机也不停车！
        <div class="sig">老南桥 · 南桥老街 17 号</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>2 楼：夜班工人</span><span>2009-11-07 22:19</span></div><div class="post-body">
        别瞎说。末班车 23:40，我天天坐。你是不是看错了！
        <div class="sig">夜班工人 · 17 路常客</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>3 楼：夜班</span><span>2009-11-07 23:58</span></div><div class="post-body">
        楼主记错了。要查就去站务公告，编号是 ${I('thread_fake', 'NQ-1108')}，别搞错。
        <div class="sig">夜班 · 我一直在看。</div>
      </div></div>
      <div class="thread-post" style="border-style:dashed"><div class="post-head"><span>4 楼：linqiu</span><span>2009-11-07 23:59</span></div><div class="post-body" style="color:#6f6557">
        该帖已被删除。删除人：linqiu。
        <div class="sig">${L('/forum/recover', '申请恢复主题 →')}</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>5 楼：桥头阿强</span><span>2009-11-07 23:41</span></div><div class="post-body">
        老南桥说的那把伞，我也见过。去年三月，候车亭，红的，伞柄上有字。我没敢捡。第二天再去看，伞还在，字被刮掉了。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>6 楼：匿名</span><span>2009-11-07 23:44</span></div><div class="post-body">
        别顶了。夜班在看着这个帖子！
      </div></div>
      <div class="thread-post"><div class="post-head"><span>7 楼：夜班</span><span>2009-11-07 23:59</span></div><div class="post-body" style="color:#6f6557">已删除。请勿再发。</div></div>
      <div class="thread-post"><div class="post-head"><span>8 楼：linqiu</span><span>2009-11-07 23:59</span></div><div class="post-body">请保留到明天。明晚我会去站台。</div></div>
      <div class="forum-pager"><span>共 23 条回复 / 2 页</span><span class="sp"></span><span class="pg">上一页</span><span class="on">1</span><span class="pg">2</span><span class="pg">下一页</span></div>
      <div class="forum-panel" style="margin-top:10px"><div class="inner" style="font-size:var(--fs-xs);color:#55636e">本帖最后由 linqiu 于 2009-11-07 23:59 编辑　·　${L('/forum', '返回南桥站')}　·　${L('/forum/recover', '主题恢复')}</div></div>
    </div>
  </div>`
};

PAGES['/forum/recover'] = {
  site: 'forum', title: '主题恢复 · 站务公告',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">站务公告<small>主题恢复申请</small></div><div class="forum-user">${L('/forum', '返回论坛')}</div></div>
    <div class="recover-box">
      <h3 style="font-family:var(--serif);font-size:var(--fs-h3);margin-bottom:8px">恢复已删除主题</h3>
      <p>请输入主题编号。编号以 NQ- 开头，后四位是发布当天的月日。</p>
      <div style="display:flex;gap:8px;margin:12px 0">
        <input id="recover-input" type="text" placeholder="NQ-____" maxlength="12">
        <button class="btn-old" data-action="recover">申请恢复</button>
      </div>
      <p style="font-size:var(--fs-xs);color:#7d8b97">站务提示：仅原发布者或值班编辑可提交恢复申请。</p>
    </div>
  </div>`
};

/* ================= 博客 ================= */
PAGES['/blog'] = {
  site: 'blog', title: '夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">夜班编辑室<small>林秋 · 排版 · 夜班 · 旧城</small></div><div class="blog-nav">${L('/portal', '晚报')}　${L('/forum', '论坛')}　${L('/blog/guestbook', '留言本')}</div></div>
      <div class="blog-main">
        <div class="scene-photo"><img src="assets/newsroom_desk_2009.jpg" alt="夜班编辑室的书桌"><div class="cap">夜班编辑室 · 23:47</div></div>
        <div class="blog-post"><h2>排版心得：讣告的留白</h2><div class="post-meta">2009-10-28 · 排版 · 阅读 87</div>
          <p>讣告的版式要克制，留白要够，字号不能抢。主任总说没人细看，可我觉得，最后一版是给人留着的。</p>
          <p>夜班只有两个人，一个人排字，一个人核对。名字、日期、落款，每一样都要再看一遍。</p>
          <p>标题不要用太硬的词。用“同志”，用“去世”，用“享年”。这不是回避，是给家属留一点余地。</p>
          <p>我排过很多讣告，只有这一次，模板里的名字空着，不知道该怎么填。</p>
          <div class="more">${L('/blog/post/typesetting', '继续阅读 →')}　${L('/blog/post/notebook', '采访笔记 →')}</div>
        </div>
        <div class="blog-post"><h2>红烧肉</h2><div class="post-meta">2009-11-06 · 菜谱 · 阅读 42</div>
          <p>五花肉切块，冷水下锅，焯水。冰糖炒色，加生抽老抽，小火炖一个小时。他最喜欢吃这个。</p>
          <div class="more">${L('/blog/post/redpork', '阅读全文 →')}</div>
        </div>
        <div class="blog-post"><h2>夜班日记：最后一班</h2><div class="post-meta">2009-11-07 23:58 · 夜班 · 阅读 3</div>
          <p>今天把最后一版排好了。不知道会不会有人看见。${s.info.includes('thread_real') ? L('/blog/post/0311', '（查看恢复备份中的未发布草稿）') : '（未发布草稿随删除主题一并封存）'}</p>
          <div class="more">${L('/blog/post/nightshift', '阅读全文 →')}　${L('/blog/guestbook', '留言本 →')}</div>
        </div>
        <div class="blog-post"><h2>如果明天没有报纸</h2><div class="post-meta">2009-11-07 23:55 · 夜班 · 阅读 1</div>
          <p>我在报社六年，排过一千多块版。只有讣告栏是我自己挑的字号。</p>
          <div class="more">${L('/blog/post/lastword', '阅读全文 →')}</div>
        </div>
        <div class="blog-pager"><span>1 / 6 页</span><span class="sp"></span><span class="pg">上一页</span><span class="on">1</span><span class="pg">2</span><span class="pg">3</span><span class="pg">下一页</span></div>
      </div>
      <aside class="blog-side">
        <div class="side-block"><h3>日历</h3><div class="calendar">${Array.from({length:30},(_,i)=>`<span class="${i===6?'today':''}">${i+1}</span>`).join('')}</div></div>
        <div class="side-block"><h3>文章归档</h3><div class="blog-archive"><span>2009 年 11 月<b>4</b></span><span>2009 年 10 月<b>6</b></span><span>2009 年 9 月<b>5</b></span><span>2009 年 8 月<b>3</b></span><span>2009 年 7 月<b>2</b></span></div></div>
        <div class="side-block"><h3>分类</h3><div class="blog-archive"><span>排版心得<b>12</b></span><span>夜班日记<b>9</b></span><span>菜谱<b>7</b></span><span>影评<b>4</b></span><span>旧书单<b>3</b></span><span>家书<b>2</b></span><span>排字手记<b>5</b></span></div></div>
        <div class="side-block"><h3>旧文</h3>${L('/blog/post/film', '影评：雾中风景')}${L('/blog/post/booklist', '旧书单')}${L('/blog/post/mother', '家书')}${L('/blog/post/typo', '排字手记')}${L('/blog/post/march', '三月十二')}${L('/blog/post/recipe-cabbage', '梅干菜烧肉')}</div>
        <div class="side-block"><h3>最新评论</h3>
          <div class="blog-comment"><b>匿名</b>：版排好了就回家。别一个人去站台。<span class="g-meta">11-08 00:01</span></div>
          <div class="blog-comment"><b>老郑</b>：书里夹的东西，我看过了。<span class="g-meta">11-03 19:05</span></div>
          <div class="blog-comment"><b>小陈</b>：17 号楼的稿子还要不要跟？<span class="g-meta">11-07 22:40</span></div>
        </div>
        <div class="side-block"><h3>博客统计</h3><div class="blog-stats"><span>文章 42</span><span>评论 118</span><span>访问 9,846</span></div></div>
        <div class="side-block"><h3>友情链接</h3>${L('/portal', '沅川晚报')}${L('/forum', '沅川论坛')}${L('/bus', '南桥公交')}${L('/portal/rss', 'RSS 订阅')}</div>
        <div class="side-block"><h3>关于</h3><p style="font-size:var(--fs-sm);line-height:1.8">林秋，沅川晚报夜班编辑。不上夜班的时候，写一点排版和菜谱。</p></div>
      </aside>
    </div>
  </div>`
};

PAGES['/blog/post/redpork'] = {
  site: 'blog', title: '红烧肉 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">红烧肉<small>2009-11-06 · 菜谱</small></div><div class="blog-nav">${L('/blog', '返回首页')}</div></div>
      <div class="blog-main"><div class="blog-post" style="min-height:400px">
        <p><b>材料</b>：五花肉 500 克，冰糖 15 克，生抽 2 汤匙，老抽 1 汤匙，姜 3 片，料酒 1 汤匙。</p>
        <p><b>做法</b>：1. 五花肉切块，冷水下锅焯水，撇去浮沫。2. 锅中放冰糖，小火炒至焦黄。3. 下肉块翻炒上色，加生抽、老抽、姜片、料酒。4. 加热水没过肉，小火炖一小时，收汁。</p>
        <p>他最喜欢吃这个。每次值完夜班，他都会在楼下等我，带一份红烧肉。后来他不来了，我就自己学着做。</p>
        <p>肉要炖得烂一点。他牙不好。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm);margin-top:20px">（评论区已关闭）</p>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>相关</h3>${L('/blog/post/typesetting', '排版心得：讣告的留白')}${L('/blog/guestbook', '留言本')}</div></aside>
    </div>
  </div>`
};

PAGES['/blog/guestbook'] = {
  site: 'blog', title: '留言本 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">留言本<small>夜班编辑室 · 2004—2009</small></div><div class="blog-nav">${L('/blog', '返回首页')}</div></div>
      <div class="blog-guest" style="grid-column:1/-1">
        <h2>留言本</h2>
        <div class="guest-entry">林姐，明天的版面我帮你排好了。你先休息。<div class="g-meta">匿名 · 2009-11-08 00:03</div></div>
        <div class="guest-entry">林编辑，17 号楼的稿子还要不要跟？<div class="g-meta">小陈 · 2009-11-07 22:40</div></div>
        <div class="guest-entry">红烧肉看着不错，下次带点来报社。<div class="g-meta">老郑 · 2009-11-06 19:12</div></div>
        <div class="guest-entry">林秋，你上次说的那个工地，我查到了。回我电话。<div class="g-meta">${I('zhaomin', '赵敏')} · 2009-11-05 21:30</div></div>
        <div class="guest-entry">林编辑，检测机构我联系好了，电话发你邮箱。联名信我先留着。<div class="g-meta">桥头阿强 · 2009-11-06 20:12</div></div>
        <div class="guest-entry">秋儿，信收到了吗？家里的地还在。<div class="g-meta">匿名（代笔） · 2009-10-20 18:40</div></div>
        <div class="guest-entry">你借我的那本《沅川地方志》，不急着还。书里夹的东西，我看过了。<div class="g-meta">老郑 · 2009-11-03 19:05</div></div>
        <div class="guest-entry">版排好了就回家。别一个人去站台。<div class="g-meta">匿名 · 2009-11-08 00:01</div></div>
        ${s.info.includes('thread_real') ? `<p style="margin-top:12px">${L('/blog/post/0311', '查看恢复备份中的未发布草稿：2009-11-07 23:58 →')}</p>` : '<p style="margin-top:12px;font-size:var(--fs-xs);color:#6f6557">一篇未发布草稿随 NQ-1107 的缓存一并封存。</p>'}
        ${s.info.includes('zhaomin') ? `<p style="margin-top:6px">${L('/forum/user/zhaomin', '查看赵敏的论坛资料 →')}</p>` : ''}
      </div>
    </div>
  </div>`
};

/* ================= 公交 ================= */
PAGES['/bus'] = {
  site: 'bus', title: '南桥公交 · 17 路',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">南桥公交<small>NANQIAO BUS · 17 路</small></div><div class="scene-note" style="color:#c9dfd2">火车站 → 南桥站 · 23:40 抵达终点</div></div>
      <div class="bus-body">
        <div class="bus-grid">
          <div class="bus-card"><b>线路查询</b>17 路　火车站—南桥站<br>首班 05:40 抵南桥 · 末班 23:40 抵南桥<br>${L('/bus/route', '查看线路图 →')}</div>
          <div class="bus-card"><b>票价与 IC 卡</b>普通票 1.00 元 · 月票 45 元<br>IC 卡 0.90 元<br>${L('/bus/fare', '查看票价 →')}</div>
          <div class="bus-card"><b>失物招领</b>红雨伞 · 雨鞋 · 公交卡<br>认领电话 8823-1107<br>${L('/bus/lost', '查看失物 →')}</div>
          <div class="bus-card"><b>服务监督</b>投诉与建议受理<br>工单编号 0311<br>${L('/bus/complaint', '查看回复 →')}</div>
          <div class="bus-card"><b>运营公告</b>冬季时刻表已执行<br>11-07 末班车照常<br>${L('/bus/notice-2005', '历史公告 →')}</div>
          <div class="bus-card"><b>调度室</b>值班日志 2005—2008<br>雾天运行记录<br>${L('/bus/dispatch', '查看日志 →')}</div>
        </div>
        <h3 style="margin-top:16px;font-family:var(--serif);font-size:var(--fs-h3);color:#24433f">17 路时刻表（火车站 → 南桥站）</h3>
        <p>2009 年 10 月 1 日起执行 · 单程 32 分钟 · 票价 1 元</p>
        <table class="bus-table">
          <tr><th>班次</th><th>火车站</th><th>老街</th><th>南桥站</th><th>备注</th></tr>
          <tr><td>首班</td><td>05:08</td><td>05:34</td><td>05:40</td><td>—</td></tr>
          <tr><td>日间班次</td><td>05:30—22:50</td><td>约 6 分钟一班</td><td>—</td><td>高峰 8 分钟一班</td></tr>
          <tr><td>末班前一班</td><td>22:38</td><td>23:04</td><td>23:10</td><td>—</td></tr>
          <tr class="last"><td>末班</td><td>23:08</td><td>23:34</td><td>${I('bus_time', '23:40')}</td><td>抵达南桥站终点</td></tr>
        </table>
        <div class="bus-note">2005 年 3 月 11 日，因大雾，17 路末班车临时停运，次日恢复。当班驾驶员日志：南桥站无人下车。<br>${I('date_real', '2005-03-11')} · 雾 · 能见度不足 20 米</div>
        <h3 style="margin-top:16px;font-family:var(--serif);font-size:var(--fs-h3);color:#24433f">运营公告</h3>
        <ul class="bus-notices">
          <li>10 月 1 日起执行冬季时刻表<span class="date">2009-09-28</span></li>
          <li>11 月 1 日起候车亭照明延至 23:40<span class="date">2009-10-30</span></li>
          <li>南桥站候车亭雨棚检修，预计 11 月中旬完成<span class="date">2009-11-03</span></li>
          <li>11 月 7 日末班车照常运行<span class="date">2009-11-07</span></li>
        </ul>
        <h3 style="margin-top:16px;font-family:var(--serif);font-size:var(--fs-h3);color:#24433f">乘车须知</h3>
        <ul class="lost-list">
          <li><span class="item">末班</span> · 火车站 23:08 发车，23:40 抵达南桥站终点。</li>
          <li><span class="item">大雾</span> · 能见度不足 20 米时可能临时停运，以调度室通知为准。</li>
          <li><span class="item">候车</span> · 南桥站候车亭照明延至 23:40，末班车后请勿滞留。</li>
        </ul>
        <p style="margin-top:12px">${L('/bus/driver-notice', '驾驶员通知')}　${L('/bus/driver-interview', '司机访谈')}　${L('/portal', '沅川晚报')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/bus/lost'] = {
  site: 'bus', title: '失物招领 - 南桥公交',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">失物招领<small>LOST & FOUND · 2006—2008</small></div><div class="scene-note" style="color:#c9dfd2">认领电话 8823-1107</div></div>
      <div class="bus-body">
        <div class="scene-photo"><img src="assets/red_umbrella_platform.jpg" alt="雨雾中候车亭旁的红伞"><div class="cap">失物登记资料照 · 红伞外观（刻字见背注，画面中不可辨认）</div></div>
        <table class="bus-table">
          <tr><th>编号</th><th>拾获日期</th><th>物品</th><th>地点</th><th>特征</th><th>状态</th></tr>
          <tr><td>LF-2006-0312</td><td>2006-03-12</td><td>${I('red_umbrella', '红雨伞')}</td><td>南桥站候车亭</td><td>背注：伞柄刻有 L.Q.</td><td>待认领</td></tr>
          <tr><td>LF-2007-0803</td><td>2007-08-03</td><td>黑色雨鞋</td><td>17 路末班车</td><td>37 码</td><td>待认领</td></tr>
          <tr><td>LF-2008-1220</td><td>2008-12-20</td><td>公交卡</td><td>17 路末班车</td><td>卡号 0311</td><td>待认领</td></tr>
        </table>
        <div class="bus-note">以上失物均已登记。逾期三个月无人认领的，按无主物品处理；认领时请携带有效证件。</div>
        <p style="margin-top:12px">${L('/bus', '← 返回时刻表')}　${L('/bus/lost-ledger', '失物登记簿')}　${L('/bus/driver-notice', '驾驶员通知')}　${L('/portal/classifieds', '本报分类广告')}</p>
      </div>
    </div>
  </div>`
};

/* ================= 建设集团 ================= */
PAGES['/company'] = {
  site: 'company', title: '南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">南桥建设集团<small>NANQIAO CONSTRUCTION GROUP</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/projects', '项目展示')}　${L('/company/news', '集团新闻')}　${L('/company/bid', '招标公告')}　${L('/company/speech', '董事长致辞')}　${L('/company/gallery', '员工风采')}　${L('/company/statement', '集团声明')}</div></div>
      <div class="company-body">
        <div class="company-hero">
          <div class="copy"><div class="slogan">让城市更美好</div><h2>南桥花园一期<br>旧城改造的样板工程</h2><p>南桥建设集团成立于 1998 年，深耕沅川旧城改造。南桥花园一期是集团重点工程，荣获“市优质工程”称号。</p><p style="font-size:var(--fs-xs);color:#5e6e7a">董事长：马国栋　地址：沅川市南桥区南桥路 1 号</p></div>
          <div class="company-photo"></div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:16px">
          <div><h3 style="font-family:var(--serif);font-size:var(--fs-h3);color:#12354f">集团新闻</h3><ul class="news-list">
            <li>${L('/company/projects', '南桥花园一期进入扫尾阶段')}<span class="date">11-07</span></li>
            <li>${L('/company/news', '集团获评“优秀城市建设者”')}<span class="date">11-05</span></li>
            <li>${L('/company/gallery', '员工风采：建设者在一线')}<span class="date">11-02</span></li>
            <li>${L('/company/bid', '南桥花园二期招标公告')}<span class="date">10-28</span></li>
            <li>${L('/company/speech', '董事长在旧城改造座谈会上的发言')}<span class="date">10-21</span></li>
          </ul></div>
          <div><h3 style="font-family:var(--serif);font-size:var(--fs-h3);color:#12354f">项目数据</h3><p>总建筑面积 42 万平方米<br>安置住户 1,860 户<br>2005 年 3 月奠基</p><p style="font-size:var(--fs-xs);color:#5e6e7a">（项目大事记详见项目展示）</p></div>
          <div><h3 style="font-family:var(--serif);font-size:var(--fs-h3);color:#12354f">荣誉资质</h3><p>市优质工程（2008）<br>市文明工地（2007）<br>旧城改造先进单位（2006）</p><p style="font-size:var(--fs-xs);color:#5e6e7a">联系电话：0823-88110311</p></div>
        </div>
        <div class="company-cards">
          <div class="company-card"><b>南桥花园一期</b><span>42 万㎡ · 1,860 户</span>${L('/company/projects', '项目详情 →')}</div>
          <div class="company-card"><b>3 号楼工程</b><span>2005—2009 · 夜间施工记录</span>${L('/company/projects/3', '查看日志 →')}</div>
          <div class="company-card"><b>2005 年相册</b><span>工地影像 · 集团档案</span>${L('/company/gallery/2005', '查看相册 →')}</div>
        </div>
      </div>
    </div>
  </div>`
};

PAGES['/company/projects'] = {
  site: 'company', title: '项目展示 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">项目展示<small>PROJECTS · 南桥花园一期</small></div><div class="company-nav">${L('/company', '返回首页')}　${L('/company/news', '集团新闻')}　${L('/company/bid', '招标公告')}　${L('/company/gallery', '员工风采')}</div></div>
      <div class="company-body">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:8px">南桥花园一期 · 项目概况</h2>
        <table class="project-table">
          <tr><th style="width:140px">项目</th><th>内容</th></tr>
          <tr><td>建设单位</td><td>南桥建设集团</td></tr>
          <tr><td>建筑面积</td><td>42 万平方米</td></tr>
          <tr><td>安置户数</td><td>1,860 户</td></tr>
          <tr><td>开工 / 交付</td><td>2005 年 3 月 / 2009 年 12 月</td></tr>
          <tr><td>施工单位</td><td>集团第三工程公司</td></tr>
          <tr><td>监理单位</td><td>沅川市建设监理有限公司</td></tr>
        </table>
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin:18px 0 8px">南桥花园一期 · 项目大事记</h2>
        <table class="project-table">
          <tr><th>时间</th><th>节点</th><th>说明</th></tr>
          <tr class="fake"><td>${I('date_fake', '2005-03-18')}</td><td>奠基</td><td>集团领导出席，项目正式开工</td></tr>
          <tr><td>2005-06</td><td>地基浇筑</td><td>一期 3 号楼基础完成</td></tr>
          <tr><td>2006-03-11</td><td>夜间施工</td><td>连续浇筑 12 小时</td></tr>
          <tr><td>2007-08-02</td><td>夜间施工</td><td>连续浇筑 14 小时</td></tr>
          <tr><td>2008-12-19</td><td>夜间施工</td><td>连续浇筑 10 小时</td></tr>
          <tr><td>2009-10</td><td>扫尾</td><td>项目进入交付准备</td></tr>
        </table>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#5e6e7a">注：2005 年 3 月工资表已归档，如需查阅请联系集团办公室。</p>
        <p style="margin-top:12px">${L('/company/gallery', '员工风采 →')}　${L('/company/projects/3', '3 号楼工程日志 →')}　${L('/company/brochure', '项目宣传册 →')}　${L('/company', '返回首页')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/company/gallery'] = {
  site: 'company', title: '员工风采 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">员工风采<small>GALLERY · 2009</small></div><div class="company-nav">${L('/company', '返回首页')}　${L('/company/news', '集团新闻')}　${L('/company/speech', '董事长致辞')}</div></div>
      <div class="company-body">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:6px">建设者在一线</h2>
        <p style="font-size:var(--fs-sm)">2009 年 10 月，南桥花园一期工地。摄影：集团办公室。</p>
        <div class="gallery-tags"><span>全部</span><span>工地</span><span>活动</span><span>荣誉</span></div>
        <div class="gallery-grid">
          <div class="gallery-item"><img src="assets/site_workers_2009.jpg" alt="工地现场"><div class="cap">2009-10 · 工地现场</div></div>
          <div class="gallery-item"><img src="assets/bus_stop_2009.jpg" alt="南桥站方向的候车亭"><div class="cap">2009-10 · 南桥站方向</div></div>
          <div class="gallery-item"><img src="assets/company_project_2009.jpg" alt="南桥花园一期外立面"><div class="cap">2009-09 · 南桥花园一期</div></div>
        </div>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#5e6e7a">“建设者风采”摄影比赛征稿中，截稿日期 2009-11-30，投稿请交集团办公室。</p>
        <div style="margin-top:12px">${L('/company/gallery/2005', '查看 2005 年归档相册与照片背注 →')}</div>
        <p style="margin-top:12px">${L('/company/gallery/2005', '2005 年相册 →')}　${L('/company/projects', '项目大事记')}　${L('/company', '返回首页')}</p>
      </div>
    </div>
  </div>`
};

/* ================= 档案馆 ================= */
PAGES['/archive'] = {
  site: 'archive', title: '市城建档案馆',
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">市城建档案馆<small>YUANCHUAN MUNICIPAL ARCHIVES</small></div><div class="scene-note" style="color:#c9d2b8">政府信息公开 · 1990—2009</div></div>
      <div class="archive-body">
        <p>请输入案卷号、地址或日期进行检索。已归档卷宗不提供原件外借。</p>
        <div class="scene-photo archive-hero"><img src="assets/archive_room_2009.jpg" alt="档案馆库房"><div class="cap">档案馆 · A 区库房</div></div>
        <div class="archive-search"><input id="archive-input" type="text" placeholder="例：2005-03-11 / A-17 / 南桥花园"><button class="btn-old" data-action="archive-search">检索</button></div>
        <div class="archive-cols">
          <div class="archive-tree">
            <b>馆藏全宗</b>
            <div>市城建档案馆（全宗号 001）</div>
            <div class="lv2">南桥片区改造工程（001-03）</div>
            <div class="lv3">2005 年度 · 施工管理（001-03-2005）</div>
            <div class="lv4">${s.info.includes('page3') ? L('/archive/doc/A-17', 'A-17 消防验收记录') : 'A-17 消防验收记录（需案卷号）'}</div>
            <div class="lv4">${s.info.includes('date_real') ? L('/archive/dossier-2005', '2005 年 3 月档案汇编') : '2005 年 3 月档案汇编（需准确日期）'}</div>
            <div class="lv3">南桥站系列失踪案（001-03-2006—2008）</div>
            <div class="lv4">${L('/archive/missing', 'B-09 失踪人口卷宗')}</div>
            <div class="lv4">${s.info.includes('victim_name') ? L('/archive/case-closed', '结案卷宗') : '结案卷宗（需死者姓名）'}</div>
          </div>
          <div class="archive-info">
            <b>查档须知</b>
            <p>开放时间：周一至周五 09:00—16:30（法定节假日闭馆）。</p>
            <p>检索范围：1990—2009 年城建档案。已归档卷宗不提供原件外借，可在阅览室复印。</p>
            <p>咨询电话：8823-1107　地址：沅川市南桥路 1 号。</p>
          </div>
        </div>
        <table class="archive-table">
          <tr><th>档号</th><th>题名</th><th>年度</th><th>保管期限</th><th>状态</th></tr>
          <tr><td>A-17</td><td>南桥花园一期 3 号楼消防验收记录</td><td>2005</td><td>永久</td><td>${s.info.includes('page3') ? L('/archive/doc/A-17', '在线调阅') : '需案卷号'}</td></tr>
          <tr><td>B-09</td><td>南桥站系列失踪案卷宗</td><td>2006—2008</td><td>长期</td><td>${L('/archive/missing', '在线调阅')}</td></tr>
          <tr><td>001-03-2005</td><td>南桥片区改造工程档案汇编</td><td>2005</td><td>永久</td><td>${s.info.includes('date_real') ? L('/archive/dossier-2005', '在线调阅') : '需准确日期'}</td></tr>
          <tr><td>001-03-2009</td><td>南桥花园一期竣工验收材料</td><td>2009</td><td>永久</td><td>整理中</td></tr>
        </table>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-top:12px">
          <div style="border:1px solid #b3ad93;padding:12px;background:#f7f3e4">
            <b>失踪人口卷宗</b><br><span style="font-size:var(--fs-sm)">南桥站系列 · 2006—2008<br>${L('/archive/missing', '查阅 →')}</span>
          </div>
          <div style="border:1px solid #b3ad93;padding:12px;background:#f7f3e4">
            <b>南桥花园一期事故卷宗</b><br><span style="font-size:var(--fs-sm)">案卷号 A-17<br>${s.info.includes('page3') ? L('/archive/doc/A-17', '查阅 →') : '需先在事故报告中核对第 3 页'}</span>
          </div>
        </div>
        ${s.info.includes('date_real') ? `<p style="margin-top:12px">${L('/archive/2005-03-11', '2005-03-11 事故调查报告（缓存） →')}</p>` : '<p style="margin-top:12px;font-size:var(--fs-xs);color:#7d7662">缓存卷宗调阅：须填写准确日期。</p>'}
        ${s.info.includes('date_fake') ? `<p style="margin-top:6px;font-size:var(--fs-xs);color:#a6492e">另：${L('/archive/2005-03-18', '2005-03-18 无事故记录')}（该卷宗无编号）</p>` : ''}
        <p style="margin-top:12px">${s.info.includes('page3') ? L('/archive/evidence-list', '物证清单') + '　' : ''}${s.info.includes('pattern') ? L('/archive/case-timeline', '案卷编年索引') + '　' : ''}${L('/archive/map', '馆藏地图')}　${L('/archive/reading-room', '阅览须知')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/archive/missing'] = {
  site: 'archive', title: '失踪人口卷宗',
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">失踪人口卷宗<small>2006—2008 · 南桥站</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-dossier">
        <div class="stamp">合并归档</div>
        <h2>南桥站系列失踪案</h2>
        <div class="doc-no">案卷号 B-09 · 三案分别结案 · 2009 年合并保管</div>
        <table class="archive-table">
          <tr><th>姓名</th><th>性别</th><th>年龄</th><th>职业</th><th>失踪时间</th><th>结论</th></tr>
          <tr><td>周小云</td><td>女</td><td>23</td><td>工地食堂帮工</td><td>2006-03-11 23:40 后</td><td>离家出走</td></tr>
          <tr><td>李红</td><td>女</td><td>31</td><td>工地清洁工</td><td>2007-08-02 23:40 后</td><td>离家出走</td></tr>
          <tr><td>陈静</td><td>女</td><td>27</td><td>货车调度员</td><td>2008-12-19 23:40 后</td><td>离家出走</td></tr>
        </table>
        <p style="font-size:var(--fs-sm);color:#7d7662;margin-top:8px">备注：三案分别于失踪当年以“离家出走”结案，2009 年仅为并卷保管，未重启侦查。${I('pattern', '三个失踪夜')}均为雾夜，经办人签字均已涂黑。</p>
        <div class="archive-meta">受理单位：南桥派出所　原结案日期：2006—2008 各案分别登记　并卷日期：2009-09-30　卷内页数：18</div>
      </div>
      <p style="margin-top:12px">${L('/archive', '← 返回检索')}</p></div>
    </div>
  </div>`
};

/* ================= 补充：旧刊 / 关于 / RSS ================= */
PAGES['/portal/archive'] = {
  site: 'portal', title: '旧刊 · 2005-03-12',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">沅川晚报<small>旧刊文字转录 · 2005-03-12</small></div><div class="portal-date">第 1 版（第 2 版残损）<br>转录：市城建档案馆</div></div>
    <div style="max-width:var(--article-max);margin:16px auto 0;background:rgba(255,252,245,.6);border:1px solid #c9bda8;padding:22px 26px">
      <div class="scene-photo"><img src="assets/newsprint_stack.jpg" alt="旧刊库内捆扎的报纸"><div class="cap">旧刊库资料照 · 非 2005-03-12 原件</div></div>
      <div class="scene-note" style="margin-top:10px">2005 年 3 月 12 日 星期六　农历二月初三</div>
      <div class="headline" style="margin-top:8px">南桥花园一期 3 号楼暂停施工</div>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:10px;text-align:justify">本报讯　南桥花园一期 3 号楼昨晚进行地基浇筑，今日下午暂停施工。工地负责人马国强称，停工原因为“地基加固”，属正常工序调整，不影响工期。本报记者在现场未获准进入。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">截至发稿，集团未说明停工期限，也未回复消防验收是否合格。项目其他标段照常施工。</p>
      <div style="margin-top:12px;padding:10px 12px;border:1px solid #9c9281;background:#fbefd9;font-size:var(--fs-sm);line-height:1.9">
        <b>寻人启事</b><br>赵国强，男，34 岁，四川籍钢筋工，2005 年 3 月 11 日后未到工地，工资未结。知其下落者请联系家属赵敏。电话：8823-1107。
      </div>
      <p style="margin-top:12px;font-size:var(--fs-xs);color:#6f6557">（转录说明：原件纸张右下角有烧灼痕迹，第 2 版仅余寻人启事残片；上述外观未见于本页资料照。）</p>
      <p style="margin-top:12px">${L('/portal', '← 返回头版')}　${L('/portal/classifieds', '分类广告')}　${L('/archive', '市城建档案馆')}　${L('/search', '回响搜索')}</p>
    </div>
  </div>`
};

PAGES['/portal/about'] = {
  site: 'portal', title: '关于本报',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">关于本报<small>ABOUT · 沅川晚报社</small></div><div class="portal-date">创刊 1987 · 停刊 2009</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:24px 28px;font-size:var(--fs-body);line-height:2">
      <p>《沅川晚报》创刊于 1987 年，是沅川市唯一的市民报纸。本报以“替普通人记一天”为宗旨，长期关注旧城改造、公交出行与基层劳动。</p>
      <p>2009 年 11 月 8 日，本报宣布停刊。停刊原因写作“经营困难”。最后一版由值班编辑林秋排定，未及签印。</p>
      <p><b>值班表（2009 年 11 月）</b><br>夜班编辑：林秋　·　总编辑：郑维<br>广告部：马先生（南桥建设集团对接）</p>
      <p style="color:#6f6557">自 2009 年 11 月 8 日起，夜班编辑岗位空缺，由系统自动排班。</p>
      <p style="font-size:var(--fs-xs)">本站由域名买家恢复备份，仅作个人研究，不产生任何广告收入。如果本报的最后一版还在服务器里，请让它留在那里。</p>
      <p style="font-size:var(--fs-xs)">最后一版清样现存于印刷间旧电脑，文件名：last_edition_final_final.doc。修改时间：2009-11-07 23:59。修改人：林秋。</p>
      <p style="font-size:var(--fs-xs)">本站不设评论区，留言请发至编辑邮箱。</p>
      <p style="font-size:var(--fs-xs)">编辑说明：本站保留原始备份的排版错误、错字与空白。它们不是故障，是那一版原本的样子。</p>
      <p style="margin-top:12px">${L('/portal', '← 返回头版')}　${L('/portal/aftermath', '停刊之后（2009—2026）')}　${L('/portal/meeting', '内部资料：编前会记录')}　${L('/search', '回响搜索')}</p>
    </div>
  </div>`
};

PAGES['/portal/rss'] = {
  site: 'portal', title: 'RSS 订阅',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">RSS 订阅<small>XML · 缓存于 2009-11-07</small></div><div class="portal-date">最后生成：23:59</div></div>
    <div style="max-width:var(--article-max);margin:16px auto 0;background:#fbf8f0;border:1px solid #9c9281;padding:18px 22px">
      <pre style="font-family:var(--mono);font-size:var(--fs-sm);line-height:1.9;white-space:pre-wrap;color:#3d3a34">&lt;?xml version="1.0" encoding="utf-8"?&gt;
&lt;rss version="2.0"&gt;
  &lt;channel&gt;
    &lt;title&gt;沅川晚报 · 最后一版&lt;/title&gt;
    &lt;link&gt;www.yuancheng-evening.com&lt;/link&gt;
    &lt;description&gt;替普通人记一天。&lt;/description&gt;
    &lt;item&gt;
      &lt;title&gt;南桥片区改造进入扫尾阶段&lt;/title&gt;
      &lt;pubDate&gt;2009-11-07&lt;/pubDate&gt;
    &lt;/item&gt;
    &lt;item&gt;
      &lt;title&gt;林秋同志讣告&lt;/title&gt;
      &lt;pubDate&gt;2009-11-08&lt;/pubDate&gt;
    &lt;/item&gt;
    &lt;item&gt;
      &lt;title&gt;明日讣告：值班编辑&lt;/title&gt;
      &lt;pubDate&gt;明天 23:59&lt;/pubDate&gt;
    &lt;/item&gt;
  &lt;/channel&gt;
&lt;/rss&gt;</pre>
      <p style="margin-top:12px;font-size:var(--fs-sm);color:#6f6557">订阅源只保留三条。第三条无法在上传前预览。</p>
      <p style="margin-top:12px">${L('/portal', '← 返回头版')}　${L('/portal/about', '关于本报')}</p>
    </div>
  </div>`
};

/* ================= 补充：回响搜索 ================= */
PAGES['/search'] = {
  site: 'portal', title: '回响搜索',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">回响搜索<small>ECHO SEARCH · 晚报公开资料索引</small></div><div class="portal-date">站点快照：2009-11-09</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:22px 26px">
      <p style="font-size:var(--fs-body);line-height:1.9">输入人名、日期或关键词。这里检索晚报已刊内容、分类广告、网站公告与留存头版稿。</p>
      <div style="display:flex;gap:8px;margin:12px 0">
        <input id="search-input" type="text" placeholder="例：赵国强 / A-17 / 23:40" style="flex:1;padding:7px;border:1px solid #9c9281;background:#fffdf6;font-family:var(--mono);font-size:var(--fs-sm)">
        <button class="btn-old" data-action="search">搜索</button>
      </div>
      <div class="search-scope">不索引未刊来信、私人博客、论坛、其他机构档案、删除帖或 CMS。</div>
      <div class="search-hot"><b>热门检索</b><span>南桥站</span><span>赵国强</span><span>23:40</span><span>17 号楼</span><span>林秋</span></div>
      <div id="search-results" style="font-size:var(--fs-sm);line-height:1.9;color:#4a443a">请输入关键词检索晚报公开资料。</div>
      <p style="margin-top:14px">${L('/portal', '← 返回头版')}　${L('/portal/archive', '旧刊')}</p>
    </div>
  </div>`
};

/* ================= 补充：论坛版面 ================= */
PAGES['/forum/board/demolition'] = {
  site: 'forum', title: '拆迁交流 - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">拆迁交流<small>南桥片区 · 版主：桥头阿强</small></div><div class="forum-user">在线 7 人 · 主题 486 · 帖 7,215<br>游客，欢迎您</div></div>
    <div class="forum-nav">${L('/forum', '论坛首页')}${L('/forum/board/demolition', '拆迁交流')}${L('/forum/board/rent', '租房信息')}${L('/forum/board/football', '足球版')}${L('/forum/recover', '站务公告')}</div>
    <div style="max-width:var(--article-max);margin:10px auto 0">
      <div class="forum-toolbar">
        <span>版主：桥头阿强</span><span>主题 486 · 帖 7,215</span>
        <span class="sp"></span>
        <button class="btn-old" type="button">发新帖</button>
        <button class="btn-old" type="button">刷新</button>
      </div>
      <table class="forum-table">
        <tr><th>状态</th><th>主题</th><th>作者</th><th>回复 / 查看</th><th>最后发表</th></tr>
        <tr><td><span class="tag-top">置顶</span></td><td><span class="ttl">${L('/forum/thread/7', '17 号楼住户联名信（置顶）')}</span></td><td>桥头阿强</td><td>4 / 168</td><td class="meta">11-07 23:54<br>老住户</td></tr>
        <tr><td>—</td><td><span class="ttl">${L('/forum/thread/1', '南桥站到底怎么了？')}</span></td><td>老南桥</td><td>23 / 1,204</td><td class="meta">11-07 23:59<br>夜班</td></tr>
        <tr><td>—</td><td><span class="ttl">南桥花园还我房子</span></td><td>桥头阿强</td><td>41 / 876</td><td class="meta">11-07 22:14<br>小周</td></tr>
        <tr><td>—</td><td><span class="ttl">${L('/forum/thread/3', '17 号楼墙里有水声')}</span></td><td>老住户</td><td>23 / 591</td><td class="meta">11-07 23:59<br>匿名</td></tr>
        <tr><td>—</td><td><span class="ttl">${L('/forum/thread/5', '3 号楼当年是不是出过事')}</span></td><td>老南桥</td><td>6 / 204</td><td class="meta">11-07 21:06<br>夜班工人</td></tr>
        <tr><td>—</td><td><span class="ttl">${L('/forum/thread/4', '有人认识赵敏吗')}</span></td><td>老南桥</td><td>5 / 137</td><td class="meta">11-05 21:33<br>桥头阿强</td></tr>
        <tr><td>—</td><td><span class="ttl">${L('/forum/thread/6', '“消防演习”到底有没有')}</span></td><td>夜班工人</td><td>4 / 96</td><td class="meta">11-07 23:53<br>老南桥</td></tr>
      </table>
      <div class="forum-pager"><span>共 486 主题 / 25 页</span><span class="sp"></span><span class="pg">上一页</span><span class="on">1</span><span class="pg">2</span><span class="pg">3</span><span class="pg">…</span><span class="pg">下一页</span></div>
      <div class="forum-panel" style="margin-top:10px"><div class="inner">
        <b>本版规则</b><br>
        1. 仅讨论南桥片区拆迁、安置与补偿相关话题。<br>
        2. 转载须注明来源，禁止发布未经核实的补偿标准。<br>
        3. 重复主题由版主合并，广告与人身攻击一律删除。<br>
        <span style="color:#66737d">版规修订：2009-10-01　版主：桥头阿强</span>
      </div></div>
      <p style="margin-top:10px;font-size:var(--fs-xs)">${L('/forum', '← 返回论坛首页')}　${L('/forum/board/rent', '租房信息')}　${L('/forum/recover', '站务公告')}</p>
    </div>
  </div>`
};

PAGES['/forum/board/rent'] = {
  site: 'forum', title: '租房信息 - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">租房信息<small>南桥站周边 · 中介勿扰</small></div><div class="forum-user">在线 7 人 · 主题 231 · 帖 1,074<br>游客，欢迎您</div></div>
    <div class="forum-nav">${L('/forum', '论坛首页')}${L('/forum/board/demolition', '拆迁交流')}${L('/forum/board/rent', '租房信息')}${L('/forum/board/football', '足球版')}${L('/forum/recover', '站务公告')}</div>
    <div style="max-width:var(--article-max);margin:10px auto 0">
      <div class="forum-toolbar">
        <span>版主：小周</span><span>主题 231 · 帖 1,074</span>
        <span class="sp"></span>
        <button class="btn-old" type="button">发布房源</button>
        <button class="btn-old" type="button">刷新</button>
      </div>
      <table class="forum-table">
        <tr><th>状态</th><th>主题</th><th>作者</th><th>回复 / 查看</th><th>最后发表</th></tr>
        <tr><td><span class="tag-good">置顶</span></td><td><span class="ttl">南桥片区租房须知（必读）</span></td><td>小周</td><td>2 / 318</td><td class="meta">10-12 09:20<br>小周</td></tr>
        <tr><td>—</td><td><span class="ttl">求租南桥附近一室一厅</span></td><td>小周</td><td>6 / 132</td><td class="meta">11-07 20:02<br>马先生</td></tr>
        <tr><td>—</td><td><span class="ttl">南桥站步行 5 分钟，单间带厨卫</span></td><td>马先生</td><td>12 / 264</td><td class="meta">11-06 18:40<br>匿名</td></tr>
        <tr><td>—</td><td><span class="ttl">17 路末班车到底几点</span></td><td>夜班工人</td><td>12 / 407</td><td class="meta">11-07 23:59<br>夜班工人</td></tr>
        <tr><td>—</td><td><span class="ttl">求合租，夜班优先</span></td><td>匿名</td><td>2 / 58</td><td class="meta">11-04 23:59<br>匿名</td></tr>
      </table>
      <div class="forum-pager"><span>共 231 主题 / 12 页</span><span class="sp"></span><span class="pg">上一页</span><span class="on">1</span><span class="pg">2</span><span class="pg">3</span><span class="pg">…</span><span class="pg">下一页</span></div>
      <div class="forum-panel" style="margin-top:10px"><div class="inner">
        房源联系电话：8823-1107。看房时间每日 18:00 后，请提前预约。<br>
        <span style="color:#66737d">中介信息请发布至置顶帖，重复发布将由版主合并。</span>
      </div></div>
      <p style="margin-top:10px;font-size:var(--fs-xs)">${L('/forum', '← 返回论坛首页')}　${L('/forum/board/demolition', '拆迁交流')}　${L('/bus', '南桥公交')}</p>
    </div>
  </div>`
};

/* ================= 补充：博客文章 ================= */
PAGES['/blog/post/typesetting'] = {
  site: 'blog', title: '排版心得：讣告的留白 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">排版心得：讣告的留白<small>2009-10-28 · 排版 · 阅读 87</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/guestbook', '留言本')}</div></div>
      <div class="blog-main"><div class="blog-post" style="min-height:460px">
        <div class="scene-photo" style="margin-bottom:12px"><img src="assets/press_detail.jpg" alt="印刷设备局部"><div class="cap">印刷设备资料照 · 非当夜校样画面</div></div>
        <p>讣告的版式要克制，留白要够，字号要小，照片放在不挡名字的位置。主任说这样浪费版面，我说，人一辈子就占这么一小块，不能连这一小块也挤没了。</p>
        <p>夜班只有两个人，一个人排字，一个人核对。名字、日期、落款，每一样都要再看一遍。今天看门的人没来，门口多了一把伞。</p>
        <p>标题不要用太硬的词。用“同志”，用“去世”，用“享年”。这不是回避，是给家属留一点余地。真正需要写清的事实，则在正文里核到底。</p>
        <p>我排过很多讣告，只有这一次，模板里的名字空着。郑主任说，空着就空着，明天会有人填。</p>
        <p style="font-size:var(--fs-sm);color:#6f6557;margin-top:16px">（草稿箱自动保存于 2009-11-07 23:58。未发布。）</p>
        <div class="more">${L('/blog', '← 返回首页')}　${L('/blog/post/film', '下一篇：影评')}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>分类</h3>${L('/blog', '排版心得')}${L('/blog', '夜班日记')}${L('/blog', '影评')}</div></aside>
    </div>
  </div>`
};

PAGES['/blog/post/nightshift'] = {
  site: 'blog', title: '夜班日记：最后一班 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">夜班日记：最后一班<small>2009-11-07 23:58 · 夜班 · 阅读 3</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/guestbook', '留言本')}</div></div>
      <div class="blog-main"><div class="blog-post diary" style="min-height:440px">
        <p>今天把最后一版排好了。头版是南桥的稿子，主任改过三遍，把“停工”改成了“加固”。</p>
        <p>下午去了一趟南桥站。站台上没有人，只有一把红伞，伞柄上刻着 L.Q.。我认得那两个字，是我自己刻的。</p>
        <p>回来的时候，郑主任在印刷间等我。他说，小林，最后一版不用你签了。我说，那谁签。他说，明天的人。</p>
        <p>我把原稿另存了一份。如果他真的不让我签，至少让纸记住。</p>
        <p>抽屉里有一张 2005 年的样报，寻人启事那一角被我折过。赵国强三个字还在，只是被黑笔涂了。我用指甲刮了一下，墨没掉。</p>
        <p>排版软件的光标在闪，一下，一下，跟心跳一个频率。我把“失踪”两个字选黑，改成“离家”，又改回来。改了三遍，最后还是“离家”。主任说，报纸要活。可有些人，报纸一写，就真的死了。</p>
        <div class="scene-photo" style="margin:12px 0"><img src="assets/forum_crt.jpg" alt="夜色中的编辑室旧电脑"><div class="cap">编辑室旧电脑资料照 · 屏幕内容不作证据</div></div>
        <p>印刷间在三楼，窗户对着南桥站。我排完最后一个字，抬头看见站台上有一把红伞，伞下没有人。从报社到站台，一共三百一十一步，我每天走这条路，今天第一次数。</p>
        <p>窗外的雾又起来了。印刷机停了，楼里很安静，安静得能听见自己的血在流。我把红伞从抽屉里拿出来，放在桌上。伞柄的 L.Q. 两个字，被我摸得发亮。明天这版见报，我也许就不在了。可伞会留下。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm)">（未发布草稿。需要值班编辑工号才能查看全文。）</p>
        <div class="more">${L('/blog/guestbook', '去留言本 →')}　${L('/blog/post/redpork', '上一篇：红烧肉')}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>关于</h3><p style="font-size:var(--fs-sm);line-height:1.8">林秋，沅川晚报夜班编辑。不上夜班的时候，写一点排版和菜谱。</p></div></aside>
    </div>
  </div>`
};

PAGES['/blog/post/film'] = {
  site: 'blog', title: '影评：雾中风景 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">影评：雾中风景<small>2009-10-30 · 影评 · 阅读 56</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/guestbook', '留言本')}</div></div>
      <div class="blog-main"><div class="blog-post" style="min-height:400px">
        <p>电视台午夜放《雾中风景》，我值完夜班回家看了一半。雾里的孩子一直走，走到海边也没有找到父亲。</p>
        <p>南桥站的雾也是这个颜色。司机说看不见站台，所以不停。可站台上明明站着人，只是没有影子。</p>
        <p>影评写到这里写不下去了。明天还要排讣告，留白要够。</p>
        <p style="font-size:var(--fs-sm);color:#6f6557">（评论区已关闭。最后一条评论来自“夜班”：在。）</p>
        <div class="more">${L('/blog', '← 返回首页')}　${L('/bus', '17 路时刻表')}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>分类</h3>${L('/blog', '影评')}${L('/blog', '夜班日记')}</div></aside>
    </div>
  </div>`
};

/* ================= 补充：公交 ================= */
PAGES['/bus/driver-notice'] = {
  site: 'bus', title: '驾驶员通知 - 南桥公交',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">驾驶员通知<small>内部 · 2005—2008</small></div><div class="scene-note" style="color:#c9dfd2">17 路车队</div></div>
      <div class="bus-body">
        <p><b>2005-03-11</b>　因大雾，末班车（23:40）临时停运，次日恢复。当班驾驶员日志：南桥站无人下车。</p>
        <p><b>2006-03-11</b>　雾。末班车正常。日志：南桥站无人下车。</p>
        <p><b>2007-08-02</b>　雾。末班车正常。日志：南桥站无人下车。</p>
        <p><b>2008-12-19</b>　雾。末班车正常。日志：南桥站无人下车。</p>
        <p><b>2009-03-12</b>　晴。末班车正常。日志：南桥站无人下车。候车亭有一把红伞，伞骨新换过。</p>
        <p><b>2009-10-31</b>　雾。末班车未停。有乘客投诉站台有人招手。投诉编号 0311，已回复“监控无人”。</p>
        <p><b>2009-11-07</b>　晴。末班车正常。日志：南桥站无人下车。回场后，后排发现保温桶一只，内有余温。</p>
        <div class="bus-note">车队提醒：南桥站为终点站，22:00 后只下不上；夜间行车遇雾，按调度室指令执行。</div>
        <p style="margin-top:12px">${L('/bus', '← 返回时刻表')}　${L('/bus/complaint', '投诉回复')}　${L('/bus/lost', '失物招领')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/bus/complaint'] = {
  site: 'bus', title: '投诉回复 - 南桥公交',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">投诉回复<small>服务监督 · 2009</small></div><div class="scene-note" style="color:#c9dfd2">编号 0311</div></div>
      <div class="bus-body">
        <div style="border:1px solid #a9bfb2;background:rgba(255,255,255,.7);padding:12px;margin-bottom:10px">
          <b>市民来信</b><br>10 月 31 日 23:40，17 路末班车经过南桥站没有停车。站台上有人招手。请解释。
        </div>
        <div style="border:1px solid #a9bfb2;background:rgba(255,255,255,.7);padding:12px">
          <b>车队回复</b><br>经调取监控，当晚南桥站无乘客候车。驾驶员按规程未停靠。感谢您对公交事业的关心。
        </div>
        <table class="bus-table" style="margin-top:10px">
          <tr><th>工单编号</th><th>受理日期</th><th>线路</th><th>办理时限</th><th>办理结果</th></tr>
          <tr><td>0311</td><td>2009-11-01</td><td>17 路</td><td>7 个工作日</td><td>已回复</td></tr>
        </table>
        <p style="margin-top:12px;font-size:var(--fs-sm);color:#5a4036">附注：来信人未留姓名及联系方式，工单已按匿名件归档。</p>
        <p style="margin-top:12px">${L('/bus', '← 返回时刻表')}　${L('/bus/driver-notice', '驾驶员通知')}　${L('/forum/thread/1', '论坛讨论')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/bus/route'] = {
  site: 'bus', title: '17 路线路图 - 南桥公交',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">17 路线路图<small>火车站 → 南桥站（终点）</small></div><div class="scene-note" style="color:#c9dfd2">票价 1 元 · 月票有效</div></div>
      <div class="bus-body">
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0">
          ${['火车站','市政府','纺织厂','工人新村','桥头','老街','南桥站'].map((x,i)=>`<span style="padding:5px 9px;border:1px solid #7e9a8d;background:${i===6?'#f6e3c4':'rgba(255,255,255,.7)'};font-size:var(--fs-sm)">${x}</span>${i<6?'<span style="color:#5f7d6d">—</span>':''}`).join('')}
        </div>
        <p>火车站首班 05:08、末班 23:08 发车，分别于 05:40、${I('bus_time', '23:40')} 抵达南桥站终点。夜间 22:00 后，南桥站只下不上。</p>
        <table class="bus-table">
          <tr><th>序号</th><th>站名</th><th>首班到站</th><th>末班到站</th><th>换乘</th></tr>
          <tr><td>1</td><td>火车站</td><td>05:08</td><td>23:08</td><td>长途客运站</td></tr>
          <tr><td>2</td><td>市政府</td><td>05:13</td><td>23:13</td><td>3 路 / 8 路</td></tr>
          <tr><td>3</td><td>纺织厂</td><td>05:18</td><td>23:18</td><td>厂区通勤</td></tr>
          <tr><td>4</td><td>工人新村</td><td>05:23</td><td>23:23</td><td>—</td></tr>
          <tr><td>5</td><td>桥头</td><td>05:28</td><td>23:28</td><td>—</td></tr>
          <tr><td>6</td><td>老街</td><td>05:34</td><td>23:34</td><td>—</td></tr>
          <tr class="last"><td>7</td><td>南桥站</td><td>05:40</td><td>23:40</td><td>17 路终点</td></tr>
        </table>
        <div class="bus-note">沿线共 7 站，单程 32 分钟。首末班时间以站牌为准，线路调整提前 3 日公告。</div>
        <p style="margin-top:12px">${L('/bus', '← 返回时刻表')}　${L('/bus/lost', '失物招领')}　${L('/portal/archive', '2005 年旧刊')}</p>
      </div>
    </div>
  </div>`
};

/* ================= 补充：建设集团 ================= */
PAGES['/company/news'] = {
  site: 'company', title: '集团新闻 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">集团新闻<small>NEWS · 2005—2009</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/projects', '项目展示')}　${L('/company/bid', '招标公告')}　${L('/company/speech', '董事长致辞')}</div></div>
      <div class="company-body">
        <p>· 2009-11　南桥花园一期进入交付准备，集团获评“优秀城市建设者”。</p>
        <p>· 2009-10　南桥花园一期进入扫尾阶段，3 号楼完成最后一次夜间浇筑。</p>
        <p>· 2009-09　集团向市档案馆移交 2005—2008 年项目资料，共 14 箱。</p>
        <p>· 2008-12　集团开展冬季安全生产检查，所有项目“零事故”。</p>
        <p>· 2007-08　南桥花园一期 3 号楼完成第 14 次夜间连续浇筑，确保工期。</p>
        <p>· 2006-03　集团召开表彰大会，马国强同志获“夜间施工先进个人”。</p>
        <p>· 2005-03　南桥花园一期奠基。董事长马国栋表示，要让南桥人住上好房子。</p>
        <p style="margin-top:12px;font-size:var(--fs-sm);color:#5e6e7a">注：2005 年 3 月的新闻稿仅保留标题，正文“因故撤稿”。</p>
        <p style="margin-top:12px">${L('/company', '← 返回首页')}　${L('/company/delivery', '一期交付公告')}　${L('/company/internal-memo', '内部备忘录')}　${L('/company/gallery', '员工风采')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/company/bid'] = {
  site: 'company', title: '招标公告 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">招标公告<small>TENDER · 南桥花园一期</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/projects', '项目展示')}　${L('/company/news', '集团新闻')}</div></div>
      <div class="company-body">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:8px">南桥花园一期 3 号楼地基加固工程招标</h2>
        <table class="project-table">
          <tr><th>项目</th><th>内容</th></tr>
          <tr><td>招标单位</td><td>南桥建设集团工程部</td></tr>
          <tr><td>联系人</td><td>马国强　电话 8823-1107</td></tr>
          <tr><td>工期</td><td>2005-03-11 至 2005-03-12（夜间施工）</td></tr>
          <tr><td>状态</td><td style="color:#a6492e">已终止（未说明原因）</td></tr>
        </table>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#5e6e7a">补充说明：本工程采用“整体浇筑”工艺，施工期间禁止无关人员进入 3 号楼基坑。</p>
        <h3 style="margin-top:16px;font-family:var(--serif);font-size:var(--fs-h3);color:#12354f">近期招标</h3>
        <table class="project-table">
          <tr><th>编号</th><th>项目</th><th>公告日期</th><th>状态</th></tr>
          <tr><td>NQ-2005-03</td><td>3 号楼地基加固工程</td><td>2005-03-10</td><td>已终止</td></tr>
          <tr><td>NQ-2009-10</td><td>南桥花园一期景观绿化</td><td>2009-10-20</td><td>招标中</td></tr>
          <tr><td>NQ-2009-11</td><td>南桥花园二期土方工程</td><td>2009-11-02</td><td>招标中</td></tr>
        </table>
        <p style="margin-top:12px">${L('/company', '← 返回首页')}　${L('/company/staff', '员工工资表')}　${L('/archive/doc/A-17', '档案馆案卷')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/company/speech'] = {
  site: 'company', title: '董事长致辞 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">董事长致辞<small>CHAIRMAN · 马国栋</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/news', '集团新闻')}　${L('/company/projects', '项目展示')}</div></div>
      <div class="company-body">
        <div class="slogan" style="font-family:var(--sans);font-size:var(--fs-xs);letter-spacing:.22em;color:#b28a45;margin-bottom:8px">让城市更美好</div>
        <p>南桥这地方，我熟。三十年前我在这儿挑过砖。拆旧房不是把记忆拆掉，是把人挪到安全的地方。</p>
        <p>十一年，42 万平方米，1,860 户。数字不大，一户一户算，都是人命关天。有人说我们急。急，是因为楼等不起。</p>
        <p>网上那些话，我不跟着吵。集团做事，看结果。南桥人把房子交给我们，我们得把事办稳。</p>
        <p style="font-size:var(--fs-sm);color:#5e6e7a">（致辞末尾原有一句“感谢郑维总编辑多年来的支持”，2009 年 11 月修订时删除。）</p>
        <p style="margin-top:12px">${L('/company', '← 返回首页')}　${L('/company/bid', '招标公告')}　${L('/portal/obituaries', '晚报讣告')}</p>
      </div>
    </div>
  </div>`
};

/* ================= 补充：档案馆 ================= */
HIDDEN['/archive/case-closed'] = {
  site: 'archive', title: '结案卷宗 - 市城建档案馆',
  requires: ['victim_name'],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">结案卷宗<small>2006—2008 · 南桥站系列</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-dossier">
        <div class="stamp">已结案</div>
        <h2>南桥站系列失踪案结案报告</h2>
        <div class="doc-no">案卷号 B-09 · 归档 2008-12-31</div>
        <p>周小云、李红、陈静三人，分别于 2006-03-11、2007-08-02、2008-12-19 夜间失踪。三人均为外来务工人员，无本地家属，无目击者。</p>
        <p>经查，三人失踪前均与南桥建设集团存在劳资纠纷。集团方面称已妥善处理。因证据不足，本案以“离家出走”结案。</p>
        <p>卷宗调阅人：郑维（晚报方面）　协办：南桥派出所</p>
        <p>附：三人失踪前的考勤记录均显示“正常出勤”，失踪当日无请假、无早退。三人宿舍物品均未带走，其中周小云的保温桶、李红的雨鞋、陈静的公交卡，后来分别出现在南桥站和 17 路末班车上。</p>
        <p>又附（2009 年并卷时加入）：2005 年赵国强失踪案的申诉材料随本卷保管，仅作交叉索引，不改变 2008 年各案的结案结论，也不代表已重新并案侦查。家属赵敏多次申诉，均未获书面答复。</p>
        <p>补充说明：结案报告共 12 页，归档时抽出 2 页，剩余 10 页。抽出页的目录仍保留：“第 3 页 消防验收”“第 4 页 证人证言”。目录上的字，和正文不是同一台打字机打的。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">页边铅笔字：“第 3 页？”</p>
      </div>
      <p style="margin-top:12px">${L('/archive/missing', '失踪人口卷宗')}　${L('/archive/case-detail', '询问笔录（节选）')}　${L('/archive/map', '馆藏地图')}　${L('/archive', '返回检索')}</p></div>
    </div>
  </div>`
};

PAGES['/archive/map'] = {
  site: 'archive', title: '馆藏地图 - 市城建档案馆',
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">馆藏地图<small>ARCHIVE MAP · 1990—2009</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px">
          <div style="border:1px solid #b3ad93;background:#f7f3e4;padding:12px;font-size:var(--fs-sm);line-height:1.9"><b>A 区 · 城市建设</b><br>A-17　南桥花园一期事故卷（缺第 3 页）<br>A-18　南桥片区改造规划<br>A-19　17 号商住楼验收</div>
          <div style="border:1px solid #b3ad93;background:#f7f3e4;padding:12px;font-size:var(--fs-sm);line-height:1.9"><b>B 区 · 公安协查</b><br>B-09　南桥站系列失踪案（已结案）<br>B-10　${L('/archive/personnel', '2005 年 3 月工地人员登记')}<br>B-11　${L('/archive/zhaoguoxiang', '赵国强寻人记录')}</div>
          <div style="border:1px solid #b3ad93;background:#f7f3e4;padding:12px;font-size:var(--fs-sm);line-height:1.9"><b>C 区 · 报刊</b><br>C-01　沅川晚报 1987—2009<br>C-02　2005-03-12 旧刊（第 2 版残损）</div>
          <div style="border:1px solid #b3ad93;background:#f7f3e4;padding:12px;font-size:var(--fs-sm);line-height:1.9"><b>D 区 · 未编目</b><br>一箱没有编号的工资表。<br>管理员说，是集团送来的。</div>
        </div>
        <p style="margin-top:12px;font-size:var(--fs-sm);color:#7d7662">查档须知：调阅卷宗须提供卷宗号及事由；涉及个人隐私的卷宗，须说明与当事人的关系。</p>
        <p style="margin-top:12px">${L('/archive', '← 返回检索')}　${L('/archive/case-closed', '结案卷宗')}　${L('/archive/ledger-b09', '接警登记簿')}　${L('/portal/archive', '旧刊')}</p>
      </div>
    </div>
  </div>`
};

/* ================= 补充：读者来信 / 更正 / 联系 ================= */
PAGES['/portal/letters'] = {
  site: 'portal', title: '读者来信',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">读者来信<small>LETTERS · 2009 年 11 月</small></div><div class="portal-date">编辑：林秋<br>来信请寄：沅川市南桥路 1 号</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:22px 26px;font-size:var(--fs-body);line-height:2">
      <div style="border-bottom:1px dotted #c8bda9;padding-bottom:10px;margin-bottom:10px">
        <b>南桥的老住户</b>　2009-11-02<br>
        编辑同志：我们 17 号楼的裂缝又大了。居委会说是正常沉降，可我一到晚上就听见墙里有水声。你们能不能来看看？不要只登领导剪彩的照片。
      </div>
      <p style="font-size:var(--fs-xs);color:#6f6557">（另有两封来信涉及个人信息与未核实线索，未在网站公开。编辑部备份需在留言本确认来信人后查阅。）</p>
      <p style="margin-top:12px">${L('/portal/letters/zhaomin', '赵敏来信（编辑部备份）')}　${L('/portal/letters/worker', '夜班工人的匿名信（编辑部备份）')}　${L('/portal/letters/teacher', '代笔老师的来信（编辑部备份）')}　${L('/portal', '← 返回头版')}</p>
    </div>
  </div>`
};

PAGES['/portal/corrections'] = {
  site: 'portal', title: '更正与致歉',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">更正与致歉<small>CORRECTIONS · 网站备份</small></div><div class="portal-date">最后更新 2009-11-09</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:24px 28px;font-size:var(--fs-body);line-height:2">
      <p><b>更正一</b>　11 月 7 日头版清样《南桥片区改造进入扫尾阶段》中，“17 号商住楼完成安全隐患排查”应为“17 号商住楼完成入户测量”。该清样未签印，更正仅存于网站后台。</p>
      <p><b>更正二</b>　11 月 8 日本报网站讣告《林秋同志生平》中，“因意外去世”被改为“因长期抑郁自杀”。该说法未附医疗证明或家属署名。</p>
      <p><b>更正三</b>　2005 年 3 月 12 日《南桥花园一期 3 号楼暂停施工》一文中，“暂停施工”被改为“正常施工”。原稿已无法核对，本条仅为后台修改记录。</p>
      <p style="font-size:var(--fs-sm);color:#6f6557">（更正二、更正三的后台发布人为郑维；更正一未发布。）</p>
      <p style="margin-top:12px">${L('/portal', '← 返回头版')}　${L('/portal/obituaries', '讣告栏')}　${L('/portal/letters', '读者来信')}</p>
    </div>
  </div>`
};

PAGES['/portal/contact'] = {
  site: 'portal', title: '联系我们',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">联系我们<small>CONTACT</small></div><div class="portal-date">沅川晚报社</div></div>
    <div style="max-width:var(--article-max);margin:20px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:24px 28px;font-size:var(--fs-body);line-height:2">
      <p><b>地址</b>　沅川市南桥区南桥路 1 号（南桥站步行 5 分钟）</p>
      <p><b>电话</b>　8823-1107（总机）　8823-1108（广告部）</p>
      <p><b>值班编辑</b>　林秋　23:00—次日 01:00</p>
      <p><b>来信</b>　请注明“读者来信”，恕不退稿。</p>
      <p style="color:#6f6557">2009 年 11 月 8 日起，本报总机无人接听。邮件仍可投递，门卫会代收。</p>
      <p style="margin-top:12px">${L('/portal', '← 返回头版')}　${L('/portal/about', '关于本报')}</p>
    </div>
  </div>`
};

PAGES['/portal/news/2'] = {
  site: 'portal', title: '17 号商住楼完成入户测量',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">沅川晚报<small>民生 · 2009-11-06</small></div><div class="portal-date">第 3 版</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.55);border:1px solid #c9bda8;padding:20px 24px">
      <div class="headline">17 号商住楼完成入户测量</div>
      <div class="scene-note" style="margin:6px 0 12px">本报记者 郑维</div>
      <p style="font-size:var(--fs-body);line-height:2;text-align:justify">本报讯　南桥老街 17 号商住楼昨日完成入户测量。南桥建设集团表示，测量结果将作为后续安置补偿的依据，预计月底前完成签约。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">针对部分住户反映的墙体开裂问题，集团工程部回应称，系旧楼正常沉降，不影响结构安全。集团已安排专人巡查。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">本报提醒：如发现异常，可拨打热线 8823-1107。夜间请勿在楼道停留。</p>
      <p style="margin-top:14px">${L('/portal', '← 返回头版')}　${L('/portal/news', '相关报道')}　${L('/company', '南桥建设集团')}</p>
    </div>
  </div>`
};

/* ================= 补充：论坛足球版 / 普通帖 ================= */
PAGES['/forum/board/football'] = {
  site: 'forum', title: '足球版 - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">足球版<small>沅川业余联赛 · 版主：桥头阿强</small></div><div class="forum-user">在线 7 人 · 主题 158 · 帖 962<br>游客，欢迎您</div></div>
    <div class="forum-nav">${L('/forum', '论坛首页')}${L('/forum/board/demolition', '拆迁交流')}${L('/forum/board/rent', '租房信息')}${L('/forum/board/football', '足球版')}${L('/forum/recover', '站务公告')}</div>
    <div style="max-width:var(--article-max);margin:10px auto 0">
      <div class="forum-toolbar">
        <span>版主：桥头阿强</span><span>主题 158 · 帖 962</span>
        <span class="sp"></span>
        <button class="btn-old" type="button">发起活动</button>
        <button class="btn-old" type="button">刷新</button>
      </div>
      <table class="forum-table">
        <tr><th>状态</th><th>主题</th><th>作者</th><th>回复 / 查看</th><th>最后发表</th></tr>
        <tr><td><span class="tag-top">置顶</span></td><td><span class="ttl">南桥联队 2009 秋季赛程与场地安排</span></td><td>桥头阿强</td><td>8 / 246</td><td class="meta">10-02 18:00<br>桥头阿强</td></tr>
        <tr><td>—</td><td><span class="ttl">周日南桥联队还缺两个人</span></td><td>桥头阿强</td><td>18 / 203</td><td class="meta">11-07 21:12<br>老南桥</td></tr>
        <tr><td>—</td><td><span class="ttl">老水泥厂那块场地还能踢吗</span></td><td>老南桥</td><td>7 / 91</td><td class="meta">11-06 20:35<br>桥头阿强</td></tr>
        <tr><td>—</td><td><span class="ttl">求购 42 码碎钉球鞋</span></td><td>夜班工人</td><td>2 / 34</td><td class="meta">11-05 19:08<br>匿名</td></tr>
        <tr><td>—</td><td><span class="ttl">联赛第 9 轮比分汇总</span></td><td>球场边</td><td>11 / 128</td><td class="meta">11-02 22:41<br>桥头阿强</td></tr>
      </table>
      <div class="forum-pager"><span>共 158 主题 / 8 页</span><span class="sp"></span><span class="pg">上一页</span><span class="on">1</span><span class="pg">2</span><span class="pg">3</span><span class="pg">…</span><span class="pg">下一页</span></div>
      <div class="forum-panel" style="margin-top:10px"><div class="inner">
        本周日 15:00，南桥联队对纺织厂队，场地在南桥站后侧空地。雨天顺延，以版内通知为准。<br>
        <span style="color:#66737d">场地由南桥建设集团代管，使用前请与版主登记。</span>
      </div></div>
      <p style="margin-top:10px;font-size:var(--fs-xs)">${L('/forum', '← 返回论坛首页')}　${L('/forum/board/demolition', '拆迁交流')}　${L('/bus/route', '17 路线路图')}</p>
    </div>
  </div>`
};

PAGES['/forum/thread/2'] = {
  site: 'forum', title: '17 路末班车到底几点 - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">17 路末班车到底几点<small>南桥站 · 第 2 页</small></div><div class="forum-user">${L('/forum', '返回版面')}</div></div>
    <div style="max-width:var(--article-max);margin:12px auto 0">
      <div class="thread-post"><div class="post-head"><span>楼主：夜班工人</span><span>2009-11-04 22:10</span></div><div class="post-body">
        站牌上写 23:40，可司机有时候 23:35 就过去了。到底按哪个？我下班赶不上。
        <div class="sig">夜班工人 · 17 路常客</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>1 楼：老南桥</span><span>2009-11-04 22:26</span></div><div class="post-body">
        按站牌。司机说南桥站是终点，没人下车就不停。你最好提前到。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>2 楼：匿名</span><span>2009-11-05 00:03</span></div><div class="post-body">
        我上周坐末班，明明看见站台有人招手，司机没停。那人穿米色风衣，脸看不清。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>3 楼：夜班</span><span>2009-11-05 23:59</span></div><div class="post-body" style="color:#6f6557">在。</div></div>
      <div class="thread-post"><div class="post-head"><span>4 楼：linqiu</span><span>2009-11-07 23:57</span></div><div class="post-body">
        麻烦把 2 楼说的日期发我。我在整理南桥站的稿子。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>5 楼：老南桥</span><span>2009-11-07 23:58</span></div><div class="post-body">
        我开过几年 17 路。雾天南桥站不停，是死规定。2005 年 3 月以后加的。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>6 楼：匿名</span><span>2009-11-07 23:58</span></div><div class="post-body">
        什么死规定？谁加的？
      </div></div>
      <div class="thread-post"><div class="post-head"><span>7 楼：老南桥</span><span>2009-11-07 23:59</span></div><div class="post-body">
        不知道。文件在调度室，锁着。开会时口头说的，不许写进日志。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>8 楼：夜班</span><span>2009-11-07 23:59</span></div><div class="post-body" style="color:#6f6557">够了。</div></div>
      <div class="thread-post"><div class="post-head"><span>9 楼：linqiu</span><span>2009-11-07 23:59</span></div><div class="post-body">
        请问规定原文在哪里能看到。我想核一下时间。
      </div></div>
      <p style="margin-top:12px;font-size:var(--fs-xs)">${L('/forum', '← 返回论坛首页')}　${L('/bus', '17 路时刻表')}　${L('/bus/dispatch', '调度室日志')}　${L('/forum/thread/1', '相关主题')}</p>
    </div>
  </div>`
};

/* ================= 补充：博客菜谱 / 书单 ================= */
PAGES['/blog/post/recipe-cabbage'] = {
  site: 'blog', title: '梅干菜烧肉 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">梅干菜烧肉<small>2009-10-18 · 菜谱 · 阅读 31</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/post/redpork', '红烧肉')}</div></div>
      <div class="blog-main"><div class="blog-post" style="min-height:380px">
        <p>梅干菜先泡开，洗三遍，沙子很多。五花肉切大块，焯水，锅里不放油，把肥肉那面朝下，慢慢逼出油。</p>
        <p>他以前说，梅干菜要放糖，不放糖发苦。我总记不住，每次都要问。后来他不在了，我就自己试，试到最后也不知道对不对。</p>
        <p>炖四十分钟，收汁。锅底的汤是黑的，像印刷间的油墨。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm)">（这篇没有写完。草稿箱里还有一段：“如果他回来吃饭，我就——”后面是空白。）</p>
        <div class="more">${L('/blog', '← 返回首页')}　${L('/blog/guestbook', '留言本')}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>分类</h3>${L('/blog/post/redpork', '菜谱')}${L('/blog/post/booklist', '旧书单')}</div></aside>
    </div>
  </div>`
};

PAGES['/blog/post/booklist'] = {
  site: 'blog', title: '旧书单 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">旧书单<small>2009-09-30 · 读书 · 阅读 44</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/post/film', '影评')}</div></div>
      <div class="blog-main"><div class="blog-post" style="min-height:380px">
        <p>最近在旧书摊上买到一本 1987 年的《沅川地方志》，扉页有前主人的名字，被涂掉了。书里夹着一张 2005 年的公交票。</p>
        <p>地方志写到南桥：“南桥者，旧城南门之桥也。桥下曾有河，河填于九十年代。”原来现在的地基下面，以前是河。</p>
        <p>书里还夹了一张纸条，上面写着：“三号楼下面还有一层。”字迹和借书卡上的不一样。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm)">（书已归还旧书摊。摊主说，这本书是有人特意送来的。）</p>
        <div class="more">${L('/blog', '← 返回首页')}　${L('/archive/map', '档案馆馆藏地图')}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>相关</h3>${L('/portal/archive', '2005 年旧刊')}${L('/bus/route', '17 路线路图')}</div></aside>
    </div>
  </div>`
};

/* ================= 补充：公交票价 ================= */
PAGES['/bus/fare'] = {
  site: 'bus', title: '票价与 IC 卡 - 南桥公交',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">票价与 IC 卡<small>FARE · 2009</small></div><div class="scene-note" style="color:#c9dfd2">17 路</div></div>
      <div class="bus-body">
        <table class="bus-table">
          <tr><th>票种</th><th>价格</th><th>说明</th></tr>
          <tr><td>普通票</td><td>1.00 元</td><td>上车投币，不设找零</td></tr>
          <tr><td>月票</td><td>45.00 元</td><td>限本人使用，照片页需盖章</td></tr>
          <tr><td>IC 卡</td><td>0.90 元</td><td>可在南桥站充值</td></tr>
          <tr class="last"><td>夜班职工票</td><td>0.50 元</td><td>需单位证明。2009 年起停办</td></tr>
        </table>
        <div class="bus-note">IC 卡遗失请到南桥站调度室登记。2008 年 12 月 20 日拾到一张卡，卡号 0311，至今无人认领。</div>
        <h3 style="margin-top:16px;font-family:var(--serif);font-size:var(--fs-h3);color:#24433f">IC 卡服务点</h3>
        <table class="bus-table">
          <tr><th>服务点</th><th>地址</th><th>营业时间</th><th>业务</th></tr>
          <tr><td>南桥站调度室</td><td>南桥站候车亭东侧</td><td>06:00—22:00</td><td>售卡 / 充值 / 挂失</td></tr>
          <tr><td>火车站售票厅</td><td>火车站广场 3 号窗口</td><td>07:00—19:00</td><td>售卡 / 充值</td></tr>
        </table>
        <p style="margin-top:8px;font-size:var(--fs-sm)">退卡：卡内余额不足 10 元可当场退还；卡面损坏的，收取工本费 10 元。</p>
        <p style="margin-top:12px">${L('/bus', '← 返回时刻表')}　${L('/bus/notice-2005', '2005-03-11 停运通知')}　${L('/bus/lost', '失物招领')}　${L('/bus/route', '线路图')}</p>
      </div>
    </div>
  </div>`
};

/* ================= 补充：3 号楼工程日志 ================= */
PAGES['/company/projects/3'] = {
  site: 'company', title: '3 号楼工程日志 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">3 号楼工程日志<small>BUILDING 3 · 2005</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/projects', '项目展示')}　${L('/company/news', '集团新闻')}</div></div>
      <div class="company-body">
        <table class="project-table">
          <tr><th>日期</th><th>施工内容</th><th>值班</th><th>备注</th></tr>
          <tr><td>2005-03-09</td><td>地基验收</td><td>马国强</td><td>消防通道宽度不足，待整改</td></tr>
          <tr><td>2005-03-10</td><td>钢筋绑扎</td><td>马国强</td><td>夜班 6 人</td></tr>
          <tr class="fake"><td>2005-03-11</td><td>混凝土浇筑</td><td>马国强</td><td>连续浇筑 11 小时，无异常</td></tr>
          <tr><td>2005-03-12</td><td>场地清理</td><td>—</td><td>家属来访，已劝离</td></tr>
          <tr><td>2005-03-13</td><td>停工</td><td>—</td><td>“地基加固”</td></tr>
        </table>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#5e6e7a">注：3 月 11 日浇筑记录原为手写，2009 年 10 月补录时改为打印。补录人：集团办公室。</p>
        <p style="margin-top:10px">日志背面有一行铅笔字：“人没有出来。别写。”</p>
        <p style="margin-top:12px">${L('/company/projects', '← 返回项目大事记')}　${L('/company/pour-log', '原始浇筑记录')}　${L('/company/staff', '工资表')}　${L('/archive/doc/A-17', '案卷 A-17')}</p>
      </div>
    </div>
  </div>`
};

/* ================= 补充：档案馆阅览须知 ================= */
PAGES['/archive/reading-room'] = {
  site: 'archive', title: '阅览须知 - 市城建档案馆',
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">阅览须知<small>READING ROOM · 1990—2009</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body">
        <div class="scene-photo"><img src="assets/archive_shelves.jpg" alt="档案馆库房"><div class="cap">C 区 · 报刊库 · 2009</div></div>
        <div class="doc doc-dossier" style="margin-top:10px">
        <div class="stamp">阅览室</div>
        <h2>查档须知</h2>
        <div class="doc-no">1990 年制定 · 2009 年 10 月修订</div>
        <p>一、查档请出示有效证件，填写调阅单。未编目卷宗不对外。</p>
        <p>二、涉及个人隐私、在办案件或内部审计的卷宗，须经原单位同意。</p>
        <p>三、不得撕页、涂改、折角。发现缺页请立即告知管理员。</p>
        <p>四、阅览室开放时间：周一至周五 09:00—17:00。夜间不开放。</p>
        <p>五、2005 年 3 月事故卷（A-17）第 3 页缺失，已在 2009 年 10 月登记。调阅者如发现该页，请交回。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">管理员批注：10 月 30 日，晚报林同志来查过 A-17。她走的时候，带走了一张复印件。她问我，第 3 页有没有人补交过，我说没有，她说，那我再找找。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">又批注：11 月 8 日，晚报郑同志来，把 A-17 的调阅单收走了。他说，林同志的事，报社统一处理。</p>
      </div>
      <p style="margin-top:12px">${L('/archive', '← 返回检索')}　${L('/archive/map', '馆藏地图')}　${L('/archive/case-closed', '结案卷宗')}</p></div>
    </div>
  </div>`
};

/* ================= 补充：长篇调查与笔录 ================= */
PAGES['/portal/news/3'] = {
  site: 'portal', title: '记者手记：三个雾夜',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">记者手记<small>未刊稿 · 2009-11-07</small></div><div class="portal-date">林秋<br>第 1 页 / 共 2 页</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.6);border:1px solid #c9bda8;padding:24px 28px">
      <div class="headline" style="font-size:var(--fs-h2)">三个雾夜</div>
      <div class="scene-note" style="margin:6px 0 14px">本报记者 林秋　2009-11-07 23:40</div>
      <p style="font-size:var(--fs-body);line-height:2;text-align:justify">第一个雾夜是 2006 年 3 月 11 日，周小云，23 岁，工地食堂帮工；她最后出现的地方是南桥站候车亭，手里拎着一个保温桶。第二天，站台上多了一把红伞，伞柄刻着 L.Q.，没有人认领。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">第二个雾夜是 2007 年 8 月 2 日，李红，31 岁，清洁工，她的考勤卡停在 23:38。公交公司的日志写着：南桥站无人下车，可她的雨鞋第二天出现在候车亭，鞋底有水泥。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">第三个雾夜是 2008 年 12 月 19 日，陈静，27 岁，货车调度员，她的公交卡在末班车上被捡到，卡号 0311；调度室说，她当晚没有请假，也没有打卡。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">三个人的共同点：都在南桥建设集团工作，都在南桥站附近失踪，都在雾夜，都被警方写成“离家出走”；她们的工牌在同一天被注销，注销人一栏，签的是同一个名字。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">我去问过集团办公室，对方说，时间太久，档案找不到了。我问，为什么三个人的工牌同一天注销，对方说，系统升级。我再问，系统是哪一年升级的，对方挂了电话。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">今晚我又去了南桥站，站台上没有人，只有雾。末班车 23:40 到站，停了两分钟，没有开门，司机隔着玻璃看了我一眼，摇了摇头。我明白他的意思：没有人下车。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">可我就站在站台上。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">回到报社，我把手记交给郑主任。他看完，只改了一个字：把“失踪”改成“离家”。他说，这样稳妥；我问他，稳妥给谁看，他没有回答，把稿子放进了抽屉。</p>
      <p style="font-size:var(--fs-sm);color:#6f6557;margin-top:14px">（手记到此中断。第 2 页缺失。编辑批注：暂缓刊发，等郑总签字。）</p>
      <p style="margin-top:12px">${L('/portal', '← 返回头版')}　${L('/archive/missing', '失踪人口卷宗')}　${L('/bus', '17 路时刻表')}</p>
    </div>
  </div>`
};

PAGES['/forum/thread/3'] = {
  site: 'forum', title: '17 号楼墙里有水声 - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">17 号楼墙里有水声<small>拆迁交流 · 第 1 页</small></div><div class="forum-user">${L('/forum/board/demolition', '返回版面')}</div></div>
    <div style="max-width:var(--article-max);margin:12px auto 0">
      <div class="thread-post"><div class="post-head"><span>楼主：老住户</span><span>2009-11-03 21:14</span></div><div class="post-body">
        我家住 17 号楼 3 单元。最近一到夜里十二点，墙里就有水声，像有人在里面走。物业说是沉降，正常！可我问了隔壁，他家也听见了，声音比我还大。
        <div class="sig">老住户 · 在这里住了二十六年</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>1 楼：桥头阿强</span><span>2009-11-03 21:40</span></div><div class="post-body">
        我家 2 单元也是。声音从地下传上来，像水管，又不像。你们说，会不会跟南桥花园那个地基有关？
      </div></div>
      <div class="thread-post"><div class="post-head"><span>2 楼：匿名</span><span>2009-11-03 23:59</span></div><div class="post-body">
        别乱说。17 号楼跟南桥花园隔着一条街。地基是地基，楼是楼。再说了，2005 年那会儿，3 号楼不是停过工吗？
      </div></div>
      <div class="thread-post"><div class="post-head"><span>3 楼：老南桥</span><span>2009-11-04 00:12</span></div><div class="post-body">
        我小时候听老人讲，南桥下面原来是河。后来填了，上面才盖的楼。要是真填得不实，地下水是会走的。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>4 楼：夜班</span><span>2009-11-04 23:59</span></div><div class="post-body" style="color:#6f6557">在。水声不是水。</div></div>
      <div class="thread-post"><div class="post-head"><span>5 楼：linqiu</span><span>2009-11-07 23:52</span></div><div class="post-body">
        楼主，方便的话请拍一张墙角的照片发我。我在查南桥花园的旧档。谢谢。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>6 楼：桥头阿强</span><span>2009-11-07 23:53</span></div><div class="post-body">
        昨晚我又贴墙听了。水声里有金属声，像钢筋在响。不是水管。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>7 楼：匿名</span><span>2009-11-07 23:54</span></div><div class="post-body">
        17 号楼和 3 号楼隔一条街。你们别自己吓自己！
      </div></div>
      <div class="thread-post"><div class="post-head"><span>8 楼：夜班</span><span>2009-11-07 23:59</span></div><div class="post-body" style="color:#6f6557">不是水。</div></div>
      <div class="thread-post"><div class="post-head"><span>9 楼：linqiu</span><span>2009-11-07 23:59</span></div><div class="post-body">
        我明天带录音机来。如果方便，请让我进屋听一下。
      </div></div>
      <p style="margin-top:12px;font-size:var(--fs-xs)">${L('/forum', '← 返回论坛首页')}　${L('/company/projects/3', '3 号楼工程日志')}　${L('/portal/archive', '2005 年旧刊')}</p>
    </div>
  </div>`
};

HIDDEN['/archive/case-detail'] = {
  site: 'archive', title: '询问笔录（节选） - 市城建档案馆',
  requires: ['victim_name'],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">询问笔录（节选）<small>B-09 · 附件 2</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive/case-closed', '返回结案卷宗')}</div></div>
      <div class="archive-body"><div class="doc doc-qa">
        <div class="stamp">副本</div>
        <h2>南桥站系列失踪案 · 询问笔录</h2>
        <div class="doc-no">2008-12-28 · 南桥派出所</div>
        <p><b>被询问人：马国强（南桥建设集团工地负责人）</b></p>
        <p>问：2005 年 3 月 11 日晚，你在哪里？<br>答：在家。那天工地没施工。<br>问：可工程日志记录当晚连续浇筑十一个小时。<br>答：日志是后补的，写错了。</p>
        <p><b>被询问人：郑维（沅川晚报总编辑）</b></p>
        <p>问：你是否认识赵国强？<br>答：不认识。我是报社的，不管工地。<br>问：事故报告的经办人一栏，为什么是你的名字？<br>答：报社当年做监督报道，我挂名。具体不记得了。</p>
        <p><b>被询问人：赵敏（赵国强之妹）</b></p>
        <p>问：你最后一次见到赵国强是什么时候？<br>答：2005 年 3 月 11 日早上。他说晚上加班，浇完地基就回来。<br>问：你为什么不继续找？<br>答：我找了。他们把我辞了。我还有一个孩子。</p>
        <p>问：你恨他们吗？<br>答：我没力气恨。我只想让我哥的名字上一次报纸。<br>问：如果报纸不能登呢？<br>答：那我就再等一年。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">笔录末尾有铅笔字：“三个人都问过同一个人。笔录缺第 4 页。”</p>
      </div>
      <p style="margin-top:12px">${L('/archive/case-closed', '← 返回结案卷宗')}　${L('/archive/interview-full', '询问笔录全文')}　${L('/archive/doc/A-17', '案卷 A-17')}　${L('/portal/letters', '读者来信')}</p></div>
    </div>
  </div>`
};

PAGES['/blog/post/lastword'] = {
  site: 'blog', title: '如果明天没有报纸 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">如果明天没有报纸<small>2009-11-07 23:55 · 夜班 · 阅读 1</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/guestbook', '留言本')}</div></div>
      <div class="blog-main"><div class="blog-post" style="min-height:520px">
        <p>我在报社六年，排过一千多块版。头版是领导的，二版是会议的，三版是广告的。只有讣告栏是我自己挑的字号。</p>
        <p>刚来那年，带我的老师姓郑。他教我，讣告要小，留白要大，名字不能错。他说，人到最后，就剩这么一行字，不能马虎。</p>
        <p>后来他升了总编，再后来，他开始改我的稿子：把“停工”改成“加固”，把“失踪”改成“离家出走”，把“死亡”改成“意外”。我问他为什么，他说，报纸要活。</p>
        <p>我最近常常想，如果明天没有报纸，南桥会怎么样。大概什么也不会变。太阳照常升起，公交照常开，17 号楼的墙照常有水声。只是没有人再替他们记一天。</p>
        <p>今天下午，我在印刷间看到最后一版的清样。上面有我的名字，写在“值班编辑”那一栏。郑老师说，小林，这一版你不用签。我说，那谁签。他说，明天的人。</p>
        <p>现在离 23:59 还有四分钟。我把原稿另存了一份，放在草稿箱。如果有人看到这篇，说明我已经不在了。请你替我看一眼，那一版，最后签的是谁的名字。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm)">（草稿未发布。系统自动保存于 23:59。）</p>
        <div class="more">${L('/blog', '← 返回首页')}　${s.info.includes('thread_real') ? L('/blog/post/0311', '未发布草稿') : '<span style="color:#8c8272">未发布草稿随 NQ-1107 缓存封存</span>'}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>相关</h3>${L('/portal/obituaries', '讣告栏')}${s.info.includes('original') ? L('/last-edition', '最后一版') : ''}</div></aside>
    </div>
  </div>`
};

/* ================= 404 ================= */
PAGES['/404'] = {
  site: '404', title: '无法显示网页',
  render: (s) => `
  <div class="site site-404">
    <div class="ie-head"><div class="ie-icon">×</div><div>沅川晚报 · Internet Explorer</div></div>
    <h1>无法显示网页</h1>
    <p>您正在查找的页面当前不可用。网站可能遇到技术问题，或者您需要调整浏览器设置。</p>
    <p>请尝试以下操作：</p>
    <ul style="font-size:var(--fs-sm);line-height:1.9;color:#444;margin-left:20px">
      <li>单击<a href="#" class="navlink" data-route="/portal">刷新</a>按钮，或稍后重试。</li>
      <li>如果您在地址栏中键入了网址，请确保拼写正确。</li>
      <li>要检查连接，请单击“工具”菜单，然后单击“Internet 选项”。</li>
    </ul>
    <div class="ie-actions"><button class="ie-btn" data-action="back">返回上一页</button><button class="ie-btn" data-route="/portal">返回首页</button></div>
    <div class="ie-detail">找不到服务器或 DNS 错误<br>Internet Explorer<br>缓存索引：NQ-____<br>删除者：林秋　删除时间：明天 23:59</div>
  </div>`
};

PAGES['/403'] = {
  site: '403', title: '无权查看此页',
  render: (s) => {
    const r = s.route || '';
    let reason = '这份材料尚未对你开放。你还没有掌握能证明自己有权查看它的信息。';
    if (r === '/last-edition') reason = '待签清样尚未解锁。完成发稿核验并用编辑部账号登录后，才会开放。';
    else if (r.startsWith('/portal/letters') || r.startsWith('/portal/meeting') || r.startsWith('/portal/feature')) reason = '这是编辑部内部备份，不对外公开。你需要在网站其他页面找到与它对应的人名、编号或日期，才有资格调阅。';
    else if (r.startsWith('/archive/')) reason = '这份卷宗设有调阅条件。先确认事故日期、死者身份或案卷编号，再来检索。';
    else if (r.startsWith('/company/')) reason = '这是集团内部资料。先在企业公开页面找到对应的项目、人员或记录线索。';
    return `
  <div class="site site-403">
    <div class="scene-note">HTTP 403 · FORBIDDEN</div>
    <h1>您无权查看此页</h1>
    <p>${reason}</p>
    <p class="stamp-note">访问者：值班编辑　时间：23:59　IP：本地缓存</p>
    <p style="margin-top:14px">${L('/portal', '返回沅川晚报首页')}　${L('/search', '打开站内检索')}</p>
  </div>`;
  }
};

/* ================= 扩展阅读 ================= */
PAGES['/portal/notice'] = {
  site: 'portal', title: '停刊公告 - 沅川晚报',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">停刊公告<small>NOTICE · 2009-11-08</small></div><div class="portal-date">沅川晚报社<br>第 1 版</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.6);border:1px solid #c9bda8;padding:26px 30px">
      <div class="headline" style="font-size:var(--fs-h2)">《沅川晚报》停刊公告</div>
      <div class="scene-note" style="margin:8px 0 16px">2009 年 11 月 8 日 · 本报社委会</div>
      <p style="font-size:var(--fs-body);line-height:2;text-align:justify">各位读者：因经营困难、纸张价格上涨，本报自 2009 年 11 月 8 日起停刊。已订阅用户可于本月内到南桥路 1 号办理退款，逾期不再受理。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">本报创刊二十二年，共出版 7,986 期。感谢读者多年来的信任。停刊后，本报网站保留三个月，供读者查阅旧闻。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">最后一版（2009-11-07）因故未签印。原稿封存于印刷间，未对外发布。望周知。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">最后一版共 8 版，现存清样 5 版。第 2、5、7 版随原稿封存，未数字化。如需查阅，请与本报总编室联系；总编室自 2009 年 11 月 8 日起无人值班。</p>
      <div style="margin-top:16px;border-top:1px solid #c9bda8;padding-top:12px;font-size:var(--fs-sm);line-height:2">
        <b>2009 年 11 月值班表</b><br>
        总编辑：${I('admin_user', '郑维')}　值班编辑：林秋　广告对接：马先生<br>
        夜班排版：林秋（兼）　校对：空缺　印刷：老周<br>
        <span style="color:#6f6557">备注：11 月 8 日起，夜班编辑岗位不再补员。</span>
      </div>
      <p style="font-size:var(--fs-sm);color:#6f6557;margin-top:14px">（公告末尾有一行被裁掉的钢笔字，只剩几个偏旁：“……版……留……”）</p>
      <p style="margin-top:14px">${L('/portal', '← 返回头版')}　${L('/portal/news/4', '停刊首日')}　${L('/portal/about', '关于本报')}　${L('/portal/obituaries', '讣告栏')}</p>
    </div>
  </div>`
};

HIDDEN['/portal/feature/17'] = {
  site: 'portal', title: '未刊稿：十七号楼的裂缝',
  requires: ['thread_real'],
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">未刊稿<small>FEATURE · 2009-11-06</small></div><div class="portal-date">林秋<br>共 1 页</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.58);border:1px solid #c9bda8;padding:24px 28px">
      <div class="headline" style="font-size:var(--fs-h2)">十七号楼的裂缝</div>
      <div class="scene-note" style="margin:6px 0 14px">本报记者 林秋　2009-11-06</div>
      <div class="scene-photo"><img src="assets/corridor_crack.jpg" alt="老楼走廊墙面的裂缝"><div class="cap">17 号楼 3 单元 · 2009-11-05 23:50</div></div>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:12px;text-align:justify">从南桥站往东走三百米，是 17 号商住楼。楼龄二十六年，六层，没有电梯。楼道灯坏了一半，剩下一半在夜里发黄。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">住户老陈领我上到三楼。他指着墙角一道裂缝说，这是今年春天开始有的，先是头发丝那么细，入秋以后能塞进一枚硬币。裂缝从踢脚线往上走，走到一半，拐了个弯，像在躲什么。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">“一到夜里十二点，墙里有水声。”老陈说，“不是水管。水管是哗哗的，这个是……像有人拖着脚走。”</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">我问他，物业怎么说。他说，物业说是旧楼沉降，正常；集团说是隔壁工地打桩，也正常。两个“正常”之间，裂缝又宽了一点。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">我下楼的时候，看见楼道口贴着一张新的通知：《南桥花园一期交付在即，感谢老街居民多年来的支持》。落款是南桥建设集团，日期是 2009 年 11 月 5 日。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">通知下面，有人用铅笔写了一行小字：“地基下面还有人。”</p>
      <p style="font-size:var(--fs-sm);color:#6f6557;margin-top:14px">（编辑批注：暂缓刊发。郑总说，等集团那边沟通。批注人：林秋。）</p>
      <p style="margin-top:12px">${L('/portal/feature/17/2', '未刊稿（下） →')}　${L('/portal/news/2', '相关报道：入户测量')}　${L('/forum/thread/3', '论坛：墙里有水声')}　${L('/portal', '← 返回头版')}</p>
    </div>
  </div>`
};

PAGES['/portal/oldtown'] = {
  site: 'portal', title: '南桥旧事 - 沅川晚报',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">南桥旧事<small>COLUMN · 1987—2009</small></div><div class="portal-date">专栏主持：林秋<br>本期刊于 2009-10-24</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.6);border:1px solid #c9bda8;padding:24px 28px;font-size:var(--fs-body);line-height:2">
      <div class="headline" style="font-size:var(--fs-h2);margin-bottom:10px">南桥三记</div>
      <p><b>一、桥</b><br>南桥原来是一座石桥，三孔，桥栏上刻着捐建人的名字。九十年代修路，桥拆了，名字也没留下。现在的“南桥站”，站牌立在当时桥头的位置。老人说，站在这里等车，脚底下还是河。</p>
      <p style="margin-top:10px"><b>二、河</b><br>河填于 1994 年。填河用的土，一部分来自城北的取土场，一部分来自拆掉的旧屋。档案馆的老人讲，填河时没有分层夯实，“上面盖楼，底下是空的”。这句话没有人写进任何一份报告。</p>
      <p style="margin-top:10px"><b>三、楼</b><br>2005 年，南桥花园一期在旧河床上动工。3 号楼的地基打了三十七根桩，比设计少了四根。少的那四根，后来用“整体浇筑”补上。补的人，姓马。</p>
      <p style="margin-top:10px">我写这三记，不是要翻旧账。只是觉得，一座城市拆掉的东西，总得有人记一笔。哪怕只记在报纸的角落里，字小一点，也没关系。</p>
      <p style="margin-top:10px"><b>四、人（未刊）</b><br>写这一记的时候，我在印刷间。窗外是南桥站，站台上有一把红伞。我想写那个撑伞的人，写了三次，都删了。第一次写成记者，第二次写成证人，第三次写成死者。最后我发现，三个都不是她，三个都是我。</p>
      <p style="font-size:var(--fs-sm);color:#6f6557;margin-top:14px">（专栏原定连载四期。第四期《人》未及刊出，报社停刊。本段为清样残稿。）</p>
      <p style="margin-top:12px">${L('/portal', '← 返回头版')}　${L('/blog/post/booklist', '相关：旧书单')}　${L('/archive/map', '档案馆馆藏')}</p>
    </div>
  </div>`
};

PAGES['/forum/thread/4'] = {
  site: 'forum', title: '有人认识赵敏吗 - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">有人认识赵敏吗<small>拆迁交流 · 第 1 页</small></div><div class="forum-user">${L('/forum/board/demolition', '返回版面')}</div></div>
    <div style="max-width:var(--article-max);margin:12px auto 0">
      <div class="thread-post"><div class="post-head"><span>楼主：老南桥</span><span>2009-11-05 21:06</span></div><div class="post-body">
        前几天在站台看见一个女人，四十来岁，穿灰外套，手里拿着一张旧照片。她问我认不认识赵国强。我说不认识。她说，那是我哥。
        <div class="sig">老南桥 · 南桥老街 17 号</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>1 楼：桥头阿强</span><span>2009-11-05 21:33</span></div><div class="post-body">
        赵敏？我认识。以前在集团食堂干过，后来被辞了。她每年三月十二都来站台，站一晚上，天亮就走。保安赶过几次，赶不走。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>2 楼：匿名</span><span>2009-11-05 22:10</span></div><div class="post-body">
        她哥是不是 2005 年工地那个？听说当时赔了钱，签了字。她怎么还在找。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>3 楼：桥头阿强</span><span>2009-11-05 22:18</span></div><div class="post-body">
        签什么字。她跟我说过，钱一分没拿到，字也没签。集团说她哥“擅自离岗”，还倒扣了工资。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>4 楼：夜班</span><span>2009-11-05 23:59</span></div><div class="post-body" style="color:#6f6557">别找了。找不到的。</div></div>
      <div class="thread-post"><div class="post-head"><span>5 楼：linqiu</span><span>2009-11-07 23:49</span></div><div class="post-body">
        赵敏的联系方式我有。她给我写过信。这条帖子请保留到月底，谢谢。
      </div></div>
      <p style="margin-top:12px;font-size:var(--fs-xs)">${L('/forum', '← 返回论坛首页')}　${L('/portal/letters', '读者来信')}　${L('/blog/guestbook', '夜班编辑室留言本')}</p>
    </div>
  </div>`
};

PAGES['/forum/thread/5'] = {
  site: 'forum', title: '2005 年 3 月 11 日那晚谁在工地 - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">2005 年 3 月 11 日那晚谁在工地<small>拆迁交流 · 第 1 页</small></div><div class="forum-user">${L('/forum/board/demolition', '返回版面')}</div></div>
    <div style="max-width:var(--article-max);margin:12px auto 0">
      <div class="thread-post"><div class="post-head"><span>楼主：老南桥</span><span>2009-11-03 20:41</span></div><div class="post-body">
        那年我在 3 号楼值夜。11 号晚上下雾，浇筑到一半，下面有人喊。马工让我们把泵车声音开大，别停。后来就不喊了。
        <div class="sig">老南桥 · 曾在 3 号楼值夜</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>1 楼：匿名</span><span>2009-11-03 21:02</span></div><div class="post-body" style="background:#eef2e9">
        楼主别造谣。那天是消防演习，喊的是口令。集团官网上写过，2005 年 3 月组织过夜间消防演练，还获了奖。
        <div class="sig">（此楼 IP 与集团办公室相同）</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>2 楼：夜班工人</span><span>2009-11-03 21:20</span></div><div class="post-body">
        消防演习用得着浇十一个小时？我那天在，没看见一个消防员。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>3 楼：老南桥</span><span>2009-11-03 21:35</span></div><div class="post-body">
        演习的事我不知道。我只知道，第二天早上，基坑边上多了一双胶鞋，是那个钢筋工的。我们谁都没敢捡。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>4 楼：夜班</span><span>2009-11-03 23:59</span></div><div class="post-body" style="color:#6f6557">演习。都散了。</div></div>
      <div class="thread-post"><div class="post-head"><span>5 楼：linqiu</span><span>2009-11-07 23:51</span></div><div class="post-body">
        楼主，如果你还愿意说，可以给我站内信。我不会写你的名字。
      </div></div>
      <p style="font-size:var(--fs-xs);color:#6f6557;margin-top:10px">相关：${I('fake_fire', '集团声明')}</p>
      <p style="margin-top:12px;font-size:var(--fs-xs)">${L('/forum', '← 返回论坛首页')}　${L('/company/projects/3', '3 号楼工程日志')}　${L('/portal/archive', '2005 年旧刊')}</p>
    </div>
  </div>`
};

PAGES['/blog/post/mother'] = {
  site: 'blog', title: '母亲的信 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">母亲的信<small>2009-10-12 · 夜班 · 阅读 29</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/post/lastword', '如果明天没有报纸')}</div></div>
      <div class="blog-main"><div class="blog-post letter" style="min-height:520px">
        <p>我妈不识字。她给我写信，都是让隔壁的小学老师代笔。信很薄，一页纸，开头永远是“秋儿，家里都好”。</p>
        <p>这个月她写来第三封。老师说，你妈最近老问，你是不是在城里受了委屈。我说没有。她说，那你为什么半年不回家。</p>
        <p>我没法跟她说，我值夜班，白天睡觉，睡醒了天又黑了。我也没法跟她说，我排的讣告里，有一个人的名字，被人从版面上拿掉了。</p>
        <p>信的最后，她让老师加了一句：“要是做得不开心，就回来。家里的地还在。”</p>
        <p>我把信夹在样报里，压在键盘底下。每次排到“享年”两个字，就会想起她。她比我矮一个头，站在村口，把手搭在额头上，看车来没来。</p>
        <p>妈，等这一版排完，我就回去。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm);margin-top:14px">（草稿保存于 2009-10-12。未发布。信纸背面有一行小字：“秋儿，你寄回来的钱收到了，别太省。”）</p>
        <div class="more">${L('/blog', '← 返回首页')}　${L('/blog/post/redpork', '上一篇：红烧肉')}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>分类</h3>${L('/blog/post/mother', '家书')}${L('/blog/post/redpork', '菜谱')}${L('/blog/post/booklist', '旧书单')}</div></aside>
    </div>
  </div>`
};

PAGES['/blog/post/typo'] = {
  site: 'blog', title: '排字间手记：错字 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">排字间手记：错字<small>2009-11-02 · 排版 · 阅读 18</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/post/typesetting', '讣告的留白')}</div></div>
      <div class="blog-main"><div class="blog-post" style="min-height:460px">
        <p>排字这行，最怕错字。名字错一个字，家属能记一辈子。</p>
        <p>2005 年 3 月，我排过一块很小的版，右下角，寻人启事。名字是“赵国强”，三个字，我核了三遍。第二天见报，变成了“无名氏”。</p>
        <p>我去问，谁改的。校对说不是他。主任说，上面要求，没有确认身份的人，不能写真名。我说，家属都来过了。他说，家属不算证明。</p>
        <p>那块版后来被收走了。我留了一张清样，夹在字典里。清样上，“赵国强”三个字被人用黑笔涂了，涂得很用力，纸都破了。</p>
        <p>从那以后，我排名字都要多看一眼。可有些名字，不是排错，是被人拿掉的。拿掉的名字，比错字还难补。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm);margin-top:14px">（草稿未发布。文末贴着一张 2005-03-12 的样报残片。）</p>
        <div class="more">${L('/blog', '← 返回首页')}　${L('/portal/archive', '2005 年旧刊')}　${L('/company/staff', '工资表')}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>相关</h3>${L('/blog/post/typesetting', '讣告的留白')}${L('/archive/doc/A-17', '案卷 A-17')}</div></aside>
    </div>
  </div>`
};

PAGES['/bus/dispatch'] = {
  site: 'bus', title: '调度室值班日志 - 南桥公交',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">调度室值班日志<small>DISPATCH · 2005—2008</small></div><div class="scene-note" style="color:#c9dfd2">17 路 · 南桥站</div></div>
      <div class="bus-body">
        <div class="scene-photo"><img src="assets/dispatch_room.jpg" alt="公交调度室的值班桌与电台"><div class="cap">南桥站调度室 · 23:40</div></div>
        <table class="bus-table" style="margin-top:10px">
          <tr><th>日期</th><th>天气</th><th>末班</th><th>值班记录</th></tr>
          <tr><td>2005-03-11</td><td>雾</td><td>停运</td><td>站台有人等车，劝离。对方不说话。</td></tr>
          <tr><td>2006-03-11</td><td>雾</td><td>正常</td><td>南桥站无人下车。站台有伞。</td></tr>
          <tr><td>2007-08-02</td><td>雾</td><td>正常</td><td>南桥站无人下车。候车亭有鞋。</td></tr>
          <tr><td>2008-12-19</td><td>雾</td><td>正常</td><td>南桥站无人下车。拾到公交卡一张。</td></tr>
        </table>
        <div class="bus-note">2008-12-19 附记：末班车回场后，司机老周在车厢后排发现一个保温桶，还是温的。桶里是红烧肉。无人认领，已处理。</div>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#5a4036">日志末页贴着一张便条：“以后雾天，南桥站不要停。上面说的。”没有落款。</p>
        <p style="margin-top:12px">${L('/bus', '← 返回时刻表')}　${L('/bus/driver-notice', '驾驶员通知')}　${L('/bus/lost', '失物招领')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/company/statement'] = {
  site: 'company', title: '关于网络不实信息的声明 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">关于网络不实信息的声明<small>STATEMENT · 2009-11-06</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/news', '集团新闻')}　${L('/company/projects', '项目展示')}</div></div>
       <div class="company-body cnotice">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:8px">关于网络不实信息的严正声明</h2>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">近日，个别网络论坛出现针对我集团南桥花园项目的失实言论，称“工地曾发生事故”“地基下埋有人员”等。经核实，上述内容均属谣言。</p>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">一、2005 年 3 月 11 日晚，我集团按计划组织<span class="info" role="button" tabindex="0" data-info="fake_fire">夜间消防演练</span>，未发生任何安全事故。</p>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">二、所谓“三名女工失踪”，系个别离职人员因劳资纠纷散布的不实信息，与集团无关。</p>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">三、南桥花园一期系市优质工程，欢迎社会各界监督。对继续传播谣言者，我集团保留追究法律责任的权利。</p>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">四、个别媒体从业人员未经核实，采信匿名信源，干扰企业正常经营。我集团已向有关部门反映，希望媒体自重。</p>
        <p style="font-size:var(--fs-sm);color:#5e6e7a;margin-top:12px">落款：南桥建设集团办公室　2009 年 11 月 6 日<br>（声明未盖公章。文末联系电话为 8823-1108。）</p>
        <p style="margin-top:12px">${L('/company', '← 返回首页')}　${L('/company/safety', '安全生产承诺')}　${L('/forum/thread/5', '论坛相关讨论')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/company/safety'] = {
  site: 'company', title: '消防整改回执 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">消防整改回执<small>RECTIFICATION · 2005</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/projects/3', '3 号楼工程日志')}　${L('/company/bid', '招标公告')}</div></div>
      <div class="company-body">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:8px">3 号楼消防通道整改回执</h2>
        <table class="project-table">
          <tr><th>项目</th><th>内容</th></tr>
          <tr><td>验收日期</td><td>2005-03-10</td></tr>
          <tr><td>验收结论</td><td>东侧通道宽度不足，不合格</td></tr>
          <tr><td>整改期限</td><td>2005-03-12 前</td></tr>
          <tr class="fake"><td>整改完成</td><td>${I('fake_rectify', '2005-03-13')}（回执填写日期）</td></tr>
          <tr><td>复查意见</td><td>通道已清理，同意复工</td></tr>
        </table>
        <p style="margin-top:10px;font-size:var(--fs-sm);line-height:1.9;color:#284a5e">附：整改照片两张（未附）。经办人：马国强。复查人签字：空白。</p>
        <p style="font-size:var(--fs-sm);color:#5e6e7a">注：本回执填写于 2005 年 3 月 13 日，即事故发生后两日。回执上的“复查意见”为打印体，无签字。</p>
        <p style="margin-top:12px">${L('/company', '← 返回首页')}　${L('/archive/2005-03-11', '事故调查报告')}　${L('/archive/doc/A-17', '第 3 页')}</p>
      </div>
    </div>
  </div>`
};

HIDDEN['/archive/personnel'] = {
  site: 'archive', title: '2005 年 3 月工地人员登记 - 市城建档案馆',
  requires: ['date_real'],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">工地人员登记<small>案卷 B-10 · 2005-03</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-profile">
        <div class="stamp">副本</div>
        <h2>南桥花园一期 3 号楼工地人员登记表</h2>
        <div class="doc-no">2005 年 3 月 · 南桥派出所协查</div>
        <table class="project-table" style="margin-top:8px">
          <tr><th>姓名</th><th>工号</th><th>工种</th><th>备注</th></tr>
          <tr><td>赵国强</td><td>${I('employee_id', '0311')}</td><td>钢筋工</td><td>3 月 11 日后未登记</td></tr>
          <tr><td>马国强</td><td>0021</td><td>负责人</td><td>夜班带班</td></tr>
          <tr><td>周小云</td><td>0188</td><td>食堂</td><td>2006 年 3 月失踪</td></tr>
          <tr><td>李红</td><td>0176</td><td>清洁</td><td>2007 年 8 月失踪</td></tr>
          <tr><td>陈静</td><td>0212</td><td>调度</td><td>2008 年 12 月失踪</td></tr>
        </table>
        <p style="margin-top:10px">3 月 11 日${I('personnel', '夜班应到 11 人，实到 10 人')}。缺勤一栏写着：“赵国强，未请假。”登记人：马国强。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">页边铅笔字：“实到十人，浇筑却多了一个人的工。多的是谁？”</p>
      </div>
      <p style="margin-top:12px">${L('/archive', '← 返回检索')}　${L('/archive/missing', '失踪人口卷宗')}　${L('/company/staff', '工资表')}　${L('/archive/zhaoguoxiang', '赵国强寻人记录 →')}</p></div>
    </div>
  </div>`
};

HIDDEN['/archive/zhaoguoxiang'] = {
  site: 'archive', title: '赵国强寻人记录 - 市城建档案馆',
  requires: ['victim_name'],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">赵国强寻人记录<small>案卷 B-11 · 2005—2026</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-profile">
        <div class="stamp">续录</div>
        <h2>赵国强失踪寻人记录</h2>
        <div class="doc-no">报案人：赵敏（妹妹）　持续更新</div>
        <p>2005-03-12　赵敏到南桥派出所报案，称其兄赵国强 3 月 11 日晚在工地加班后未归。值班民警记录：“工地称其擅自离岗，建议自行寻找。”</p>
        <p>2005-04-06　赵敏第二次报案，提交工资表复印件。派出所答复：“证据不足，不予立案。”</p>
        <p>2006-03-12　赵敏在南桥站候车亭守夜，被保安劝离。当日记录：“情绪激动，无过激行为。”</p>
        <p>2008-12-20　赵敏第三次报案，并提及三名女工失踪。记录：“已并案，等待上级批示。”</p>
        <p>2009-11-05　赵敏向《沅川晚报》去信。编辑林秋签收。</p>
        <p>${I('eight_years', '2026-03-12')}　记录：“报案人赵敏，照例来访。已告知案件结案。其未离开，在候车亭坐到天亮。”</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">末页批注：此卷 2009 年后无正式归档编号。续录人栏空白。</p>
      </div>
      <p style="margin-top:12px">${L('/archive', '← 返回检索')}　${L('/forum/thread/4', '论坛：有人认识赵敏吗')}　${L('/blog/guestbook', '留言本')}　${L('/forum/user/zhaomin', '赵敏的论坛资料')}</p></div>
    </div>
  </div>`
};

HIDDEN['/portal/meeting'] = {
  site: 'portal', title: '编前会记录 - 沅川晚报',
  requires: ['page3'],
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">编前会记录<small>INTERNAL · 2009-11-07</small></div><div class="portal-date">内部资料<br>记录：林秋</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:#fbf8ee;border:1px solid #9c9281;padding:24px 28px;font-size:var(--fs-body);line-height:2">
      <div class="scene-note">时间：2009 年 11 月 7 日 22:10　地点：三楼编前会议室<br>在场：郑维（总编辑）、林秋（夜班编辑）、马先生（广告部）、老周（印刷）</div>
      <p style="margin-top:12px"><b>郑维：</b>明天的头版，南桥的稿子撤下来。换集团的通稿。</p>
      <p><b>林秋：</b>稿子已经排好了。17 号楼的裂缝、3 号楼的地基、三个失踪的女人，都对上了。</p>
      <p><b>郑维：</b>对上了也不能发。你手里那张纸，是复印件，不是原件。原件在档案馆，档案馆说没有。</p>
      <p><b>林秋：</b>原件在，只是第 3 页被人撕了。撕页的人，签字栏里有你的名字。</p>
      <p><b>郑维：</b>（停了一会儿）小林，你今年三十二。你妈还在乡下等你回去。报纸要活，人才活得下去。</p>
      <p><b>马先生：</b>集团那边的意思，南桥花园的广告明年还投。林编辑要是累了，可以休息一段时间。</p>
      <p><b>林秋：</b>最后一版呢？总得有人签。</p>
      <p><b>郑维：</b>最后一版你排。排完放在印刷间，不要签。明天会有人处理。</p>
      <p><b>林秋：</b>“处理”是什么意思？</p>
      <p><b>郑维：</b>就是字面的意思。散会。</p>
      <p style="margin-top:12px;color:#6f6557">（记录到此为止。下一页被撕掉，只剩下装订孔。）</p>
      <p style="margin-top:10px;font-size:var(--fs-sm);color:#6f6557">页边有一行后加的铅笔字：“林秋没有离开会议室。监控在 22:40 断了十七分钟。”</p>
      <p style="margin-top:14px">${L('/portal', '← 返回头版')}　${L('/portal/notice', '停刊公告')}　${L('/blog/post/lastword', '如果明天没有报纸')}　${L('/admin', 'CMS 登录')}</p>
    </div>
  </div>`
};

HIDDEN['/portal/letters/zhaomin'] = {
  site: 'portal', title: '读者来信：赵敏（全文）',
  requires: ['zhaomin'],
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">读者来信<small>LETTER · 2009-11-05</small></div><div class="portal-date">寄件人：赵敏<br>收件人：林秋</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:#fdfaf1;border:1px solid #c9bda8;padding:26px 30px;font-size:var(--fs-body);line-height:2.1">
      <p>林编辑：</p>
      <p>你好。上次在报社门口，是你给我倒的水。你说你会帮我查。我等了三天，没有等到电话，就自己写了这封信。</p>
      <p>我哥叫赵国强，四川人，2005 年 3 月 11 日晚上在南桥花园 3 号楼加班。那天早上他出门，说浇完地基就回来，还说要给我买一把伞。那天下雾，他怕我下班淋雨。</p>
      <p>我哥手巧，工地上歇着的时候，拿废铁丝在伞柄上刻字，说字要刻得深，雨水才冲不掉。他给我刻过一把，刻的是“敏”，我用了很多年，去年丢了。他自己那把黑伞，伞柄刻着“国”字，出门那天没带，说工地发了新的。后来站台上的红伞，伞柄刻着 L.Q.，那两个字母我不认得，可刻痕很深，跟我哥的手法一个样。</p>
      <p>第二天他没回来，我去工地，门卫说没有这个人；我去派出所，民警说工地讲他擅自离岗。我问，擅自离岗的人，工资表上为什么还记着 3 月 11 日上工，民警说，这个要问工地。</p>
      <p>我又去工地。马国强出来见我，说给我两万块，让我签字，写“自行离岗，与工地无关”。我没有签。我说，我只要见我哥。他说，见不到了。</p>
      <p>我在工地食堂做过半年饭。出事以后，厨师长找我谈话，说集团的意思，让我别再来了，工资结到当天。我问为什么，他说，你哥的事影响不好。我走出食堂，洗菜的大姐塞给我两个冷馒头，让我路上吃。那是 2005 年春天，我最后一次在工地吃饭。</p>
      <p>后来我就被食堂辞了，再后来，我每年 3 月 12 日都去南桥站等。我想，他要是回来，肯定坐末班车。我等了四年，站台上的伞换了很多把，没有一把是他的。</p>
      <p>去年冬天，我在站台捡到一张公交卡，卡号 0311。我认得这个号，是我哥的工号。卡是热的，像刚有人用过。我交给调度室，他们说无人认领，让我放回去。</p>
      <p>这些年我见过很多在站台等的人：穿米色风衣的，拎保温桶的，把鞋落在雨棚下的。她们都等末班车，都没等到。调度室的人换了一茬又一茬，只有那把红伞还在，伞骨换过三次，颜色一年比一年淡。我有时候想，要是我哥真回来了，看见站台上这么多人在等，他会不会也不敢下车。</p>
      <p>今年三月十二日，我又去了。站台多了一个年轻女人，也撑着红伞，站在我常站的地方。她冲我点头，像认识我。我问她等谁，她笑了一下，说，等一个说好回来的人。那把伞的伞柄上，也刻着 L.Q.。我忽然明白，在这个站台上等的，从来不只我一个。</p>
      <p>林编辑，我不要钱。我只要报纸上写一次他的名字。不是“无名氏”，不是“擅自离岗”，是赵国强，男，三十四岁，钢筋工。</p>
      <p>如果这件事太难，你就当没收到这封信。你还年轻，别把自己搭进去。</p>
      <p>写完这一句，我就能回去了。我哥答应给我买伞，到现在也没买。我不敢再等下雨。</p>
      <p style="text-align:right">赵敏　2009 年 11 月 5 日</p>
      <p style="font-size:var(--fs-sm);color:#6f6557">（信封背面有一行字：“你上次撑的红伞，伞柄刻着 L.Q.。那两个字，我哥也会刻。”）</p>
      <p style="margin-top:12px">${L('/portal/letters', '← 返回读者来信')}　${L('/archive/zhaoguoxiang', '赵国强寻人记录')}　${L('/forum/thread/4', '论坛：有人认识赵敏吗')}</p>
    </div>
  </div>`
};

HIDDEN['/blog/post/notebook'] = {
  site: 'blog', title: '采访笔记：南桥站 - 夜班编辑室',
  requires: ['page3'],
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">采访笔记：南桥站<small>2009-10-30 · 未整理 · 仅自己可见</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/post/lastword', '如果明天没有报纸')}</div></div>
      <div class="blog-main"><div class="blog-post diary" style="min-height:620px">
        <p><b>10 月 26 日　档案馆</b><br>调 A-17。管理员说第 3 页缺失，登记本上有郑维的签字。我复印了缺页说明，夹在采访本里。复印机卡了一次纸，纸上有前一个人的影子，像一张脸。</p>
        <p><b>10 月 28 日　17 号楼</b><br>三楼老陈家，裂缝从踢脚线到窗台。夜里十二点有水声。老陈让我贴墙听，我听见了，不是水，是沙子往下漏的声音。楼道口贴着集团的交付通知，下面有人写“地基下面还有人”。</p>
        <p><b>10 月 29 日　南桥站 23:40</b><br>末班车进站，停了两分钟，没有开门，司机隔着玻璃看我，摇头。站台上只有我，可我回头看监控，监控里站台是空的，我站的地方，显示是候车亭的雨棚。</p>
        <p><b>10 月 30 日　集团前台</b><br>问 2005 年工资表，前台说档案在搬家时丢了。我问，那为什么档案馆有副本，她说，那你去问档案馆。她桌上的台历停在 3 月 11 日，一直没有翻。</p>
        <p><b>10 月 30 日　印刷间</b><br>老周在擦机器。他说，2005 年 3 月 12 日凌晨，加印过一批寻人启事，印了五千份，天亮前全被收走。他留了一张，夹在机器底下。他让我别写是他给的。</p>
        <p><b>10 月 31 日　夜雨</b><br>从档案馆出来，雨下得很急。我在南桥站的雨棚下躲雨，站到末班车进站。车没有停，司机隔着玻璃冲我点了一下头。我低头，看见脚边有一把红伞，伞柄朝上，像有人刚把它放下。我没有捡。我怕一捡，就再也放不回去了。</p>
        <p><b>备忘</b><br>1. 第 3 页在谁手里。<br>2. 三个女人的工牌为什么同一天注销。<br>3. 赵敏的伞，为什么刻着我的名字。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm);margin-top:14px">（笔记到此。最后一页有被水浸过的痕迹，字迹晕开，只剩“别一个人去”五个字。）</p>
        <div class="more">${L('/blog', '← 返回首页')}　${L('/portal/letters/zhaomin', '赵敏的信')}　${L('/archive/2005-03-11', '事故报告')}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>相关</h3>${L('/blog/post/nightshift', '夜班日记')}${L('/blog/post/typo', '排字手记')}</div></aside>
    </div>
  </div>`
};

PAGES['/company/brochure'] = {
  site: 'company', title: '南桥花园一期宣传册 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">南桥花园一期<small>BROCHURE · 2009</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/projects', '项目展示')}　${L('/company/speech', '董事长致辞')}</div></div>
       <div class="company-body cbrochure">
        <div class="slogan" style="font-family:var(--sans);font-size:var(--fs-xs);letter-spacing:.22em;color:#b28a45">让城市更美好 · 让记忆住得更安全</div>
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin:6px 0 10px">南桥花园一期<br>南桥人的新家</h2>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">项目位于原南桥老街，总建筑面积 42 万平方米，安置住户 1,860 户。社区绿化率 38%，配套幼儿园、菜场与公交首末站。南桥站步行 5 分钟，17 路末班车 23:40。</p>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">一期 3 号楼采用“整体浇筑”工艺，一次成型，无缝隙，抗震等级高。项目荣获“市优质工程”称号，连续三年“安全生产零事故”。</p>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">2005 年 3 月 18 日，项目举行奠基仪式。董事长马国栋表示：“我们拆掉的是旧房子，留下的是南桥人的记忆。”</p>
        <div style="border:1px solid #b8c6cf;background:#eef4f7;padding:10px 12px;margin-top:12px;font-size:var(--fs-xs);line-height:1.9;color:#5d7280">
          本资料仅供参考，最终以政府批准文件及购房合同为准。本资料最终解释权归南桥建设集团所有。<br>
          印刷日期：2009 年 9 月　·　内部编号 NQ-2009-09
        </div>
        <p style="font-size:var(--fs-sm);color:#5e6e7a;margin-top:12px">（宣传册第 12 页夹着一张勘误单：“奠基日期应为 2005 年 3 月 11 日，原印 3 月 18 日有误。”勘误单未盖章，也没有发出去。）</p>
        <p style="margin-top:12px">${L('/company/projects', '项目大事记')}　${L('/company/statement', '集团声明')}　${L('/portal/feature/17', '未刊稿：十七号楼的裂缝')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/archive/report-full'] = {
  site: 'archive', title: '事故调查报告（公开摘录） - 市城建档案馆',
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">事故调查报告<small>案卷 A-17 · 公开摘录</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-report">
        <div class="stamp">公开摘录</div>
        <h2>南桥花园一期“3·11”案卷目录</h2>
        <div class="doc-no">2005 年 3 月 · 南桥花园一期 3 号楼 · 原卷共 6 页</div>
        <p><b>开放范围</b><br>本页仅公开案卷目录、缺页登记与借阅记录。事故经过、证人身份和责任认定不属于本页公开内容，不得以目录代替事实认定。</p>
        <p><b>卷内目录</b><br>第 1 页　封面与收档单<br>第 2 页　现场记录<br>第 3 页　消防验收记录<br>第 4 页　证人证言<br>第 5 页　处理建议<br>第 6 页　落款与附件</p>
        <p style="color:#a6492e"><b>第 3 页缺失。</b>归还记录：无。借阅记录：2009-10-26，林秋（晚报），复印一份。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">收档备注：“报告写了两份。一份归档，一份送报社。”两份文本是否一致，须核对具体页码与原件。</p>
        <p style="margin-top:12px">${L('/archive/2005-03-11', '调阅事故日期缓存 →')}　${L('/archive/personnel', '人员登记 B-10')}　${L('/archive', '返回检索')}</p>
      </div></div>
    </div>
  </div>`
};

PAGES['/bus/driver-interview'] = {
  site: 'bus', title: '未刊访谈：司机老周 - 南桥公交',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">未刊访谈<small>DRIVER · 2009-10-31</small></div><div class="scene-note" style="color:#c9dfd2">17 路 · 末班车</div></div>
      <div class="bus-body" style="font-size:var(--fs-body);line-height:2">
        <p><b>问：</b>开了多少年 17 路？<br><b>答：</b>二十三年。南桥站这个终点，我闭着眼都能停。</p>
        <p><b>问：</b>雾天为什么不停车？<br><b>答：</b>不是不想停，是不敢停。公司有规定，雾天南桥站不上下客。规定是 2005 年以后下的。</p>
        <p><b>问：</b>2005 年 3 月 11 日那晚，你在车上吗？<br><b>答：</b>在，那晚停运，我坐在调度室。站台上有个女人，撑一把红伞，站到天亮。我出去问她等谁，她说等一个人；我问什么人，她说，一个说好要回来的人。</p>
        <p><b>问：</b>后来那三个雾夜呢？<br><b>答：</b>我都在开，后视镜里能看见站台有人，穿米色风衣，撑红伞。可车门一开，站台是空的，公司让我写“无人下车”，我写了，写了三次。</p>
        <p><b>问：</b>你相信她们是离家出走吗？<br><b>答：</b>我开车的，只信刹车和路。但我知道，一个人要离开，不会把鞋留在站台，不会把保温桶落在车上。那桶红烧肉，还是温的。</p>
        <p><b>问：</b>调度室日志上“无人下车”那几行，是你写的？<br><b>答：</b>是我写的，可我写的时候手在抖。调度员在旁边看着，说照规定写。规定是 2005 年以后才有的，以前没有。以前雾天也停车，也有人下车。我开了二十三年，只有这三年，站台明明有人，我却得写无人。</p>
        <p><b>问：</b>还有什么想说的？<br><b>答：</b>你们报社那个小林，上个月来坐过我的车。她问我，站台上的人有没有影子。我说没有。她笑了一下，说，那我也没有。</p>
        <p><b>问：</b>你现在还开末班车吗？<br><b>答：</b>还开。我在驾驶座边上放了一把旧伞，黑的，伞骨断了一根。要是哪天站台真有人下车，我想，总得有个人给她撑一下。我等了这些年，没等到。可我还在开。</p>
        <p><b>问：</b>站台上那个女人，你看清过她的脸吗？<br><b>答：</b>看清过一次。2007 年那个雾夜，她站得离车门很近，脸贴着玻璃。我看见她在哭，可没有声音，嘴唇在动，像在喊一个人的名字。我想开门，调度室的灯亮了，我就没敢。等灯灭了，站台已经空了，地上只剩一把伞。</p>
        <p style="font-size:var(--fs-sm);color:#5a4036">（访谈录音缺失。整理人：林秋。整理时间：2009-10-31 23:58。）</p>
        <p style="margin-top:12px">${L('/bus', '← 返回时刻表')}　${L('/bus/dispatch', '调度室日志')}　${L('/bus/driver-notice', '驾驶员通知')}　${L('/portal/news/3', '三个雾夜')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/archive/interview-full'] = {
  site: 'archive', title: '询问笔录（全文） - 市城建档案馆',
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">询问笔录<small>B-09 · 附件 2 · 全文</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive/case-closed', '返回结案卷宗')}</div></div>
      <div class="archive-body"><div class="doc doc-qa">
        <div class="stamp">副本</div>
        <h2>南桥站系列失踪案 · 询问笔录（全文）</h2>
        <div class="doc-no">2008-12-28 · 南桥派出所 · 共 4 份（缺第 4 页）</div>
        <p><b>一、马国强（工地负责人）</b><br>问：2005 年 3 月 11 日晚你在哪里？<br>答：在家。那天工地没施工。<br>问：工程日志记录当晚连续浇筑十一小时。<br>答：日志是后补的，写错了。<br>问：为什么后补？<br>答：年终检查，补手续。<br>问：赵国强你认识吗？<br>答：认识，钢筋工，干了三天就走了。<br>问：他走的时候结工资了吗？<br>答：（沉默约十秒）这个要问财务。</p>
        <p><b>二、郑维（晚报总编辑）</b><br>问：你是否认识赵国强？<br>答：不认识。我是报社的，不管工地。<br>问：事故报告经办人一栏，为什么是你的名字？<br>答：当年报社做监督报道，我挂名。<br>问：2005 年 3 月 11 日 23:10，你是否接到马国强的电话？<br>答：时间太久，不记得。<br>问：通话记录显示 23:10 至 23:26。<br>答：那可能是工作上的事。<br>问：林秋你认识吗？<br>答：我的下属。她最近情绪不稳定，你们不要刺激她。</p>
        <p><b>三、赵敏（赵国强之妹）</b><br>问：你最后一次见到赵国强是什么时候？<br>答：2005 年 3 月 11 日早上。他说晚上加班，浇完地基就回来。<br>问：你为什么不继续找？<br>答：我找了。他们把我辞了。我还有一个孩子。<br>问：你为什么每年 3 月 12 日去南桥站？<br>答：他说过，回来坐末班车。我怕他找不到家。</p>
        <p><b>四、王某（夜班工人，匿名）</b><br>问：3 月 11 日晚你看见什么？<br>答：听见坑底有人喊。马工让我们把泵车开大点声。<br>问：你确定是人声？<br>答：确定。喊的是“拉我一把”。<br>问：你为什么现在才说？<br>答：我还在这个行当里吃饭。<br>问：你后来见过马国强吗？<br>答：见过。去年在人才市场，他在招工，穿得很体面，胸前别着集团的徽章。他没认出我，我也没敢上前。他跟人说，3 号楼是他干过最漂亮的活。我转身就走了，走到天桥底下，吐了。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">笔录末页批注：“四份笔录都指向同一个人。第 4 页缺失，缺的是签字页。”</p>
        <p style="margin-top:12px">${L('/archive/case-detail', '← 返回笔录节选')}　${L('/archive/case-closed', '结案卷宗')}　${L('/archive/report-full', '事故报告全文')}</p>
      </div></div>
    </div>
  </div>`
};

PAGES['/archive/ledger-b09'] = {
  site: 'archive', title: '接警登记簿 - 市城建档案馆',
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">接警登记簿<small>B-09 · 2006—2009</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-ledger">
        <div class="stamp">摘录</div>
        <h2>南桥派出所 · 接警登记簿（摘录）</h2>
        <div class="doc-no">南桥站系列 · 手写转录</div>
        <table class="project-table" style="margin-top:8px">
          <tr><th>时间</th><th>报警人</th><th>内容</th><th>处置</th></tr>
          <tr><td>2006-03-12 07:20</td><td>工地食堂</td><td>周小云未上班，宿舍物品未动</td><td>登记，通知家属</td></tr>
          <tr><td>2007-08-03 06:40</td><td>工地清洁组</td><td>李红未打卡，雨鞋不见</td><td>登记，建议自行寻找</td></tr>
          <tr><td>2008-12-20 08:10</td><td>公交调度室</td><td>拾到公交卡，卡号 0311</td><td>失物登记</td></tr>
          <tr><td>2008-12-20 21:30</td><td>赵敏</td><td>三名女工失踪，要求并案复核</td><td>登记申诉，待书面答复</td></tr>
          <tr><td>2009-11-07 23:59</td><td>林秋（晚报）</td><td>称在印刷间，有人敲门</td><td>未出警</td></tr>
        </table>
        <p style="margin-top:10px;color:#a6492e">最后一条记录后面，补了一行小字：“报警人电话无人接听。次日网站讣告称系自杀。”</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">登记簿 2006 年至 2008 年的三起失踪，处置栏均只有四个字：离家出走。</p>
        <p style="margin-top:12px">${L('/archive', '← 返回检索')}　${L('/archive/missing', '失踪人口卷宗')}　${L('/archive/case-closed', '结案报告')}　${L('/portal/obituaries', '讣告栏')}</p>
      </div></div>
    </div>
  </div>`
};

HIDDEN['/company/pour-log'] = {
  site: 'company', title: '3 号楼浇筑记录（原始） - 南桥建设集团',
  requires: ['victim_name', 'date_real'],
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">混凝土浇筑记录<small>ORIGINAL LOG · 2005-03-11</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/projects/3', '工程日志')}　${L('/company/projects', '项目大事记')}</div></div>
      <div class="company-body">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:8px">3 号楼地基混凝土浇筑原始记录（手写转录）</h2>
        <table class="project-table">
          <tr><th>时间</th><th>工序</th><th>车次</th><th>备注</th></tr>
          <tr><td>19:40</td><td>开盘</td><td>C-031</td><td>坍落度 180，正常</td></tr>
          <tr><td>21:05</td><td>连续浇筑</td><td>C-032</td><td>东侧通道堆料，未清</td></tr>
          <tr><td>22:40</td><td>泵车异响</td><td>—</td><td>停机。坑底有喊声。</td></tr>
          <tr><td>23:10</td><td>重启</td><td>C-033</td><td>马工要求加大泵压</td></tr>
          <tr><td>01:30</td><td>补浇</td><td>C-034</td><td>东南角加厚 40 公分</td></tr>
          <tr><td>03:20</td><td>收面</td><td>—</td><td>无异常（后补）</td></tr>
        </table>
        <p style="margin-top:10px;font-size:var(--fs-sm);line-height:1.9;color:#284a5e">记录人：马国强。${I('pour_log', '22:40 停机，23:10 重启')}。旁注：“22:40 停机原因：设备故障。”四个字“坑底有喊声”被划掉，划痕很深，纸背能摸到凹痕。</p>
        <p style="font-size:var(--fs-sm);color:#5e6e7a">备注：本页为 2009 年 10 月集团办公室“整理档案”时转录，原件未提供。</p>
        <p style="margin-top:12px">${L('/company', '← 返回首页')}　${L('/company/safety', '消防整改回执')}　${L('/archive/report-full', '事故报告全文')}　${L('/archive/personnel', '人员登记 B-10')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/bus/lost-ledger'] = {
  site: 'bus', title: '失物登记簿 - 南桥公交',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">失物登记簿<small>LOST PROPERTY · 2005—2009</small></div><div class="scene-note" style="color:#c9dfd2">南桥站调度室</div></div>
      <div class="bus-body">
        <table class="bus-table">
          <tr><th>日期</th><th>物品</th><th>拾获地点</th><th>认领</th></tr>
          <tr><td>2005-03-12</td><td>黑色胶鞋（42 码）</td><td>3 号楼基坑边</td><td>无人</td></tr>
          <tr><td>2006-03-12</td><td>红雨伞（伞柄 L.Q.）</td><td>南桥站候车亭</td><td>无人</td></tr>
          <tr><td>2007-08-03</td><td>黑色雨鞋（37 码）</td><td>17 路末班车</td><td>无人</td></tr>
          <tr><td>2008-12-20</td><td>公交卡（0311）</td><td>17 路末班车</td><td>无人</td></tr>
          <tr><td>2009-03-12</td><td>红雨伞（伞柄 L.Q.）</td><td>南桥站候车亭</td><td>无人</td></tr>
          <tr><td>2009-11-07</td><td>红雨伞（伞柄 L.Q.）</td><td>印刷间门口</td><td>无人</td></tr>
        </table>
        <div class="bus-note">值班员备注：红雨伞每年三月出现一次，伞骨完好，伞面是干的。2009 年 11 月这一次，是夜里十一点五十九分拾到的，放在印刷间门口，靠着墙。</div>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#5a4036">登记簿最后一页，有人用铅笔写：“她每年都来还伞。还完就走。”</p>
        <p style="margin-top:12px">${L('/bus', '← 返回时刻表')}　${L('/bus/lost', '失物招领')}　${L('/bus/dispatch', '调度室日志')}　${L('/portal/classifieds', '本报分类广告')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/portal/news/4'] = {
  site: 'portal', title: '停刊首日：报社门口',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">停刊首日<small>2009-11-08 · 本报记者</small></div><div class="portal-date">第 1 版<br>（未印出）</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.58);border:1px solid #c9bda8;padding:24px 28px">
      <div class="headline" style="font-size:var(--fs-h2)">报社门口</div>
      <div class="scene-note" style="margin:6px 0 14px">未刊稿 · 2009-11-08 09:00</div>
      <p style="font-size:var(--fs-body);line-height:2;text-align:justify">早上八点，南桥路 1 号的卷帘门只开了一半。门口聚了十几个人，大多是来退订的读者。有人问，最后一版还印不印。门卫说，不印了。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">印刷间的老周坐在台阶上抽烟。他说，昨晚机器预热过，纸也上了，后来停了。“停的时候，版还在机器上。上面有林编辑的名字。”</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">九点半，郑维从侧门出来，被记者拦住。他说，林秋同志长期抑郁，报社对此深表痛心；最后一版因“技术原因”不再印刷；南桥花园的报道“没有停，只是暂缓”。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">十点，一个穿灰外套的女人来到门口。她没有说话，把一封信塞进门缝，转身走了。信封上写着“林秋编辑收”。门卫说，她每年都来，今年来得最早。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">十一点，卷帘门彻底拉下。门口的阅报栏里，还贴着 11 月 6 日的头版。风把报纸吹起来一角，露出下面 2005 年 3 月 12 日的旧刊。</p>
      <p style="font-size:var(--fs-sm);color:#6f6557;margin-top:14px">（本文未刊发。电脑里只剩标题和前三段，后两段是手写补的。）</p>
      <p style="margin-top:12px">${L('/portal', '← 返回头版')}　${L('/portal/notice', '停刊公告')}　${L('/portal/letters/zhaomin', '赵敏来信')}　${L('/portal/obituaries', '讣告栏')}</p>
    </div>
  </div>`
};

PAGES['/forum/thread/6'] = {
  site: 'forum', title: '“消防演习”到底有没有 - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">“消防演习”到底有没有<small>拆迁交流 · 第 1 页</small></div><div class="forum-user">${L('/forum/board/demolition', '返回版面')}</div></div>
    <div style="max-width:var(--article-max);margin:12px auto 0">
      <div class="thread-post"><div class="post-head"><span>楼主：夜班工人</span><span>2009-11-06 20:15</span></div><div class="post-body">
        集团声明说 2005 年 3 月 11 日晚上搞消防演习。我那天在工地，没看见消防车，也没听见警报。演习演到坑里去了？
        <div class="sig">夜班工人 · 17 路常客</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>1 楼：匿名</span><span>2009-11-06 20:40</span></div><div class="post-body">
        集团官网 2005 年的新闻还在，标题是《南桥花园项目开展夜间消防演练》。配图是一群穿工装的人站在空地上，没有消防员。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>2 楼：老南桥</span><span>2009-11-06 21:02</span></div><div class="post-body">
        那张配图我见过。背景是 3 号楼基坑，时间是白天。新闻里写“夜间”，照片是白天拍的。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>3 楼：匿名</span><span>2009-11-06 21:30</span></div><div class="post-body" style="background:#eef2e9">
        你们不要揪着一个词。演习也好，施工也好，都是过去的事了。人都不在了，说这些有什么用。
        <div class="sig">（此楼 IP 与集团办公室相同）</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>4 楼：linqiu</span><span>2009-11-07 23:53</span></div><div class="post-body">
        请问 1 楼，官网那条新闻的截图还在吗？如果还在，请发我。谢谢。
      </div></div>
      <p style="margin-top:12px;font-size:var(--fs-xs);color:#6f6557">相关：${I('fake_fire', '集团声明')}　${L('/forum/thread/5', '3 月 11 日那晚')}</p>
      <p style="margin-top:12px;font-size:var(--fs-xs)">${L('/forum', '← 返回论坛首页')}　${L('/company/statement', '集团声明')}　${L('/forum/thread/5', '3 月 11 日那晚')}</p>
    </div>
  </div>`
};

PAGES['/blog/post/march'] = {
  site: 'blog', title: '三月十二 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">三月十二<small>2009-03-12 · 夜班 · 阅读 12</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/post/mother', '母亲的信')}</div></div>
      <div class="blog-main"><div class="blog-post" style="min-height:480px">
        <p>每年三月十二，我都会去南桥站。不是采访，也不带相机。就站在候车亭下面，等末班车。</p>
        <p>第一年，站台上还有一个女人。她穿灰外套，手里拿着一张照片，问我认不认识赵国强。我说不认识。她点点头，没有再说话。</p>
        <p>第三年，她还在。我给她买了一瓶热水。她说，她哥答应回来，就一定会回来。我说，也许他换了车。她说，不会，他认路。</p>
        <p>第四年，我带着伞去，那天下雾，我把伞撑开，站在站台边上，末班车没有停。我低头看伞柄，上面刻着 L.Q.，是我自己刻的，我不知道为什么要刻。</p>
        <p>今年是第五年，她没来。我在站台等到天亮。回去的路上，看见 17 号楼的墙上贴着一张寻人启事，被雨打湿了，只剩下“赵国强”三个字。</p>
        <p>我把伞留在候车亭。第二天，伞不见了。再下一年的三月十二，它又出现在原地，伞面是干的。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm);margin-top:14px">（草稿未发布。文末有一行划掉的字：“也许不是她在等，是我在等。”）</p>
        <div class="more">${L('/blog', '← 返回首页')}　${L('/blog/post/notebook', '采访笔记')}　${L('/portal/news/3', '三个雾夜')}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>相关</h3>${L('/bus/lost-ledger', '南桥站失物登记簿')}${L('/forum/thread/4', '有人认识赵敏吗')}</div></aside>
    </div>
  </div>`
};

PAGES['/portal/obituaries/linqiu'] = {
  site: 'portal', title: '林秋同志生平 - 沅川晚报',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">讣告<small>2009-11-08 · 网站发布稿</small></div><div class="portal-date">网站资料库<br>停刊后更新</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:24px 28px">
      <div style="border:1px solid #2b2a26;padding:18px">
        <div style="text-align:center;font-size:var(--fs-h2);font-weight:900;letter-spacing:.12em">林秋同志生平</div>
        <div style="text-align:center;font-family:var(--mono);font-size:var(--fs-xs);color:#6f6557;margin:6px 0 14px">2009-11-08 · 本报网站发布</div>
        <p style="font-size:var(--fs-body);line-height:2;text-align:justify">林秋同志，女，32 岁，沅川市人。2004 年进入《沅川晚报》工作，任夜班编辑。她工作认真，业务扎实，长期承担夜间版面编排，多次获评报社先进个人。</p>
        <p style="font-size:var(--fs-body);line-height:2;text-align:justify">林秋同志性格内向，近年因工作压力较大，患有${I('fake_depression', '抑郁症')}。2009 年 11 月 7 日晚，林秋同志在报社印刷间因病情发作，不幸去世。报社对此深表痛心。</p>
        <p style="font-size:var(--fs-body);line-height:2;text-align:justify">林秋同志生前未有子女。家属代表：郑维（单位同事）。丧事从简。</p>
        <p style="font-size:var(--fs-sm);color:#6f6557">（本报对林秋同志的离去深表哀悼。关于网络上的不实猜测，本报保留追究法律责任的权利。）</p>
      </div>
      <div style="border:1px solid #c9bda8;padding:12px 14px;margin-top:14px;font-size:var(--fs-sm);line-height:1.9;background:#fbefd9">
        <b>网站更正（11 月 9 日）</b>：后台将 11 月 8 日发布稿中的“因病情发作”改为“因长期抑郁自杀”。该更正无医疗证明或家属署名。
      </div>
      <p style="margin-top:14px">${L('/portal/obituaries', '← 返回讣告栏')}　${L('/portal/corrections', '更正与致歉')}　${L('/blog/post/lastword', '如果明天没有报纸')}</p>
    </div>
  </div>`
};

HIDDEN['/archive/dossier-2005'] = {
  site: 'archive', title: '2005 年 3 月档案汇编 - 市城建档案馆',
  requires: ['date_real'],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">2005 年 3 月档案汇编<small>DOSSIER · A-17 / B-10</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-dossier">
        <div class="stamp">汇编</div>
        <h2>南桥花园一期 · 2005 年 3 月档案汇编</h2>
        <div class="doc-no">共 4 份 · 由市城建档案馆 2009 年 10 月整理</div>

        <p style="margin-top:12px"><b>一、3 号楼消防验收原始记录（2005-03-10）</b><br>验收项目：疏散通道、应急照明、灭火器配置、防火门。东侧通道实测宽度 0.9 米，低于规范 1.2 米；通道内堆放水泥袋 37 袋、钢筋 12 捆；应急照明 2 盏，1 盏损坏。结论：不合格，限期 3 月 12 日前整改。验收人签名：两名，其中一名字迹无法辨认。</p>

        <p style="margin-top:12px"><b>二、工地门卫登记（2005-03-11 至 03-12）</b><br>22:05　赵国强（钢筋工）入场，未登记出场。<br>23:40　泵车 C-033 入场。<br>03:20　泵车离场。<br>05:30　马国强驾车离场，同行货车一辆，车厢加盖帆布。<br>门卫备注：货车出场时，马工让不要登记车牌。</p>

        <p style="margin-top:12px"><b>三、混凝土送料单（节选）</b><br>C-031　18 方　19:40<br>C-032　18 方　21:05<br>C-033　18 方　23:10<br>C-034　24 方　01:30　备注：补方，东南角加厚<br>合计 78 方。设计用量 72 方。多出的 6 方，未注明用途。</p>

        <p style="margin-top:12px"><b>四、工资表说明（2005 年 3 月）</b><br>赵国强，工号 ${I('employee_id', '0311')}，钢筋工，出勤 9 天。3 月 11 日后未打卡，工资停发。家属签字栏空白。经办人：马国强。复核：空白。</p>

        <p style="margin-top:12px;font-size:var(--fs-sm);color:#7d7662">档案馆收档单：A-17 应收 6 页，实收 5 页，缺${I('page3', '第 3 页')}。收档人：郑维（晚报方面）。收档日期：2009-11-08。</p>
        <p style="margin-top:12px">${L('/archive', '← 返回检索')}　${L('/archive/report-full', '事故报告全文')}　${L('/archive/personnel', '人员登记 B-10')}　${L('/company/pour-log', '浇筑原始记录')}</p>
      </div></div>
    </div>
  </div>`
};

PAGES['/portal/aftermath'] = {
  site: 'portal', title: '停刊之后（2009—2026）',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">停刊之后<small>AFTERMATH · 2009—2026</small></div><div class="portal-date">站点恢复说明<br>整理者：域名持有人</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.58);border:1px solid #c9bda8;padding:24px 28px;font-size:var(--fs-body);line-height:2">
      <p><b>2009-11-09</b>　晚报网站最后一次更新。首页停在 11 月 7 日，访问量停在 000003。此后三个月，只有零星访问，IP 多来自南桥站附近的网吧。</p>
      <p style="margin-top:8px"><b>2010-04</b>　报社资产拍卖。印刷机被外地买家拆走，铅字盘按斤卖掉。老三楼改成了宾馆。门口的阅报栏拆了，只剩下四个膨胀螺丝。</p>
      <p style="margin-top:8px"><b>2012-08</b>　域名到期，被一家 SEO 公司抢注，挂满广告。旧网页的备份被丢在一台二手服务器里，管理员不知道它还在。</p>
      <p style="margin-top:8px"><b>2016-01</b>　一个自称“夜班”的用户，把林秋博客的备份转到论坛，附言：“她让我留着。”帖子三天后被删。</p>
      <p style="margin-top:8px"><b>2019-11</b>　沅川论坛关闭。公告只有一句：“本站停止服务。”数据没有迁移。赵敏的账号最后一次登录，是关闭前一天的 23:47。</p>
      <p style="margin-top:8px"><b>2026-11</b>　你买下这个域名。服务商说，附赠一份 2009 年的网站备份，“反正也没人要了”。你把它恢复上线。首页自动跳到了最后一版。</p>
      <p style="margin-top:8px"><b>2026-11-07 23:59</b>　后台显示：本版待签。值班编辑一栏为空。</p>
      <p style="margin-top:8px"><b>2026-11-08 00:03</b>　后台留有一条未执行的自动任务：“签版后刷新访问量”。是否执行，取决于待签清样的处理结果。</p>
      <p style="font-size:var(--fs-sm);color:#6f6557;margin-top:14px">（备份文件共 1.7 GB，其中网页 1,306 个、图片 214 张。没有一张的时间晚于 2009 年 11 月 7 日 23:59。）</p>
      <p style="font-size:var(--fs-sm);color:#6f6557">（本页由域名持有人整理，不属于 2009 年原始备份。）</p>
      <p style="margin-top:12px">${L('/portal', '← 返回头版')}　${L('/portal/about', '关于本报')}　${L('/portal/notice', '停刊公告')}　${L('/admin', 'CMS 登录')}</p>
    </div>
  </div>`
};

HIDDEN['/company/internal-memo'] = {
  site: 'company', title: '内部备忘录汇编 - 南桥建设集团',
  requires: ['page3'],
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">内部备忘录<small>MEMO · 2005—2009</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/statement', '集团声明')}　${L('/company/news', '集团新闻')}</div></div>
      <div class="company-body">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:8px">内部备忘录汇编（4 份）</h2>
        <p><b>备忘一　2005-03-12</b><br>关于 3 号楼“人员坠落”一事，统一口径为“该人员擅自离岗，去向不明”。对家属可一次性补助两万元，须签“与集团无关”承诺书。现场监控硬盘已交办公室保管。<span style="color:#5e6e7a">签发：马国强</span></p>
        <p style="margin-top:10px"><b>备忘二　2009-03-13（补录）</b><br>食堂周小云（2006 年离职）、清洁李红（2007 年离职）、调度陈静（2008 年离职）的工牌，均补录为 2009-03-13 集中注销，理由统一填“系统升级”。不得把三人的原离职日期改写成同一天。对外询问转办公室。<span style="color:#5e6e7a">签发：集团办公室</span></p>
        <p style="margin-top:10px"><b>备忘三　2008-12-22</b><br>南桥站系列失踪案已结案，结论“离家出走”。感谢晚报郑总在报道口径上的支持。明年广告投放按原计划执行。<span style="color:#5e6e7a">签发：马国栋</span></p>
        <p style="margin-top:10px"><b>备忘四　2009-11-06</b><br>晚报林秋近期多次到集团及档案馆查阅旧档，已取得 A-17 复印件。建议：一、由郑总安排其“休息”；二、官网消防演习新闻保留，作为统一说法；三、如对方继续追问，法务介入。<span style="color:#5e6e7a">签发：集团办公室</span></p>
        <p style="font-size:var(--fs-sm);color:#5e6e7a;margin-top:12px">（本汇编由 2010 年集团资产清算时流出，未列入正式档案。第 5 份备忘录缺失。）</p>
        <p style="margin-top:12px">${L('/company', '← 返回首页')}　${L('/company/statement', '集团声明')}　${L('/company/safety', '消防整改回执')}　${L('/portal/meeting', '编前会记录')}</p>
      </div>
    </div>
  </div>`
};

HIDDEN['/portal/feature/17/2'] = {
  site: 'portal', title: '未刊稿：十七号楼的裂缝（下）',
  requires: ['page3'],
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">未刊稿 · 续<small>FEATURE · 第 2 页</small></div><div class="portal-date">林秋<br>2009-11-06</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.58);border:1px solid #c9bda8;padding:24px 28px">
      <div class="headline" style="font-size:var(--fs-h2)">十七号楼的裂缝（下）</div>
      <div class="scene-note" style="margin:6px 0 14px">本报记者 林秋</div>
      <p style="font-size:var(--fs-body);line-height:2;text-align:justify">从 17 号楼出来，我去了南桥站。二十三时四十分，末班车进站，停了两分钟，没有开门。司机隔着玻璃看了我一眼，摇了摇头。我明白他的意思：没有人下车。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">站台上有一个穿灰外套的女人，她背对着我，手里拿着一把红伞。我走过去，问她是不是在等人，她说，等一个说好回来的人；我问，等多久了，她说，四年。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">我告诉她，我是晚报的记者，正在查 2005 年 3 月 11 日的事。她回过头。雾很大，我看不清她的脸，只看见她风衣的扣子，和我那件一样，少了最下面一颗。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">她说，你别查了。我说，为什么？她说，查到最后，你会发现自己也站在站台上。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">我回到报社，把这段写进稿子，郑主任看了，说，删掉。我说，这是采访，他说，这不是采访，这是你做梦。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">我把删掉的部分另存了一份。如果有一天，有人看到这篇未刊稿，请替我确认一件事：2005 年 3 月 11 日晚上，站在南桥站等末班车的那个女人，是不是也撑着一把刻了 L.Q. 的红伞。</p>
      <p style="font-size:var(--fs-sm);color:#6f6557;margin-top:14px">（本页未刊。编辑批注：“下半部分涉及记者本人，不宜发表。”）</p>
      <p style="margin-top:12px">${L('/portal/feature/17', '← 返回上半部分')}　${L('/portal/news/3', '三个雾夜')}　${L('/portal/letters/zhaomin', '赵敏来信')}　${L('/portal', '返回头版')}</p>
    </div>
  </div>`
};

PAGES['/archive/audio-transcript'] = {
  site: 'archive', title: '录音整理：印刷间（2009-11-07）',
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">录音整理<small>AUDIO · 2009-11-07 23:12</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-audio">
        <div class="stamp">未归档</div>
        <h2>印刷间录音整理（节选）</h2>
        <div class="doc-no">来源：印刷间旧电脑硬盘 · 时长 47 分钟 · 整理：匿名</div>
        <p style="margin-top:10px"><b>23:12　郑维：</b>稿子我看了。原稿不能发。你签删改版，明天你还是编辑。</p>
        <p><b>林秋：</b>第 3 页呢？</p>
        <p><b>郑维：</b>在我这儿。你复印的那张，复印件不算证据。</p>
        <p><b>林秋：</b>那什么算。人埋在地基里，算不算。</p>
        <p><b>郑维：</b>（停顿）小林，你妈那边，社里会照顾。</p>
        <p><b>林秋：</b>你在威胁我。</p>
        <p><b>郑维：</b>我在帮你。</p>
        <p style="margin-top:8px"><b>23:40　（脚步声，门响）</b></p>
        <p><b>林秋：</b>谁？</p>
        <p><b>郑维：</b>老周吧。我先走。你把版排完，别签。</p>
        <p style="margin-top:8px"><b>23:52　（门关。机器空转声。）</b></p>
        <p><b>23:57　（敲门声，三下。）</b></p>
        <p><b>林秋（轻声）：</b>谁在外面。</p>
        <p><b>23:59　（录音中断。）</b></p>
        <p style="font-size:var(--fs-sm);color:#7d7662;margin-top:10px">整理说明：录音最后一段有轻微的水声，像雨落在铁皮上。当晚天气：晴。</p>
        <p style="margin-top:12px">${L('/archive', '← 返回检索')}　${L('/admin', 'CMS 登录')}　${L('/portal/meeting', '编前会记录')}　${L('/blog/post/lastword', '如果明天没有报纸')}</p>
      </div></div>
    </div>
  </div>`
};

PAGES['/company/gallery/2005'] = {
  site: 'company', title: '2005 年相册 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">2005 年相册<small>ALBUM · 3 号楼</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/gallery', '员工风采')}　${L('/company/projects/3', '工程日志')}</div></div>
      <div class="company-body">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:6px">2005 年 3 月 · 3 号楼归档相册</h2>
        <div class="gallery-grid">
          <div class="gallery-item"><img src="assets/construction_site.jpg" alt="雾夜中落锁的施工通道"><div class="cap">3 号楼基坑通道资料照 · 2005 年 3 月（归档标注）</div></div>
          <div class="gallery-item"><img src="assets/red_umbrella_platform.jpg" alt="候车亭旁的一把红伞"><div class="cap">2006-03-12 失物登记附片 · 后补入册</div></div>
        </div>
        <p style="margin-top:12px;font-size:var(--fs-body);line-height:2;color:#284a5e">第一张为集团移交的施工现场资料照，画面显示落锁通道，不能单凭照片判断门内情况。原件背面另记：“3 月 10 日夜班，应到 11 人。”</p>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">第二张是 2006 年失物登记附片，后来补入 2005 年相册。画面中只能确认红伞，伞柄刻字无法辨认；文字背注记为“L.Q.”，并附失物编号 LF-2006-0312。</p>
        <button class="btn-old" data-action="compare">查看红伞背注与归档关系</button>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#5e6e7a">背注同时注明：同册附 2005 年 3 月工资表，供核对夜班人员。工资表可独立调阅，不以红伞照片作为访问凭证。</p>
        <p style="margin-top:12px">${L('/company', '← 返回首页')}　${L('/company/gallery', '返回相册')}　${L('/company/staff', '工资表')}　${L('/archive/personnel', '人员登记')}</p>
      </div>
    </div>
  </div>`
};

HIDDEN['/portal/letters/teacher'] = {
  site: 'portal', title: '读者来信：代笔的老师',
  requires: ['victim_name'],
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">读者来信<small>LETTER · 2009-11-10</small></div><div class="portal-date">寄件人：南桥小学 代课老师<br>收件人：沅川晚报</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:#fdfaf1;border:1px solid #c9bda8;padding:26px 30px;font-size:var(--fs-body);line-height:2.1">
      <p>编辑同志：</p>
      <p>我是南桥小学的代课老师。林秋的母亲不识字，这些年给她女儿的信，都是我代笔的。11 月 9 日，村里人从镇上打印店拉回一张网页，说上面有林秋的名字。她拿来给我看，问我，这是不是秋儿。</p>
      <p>我不知道怎么回答。网站上写，林秋同志因长期抑郁自杀。可是上个月她寄钱回来，还托人带话，说排完这一版就回家。她母亲把这句话记在心里，每天傍晚坐在村口，看班车来没来。</p>
      <p>她母亲不识字，可她把女儿寄回来的每一张汇款单都压在箱底，拿出来给我看，说这一张是中秋寄的，这一张是冬至。她说秋儿从小写字好看，在村小念书时，老师把她的作文贴在墙上。后来秋儿去了城里，信就少了，改成打电话。她母亲接电话时，总说家里都好，你别操心，说完就哭，怕女儿听见，捂着嘴。</p>
      <p>她让我替她写一封信。她说一句，我写一句。她说：“秋儿，家里的地还在。你要是不开心，就回来。妈不识字，你别骗妈。”</p>
      <p>写到这里，她哭了。我劝她，也许报纸写错了。她说，这上面怎么会写错。</p>
      <p>编辑同志，我不懂你们城里的事。我只想问一句：林秋最后排的那一版，能不能念给她母亲听。她不识字，但她听得懂。哪怕只念名字，也好。</p>
      <p>她说，秋儿最后排的那一版，她在电视上见过一眼，黑底白字，她看不懂，可她认得女儿的名字。她让我把那一页的字一个一个念给她听，说念完了，她就去村口等，等秋儿坐末班车回来。她不知道，末班车早就不载她女儿了。</p>
      <p>我把这封信念给她母亲听，念到“你别骗妈”的时候，她打断我，说，秋儿不会骗我，是你们骗了秋儿。说完她就平静了，把汇款单一张张抚平、收好，放进棉袄最里面的兜。她说，明天她还要去村口等。她说，末班车到站也不开门，可万一呢，万一秋儿这回坐的是早班车。我没敢接话。我知道，早班车也不会有她了。</p>
      <p style="text-align:right">南桥小学 代课老师　2009 年 11 月 10 日</p>
      <p style="font-size:var(--fs-sm);color:#6f6557">（来信未刊。编辑部签收栏空白。信纸背面有一行铅笔字：“已转郑总。”）</p>
      <p style="margin-top:12px">${L('/portal/letters', '← 返回读者来信')}　${L('/blog/post/mother', '母亲的信')}　${L('/portal/obituaries/linqiu', '网站发布稿')}　${L('/portal', '返回头版')}</p>
    </div>
  </div>`
};

PAGES['/forum/thread/7'] = {
  site: 'forum', title: '17 号楼住户联名信 - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">17 号楼住户联名信<small>拆迁交流 · 置顶</small></div><div class="forum-user">${L('/forum/board/demolition', '返回版面')}</div></div>
    <div style="max-width:var(--article-max);margin:12px auto 0">
      <div class="thread-post"><div class="post-head"><span>楼主：桥头阿强</span><span>2009-11-06 19:20</span></div><div class="post-body">
        17 号楼 23 户联名，要求集团对墙体开裂、夜间水声做出书面说明，并请第三方检测。签字名单附后。明天上午送到集团前台，愿意一起去的回帖。
        <div class="sig">桥头阿强 · 2 单元 302</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>1 楼：老住户</span><span>2009-11-06 19:41</span></div><div class="post-body">
        我签。我家裂缝能塞进手指了。物业来看过，说是正常沉降。什么叫正常。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>2 楼：匿名</span><span>2009-11-06 20:05</span></div><div class="post-body" style="background:#eef2e9">
        劝你们别签。集团法务说了，联名信算“聚众”。签了字，以后拆迁补偿末位排。
        <div class="sig">（此楼 IP 与集团办公室相同）</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>3 楼：夜班</span><span>2009-11-06 23:59</span></div><div class="post-body" style="color:#6f6557">别签。签了也没用。</div></div>
      <div class="thread-post"><div class="post-head"><span>4 楼：linqiu</span><span>2009-11-07 23:54</span></div><div class="post-body">
        我是晚报编辑。如果你们愿意，我可以帮忙联系检测机构。联名信先留着，不要撕。请把签字页拍照存档。
      </div></div>
      <p style="margin-top:12px;font-size:var(--fs-xs);color:#6f6557">（联名信最终未送出。11 月 8 日，17 号楼贴出通知：进入“签约扫尾阶段”。）</p>
      <p style="margin-top:12px;font-size:var(--fs-xs)">${L('/forum', '← 返回论坛首页')}　${L('/forum/thread/3', '墙里有水声')}　${L('/portal/feature/17', '未刊稿：十七号楼的裂缝')}　${L('/portal/news/2', '入户测量')}</p>
    </div>
  </div>`
};

PAGES['/bus/notice-2005'] = {
  site: 'bus', title: '2005-03-11 停运通知 - 南桥公交',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">停运通知<small>NOTICE · 2005-03-11</small></div><div class="scene-note" style="color:#c9dfd2">17 路车队</div></div>
      <div class="bus-body">
        <div style="border:1px solid #a9bfb2;background:rgba(255,255,255,.72);padding:18px;font-size:var(--fs-body);line-height:2">
          <div style="text-align:center;font-size:var(--fs-h3);font-weight:700;letter-spacing:.1em">通　知</div>
          <p style="margin-top:12px">因雾大，能见度不足二十米，17 路末班车（23:40）今日停运。南桥站候车乘客请改乘明日首班车。给您带来不便，敬请谅解。</p>
          <p style="text-align:right;margin-top:10px">沅川公交公司 17 路车队<br>2005 年 3 月 11 日</p>
        </div>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#3f5a4c">手写补充（值班员）：站台有一位女乘客不肯走，已劝离。她说明天还来。</p>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#5a4036">通知原件用图钉钉在站牌上，图钉孔比正常位置低了两厘米。站牌背面有一道划痕，像伞尖。</p>
        <p style="margin-top:12px">${L('/bus', '← 返回时刻表')}　${L('/bus/dispatch', '调度室日志')}　${L('/weather?t=2340', '23:40 雾警记录')}　${L('/portal/archive', '2005 年旧刊')}</p>
      </div>
    </div>
  </div>`
};

HIDDEN['/portal/letters/worker'] = {
  site: 'portal', title: '读者来信：一个夜班工人',
  requires: ['thread_real'],
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">读者来信<small>ANONYMOUS · 2009-11-06</small></div><div class="portal-date">无寄件人地址<br>邮戳：南桥支局</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:#fdfaf1;border:1px solid #c9bda8;padding:26px 30px;font-size:var(--fs-body);line-height:2.1">
      <p>编辑同志：</p>
      <p>我在 3 号楼干过夜班，2005 年 3 月 11 日晚上在泵车后面。坑底有人喊，马工让我们把机器声音开大，我开了，后来混凝土盖上去，声音就没了。</p>
      <p>那天的雾很大，塔吊灯照下去，只看见一片白。坑底的声音先是闷的，像隔着水，后来就尖了，喊的什么我听不清，只听见“拉我一把”四个字，一遍一遍。马工站在泵车边上，背对着坑，他说把声音开大，别让外头听见。我们就把油门踩到底，混凝土的轰鸣盖过了一切，也盖住了那四个字。</p>
      <p>第二天早上，马工给我们每人发了二百块，让我们回家休息三天。我拿着钱去南桥站坐车，站台上有个女人，撑一把红伞，她问我，看见她哥没有，我说没有，她说了声谢谢，还站在那儿。</p>
      <p>这四年我换了好几个工地。每到三月，我就睡不着。报纸上写她们是离家出走，我知道不是！可我不敢说。我还有一个女儿，在上小学。</p>
      <p>那二百块钱我没敢花，压在箱底，跟那枚公交票根放一起。票根上的油印已经糊了，日期还看得见，2005 年 3 月 12 日。那天本是他该发工资的日子。后来我才知道，第二年三月，又有人没再回来。</p>
      <p>上个月，我在新工地看见晚报的记者来采访，是个女的，姓林。她问我 2005 年的事，我说不知道。她走的时候，回头看了我一眼。那个眼神，跟站台上的女人一样。</p>
      <p>我每年三月都做同一个梦：我站在坑边，手里攥着一根绳子往下放，可绳子没有底。坑里有人在喊，声音越来越远。我醒来，枕头是湿的，窗外天还没亮。我老婆问我怎么了，我说做噩梦了。她不知道是什么梦，我也不敢说。</p>
      <p>前天我把那二百块钱拿出来，去了一趟南桥站。我把钱放在雨棚下，压了一块石头，石头是从工地边上捡的，还带着水泥灰。我不知道该给谁，就当是给他，也给她们。风很大，钱没有被吹走。我站了一会儿，站台上没有人，只有那把红伞，伞面往我这边歪了一下，像有人在点头。我赶紧走了，怕待久了，就不想走了。</p>
      <p>如果你们要登，请不要写我的名字。如果可以，请替我跟那个说谢谢的女人说一声，对不起！</p>
      <p>编辑同志，如果你看到这封信，请到南桥站的雨棚下看看。如果那二百块钱还在，就替我捐给那些还在等的人；如果不在了，也没关系，说明有人比我更需要它。我没读过几年书，写不好，可这些话我憋了四年，再不说，我怕我也会变成站台上的一把伞。</p>
      <p style="text-align:right">一个夜班工人　2009 年 11 月 6 日</p>
      <p style="font-size:var(--fs-sm);color:#6f6557">（来信未刊。编辑批注：“已转林秋。信封里附了一枚 2005 年的公交票根。”）</p>
      <p style="margin-top:12px">${L('/portal/letters', '← 返回读者来信')}　${L('/portal/letters/zhaomin', '赵敏来信')}　${L('/archive/report-full', '事故报告全文')}　${L('/portal', '返回头版')}</p>
    </div>
  </div>`
};

PAGES['/company/delivery'] = {
  site: 'company', title: '南桥花园一期交付公告 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">交付公告<small>DELIVERY · 2009-11-08</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/projects', '项目展示')}　${L('/company/news', '集团新闻')}</div></div>
      <div class="company-body">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:8px">南桥花园一期交付公告</h2>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">南桥花园一期 1—6 号楼已具备交付条件，请各位业主于 2009 年 12 月 31 日前，携带身份证、购房合同到售楼处办理交付手续。逾期未办理的，物业费自 2010 年 1 月 1 日起计算。</p>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">17 号商住楼为“代管过渡”房屋，不在本次交付范围。该楼住户的安置资格正在审核，审核结果另行通知。如对入户测量结果有异议，请于 11 月 30 日前到集团登记，逾期视为同意。</p>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">根据规划，南桥花园一期不含 3 号楼地下二层。该层为设备层，已封闭，任何人员不得进入。</p>
        <div style="border:1px solid #b8c6cf;background:#eef4f7;padding:10px 12px;margin-top:12px;font-size:var(--fs-xs);line-height:1.9;color:#5d7280">
          本公告最终解释权归南桥建设集团所有。<br>
          咨询电话：8823-1107　·　监督电话：8823-1108
        </div>
        <p style="font-size:var(--fs-sm);color:#5e6e7a;margin-top:12px">（公告贴出当晚，17 号楼楼道里的通知被人撕掉一角，缺的是“逾期视为同意”五个字。）</p>
        <p style="margin-top:12px">${L('/company', '← 返回首页')}　${L('/company/brochure', '项目宣传册')}　${L('/portal/feature/17', '未刊稿：十七号楼的裂缝')}</p>
      </div>
    </div>
  </div>`
};

HIDDEN['/archive/evidence-list'] = {
  site: 'archive', title: '物证清单 - 市城建档案馆',
  requires: ['page3'],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">物证清单<small>EVIDENCE · 2005—2009</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-evidence">
        <div class="stamp">未编目</div>
        <h2>南桥站系列案 · 物证清单</h2>
        <div class="doc-no">整理人：匿名　整理时间：2009-11-08</div>
        <p><b>物证一　${I('red_umbrella', '红雨伞')}</b><br>红色，八骨。文字背注称伞柄刻有 L.Q.，现有照片无法辨认刻字。2006、2009 年两次出现在南桥站候车亭。未提取指纹。</p>
        <p><b>物证二　黑色雨鞋</b><br>37 码，鞋底有水泥。2007-08-03 在南桥站候车亭拾获。鞋内有一张 17 路车票，日期 2007-08-02。</p>
        <p><b>物证三　公交卡</b><br>卡号 0311，余额 4.1 元。2008-12-20 在 17 路末班车拾获。刷卡记录显示，最后一次使用是 2008-12-19 23:38，南桥站。</p>
        <p><b>物证四　保温桶</b><br>不锈钢，容量 1.5 升，内有红烧肉余温。2009-11-07 末班车回场时发现。桶底刻着一个“秋”字。</p>
        <p><b>物证五　${I('page3', '消防验收记录复印件')}</b><br>A-17 第 3 页，复印于 2009-10-26。边缘有林秋的批注：“通道 0.9 米，人出不来。”</p>
        <p><b>物证六　录音带</b><br>印刷间旧电脑硬盘内音频，2009-11-07 23:12—23:59。最后三秒有敲门声。</p>
        <p><b>物证七　2005 年 3 月工资表</b><br>赵国强，工号 0311，出勤 9 天。家属签字栏空白。</p>
        <p><b>物证八　旧刊残页</b><br>2005-03-12 第 2 版，寻人启事一栏被撕去，残留“赵”字的一半。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662;margin-top:10px">清单末页写着：“以上物证，均无正式编号。2009 年 11 月 8 日后，无人认领。”</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">清单第十项被划掉，只剩编号 E-10。没有人知道那是什么。八个物证袋里，七个封条完好，第三个是空的。</p>
        <p style="margin-top:12px">${L('/archive', '← 返回检索')}　${L('/archive/dossier-2005', '2005 年档案汇编')}　${L('/bus/lost-ledger', '失物登记簿')}　${L('/archive/audio-transcript', '录音整理')}</p>
      </div></div>
    </div>
  </div>`
};

HIDDEN['/archive/case-timeline'] = {
  site: 'archive', title: '案卷编年索引 - 市城建档案馆',
  requires: ['pattern'],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">案卷编年索引<small>TIMELINE · 1987—2026</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-timeline">
        <div class="stamp">整理</div>
        <h2>南桥相关案卷 · 编年索引</h2>
        <div class="doc-no">据公开报道与卷宗目录整理　不作责任认定</div>
        <p><b>1987</b>　《沅川晚报》创刊。</p>
        <p><b>1994</b>　南桥河填埋。现有公开材料未收录完整施工记录。</p>
        <p><b>1998</b>　南桥建设集团成立。</p>
        <p><b>2005-03-10</b>　A-17 所附消防验收记录形成，结论为不合格。</p>
        <p><b>2005-03-11 / 03-12</b>　A-17 事故卷形成；3 月 12 日旧刊刊登暂停施工消息与赵国强寻人启事。</p>
        <p><b>2005-03-13</b>　消防整改回执填写“已完成”，复查签字栏空白。</p>
        <p><b>2006—2008</b>　周小云、李红、陈静先后被报失踪，各案分别结案；2009 年合并为 B-09 保管。</p>
        <p><b>2009-10-26</b>　林秋调阅 A-17，登记复印一份。</p>
        <p><b>2009-11-07</b>　最后一版清样留存，未签印。</p>
        <p><b>2009-11-08 / 11-09</b>　晚报停刊；网站发布林秋讣告，次日后台修改死因说法。</p>
        <p><b>2026-11-07</b>　域名恢复，待签清样重新出现在后台。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662;margin-top:10px">整理说明：本索引只帮助定位材料，不补写三起失踪案的结果，也不代替司法机关认定任何人员责任。</p>
        <p style="margin-top:12px">${L('/archive', '← 返回检索')}　${L('/archive/dossier-2005', '2005 年档案汇编')}　${L('/archive/evidence-list', '物证清单')}　${L('/last-edition', '最后一版')}</p>
      </div></div>
    </div>
  </div>`
};

/* ================= 隐藏页 ================= */

HIDDEN['/archive/2005-03-11'] = {
  site: 'archive', title: '2005-03-11 事故调查报告',
  requires: ['date_real'],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">事故调查报告<small>案卷号 A-17 · 2005-03-11</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-report">
        <div class="stamp">已归档</div>
        <h2>南桥花园一期工地事故调查报告</h2>
        <div class="doc-no">2005 年 3 月 11 日 · 南桥花园一期 3 号楼</div>
        <p>2005 年 3 月 11 日 22 时 40 分，南桥花园一期 3 号楼地基施工现场发生一起人员坠落事故。死者：<span class="redacted ${s.flags.redacted ? 'revealed' : ''}" id="redact-name">赵国强</span>，男，34 岁，四川籍务工人员。</p>
        <p>事故发生后，现场负责人马国强未按规定上报，擅自将遗体转移，并指使夜班工人连夜浇筑混凝土。3 月 12 日，家属到工地寻人，被以“擅自离岗”为由劝离。</p>
        <p>调查报告${I('page3', '第 3 页')}记录：3 号楼消防通道验收不合格，通道被施工方上锁，堆放建材。该页在归档时被撕下，下落不明。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">卷宗调阅人：郑维（晚报方面）　归档日期：2009-11-08</p>
        <div style="margin-top:12px"><button class="btn-old" data-action="redact">${s.flags.redacted ? '重新核对已恢复文字' : '核对涂黑处与源文件'}</button></div>
        <p style="margin-top:10px">${L('/archive/report-full', '查看调查报告全文 →')}</p>
        ${s.info.includes('page3') ? `<p style="margin-top:6px">${L('/archive/doc/A-17', '调取第 3 页（A-17） →')}</p>` : ''}
      </div>
      <p style="margin-top:12px">${L('/archive', '← 返回检索')}</p></div>
    </div>
  </div>`
};

HIDDEN['/archive/2005-03-18'] = {
  site: 'archive', title: '2005-03-18 无事故记录',
  requires: [],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">无事故记录<small>2005-03-18 · 临时缓存</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-report">
        <div class="stamp" style="border-color:#5e6e7a;color:#5e6e7a">无编号</div>
        <h2>2005 年 3 月 18 日工地记录</h2>
        <div class="doc-no">南桥花园一期 · 奠基仪式</div>
        <p>2005 年 3 月 18 日，南桥花园一期举行奠基仪式。当日无施工事故，无人员伤亡，无异常记录。</p>
        <p>本页面由集团办公室提供，未纳入市档案馆正式卷宗。其“3 月 18 日奠基”与 3 月 12 日旧刊所载“3 月 11 日已施工”不一致，不能据此排除其他日期的施工或事故记录。</p>
        <div style="margin-top:12px">${L('/company/projects', '查看项目大事记')}</div>
      </div>
      <p>${L('/archive', '← 返回检索')}</p></div>
    </div>
  </div>`
};

HIDDEN['/forum/recover?NQ-1107'] = {
  site: 'forum', title: '已恢复主题：南桥站到底怎么了',
  requires: ['thread_real'],
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">已恢复主题<small>NQ-1107 · 原发布者 linqiu</small></div><div class="forum-user">${L('/forum', '返回论坛')}</div></div>
    <div style="max-width:var(--article-max);margin:12px auto 0">
      <div class="thread-post"><div class="post-head"><span>楼主：linqiu</span><span>2009-11-07 23:58</span></div><div class="post-body">
        我把照片放在这里。17 号楼东侧的消防通道，铁链锁着，里面堆满水泥袋。下午拍的。如果明天我没来上班，请把这张照片交给能看懂的人。
        <div style="margin-top:10px;border:1px solid #8fa8bb;padding:6px;background:#e8eef2;font-size:var(--fs-xs);color:#5f7484">[图片：工地夜景，远处有一把红雨伞]</div>
        <div class="sig">linqiu · 值班编辑 · 2009-11-07 23:58</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>1 楼：夜班</span><span>2009-11-07 23:59</span></div><div class="post-body" style="color:#6f6557">该帖已删除。删除人：linqiu。</div></div>
    </div>
  </div>`
};

HIDDEN['/forum/recover?NQ-1108'] = {
  site: 'forum', title: '主题 NQ-1108',
  requires: [],
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">主题 NQ-1108<small>南桥站 · 已归档</small></div><div class="forum-user">${L('/forum', '返回论坛')}</div></div>
    <div style="max-width:var(--article-max);margin:12px auto 0">
      <div class="thread-post"><div class="post-head"><span>楼主：夜班</span><span>2009-11-08 00:04</span></div><div class="post-body">
        林编辑的事情大家不要乱猜。她最近情绪不好，讣告栏已经更正了。人已经走了，让她安静一点。
        <div class="sig">夜班 · 我一直在看。</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>1 楼：匿名</span><span>2009-11-08 00:06</span></div><div class="post-body">听说她有抑郁症。可惜了。</div></div>
      <p style="margin-top:12px;font-size:var(--fs-xs);color:#5f7484">该主题没有原始照片，也没有发布者签名档。</p>
    </div>
  </div>`
};

HIDDEN['/company/staff'] = {
  site: 'company', title: '2005 年 3 月工资表',
  requires: ['victim_name'],
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">工资表<small>2005 年 3 月 · 内部</small></div><div class="company-nav">${L('/company', '返回首页')}</div></div>
      <div class="company-body">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:8px">2005 年 3 月 员工工资表（节选）</h2>
        <table class="project-table">
          <tr><th>姓名</th><th>工号</th><th>岗位</th><th>出勤</th><th>备注</th></tr>
          <tr><td>赵国强</td><td>${I('employee_id', '0311')}</td><td>钢筋工</td><td>9 天</td><td>3 月 11 日后未打卡</td></tr>
          <tr><td>马国强</td><td>0021</td><td>工地负责人</td><td>31 天</td><td>—</td></tr>
          <tr><td>李红</td><td>0176</td><td>清洁</td><td>31 天</td><td>—</td></tr>
          <tr><td>周小云</td><td>0188</td><td>食堂</td><td>31 天</td><td>—</td></tr>
          <tr><td>陈静</td><td>0212</td><td>调度</td><td>31 天</td><td>—</td></tr>
        </table>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#5e6e7a">备注：赵国强，2005 年 3 月 11 日后未再打卡。工资已停发，家属未签字。</p>
        <p style="margin-top:12px">${L('/archive', '市城建档案馆 →')}　${L('/company/gallery', '返回相册')}</p>
      </div>
    </div>
  </div>`
};

HIDDEN['/weather?t=2340'] = {
  site: 'portal', title: '23:40 雾警记录',
  requires: ['bus_time'],
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">雾警记录<small>2005—2008 · 南桥站</small></div><div class="portal-date">历史天气缓存</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:22px 26px">
      <p style="font-size:var(--fs-body);line-height:2">2005-03-11 23:40　雾　能见度 20 米　17 路末班车停运</p>
      <p style="font-size:var(--fs-body);line-height:2">2006-03-11 23:40　雾　能见度 15 米　17 路末班车正常</p>
      <p style="font-size:var(--fs-body);line-height:2">2007-08-02 23:40　雾　能见度 18 米　17 路末班车正常</p>
      <p style="font-size:var(--fs-body);line-height:2">2008-12-19 23:40　雾　能见度 12 米　17 路末班车正常</p>
      <p style="margin-top:12px;font-size:var(--fs-sm);color:#6d685e">三次“正常”的末班车，驾驶员日志都写着“南桥站无人下车”。${I('pattern', '三个失踪夜')}的天气、失物与卷宗日期可以互相核对。</p>
      <p style="margin-top:12px">${L('/portal/weather', '← 返回天气')}</p>
    </div>
  </div>`
};

HIDDEN['/blog/post/0311'] = {
  site: 'blog', title: '未发布草稿：2009-11-07 23:58',
  requires: ['thread_real'],
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">未发布草稿<small>2009-11-07 23:58 · 仅自己可见</small></div><div class="blog-nav">${L('/blog', '返回首页')}</div></div>
      <div class="blog-main"><div class="blog-post" style="min-height:380px">
        <h2>最后一版</h2>
        <div class="post-meta">林秋 · 2009-11-07 23:58</div>
        <p>老周留下的 3 月 12 日清样夹在字典里。0311 不是投诉编号，是赵国强的工号；人员登记、工资表和档案汇编可以互相核对。</p>
        <p>A-17 第 3 页的复印件还不能单独说明全部经过。我要把验收日期、门卫登记和浇筑记录放在一起，再请当晚的人开口。</p>
        <p>周小云、李红、陈静的名字先留在采访本里。卷宗能证明她们失踪、失物被捡到，以及案件以“离家出走”结案，不能替她们补写一个未经证实的结局。</p>
        <p>今晚我去问郑维，为什么删稿，也问他第 3 页在哪里。清样和名单都已另存。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm);margin-top:16px">（草稿未发布。自动保存于 23:58。）</p>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>相关</h3>${L('/blog', '夜班日记')}${L('/forum', '沅川论坛')}</div></aside>
    </div>
  </div>`
};

HIDDEN['/archive/doc/A-17'] = {
  site: 'archive', title: '案卷 A-17',
  requires: ['page3'],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">案卷 A-17<small>第 3 页 · 消防验收记录</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-report">
        <div class="stamp">已归档</div>
        <h2>南桥花园一期 3 号楼${I('page3', '消防验收记录')}</h2>
        <div class="doc-no">2005-03-10 · 验收单位：市消防支队</div>
        <p>3 号楼东侧消防通道宽度不足 1.2 米，通道内堆放水泥袋、钢筋。验收结论：不合格，限期整改。</p>
        <p>2005 年 3 月 11 日，施工方未整改，继续施工。当日 22:40，钢筋工${I('victim_name', '赵国强')}在地基作业时坠落，随后被混凝土掩埋。</p>
        <p>2009 年 11 月 7 日，本报夜班编辑林秋在采访中取得本页复印件。当晚，林秋在印刷间死亡。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">卷宗调阅人：郑维（晚报方面）　归档：2009-11-08</p>
      </div>
      <p style="margin-top:12px">${L('/archive/missing', '失踪人口卷宗')}　${L('/archive', '返回检索')}</p></div>
    </div>
  </div>`
};

HIDDEN['/forum/user/zhaomin'] = {
  site: 'forum', title: '用户资料：赵敏',
  requires: ['zhaomin'],
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">用户资料<small>赵敏 · 注册于 2004-06-12</small></div><div class="forum-user">${L('/forum', '返回论坛')}</div></div>
    <div style="max-width:var(--article-max);margin:16px auto 0;background:#f4f8fc;border:1px solid #8fa8bb;padding:20px;font-size:var(--fs-body);line-height:1.9">
      <p><b>用户名：</b>zhaomin_2004</p>
      <p><b>最后登录：</b>2026-11-07 23:47</p>
      <p><b>签名档：</b>哥，我还在等。</p>
      <p><b>每年一帖：</b>2005—2026，每年 3 月 12 日，只发一句“哥，我还在等”。</p>
      <p style="margin-top:12px;border-top:1px dashed #b9cddd;padding-top:10px"><b>站内信（未读）</b><br>
        ${s.flags.read_witness_request ? '“你是今年第一个找到这里的人。如果你要签那一版，请把我的名字划掉，也不要公开夜班工人的身份。我还有一个孩子。”<br><span style="color:#66737d">已读。匿名要求可在最后一版的“证人保护版”中执行。</span>' : '<button class="btn-old" data-action="read-witness">阅读这封站内信</button>'}
      </p>
      <p style="font-size:var(--fs-xs);color:#7d8b97">异常记录：论坛公开公告称 2019 年停止服务，但恢复资料仍生成 2026 年登录与发帖计数，来源无法核验。</p>
      ${s.flags.read_witness_request ? `<p style="margin-top:12px">${s.info.includes('original') ? L('/last-edition', '查看最后一版的证人保护版') : L('/admin', '前往 CMS 核对最后一版权限')}</p>` : ''}
    </div>
  </div>`
};

HIDDEN['/admin'] = {
  site: 'admin', title: '沅川晚报 CMS · 登录',
  requires: [],
  render: (s) => `
  <div class="site site-admin">
    <div class="admin-box">
      <div class="scene-note">YUANCHUAN EVENING NEWS · CMS 2.0</div>
      <h2>值班编辑登录</h2>
      <div class="admin-sub">上次登录：2009-11-07 23:58　IP：印刷间</div>
      <label for="admin-user">用户名</label>
      <input id="admin-user" type="text" autocomplete="off" placeholder="用户名">
      <label for="admin-pass">密码</label>
      <input id="admin-pass" type="password" autocomplete="off" placeholder="密码">
      <div style="display:flex;gap:8px;margin-top:14px"><button class="mbtn primary" data-action="login">登录</button><button class="mbtn" data-route="/portal">取消</button></div>
      <div id="login-err" class="err"></div>
      <div class="hint">请使用编辑部已登记的账号。系统维护账号不能签版。</div>
    </div>
  </div>`
};

HIDDEN['/last-edition'] = {
  site: 'last', title: '最后一版 · 待签',
  requires: ['original'],
  render: (s) => `
  <div class="site site-last">
    <div class="last-wrap">
      <div class="last-head"><h1>最后一版</h1><p>2009-11-07 23:59 · 等待值班编辑签版 · 十七年后</p></div>
      <div class="scene-photo last-hero"><img src="assets/print_room.jpg" alt="深夜印刷设备的资料场景"><div class="cap">印刷间资料照 · 场景复原，非当夜现场取证</div></div>
      <div class="last-grid">
        <div class="last-card"><div class="seal">原稿</div><h2>地基下面</h2><div class="byline">林秋 · 2009-11-07 23:58</div>
          <p>2005 年 3 月 11 日，钢筋工赵国强在 3 号楼地基施工中坠落。事故报告与夜班笔录指向同一经过：现场未组织救援，马国强要求继续浇筑。${(s.info.includes('pour_log') || s.info.includes('personnel')) ? '浇筑记录与人员登记补上了当晚的停机时间与在岗人数。' : ''}具体法律责任应由司法机关认定。</p>
          <p>2006—2008 年，周小云、李红、陈静先后在南桥站附近失踪。现有卷宗能证明失踪、失物及“离家出走”的结案结论，不能证明三人的死因；本报建议重启调查，而非补写未经证实的结局。</p>
          <p>林秋在调查中取得消防验收记录。2009 年 11 月 7 日，她在印刷间死亡，调查稿被删。网站后来补录的“抑郁自杀”没有医疗证明或家属署名，本版不予采用。</p>
          <p style="font-size:var(--fs-xs);color:#6f6557">附：消防验收记录、工资表${s.info.includes('personnel') ? '、人员登记' : ''}${s.info.includes('pour_log') ? '、浇筑记录' : ''}与 B-09 卷宗。${s.info.includes('zhaomin') ? '实名附录：赵敏、夜班工人王某。' : '附录只列证据编号，不公开证人身份。'}</p>
        </div>
        <div class="last-card"><div class="seal">删改版</div><h2>林秋同志生平</h2><div class="byline">郑维 · 2009-11-07 23:59</div>
          <p>林秋同志，女，32 岁，本报夜班编辑。因长期抑郁，于 2009 年 11 月 7 日在印刷间自杀。本报深表哀悼。</p>
          <p>南桥站三名女性失踪案，经警方调查，均系离家出走，与南桥建设集团无关。</p>
          <p>南桥花园一期项目系市优质工程，集团董事长马国栋表示，将继续为城市建设贡献力量。</p>
          <p style="font-size:var(--fs-xs);color:#6f6557">（本版已由总编辑郑维审定。）</p>
        </div>
        ${s.flags.read_witness_request ? `<div class="last-card"><div class="seal">证人保护版</div><h2>地基下面</h2><div class="byline">林秋原稿 · 匿名校订</div>
          <p>本版保留赵国强事故经过、A-17 第 3 页与三起失踪案的复核请求，不采用无证明的“抑郁自杀”说法。</p>
          <p>应来信人要求，家属改称“赵某”，夜班工人仅称“王某”；删除住址、联系方式与可识别家属的信息。匿名不改变事实核验标准。</p>
          <p style="font-size:var(--fs-xs);color:#6f6557">附录只列证据名称与存档编号，不公开证人真实身份。</p>
        </div>` : ''}
      </div>
      <div class="last-check">原稿发稿核验：${[['victim_name','死者姓名'],['page3','A-17 第 3 页'],['pattern','三起失踪案记录']].map(([id,label]) => `<span class="${s.info.includes(id) ? 'ok' : 'missing'}">${label}：${s.info.includes(id) ? '已附' : '待核'}</span>`).join('')}</div>
      ${s.flags.honeypot ? '<div class="last-note">系统维护账号仅有查看权限，不能签版或撤版。</div>' : `<div class="last-actions">
        <button class="mbtn primary" data-action="sign" data-version="original">签发原稿</button>
        ${s.flags.read_witness_request ? `<button class="mbtn" data-action="sign" data-version="witness">签发证人保护版</button>` : ''}
        <button class="mbtn" data-action="sign" data-version="edited">签发删改版</button>
        <button class="mbtn" data-action="sign" data-version="stop">撤版（不签印）</button>
      </div>`}
      <div class="last-note">签版或撤版不可撤销。原稿与证人保护版须先完成上述三项核验；撤版会保留清样，不会印出任何文章。</div>
    </div>
  </div>`
};

/* 已登录但清样核验未完成 */
HIDDEN['/admin/pending'] = {
  site: 'admin', title: '沅川晚报 CMS · 清样待核',
  requires: [],
  render: (s) => {
    const checks = [
      ['victim_name', '死者身份（事故报告涂黑处）'],
      ['page3', 'A-17 第 3 页（消防验收记录）'],
      ['pattern', '三起失踪案（B-09 卷宗）']
    ];
    const done = checks.filter(([id]) => s.info.includes(id)).length;
    return `
  <div class="site site-admin">
    <div class="admin-box" style="max-width:var(--article-max)">
      <div class="scene-note">YUANCHUAN EVENING NEWS · CMS 2.0</div>
      <h2>清样待核</h2>
      <div class="admin-sub">已登录：郑维（总编辑）　·　2009-11-07 23:59</div>
      <div style="border:1px solid #b8b2a5;padding:12px;margin-top:12px;font-size:var(--fs-sm);line-height:1.9">
        <b>最后一版 · 待签清样</b><br>
        发稿核验 ${done}/3。核验未完成前，清样正文不向值班编辑开放。
      </div>
      <div style="margin-top:12px;font-size:var(--fs-sm);line-height:2">
        ${checks.map(([id, label]) => `<div style="color:${s.info.includes(id) ? '#2f6b4a' : '#8a5a2b'}">${s.info.includes(id) ? '✓ 已核' : '○ 待核'}　${label}</div>`).join('')}
      </div>
      <p style="font-size:var(--fs-sm);line-height:1.9;color:#5c5548;margin-top:12px">编辑部不会在没有原始材料的情况下放版。缺少的项目，请回到网站与档案馆核对，而不是在这里反复试密码。</p>
      <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">
        <button class="mbtn" data-route="/admin">重新登录</button>
        <button class="mbtn" data-route="/portal">返回晚报</button>
        <button class="mbtn" data-route="/search">打开检索</button>
      </div>
      <div class="hint">提示：事故报告、档案汇编与物证清单可以交叉核对第 3 页；B-09 卷宗直接列出三个失踪夜。</div>
    </div>
  </div>`;
  }
};

HIDDEN['/admin/honeypot'] = {
  site: 'admin', title: '沅川晚报 CMS · 管理后台',
  requires: [],
  render: (s) => `
  <div class="site site-admin">
    <div class="admin-box" style="max-width:var(--article-max)">
      <div class="scene-note">YUANCHUAN EVENING NEWS · CMS 2.0</div>
      <h2>管理后台</h2>
      <div class="admin-sub">欢迎，admin。上次登录：2009-11-07 23:59</div>
      <div style="border:1px solid #b8b2a5;padding:12px;margin-top:12px;font-size:var(--fs-sm);line-height:1.9">
        <b>待发布：最后一版（已审定）</b><br>
        林秋同志生平 · 删改版<br>
        <span style="color:#7d7d72">系统维护账号仅有查看权限，不能签版。</span>
      </div>
      <div style="display:flex;gap:8px;margin-top:14px"><button class="mbtn" data-route="/admin">退出维护账号</button></div>
      <div class="hint">如需处理待签清样，请退出后使用编辑部账号登录。</div>
    </div>
  </div>`
};

/* 封面/关于/设置不在这里，由 app.js 处理 */

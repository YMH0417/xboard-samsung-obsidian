(() => {
  "use strict";

  const BOOT = window.XBOARD_BOOT || { title: "Xboard", description: "", logo: "", tagline: "" };

  /* ==================== I18N (Default EN, instant EN/ZH toggle) ==================== */
  const I18N = {
    en: {
      signIn: "Sign In", signUp: "Sign Up", resetPw: "Reset",
      email: "Email", emailPlaceholder: "name@example.com", emailPrefixPlaceholder: "Username",
      password: "Password", passwordPlaceholder: "Enter your password", confirmPassword: "Confirm Password",
      inviteCode: "Invite Code", inviteOptional: "Invite Code (optional)", invitePlaceholder: "Enter invite code",
      emailCode: "Email Verification Code", codePlaceholder: "6-digit code", sendCode: "Send Code",
      signingIn: "Signing in...", creatingAcc: "Creating...", resetting: "Resetting...",
      codeSent: "Verification code sent to your email",
      pwMismatch: "Passwords do not match",
      agreeTos: "By continuing you agree to our Terms of Service",
      // Nav
      overview: "Overview", nodes: "Nodes", plans: "Plans", orders: "Orders",
      invite: "Invite", docs: "Docs", tickets: "Support", account: "Account", signOut: "Sign out",
      // Overview
      welcomeBack: "Dashboard", activePlan: "Active", expiredPlan: "Expired", noPlan: "No Active Plan",
      quickImport: "Import Subscription", copyUrl: "Copy URL", qrCode: "QR Code", renew: "Renew",
      subscription: "Subscription", monthlyUsage: "Traffic Usage", upload: "Upload", download: "Download",
      resetsIn: "Resets in {d}d", lifetime: "Lifetime", expiresOn: "Expires {d}",
      dailyTraffic: "14-Day Traffic", dailyTotal: "Daily total", noTrafficLog: "No recent traffic logs yet",
      announcements: "Announcements", noNotices: "No announcements",
      onlineNodes: "Online Nodes", accountBalance: "Account Balance", commissionBalance: "Commission",
      giftCardQuick: "Gift Card", giftQuickDesc: "Activate plan, days, or balance", redeemNow: "Redeem", joinCommunity: "Telegram Community",
      deviceLimit: "{n} devices",
      // Import modal
      importTitle: "Import Subscription", importHint: "Scan with Shadowrocket, Clash, v2rayNG, or Hiddify — generated locally in your browser.",
      openClash: "Import to Clash", openShadowrocket: "Import to Shadowrocket",
      openSingbox: "Import to Sing-box", openHiddify: "Import to Hiddify",
      copiedSub: "Subscription URL copied", resetSubWarn: "Reset Subscription URL",
      // Nodes
      nodesTitle: "Node Network", nodesSub: "{on} of {total} nodes online",
      searchNodes: "Filter nodes or protocol...", online: "Online", offline: "Offline",
      nodeCol: "Node", protocolCol: "Protocol", rateCol: "Rate", tagsCol: "Tags",
      rateBadge: "{r}x rate", noNodes: "No servers available for your current plan",
      // Plans
      plansTitle: "Subscription Plans", plansSub: "Choose a plan and billing cycle",
      free: "Free", subscribeNow: "Subscribe Now", noPlans: "No plans available",
      monthly: "Monthly", quarterly: "Quarterly", halfYear: "6 Months", yearly: "Yearly",
      twoYear: "2 Years", threeYear: "3 Years", oneTime: "One-time", resetTraffic: "Reset Traffic",
      couponCode: "Coupon Code", couponPlaceholder: "Optional coupon", verifyCoupon: "Apply",
      couponApplied: "Coupon applied", checkoutTitle: "Confirm Order",
      planLabel: "Plan", cycleLabel: "Billing Cycle", totalLabel: "Total Due",
      placeOrder: "Place Order",
      giftTitle: "Redeem Gift Card", giftSub: "Have a redemption code? Apply it directly to your account.",
      giftPlaceholder: "Enter gift card code", redeemBtn: "Redeem Code",
      giftSuccess: "Gift card redeemed successfully",
      // Orders
      ordersTitle: "Orders & Billing", ordersSub: "Track subscriptions and payment history",
      orderNo: "Order No.", amount: "Amount", status: "Status", createdAt: "Created", actions: "Actions",
      stPending: "Unpaid", stActivating: "Activating", stCancelled: "Cancelled", stCompleted: "Completed", stDiscounted: "Offset",
      payNow: "Pay Now", cancelOrder: "Cancel", orderCancelled: "Order cancelled",
      orderPaid: "Order completed!", selectPayment: "Select Payment Method", noPayments: "No payment gateway configured",
      completeFree: "Activate Free Order", paySubmit: "Proceed to Pay", noOrders: "No orders yet",
      // Invite
      inviteTitle: "Referral Program", inviteSub: "Invite friends and earn commission rewards",
      genInvite: "New Invite Code", invitedUsers: "Invited Users", commRate: "Commission Rate",
      pendingComm: "Pending", availComm: "Available",
      transferBtn: "Transfer to Balance", withdrawBtn: "Withdraw",
      inviteCodeCol: "Code", clicksCol: "Views", copyLink: "Copy Link", copiedLink: "Invite link copied",
      deleteBtn: "Delete", deleteInviteTitle: "Delete Invite Code",
      deleteInviteDesc: "Are you sure you want to delete this invite code? Any registration link using this code will stop working immediately.",
      inviteDeleted: "Invite code deleted",
      noInviteCodes: "No invite codes yet — generate one above",
      transferTitle: "Transfer Commission", transferAmount: "Amount to transfer",
      withdrawTitle: "Withdraw Commission", withdrawMethod: "Method", withdrawAccount: "Account / Address",
      transferOk: "Transferred to account balance", withdrawOk: "Withdrawal ticket submitted",
      // Docs
      docsTitle: "Guides & Docs", docsSub: "Setup tutorials and client guides",
      allCats: "All", searchDocs: "Search articles...", noDocs: "No documentation articles available",
      // Tickets
      ticketsTitle: "Support Tickets", ticketsSub: "Get help with nodes, billing, or account issues",
      newTicket: "New Ticket", subject: "Subject", priority: "Priority", message: "Message",
      prioLow: "Low", prioMed: "Medium", prioHigh: "High",
      tkOpen: "Open", tkClosed: "Closed", tkWaiting: "Waiting Reply", tkReplied: "Replied",
      viewTicket: "Open", replyPlaceholder: "Type your reply...", sendReply: "Send Reply",
      closeTicket: "Close Ticket", noTickets: "No support tickets yet", ticketCreated: "Ticket created",
      // Account modal
      accountTitle: "Account & Security", joined: "Member Since", balance: "Balance",
      notifications: "Notifications", remindExpire: "Expiration reminder email", remindTraffic: "Low traffic reminder email",
      changePw: "Change Password", oldPw: "Current Password", newPw: "New Password", updatePw: "Update Password",
      pwUpdated: "Password updated — please sign in again",
      resetSubTitle: "Reset Subscription Link", resetSubDesc: "Generate a brand-new subscription token. Previous URLs will stop working immediately.",
      resetSubBtn: "Reset Link", resetSubDone: "Subscription URL reset",
      activeSessions: "Active Sessions", currentSession: "Current", sessionItem: "Session #{id}",
      lastActive: "Last active {t}", createdOn: "Signed in {t}", neverUsed: "Not yet active",
      revoke: "Revoke", revokeOthers: "Revoke Others", sessionRevoked: "Session revoked", othersRevoked: "Other sessions revoked",
      close: "Close", cancel: "Cancel", confirm: "Confirm", loading: "Loading...", refresh: "Refresh",
      saved: "Saved", copied: "Copied", copyFailed: "Copy failed", sessionExpired: "Session expired",
      pleaseSignIn: "Please sign in", invalidEmail: "Please enter a valid email", loadFailed: "Failed to load data",
      planBadge: "PLAN", alipay: "Alipay", wechatPay: "WeChat Pay", bankCard: "Bank Card", crypto: "Crypto"
    },
    zh: {
      signIn: "登录", signUp: "注册", resetPw: "找回密码",
      email: "邮箱", emailPlaceholder: "name@example.com", emailPrefixPlaceholder: "邮箱前缀",
      password: "密码", passwordPlaceholder: "请输入密码", confirmPassword: "确认密码",
      inviteCode: "邀请码", inviteOptional: "邀请码（选填）", invitePlaceholder: "请输入邀请码",
      emailCode: "邮箱验证码", codePlaceholder: "6 位验证码", sendCode: "发送验证码",
      signingIn: "登录中...", creatingAcc: "注册中...", resetting: "重置中...",
      codeSent: "验证码已发送至你的邮箱",
      pwMismatch: "两次输入的密码不一致",
      agreeTos: "继续即表示同意服务条款",
      overview: "概览", nodes: "节点", plans: "订阅", orders: "订单",
      invite: "邀请", docs: "文档", tickets: "工单", account: "账户", signOut: "退出",
      welcomeBack: "控制台", activePlan: "生效中", expiredPlan: "已过期", noPlan: "未订阅",
      quickImport: "一键导入订阅", copyUrl: "复制订阅", qrCode: "二维码", renew: "续费",
      subscription: "当前套餐", monthlyUsage: "流量使用", upload: "已上传", download: "已下载",
      resetsIn: "{d} 天后重置", lifetime: "永久有效", expiresOn: "到期 {d}",
      dailyTraffic: "近 14 天流量", dailyTotal: "当日总计", noTrafficLog: "暂无近期流量记录",
      announcements: "最新公告", noNotices: "暂无公告",
      onlineNodes: "在线节点", accountBalance: "账户余额", commissionBalance: "可用佣金",
      giftCardQuick: "礼品卡兑换", giftQuickDesc: "兑换套餐、时长或余额", redeemNow: "去兑换", joinCommunity: "加入 Telegram 群组",
      deviceLimit: "{n} 台设备",
      importTitle: "导入订阅", importHint: "支持 Shadowrocket、Clash、v2rayNG、Hiddify 扫码，二维码由浏览器本地生成不经第三方。",
      openClash: "导入 Clash", openShadowrocket: "导入 Shadowrocket",
      openSingbox: "导入 Sing-box", openHiddify: "导入 Hiddify",
      copiedSub: "订阅地址已复制", resetSubWarn: "重置订阅链接",
      nodesTitle: "节点列表", nodesSub: "{on} / {total} 个节点在线",
      searchNodes: "搜索节点或协议...", online: "在线", offline: "离线",
      nodeCol: "节点", protocolCol: "协议", rateCol: "倍率", tagsCol: "标签",
      rateBadge: "{r}x 倍率", noNodes: "当前套餐暂无可用节点",
      plansTitle: "购买订阅", plansSub: "选择适合你的套餐与付费周期",
      free: "免费", subscribeNow: "立即订阅", noPlans: "暂无可购套餐",
      monthly: "月付", quarterly: "季付", halfYear: "半年付", yearly: "年付",
      twoYear: "两年付", threeYear: "三年付", oneTime: "一次性", resetTraffic: "流量重置包",
      couponCode: "优惠码", couponPlaceholder: "选填优惠码", verifyCoupon: "验证",
      couponApplied: "优惠码已生效", checkoutTitle: "确认订单",
      planLabel: "套餐", cycleLabel: "周期", totalLabel: "应付金额",
      placeOrder: "提交订单",
      giftTitle: "礼品卡 / 兑换码", giftSub: "输入兑换码即可直接激活套餐、时长或余额。",
      giftPlaceholder: "输入兑换码", redeemBtn: "立即兑换",
      giftSuccess: "兑换成功",
      ordersTitle: "我的订单", ordersSub: "查看订阅账单与支付状态",
      orderNo: "订单号", amount: "金额", status: "状态", createdAt: "创建时间", actions: "操作",
      stPending: "待支付", stActivating: "开通中", stCancelled: "已取消", stCompleted: "已完成", stDiscounted: "已折抵",
      payNow: "去支付", cancelOrder: "取消", orderCancelled: "订单已取消",
      orderPaid: "订单已完成！", selectPayment: "选择支付方式", noPayments: "暂未配置支付接口",
      completeFree: "免费开通", paySubmit: "确认支付", noOrders: "暂无订单记录",
      inviteTitle: "邀请返佣", inviteSub: "邀请好友注册下单即可获得佣金奖励",
      genInvite: "生成邀请码", invitedUsers: "已邀请人数", commRate: "返佣比例",
      pendingComm: "确认中佣金", availComm: "可用佣金",
      transferBtn: "划转到余额", withdrawBtn: "申请提现",
      inviteCodeCol: "邀请码", clicksCol: "访问量", copyLink: "复制链接", copiedLink: "邀请链接已复制",
      deleteBtn: "删除", deleteInviteTitle: "删除邀请码",
      deleteInviteDesc: "确认删除该邀请码？删除后使用此邀请码的注册链接将立即失效，并释放一个生成配额。",
      inviteDeleted: "邀请码已删除",
      noInviteCodes: "还没有邀请码，点击上方生成一个",
      transferTitle: "佣金划转", transferAmount: "划转金额",
      withdrawTitle: "佣金提现", withdrawMethod: "提现方式", withdrawAccount: "收款账号",
      transferOk: "已划转至账户余额", withdrawOk: "提现工单已提交",
      docsTitle: "使用文档", docsSub: "各平台客户端下载与配置教程",
      allCats: "全部", searchDocs: "搜索文章...", noDocs: "暂无使用文档",
      ticketsTitle: "工单支持", ticketsSub: "遇到节点、账单或账号问题请提交工单",
      newTicket: "新建工单", subject: "主题", priority: "优先级", message: "问题描述",
      prioLow: "低", prioMed: "中", prioHigh: "高",
      tkOpen: "进行中", tkClosed: "已关闭", tkWaiting: "待回复", tkReplied: "已回复",
      viewTicket: "查看", replyPlaceholder: "输入回复内容...", sendReply: "发送回复",
      closeTicket: "关闭工单", noTickets: "暂无工单", ticketCreated: "工单已提交",
      accountTitle: "账户与安全", joined: "注册时间", balance: "账户余额",
      notifications: "邮件提醒", remindExpire: "套餐到期前邮件提醒", remindTraffic: "流量即将耗尽邮件提醒",
      changePw: "修改密码", oldPw: "当前密码", newPw: "新密码", updatePw: "更新密码",
      pwUpdated: "密码已修改，请重新登录",
      resetSubTitle: "重置订阅链接", resetSubDesc: "重新生成全新订阅 Token，旧订阅链接会立即失效。",
      resetSubBtn: "重置链接", resetSubDone: "订阅链接已重置",
      activeSessions: "活跃会话", currentSession: "当前设备", sessionItem: "会话 #{id}",
      lastActive: "最近活跃 {t}", createdOn: "登录于 {t}", neverUsed: "尚无活动",
      revoke: "下线", revokeOthers: "下线其他全部", sessionRevoked: "已下线该设备", othersRevoked: "已下线其他全部会话",
      close: "关闭", cancel: "取消", confirm: "确认", loading: "加载中...", refresh: "刷新",
      saved: "已保存", copied: "已复制", copyFailed: "复制失败", sessionExpired: "登录已过期，请重新登录",
      pleaseSignIn: "请先登录", invalidEmail: "请输入有效的邮箱地址", loadFailed: "数据加载失败",
      planBadge: "套餐", alipay: "支付宝", wechatPay: "微信支付", bankCard: "银行卡", crypto: "虚拟货币"
    }
  };

  const state = {
    lang: localStorage.getItem("xb_lang") || "en",
    authToken: localStorage.getItem("authorization") || localStorage.getItem("xboard_auth") || "",
    authMode: "login",
    tab: "overview",
    guestConfig: {},
    userConfig: {},
    user: null,
    sub: null,
    servers: [],
    plans: [],
    notices: [],
    orders: [],
    invite: null,
    tickets: [],
    docs: {},
    trafficLog: [],
    selectedDayIdx: -1,
    nodeSearch: "",
    docCat: "all",
    docSearch: "",
    planPeriods: {},
    drawerOpen: false,
    codeCountdown: 0,
    codeTimer: null
  };

  const ICONS = {
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M12 3a13.5 13.5 0 0 0 0 18M12 3a13.5 13.5 0 0 1 0 18"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2.5"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    qr: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM17 17h4v4h-4zM14 20h1"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
    refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>`,
    search: `<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    spin: `<svg class="spin-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-6.22-8.56"/></svg>`,
    send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="6.5" x2="20" y2="6.5"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17.5" x2="20" y2="17.5"/></svg>`,
    navOverview: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/></svg>`,
    navNodes: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="6.5" rx="2"/><rect x="3" y="13.5" width="18" height="6.5" rx="2"/><circle cx="7" cy="7.25" r="0.9" fill="currentColor"/><circle cx="7" cy="16.75" r="0.9" fill="currentColor"/></svg>`,
    navPlans: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 3 8 12 13 21 8 12 3"/><polyline points="3 13 12 18 21 13"/><polyline points="3 17.5 12 22 21 17.5"/></svg>`,
    navOrders: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h14a1 1 0 0 1 1 1v17l-3-2-2.5 2-2.5-2-2.5 2-2.5-2-3 2V4a1 1 0 0 1 1-1z"/><line x1="8.5" y1="8.5" x2="15.5" y2="8.5"/><line x1="8.5" y1="12.5" x2="13.5" y2="12.5"/></svg>`,
    navInvite: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="3.5"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="16" y1="11" x2="22" y2="11"/></svg>`,
    navDocs: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/></svg>`,
    navTickets: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`
  };

  const rootEl = document.getElementById("root");
  const toastEl = document.getElementById("toast");
  const toastTextEl = document.getElementById("toastText");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalBox = document.getElementById("modalBox");
  let toastTimer = null;

  function t(key, vars = null) {
    const dict = I18N[state.lang] || I18N.en;
    let s = dict[key] ?? I18N.en[key] ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
    }
    return s;
  }

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function showToast(msg, type = "success") {
    clearTimeout(toastTimer);
    toastTextEl.textContent = msg;
    toastEl.className = `toast show ${type}`;
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3400);
  }

  async function copyText(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(okMsg || t("copied"), "success");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); showToast(okMsg || t("copied"), "success"); }
      catch { showToast(t("copyFailed"), "error"); }
      document.body.removeChild(ta);
    }
  }

  function localizeMethod(name) {
    const raw = String(name || "").trim();
    if (state.lang !== "en") return raw;
    const map = {
      "支付宝": t("alipay"),
      "微信": t("wechatPay"),
      "微信支付": t("wechatPay"),
      "银行卡": t("bankCard"),
      "虚拟货币": t("crypto")
    };
    return map[raw] || raw;
  }

  function fmtBytes(b) {
    const n = Number(b || 0);
    if (n <= 0) return "0 GB";
    const gb = n / (1024 ** 3);
    if (gb >= 1024) return `${(gb / 1024).toFixed(2)} TB`;
    if (gb >= 1) return `${gb.toFixed(2)} GB`;
    const mb = n / (1024 ** 2);
    if (mb >= 1) return `${mb.toFixed(1)} MB`;
    return `${(n / 1024).toFixed(0)} KB`;
  }

  function fmtMoney(cents) {
    const sym = state.userConfig.currency_symbol || "¥";
    const val = Number(cents || 0) / 100;
    return `${sym}${val.toFixed(2)}`;
  }

  function fmtDate(ts) {
    if (!ts) return "-";
    const d = new Date(Number(ts) * 1000);
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function fmtDateTime(ts) {
    if (!ts) return "-";
    const d = typeof ts === "string" && isNaN(Number(ts)) ? new Date(ts) : new Date(Number(ts) * 1000);
    if (isNaN(d.getTime())) return "-";
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function renderSafeMd(raw) {
    if (!raw) return "";
    let s = esc(String(raw));
    s = s.replace(/```([\s\S]*?)```/g, (_, code) => `<pre><code>${code.trim()}</code></pre>`);
    s = s.replace(/`([^`\n]+)`/g, "<code>$1</code>");
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, `<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>`);
    s = s.replace(/&lt;(https?:\/\/[^&\s]+)&gt;/g, `<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>`);
    s = s.replace(/(^|[\s(])(https?:\/\/[^\s<")]+)/g, `$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>`);
    s = s.replace(/^### (.+)$/gm, "<h3>$1</h3>");
    s = s.replace(/^## (.+)$/gm, "<h2>$1</h2>");
    s = s.replace(/^# (.+)$/gm, "<h1>$1</h1>");
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\n{2,}/g, "</p><p>");
    s = s.replace(/\n/g, "<br/>");
    return `<p>${s}</p>`;
  }

  function setAuthToken(tok) {
    state.authToken = tok || "";
    if (tok) {
      localStorage.setItem("authorization", tok);
      localStorage.setItem("xboard_auth", tok);
    } else {
      localStorage.removeItem("authorization");
      localStorage.removeItem("xboard_auth");
    }
  }

  const API_ZH_TO_EN = {
    "未登录或登陆已过期": "Session expired — please sign in again",
    "未登录或登录已过期": "Session expired — please sign in again",
    "推广佣金余额不足": "Insufficient commission balance",
    "兑换失败，请稍后重试": "Redemption failed, please try again later",
    "兑换成功！": "Gift card redeemed successfully",
    "查询失败，请稍后重试": "Query failed, please try again later",
    "记录不存在": "Record not found",
    "支付失败": "Payment failed",
    "兑换码长度不能少于8位": "Gift card code must be at least 8 characters",
    "兑换码长度不能超过32位": "Gift card code cannot exceed 32 characters",
    "请输入兑换码": "Please enter a gift card code",
    "兑换码不存在": "Gift card code not found",
    "您不满足此礼品卡的使用条件": "You do not meet the eligibility criteria for this gift card",
    "您已达到此礼品卡的使用限制": "You have reached the usage limit for this gift card",
    "该礼品卡类型不存在": "Gift card type does not exist",
    "该礼品卡类型已停用": "This gift card type has been disabled",
    "余额发放失败": "Failed to credit balance",
    "邀请人余额发放失败": "Failed to credit referrer balance",
    "用户信息更新失败": "Failed to update user profile",
    "用户信息保存失败": "Failed to save user profile",
    "无效的套餐周期": "Invalid billing cycle",
    "目前不允许更改订阅，请联系客服或提交工单操作": "Plan changes are currently disabled — please contact support",
    "订单信息保存失败": "Failed to save order",
    "订阅不存在": "Subscription plan not found",
    "存在未关闭的工单": "You already have an open support ticket",
    "工单不存在": "Support ticket not found",
    "工单创建失败": "Failed to create support ticket",
    "工单回复失败": "Failed to send reply",
    "工单消息创建失败": "Failed to save ticket message",
    "礼品卡查询失败": "Gift card lookup failed",
    "礼品卡使用成功": "Gift card redeemed successfully",
    "礼品卡使用失败": "Gift card redemption failed",
    "用户信息未提供": "User information missing",
    "未设置使用用户": "User not specified",
    "该订阅周期无法进行购买，请选择其它周期": "This billing cycle is unavailable — please choose another",
    "套餐周期不能为空": "Billing cycle is required",
    "套餐周期参数有误": "Invalid billing cycle parameter",
    "未使用": "Unused",
    "已使用": "Already redeemed",
    "已过期": "Expired",
    "已禁用": "Disabled",
    "未知状态": "Unknown status",
    "未知错误": "Unknown error",
    "操作成功": "Operation successful",
    "操作失败": "Operation failed",
    "参数有误": "Invalid parameters"
  };

  function localizeApiMessage(msg) {
    const raw = String(msg || "").trim();
    if (!raw || state.lang !== "en" || !/[\u4e00-\u9fff]/.test(raw)) return raw;
    if (API_ZH_TO_EN[raw]) return API_ZH_TO_EN[raw];
    if (raw.startsWith("兑换码不可用：")) {
      const reason = raw.slice("兑换码不可用：".length).trim();
      return "Gift card unavailable: " + (API_ZH_TO_EN[reason] || reason);
    }
    return raw;
  }

  async function api(path, opts = {}) {
    const langCode = state.lang === "zh" ? "zh-CN" : "en-US";
    const headers = Object.assign({
      Accept: "application/json",
      "Content-Language": langCode,
      "Accept-Language": langCode
    }, opts.headers || {});
    if (state.authToken && !opts.noAuth) headers["Authorization"] = state.authToken;
    let body = opts.body;
    if (body && typeof body === "object" && !(body instanceof FormData)) {
      headers["Content-Type"] = "application/json";
      body = JSON.stringify(body);
    }
    const res = await fetch(path, { method: opts.method || "GET", headers, body });
    const data = await res.json().catch(() => ({}));
    if (res.status === 403 && data && (String(data.message || "").toLowerCase().includes("unauthenticated") || String(data.message || "").includes("未登录"))) {
      closeModal();
      setDrawer(false);
      setAuthToken("");
      renderApp();
      throw new Error(t("sessionExpired"));
    }
    if (res.status === 401 || (res.status === 403 && !opts.noAuth && path.startsWith("/api/v1/user/"))) {
      closeModal();
      setDrawer(false);
      setAuthToken("");
      renderApp();
      throw new Error(localizeApiMessage(data.message) || t("pleaseSignIn"));
    }
    if (!res.ok || data.status === "fail") {
      const firstErr = data.errors ? Object.values(data.errors).flat()[0] : null;
      throw new Error(localizeApiMessage(firstErr || data.message) || `HTTP ${res.status}`);
    }
    return data;
  }

  function openModal(html, wide = false) {
    modalBox.className = wide ? "modal modal-wide" : "modal";
    modalBox.innerHTML = html;
    modalBox.scrollTop = 0;
    modalBackdrop.classList.add("show");
  }

  function closeModal() {
    modalBackdrop.classList.remove("show");
  }

  function setDrawer(open) {
    state.drawerOpen = Boolean(open);
    document.body.classList.toggle("drawer-open", state.drawerOpen);
    document.getElementById("drawerBackdrop")?.classList.toggle("open", state.drawerOpen);
    document.getElementById("mobileDrawer")?.classList.toggle("open", state.drawerOpen);
    document.getElementById("menuToggleBtn")?.setAttribute("aria-expanded", state.drawerOpen ? "true" : "false");
  }

  modalBackdrop.addEventListener("click", (e) => { if (e.target === modalBackdrop) closeModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modalBackdrop.classList.contains("show")) closeModal();
      else if (state.drawerOpen) setDrawer(false);
    }
  });
  window.addEventListener("resize", () => {
    if (state.drawerOpen && window.innerWidth > 820) setDrawer(false);
  });
  modalBox.addEventListener("click", (e) => {
    if (e.target.closest("[data-close-modal]")) closeModal();
  });

  function setLang(l) {
    state.lang = l === "zh" ? "zh" : "en";
    localStorage.setItem("xb_lang", state.lang);
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    if (state.authToken && state.tab === "docs") loadDocs();
    renderApp();
  }

  function langSwitcherHtml() {
    return `
      <div class="lang-pill" role="group" aria-label="Language">
        <button type="button" data-set-lang="en" class="${state.lang === "en" ? "active" : ""}">EN</button>
        <button type="button" data-set-lang="zh" class="${state.lang === "zh" ? "active" : ""}">中文</button>
      </div>
    `;
  }

  /* ==================== AUTH VIEW ==================== */
  function readInviteFromUrl() {
    const q = new URLSearchParams(location.search);
    if (q.get("code")) return q.get("code");
    const h = location.hash || "";
    const idx = h.indexOf("?");
    if (idx !== -1) {
      const hq = new URLSearchParams(h.slice(idx + 1));
      if (hq.get("code")) return hq.get("code");
    }
    return "";
  }

  function renderAuth() {
    const gc = state.guestConfig || {};
    const suffixes = Array.isArray(gc.email_whitelist_suffix) ? gc.email_whitelist_suffix : [];
    const useCombo = state.authMode === "register" && suffixes.length > 0;
    const prefillInvite = readInviteFromUrl();
    const logoHtml = BOOT.logo
      ? `<img src="${esc(BOOT.logo)}" alt="" />`
      : ICONS.globe;

    rootEl.innerHTML = `
      <div class="auth-page">
        <div class="auth-top-lang">${langSwitcherHtml()}</div>
        <div class="auth-card">
          <div class="auth-brand">
            <div class="auth-logo">${logoHtml}</div>
            <h1 class="auth-title">${esc(BOOT.title)}</h1>
            ${(BOOT.tagline || gc.app_description || BOOT.description) ? `<p class="auth-desc">${esc(BOOT.tagline || gc.app_description || BOOT.description)}</p>` : ""}
          </div>

          <div class="auth-seg" role="tablist">
            <button type="button" data-auth-tab="login" class="${state.authMode === "login" ? "active" : ""}">${esc(t("signIn"))}</button>
            <button type="button" data-auth-tab="register" class="${state.authMode === "register" ? "active" : ""}">${esc(t("signUp"))}</button>
            <button type="button" data-auth-tab="forget" class="${state.authMode === "forget" ? "active" : ""}">${esc(t("resetPw"))}</button>
          </div>

          <form id="authForm">
            <div class="field">
              <label for="aEmail">${esc(t("email"))}</label>
              ${useCombo ? `
                <div class="email-combo">
                  <input id="aEmail" class="input" type="text" required autocomplete="username" placeholder="${esc(t("emailPrefixPlaceholder"))}" />
                  <select id="aSuffix" class="select">${suffixes.map((s) => `<option value="@${esc(s)}">@${esc(s)}</option>`).join("")}</select>
                </div>
              ` : `
                <input id="aEmail" class="input" type="email" required autocomplete="email" placeholder="${esc(t("emailPlaceholder"))}" />
              `}
            </div>

            ${(state.authMode === "register" && gc.is_email_verify) || state.authMode === "forget" ? `
              <div class="field">
                <label for="aCode">${esc(t("emailCode"))}</label>
                <div class="code-row">
                  <input id="aCode" class="input" type="text" required placeholder="${esc(t("codePlaceholder"))}" />
                  <button id="sendCodeBtn" class="btn" type="button" ${state.codeCountdown > 0 ? "disabled" : ""}>
                    ${state.codeCountdown > 0 ? `${state.codeCountdown}s` : esc(t("sendCode"))}
                  </button>
                </div>
              </div>
            ` : ""}

            <div class="field">
              <label for="aPw">${esc(t("password"))}</label>
              <input id="aPw" class="input" type="password" required minlength="6" autocomplete="${state.authMode === "login" ? "current-password" : "new-password"}" placeholder="${esc(t("passwordPlaceholder"))}" />
            </div>

            ${state.authMode !== "login" ? `
              <div class="field">
                <label for="aPw2">${esc(t("confirmPassword"))}</label>
                <input id="aPw2" class="input" type="password" required minlength="6" autocomplete="new-password" placeholder="${esc(t("passwordPlaceholder"))}" />
              </div>
            ` : ""}

            ${state.authMode === "register" ? `
              <div class="field">
                <label for="aInvite">${esc(gc.is_invite_force ? t("inviteCode") : t("inviteOptional"))}</label>
                <input id="aInvite" class="input" type="text" ${gc.is_invite_force ? "required" : ""} value="${esc(prefillInvite)}" placeholder="${esc(t("invitePlaceholder"))}" />
              </div>
            ` : ""}

            <div id="authErr" class="alert-err hidden"></div>

            <button id="authSubmit" class="btn btn-primary btn-lg btn-block" type="submit" style="margin-top:4px">
              ${esc(state.authMode === "login" ? t("signIn") : state.authMode === "register" ? t("signUp") : t("resetPw"))}
            </button>
            ${gc.tos_url ? `<div class="field-hint" style="text-align:center;margin-top:12px"><a href="${esc(gc.tos_url)}" target="_blank" rel="noopener">${esc(t("agreeTos"))}</a></div>` : ""}
          </form>
        </div>
      </div>
    `;

    function getFullEmail() {
      const val = (document.getElementById("aEmail")?.value || "").trim();
      const suf = document.getElementById("aSuffix")?.value || "";
      if (suf && !val.includes("@")) return val + suf;
      return val;
    }

    const sendBtn = document.getElementById("sendCodeBtn");
    if (sendBtn) {
      sendBtn.addEventListener("click", async () => {
        const email = getFullEmail();
        const errEl = document.getElementById("authErr");
        errEl.classList.add("hidden");
        if (!email || !email.includes("@")) {
          errEl.textContent = t("invalidEmail");
          errEl.classList.remove("hidden");
          return;
        }
        sendBtn.disabled = true;
        try {
          await api("/api/v1/passport/comm/sendEmailVerify", { method: "POST", noAuth: true, body: { email } });
          showToast(t("codeSent"), "success");
          state.codeCountdown = 60;
          clearInterval(state.codeTimer);
          state.codeTimer = setInterval(() => {
            state.codeCountdown--;
            const b = document.getElementById("sendCodeBtn");
            if (state.codeCountdown <= 0) {
              clearInterval(state.codeTimer);
              if (b) { b.disabled = false; b.textContent = t("sendCode"); }
            } else if (b) {
              b.textContent = `${state.codeCountdown}s`;
            }
          }, 1000);
        } catch (err) {
          errEl.textContent = err.message;
          errEl.classList.remove("hidden");
          sendBtn.disabled = false;
        }
      });
    }

    document.getElementById("authForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const errEl = document.getElementById("authErr");
      errEl.classList.add("hidden");
      const btn = document.getElementById("authSubmit");
      const email = getFullEmail();
      const password = document.getElementById("aPw").value;

      if (state.authMode !== "login") {
        const pw2 = document.getElementById("aPw2").value;
        if (password !== pw2) {
          errEl.textContent = t("pwMismatch");
          errEl.classList.remove("hidden");
          return;
        }
      }

      btn.disabled = true;
      btn.textContent = state.authMode === "login" ? t("signingIn") : state.authMode === "register" ? t("creatingAcc") : t("resetting");
      try {
        if (state.authMode === "login") {
          const res = await api("/api/v1/passport/auth/login", { method: "POST", noAuth: true, body: { email, password } });
          const authData = res.data && (res.data.auth_data || res.data.token);
          if (!authData) throw new Error("Login succeeded without token");
          setAuthToken(authData);
          await bootstrapUser();
        } else if (state.authMode === "register") {
          const body = { email, password };
          const codeEl = document.getElementById("aCode");
          if (codeEl && codeEl.value.trim()) body.email_code = codeEl.value.trim();
          const invEl = document.getElementById("aInvite");
          if (invEl && invEl.value.trim()) body.invite_code = invEl.value.trim();
          const res = await api("/api/v1/passport/auth/register", { method: "POST", noAuth: true, body });
          const authData = res.data && (res.data.auth_data || res.data.token);
          if (authData) {
            setAuthToken(authData);
            await bootstrapUser();
          } else {
            state.authMode = "login";
            renderApp();
          }
        } else {
          const email_code = document.getElementById("aCode").value.trim();
          await api("/api/v1/passport/auth/forget", { method: "POST", noAuth: true, body: { email, password, email_code } });
          showToast(t("pwUpdated"), "success");
          state.authMode = "login";
          renderApp();
        }
      } catch (err) {
        errEl.textContent = err.message;
        errEl.classList.remove("hidden");
        btn.disabled = false;
        btn.textContent = state.authMode === "login" ? t("signIn") : state.authMode === "register" ? t("signUp") : t("resetPw");
      }
    });
  }

  /* ==================== DATA LOADERS ==================== */
  async function loadDocs() {
    const langCode = state.lang === "zh" ? "zh-CN" : "en-US";
    const altCode = state.lang === "zh" ? "en-US" : "zh-CN";
    try {
      let res = await api(`/api/v1/user/knowledge/fetch?language=${langCode}`);
      let d = res.data || {};
      if (Array.isArray(d) && d.length === 0) d = {};
      if (!Object.keys(d).length) {
        res = await api(`/api/v1/user/knowledge/fetch?language=${altCode}`);
        d = res.data || {};
        if (Array.isArray(d)) d = {};
      }
      state.docs = d;
    } catch { state.docs = {}; }
  }

  async function bootstrapUser() {
    try {
      const [uCfg, info, sub, servers, notices, traffic, plans, orders, invite, tickets] = await Promise.all([
        api("/api/v1/user/comm/config").catch(() => ({ data: {} })),
        api("/api/v1/user/info"),
        api("/api/v1/user/getSubscribe"),
        api("/api/v1/user/server/fetch").catch(() => ({ data: [] })),
        api("/api/v1/user/notice/fetch").catch(() => ({ data: [] })),
        api("/api/v1/user/stat/getTrafficLog").catch(() => ({ data: [] })),
        api("/api/v1/user/plan/fetch").catch(() => ({ data: [] })),
        api("/api/v1/user/order/fetch").catch(() => ({ data: [] })),
        api("/api/v1/user/invite/fetch").catch(() => ({ data: null })),
        api("/api/v1/user/ticket/fetch").catch(() => ({ data: [] }))
      ]);
      state.userConfig = uCfg.data || {};
      state.user = info.data || {};
      state.sub = sub.data || {};
      state.servers = servers.data || [];
      state.notices = notices.data || [];
      state.trafficLog = (traffic.data || []).slice().sort((a, b) => Number(a.record_at) - Number(b.record_at));
      state.plans = plans.data || [];
      state.orders = orders.data || [];
      state.invite = invite.data || null;
      state.tickets = tickets.data || [];
      await loadDocs();
      renderApp();
    } catch (err) {
      if (!state.authToken) return;
      showToast(err.message || t("loadFailed"), "error");
    }
  }

  /* ==================== SUBSCRIPTION IMPORT / QR MODAL ==================== */
  function openImportModal() {
    const url = (state.sub && state.sub.subscribe_url) || "";
    if (!url) { showToast(t("noPlan"), "error"); return; }
    const name = encodeURIComponent(BOOT.title || "Climb");
    const encUrl = encodeURIComponent(url);
    const b64Url = btoa(unescape(encodeURIComponent(url)));
    let qrSvg = "";
    try { qrSvg = window.renderQrSvg ? window.renderQrSvg(url, 196) : ""; } catch { qrSvg = ""; }

    openModal(`
      <div class="modal-head"><h3>${esc(t("importTitle"))}</h3><button class="icon-btn" type="button" data-close-modal aria-label="Close">×</button></div>
      ${qrSvg ? `<div class="qr-box">${qrSvg}<div class="field-hint" style="text-align:center">${esc(t("importHint"))}</div></div>` : ""}
      <div class="import-grid">
        <a class="btn" href="clash://install-config?url=${encUrl}&name=${name}">${ICONS.download}<span>${esc(t("openClash"))}</span></a>
        <a class="btn" href="shadowrocket://add/sub://${b64Url}?remark=${name}">${ICONS.download}<span>${esc(t("openShadowrocket"))}</span></a>
        <a class="btn" href="sing-box://import-remote-profile?url=${encUrl}#${name}">${ICONS.download}<span>${esc(t("openSingbox"))}</span></a>
        <a class="btn" href="hiddify://import/${encUrl}#${name}">${ICONS.download}<span>${esc(t("openHiddify"))}</span></a>
      </div>
      <div class="sub-url-box">
        <span class="sub-url-text">${esc(url)}</span>
        <button id="copySubBtn" class="btn btn-sm btn-primary" type="button">${ICONS.copy}<span>${esc(t("copyUrl"))}</span></button>
      </div>
      <div class="modal-actions single">
        <button class="btn" type="button" data-close-modal>${esc(t("close"))}</button>
      </div>
    `);
    document.getElementById("copySubBtn")?.addEventListener("click", () => copyText(url, t("copiedSub")));
  }

  /* ==================== VIEW RENDERERS ==================== */
  function renderOverview() {
    const sub = state.sub || {};
    const u = state.user || {};
    const usedBytes = Number(sub.u || 0) + Number(sub.d || 0);
    const totalBytes = Number(sub.transfer_enable || 0);
    const pct = totalBytes > 0 ? Math.min(100, (usedBytes / totalBytes) * 100) : 0;
    const barPct = usedBytes > 0 ? Math.max(2, pct) : 0;
    const lvl = pct >= 90 ? "danger" : pct >= 75 ? "warn" : "";

    const nowSec = Math.floor(Date.now() / 1000);
    const hasPlan = Boolean(sub.plan_id && sub.plan);
    const isExpired = hasPlan && sub.expired_at && Number(sub.expired_at) < nowSec;
    const statusPill = !hasPlan
      ? `<span class="pill pill-muted"><span class="pill-dot"></span>${esc(t("noPlan"))}</span>`
      : isExpired
        ? `<span class="pill pill-err"><span class="pill-dot"></span>${esc(t("expiredPlan"))}</span>`
        : `<span class="pill pill-ok"><span class="pill-dot"></span>${esc(t("activePlan"))}</span>`;

    const expText = !hasPlan
      ? "-"
      : !sub.expired_at
        ? t("lifetime")
        : t("expiresOn", { d: fmtDate(sub.expired_at) });

    const resetText = sub.reset_day != null ? t("resetsIn", { d: sub.reset_day }) : "";
    const onlineCnt = state.servers.filter((s) => Number(s.is_online) === 1).length;

    // 14-day traffic chart
    const days = state.trafficLog.slice(-14);
    const maxDay = Math.max(1, ...days.map((d) => Number(d.u || 0) + Number(d.d || 0)));
    if (state.selectedDayIdx < 0 || state.selectedDayIdx >= days.length) state.selectedDayIdx = days.length - 1;
    const selDay = days[state.selectedDayIdx] || null;
    const chartHtml = days.length
      ? `<div class="chart-wrap">
          <div class="chart-bars">
            ${days.map((d, idx) => {
              const tot = Number(d.u || 0) + Number(d.d || 0);
              const hPct = Math.max(4, Math.round((tot / maxDay) * 100));
              const dt = new Date(Number(d.record_at) * 1000);
              const dayLbl = `${dt.getDate()}`;
              return `<div class="chart-col ${idx === state.selectedDayIdx ? "active" : ""}" data-day-idx="${idx}" title="${fmtDate(d.record_at)}: ${fmtBytes(tot)}">
                <div class="chart-bar-bg"><div class="chart-bar-fill" style="height:${hPct}%"></div></div>
                <span class="chart-day">${dayLbl}</span>
              </div>`;
            }).join("")}
          </div>
          ${selDay ? `
            <div class="chart-caption">
              <span>${fmtDate(selDay.record_at)} · ${esc(t("dailyTotal"))}</span>
              <span style="color:var(--text);font-weight:700">${fmtBytes(Number(selDay.u || 0) + Number(selDay.d || 0))} <span style="color:var(--tertiary);font-weight:400">(↑${fmtBytes(selDay.u)} ↓${fmtBytes(selDay.d)})</span></span>
            </div>
          ` : ""}
        </div>`
      : `<div class="empty-state">${esc(t("noTrafficLog"))}</div>`;

    const noticesHtml = state.notices.length
      ? `<div class="notice-list">
          ${state.notices.slice(0, 4).map((n, i) => `
            <button class="notice-item" type="button" data-open-notice="${i}">
              <div class="notice-top">
                <span class="notice-title">${esc(n.title)}</span>
                <span class="notice-date">${fmtDate(n.created_at)}</span>
              </div>
              <div class="notice-snippet">${esc((n.content || "").replace(/[#*`<>]/g, ""))}</div>
            </button>
          `).join("")}
        </div>`
      : `<div class="empty-state" style="padding:24px 12px">${esc(t("noNotices"))}</div>`;

    return `
      <section class="hero">
        <div>
          <h1 class="hero-title">${esc(t("welcomeBack"))}</h1>
          <div class="hero-meta">
            <span>${esc(u.email || "")}</span>
            <span>·</span>
            <span>${esc(expText)}</span>
            ${resetText ? `<span>·</span><span>${esc(resetText)}</span>` : ""}
          </div>
        </div>
      </section>

      <div class="bento-grid">
        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-eyebrow">${esc(t("subscription"))}</div>
              <h2 class="card-title">${esc(hasPlan ? sub.plan.name : t("noPlan"))}</h2>
            </div>
            ${statusPill}
          </div>

          <div class="traffic-box">
            <div class="traffic-nums">
              <span class="traffic-big">${esc(fmtBytes(usedBytes))} <span class="traffic-total">/ ${esc(fmtBytes(totalBytes))}</span></span>
              <span class="mono" style="font-size:12.5px;color:var(--secondary)">${pct.toFixed(1)}%</span>
            </div>
            <div class="progress-track"><div class="progress-fill ${lvl}" style="width:${barPct}%"></div></div>
            <div class="traffic-foot">
              <span>↑ ${esc(t("upload"))} ${esc(fmtBytes(sub.u))} · ↓ ${esc(t("download"))} ${esc(fmtBytes(sub.d))}</span>
              <span>${esc(resetText || expText)}</span>
            </div>
          </div>

          <div class="quick-actions">
            <button class="btn btn-primary" type="button" data-act="open-import" ${sub.subscribe_url ? "" : "disabled"}>${ICONS.qr}<span>${esc(t("quickImport"))}</span></button>
            <button class="btn" type="button" data-act="copy-sub" ${sub.subscribe_url ? "" : "disabled"}>${ICONS.copy}<span>${esc(t("copyUrl"))}</span></button>
            <button class="btn" type="button" data-nav="plans">${esc(t("renew"))}</button>
          </div>
        </section>

        <section class="card">
          <div class="card-head" style="margin-bottom:8px">
            <div>
              <div class="card-eyebrow">${esc(t("monthlyUsage"))}</div>
              <h2 class="card-title">${esc(t("dailyTraffic"))}</h2>
            </div>
          </div>
          ${chartHtml}
        </section>

        <section class="card">
          <div class="card-head">
            <h2 class="card-title">${esc(t("announcements"))}</h2>
            ${state.userConfig.telegram_discuss_link ? `<a class="btn btn-sm" href="${esc(state.userConfig.telegram_discuss_link)}" target="_blank" rel="noopener">${ICONS.send}<span>${esc(t("joinCommunity"))}</span></a>` : ""}
          </div>
          ${noticesHtml}
        </section>

        <section class="card">
          <div class="card-head"><h2 class="card-title">${esc(BOOT.title)}</h2></div>
          <div class="mini-list">
            <div class="mini-tile">
              <div><div class="mini-tile-label">${esc(t("onlineNodes"))}</div><div class="mini-tile-val">${onlineCnt} / ${state.servers.length}</div></div>
              <button class="btn btn-sm" type="button" data-nav="nodes">${esc(t("nodes"))} ›</button>
            </div>
            <div class="mini-tile">
              <div><div class="mini-tile-label">${esc(t("accountBalance"))}</div><div class="mini-tile-val">${esc(fmtMoney(u.balance))}</div></div>
              <span class="pill pill-muted">${esc(t("commissionBalance"))} ${esc(fmtMoney(u.commission_balance))}</span>
            </div>
            <div class="mini-tile">
              <div><div class="mini-tile-label">${esc(t("giftCardQuick"))}</div><div class="mini-tile-desc">${esc(t("giftQuickDesc"))}</div></div>
              <button class="btn btn-sm btn-accent" type="button" data-nav="plans">${esc(t("redeemNow"))}</button>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderNodesBody() {
    const q = state.nodeSearch.trim().toLowerCase();
    const list = q
      ? state.servers.filter((s) => `${s.name} ${s.type} ${(s.tags || []).join(" ")}`.toLowerCase().includes(q))
      : state.servers;
    const hasTags = list.some((s) => Array.isArray(s.tags) && s.tags.length > 0);
    if (!list.length) return `<div class="card"><div class="empty-state">${esc(t("noNodes"))}</div></div>`;

    const rowsD = list.map((s) => {
      const on = Number(s.is_online) === 1;
      const tags = (s.tags || []).map((tg) => `<span class="proto-tag">${esc(tg)}</span>`).join("");
      return `
        <tr>
          <td class="node-list-name">${esc(s.name)}</td>
          <td class="nowrap"><span class="proto-tag">${esc(s.type || "proxy")}</span></td>
          <td class="mono nowrap" style="color:var(--secondary)">${esc(t("rateBadge", { r: s.rate ?? 1 }))}</td>
          ${hasTags ? `<td><div class="node-tags">${tags || `<span style="color:var(--tertiary)">-</span>`}</div></td>` : ""}
          <td class="nowrap" style="text-align:right"><span class="pill ${on ? "pill-ok" : "pill-muted"}"><span class="pill-dot"></span>${esc(on ? t("online") : t("offline"))}</span></td>
        </tr>
      `;
    }).join("");

    const rowsM = list.map((s) => {
      const on = Number(s.is_online) === 1;
      const tags = (s.tags || []).map((tg) => `<span class="proto-tag">${esc(tg)}</span>`).join("");
      return `
        <div class="m-item">
          <div class="m-top">
            <span class="m-title">${esc(s.name)}</span>
            <span class="pill ${on ? "pill-ok" : "pill-muted"}"><span class="pill-dot"></span>${esc(on ? t("online") : t("offline"))}</span>
          </div>
          <div class="node-tags">
            <span class="proto-tag">${esc(s.type || "proxy")}</span>
            <span class="proto-tag">${esc(t("rateBadge", { r: s.rate ?? 1 }))}</span>
            ${tags}
          </div>
        </div>
      `;
    }).join("");

    return `
      <section class="data-card desktop-table"><div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>${esc(t("nodeCol"))}</th>
              <th>${esc(t("protocolCol"))}</th>
              <th>${esc(t("rateCol"))}</th>
              ${hasTags ? `<th>${esc(t("tagsCol"))}</th>` : ""}
              <th style="text-align:right">${esc(t("status"))}</th>
            </tr>
          </thead>
          <tbody>${rowsD}</tbody>
        </table>
      </div></section>
      <section class="mobile-list">${rowsM}</section>
    `;
  }

  function renderNodes() {
    const onCount = state.servers.filter((s) => Number(s.is_online) === 1).length;
    return `
      <section class="hero">
        <div>
          <h1 class="hero-title">${esc(t("nodesTitle"))}</h1>
          <div class="hero-meta">${esc(t("nodesSub", { on: onCount, total: state.servers.length }))}</div>
        </div>
        <div class="search-wrap">
          ${ICONS.search}
          <input id="nodeSearchInput" class="search-input" type="search" value="${esc(state.nodeSearch)}" placeholder="${esc(t("searchNodes"))}" />
        </div>
      </section>
      <div id="nodesListBody">${renderNodesBody()}</div>
    `;
  }

  const PERIOD_KEYS = [
    ["month_price", "monthly"],
    ["quarter_price", "quarterly"],
    ["half_year_price", "halfYear"],
    ["year_price", "yearly"],
    ["two_year_price", "twoYear"],
    ["three_year_price", "threeYear"],
    ["onetime_price", "oneTime"],
    ["reset_price", "resetTraffic"]
  ];

  function renderPlans() {
    const cards = state.plans.map((p) => {
      const avail = PERIOD_KEYS.filter(([k]) => p[k] !== null && p[k] !== undefined);
      if (!avail.length) return "";
      const chosenKey = state.planPeriods[p.id] && avail.some(([k]) => k === state.planPeriods[p.id])
        ? state.planPeriods[p.id]
        : avail[0][0];
      state.planPeriods[p.id] = chosenKey;
      const priceCents = Number(p[chosenKey] || 0);
      const periodLbl = t(avail.find(([k]) => k === chosenKey)[1]);
      return `
        <article class="plan-card">
          <div class="card-head" style="margin-bottom:0">
            <div>
              <div class="card-eyebrow">${esc(p.transfer_enable ? `${p.transfer_enable} GB` : t("planBadge"))}</div>
              <h2 class="card-title">${esc(p.name)}</h2>
            </div>
            ${p.device_limit ? `<span class="pill pill-muted">${esc(t("deviceLimit", { n: p.device_limit }))}</span>` : ""}
          </div>
          <div class="plan-price-row">
            <span class="plan-price">${priceCents === 0 ? esc(t("free")) : esc(fmtMoney(priceCents))}</span>
            <span class="plan-period">/ ${esc(periodLbl)}</span>
          </div>
          <div class="period-pills">
            ${avail.map(([k, lbl]) => `
              <button type="button" class="period-pill ${k === chosenKey ? "active" : ""}" data-plan-period="${p.id}:${k}">${esc(t(lbl))}</button>
            `).join("")}
          </div>
          <div class="plan-desc md-body">${renderSafeMd(p.content || "")}</div>
          <button class="btn btn-primary btn-lg btn-block" type="button" data-buy-plan="${p.id}">${esc(t("subscribeNow"))}</button>
        </article>
      `;
    }).filter(Boolean).join("");

    return `
      <section class="hero">
        <div>
          <h1 class="hero-title">${esc(t("plansTitle"))}</h1>
          <div class="hero-meta">${esc(t("plansSub"))}</div>
        </div>
      </section>

      ${cards ? `<div class="plans-grid">${cards}</div>` : `<div class="card"><div class="empty-state">${esc(t("noPlans"))}</div></div>`}

      <section class="card gift-bar">
        <div>
          <h2 class="card-title" style="font-size:17px">${esc(t("giftTitle"))}</h2>
          <div class="hero-meta" style="margin-top:3px">${esc(t("giftSub"))}</div>
        </div>
        <form id="giftForm" class="gift-form">
          <input id="giftCodeInput" class="input" style="height:38px" required placeholder="${esc(t("giftPlaceholder"))}" />
          <button id="giftSubmitBtn" class="btn btn-accent" type="submit" style="height:38px">${esc(t("redeemBtn"))}</button>
        </form>
      </section>
    `;
  }

  function openCheckoutModal(planId) {
    const plan = state.plans.find((p) => p.id === planId);
    if (!plan) return;
    const period = state.planPeriods[planId] || "month_price";
    const periodName = t((PERIOD_KEYS.find(([k]) => k === period) || [, "monthly"])[1]);
    const baseCents = Number(plan[period] || 0);
    let couponInfo = null;

    function draw() {
      let finalCents = baseCents;
      if (couponInfo) {
        if (couponInfo.type === 1) finalCents = Math.max(0, baseCents - Number(couponInfo.value || 0));
        else if (couponInfo.type === 2) finalCents = Math.max(0, Math.round(baseCents * (100 - Number(couponInfo.value || 0)) / 100));
      }
      openModal(`
        <div class="modal-head"><h3>${esc(t("checkoutTitle"))}</h3><button class="icon-btn" type="button" data-close-modal>×</button></div>
        <div class="modal-summary">
          <div class="ms-row"><span class="ms-k">${esc(t("planLabel"))}</span><span class="ms-v">${esc(plan.name)}</span></div>
          <div class="ms-row"><span class="ms-k">${esc(t("cycleLabel"))}</span><span class="ms-v">${esc(periodName)}</span></div>
          <div class="ms-row"><span class="ms-k">${esc(t("totalLabel"))}</span><span class="ms-v" style="font-weight:700;color:#fff">${finalCents === 0 ? esc(t("free")) : esc(fmtMoney(finalCents))}</span></div>
        </div>
        <div class="field">
          <label for="coCoupon">${esc(t("couponCode"))}</label>
          <div class="code-row">
            <input id="coCoupon" class="input" value="${esc(couponInfo ? couponInfo._code : "")}" placeholder="${esc(t("couponPlaceholder"))}" />
            <button id="coCheckBtn" class="btn" type="button">${esc(t("verifyCoupon"))}</button>
          </div>
        </div>
        <div id="coErr" class="alert-err hidden"></div>
        <div class="modal-actions">
          <button class="btn" type="button" data-close-modal>${esc(t("cancel"))}</button>
          <button id="coSubmit" class="btn btn-primary" type="button">${esc(t("placeOrder"))}</button>
        </div>
      `);

      document.getElementById("coCheckBtn").addEventListener("click", async () => {
        const code = document.getElementById("coCoupon").value.trim();
        const errEl = document.getElementById("coErr");
        errEl.classList.add("hidden");
        if (!code) return;
        try {
          const res = await api("/api/v1/user/coupon/check", { method: "POST", body: { code, plan_id: plan.id } });
          couponInfo = Object.assign({ _code: code }, res.data || {});
          showToast(t("couponApplied"), "success");
          draw();
        } catch (err) {
          errEl.textContent = err.message;
          errEl.classList.remove("hidden");
        }
      });

      document.getElementById("coSubmit").addEventListener("click", async () => {
        const btn = document.getElementById("coSubmit");
        const errEl = document.getElementById("coErr");
        errEl.classList.add("hidden");
        btn.disabled = true;
        try {
          const body = { plan_id: plan.id, period };
          const code = document.getElementById("coCoupon").value.trim();
          if (code) body.coupon_code = code;
          const res = await api("/api/v1/user/order/save", { method: "POST", body });
          const tradeNo = res.data;
          closeModal();
          await bootstrapUser();
          state.tab = "orders";
          renderApp();
          if (tradeNo) openPayOrderModal(tradeNo);
        } catch (err) {
          errEl.textContent = err.message;
          errEl.classList.remove("hidden");
          btn.disabled = false;
        }
      });
    }
    draw();
  }

  async function openPayOrderModal(tradeNo) {
    try {
      const [detRes, pmRes] = await Promise.all([
        api(`/api/v1/user/order/detail?trade_no=${encodeURIComponent(tradeNo)}`),
        api("/api/v1/user/order/getPaymentMethod").catch(() => ({ data: [] }))
      ]);
      const ord = detRes.data || {};
      const methods = pmRes.data || [];
      const isFree = Number(ord.total_amount || 0) <= 0;
      openModal(`
        <div class="modal-head"><h3>${esc(t("payNow"))}</h3><button class="icon-btn" type="button" data-close-modal>×</button></div>
        <div class="modal-summary">
          <div class="ms-row"><span class="ms-k">${esc(t("orderNo"))}</span><span class="ms-v mono">${esc(ord.trade_no)}</span></div>
          <div class="ms-row"><span class="ms-k">${esc(t("planLabel"))}</span><span class="ms-v">${esc(ord.plan ? ord.plan.name : "-")}</span></div>
          <div class="ms-row"><span class="ms-k">${esc(t("totalLabel"))}</span><span class="ms-v" style="font-weight:700">${isFree ? esc(t("free")) : esc(fmtMoney(ord.total_amount))}</span></div>
        </div>
        ${!isFree ? (methods.length ? `
          <div class="field">
            <label for="payMethodSel">${esc(t("selectPayment"))}</label>
            <select id="payMethodSel" class="select">${methods.map((m) => `<option value="${m.id}">${esc(m.name)}</option>`).join("")}</select>
          </div>
        ` : `<div class="alert-err">${esc(t("noPayments"))}</div>`) : ""}
        <div id="payErr" class="alert-err hidden"></div>
        <div class="modal-actions">
          <button class="btn" type="button" data-close-modal>${esc(t("cancel"))}</button>
          <button id="payConfirmBtn" class="btn btn-primary" type="button" ${!isFree && !methods.length ? "disabled" : ""}>${esc(isFree ? t("completeFree") : t("paySubmit"))}</button>
        </div>
      `);

      document.getElementById("payConfirmBtn")?.addEventListener("click", async (e) => {
        e.target.disabled = true;
        const errEl = document.getElementById("payErr");
        errEl.classList.add("hidden");
        try {
          const method = isFree ? null : Number(document.getElementById("payMethodSel").value);
          const res = await api("/api/v1/user/order/checkout", { method: "POST", body: { trade_no: tradeNo, method } });
          if (res.type === -1 || res.data === true) {
            closeModal();
            showToast(t("orderPaid"), "success");
            await bootstrapUser();
          } else if (typeof res.data === "string" && res.data.startsWith("http")) {
            window.open(res.data, "_blank", "noopener");
            closeModal();
          } else {
            closeModal();
            await bootstrapUser();
          }
        } catch (err) {
          errEl.textContent = err.message;
          errEl.classList.remove("hidden");
          e.target.disabled = false;
        }
      });
    } catch (err) {
      showToast(err.message, "error");
    }
  }

  function orderStatusPill(st) {
    const map = {
      0: ["pill-warn", t("stPending")],
      1: ["pill-accent", t("stActivating")],
      2: ["pill-muted", t("stCancelled")],
      3: ["pill-ok", t("stCompleted")],
      4: ["pill-muted", t("stDiscounted")]
    };
    const [cls, lbl] = map[Number(st)] || ["pill-muted", String(st)];
    return `<span class="pill ${cls}"><span class="pill-dot"></span>${esc(lbl)}</span>`;
  }

  function renderOrders() {
    const rowsD = state.orders.map((o) => {
      const pName = (PERIOD_KEYS.find(([k]) => k === o.period) || [, o.period])[1];
      const acts = Number(o.status) === 0
        ? `<div class="row-actions"><button class="btn btn-sm btn-primary" type="button" data-pay-order="${esc(o.trade_no)}">${esc(t("payNow"))}</button><button class="btn btn-sm btn-danger" type="button" data-cancel-order="${esc(o.trade_no)}">${esc(t("cancelOrder"))}</button></div>`
        : `<span style="color:var(--tertiary)">-</span>`;
      return `
        <tr>
          <td class="mono nowrap" style="font-size:12px">${esc(o.trade_no)}</td>
          <td class="nowrap" style="font-weight:600">${esc(o.plan ? o.plan.name : `#${o.plan_id}`)} <span class="proto-tag" style="margin-left:4px">${esc(t(pName))}</span></td>
          <td class="mono nowrap">${Number(o.total_amount || 0) === 0 ? esc(t("free")) : esc(fmtMoney(o.total_amount))}</td>
          <td class="nowrap">${orderStatusPill(o.status)}</td>
          <td class="mono nowrap" style="color:var(--secondary)">${fmtDateTime(o.created_at)}</td>
          <td class="nowrap">${acts}</td>
        </tr>
      `;
    }).join("");

    const rowsM = state.orders.map((o) => `
      <div class="m-item">
        <div class="m-top">
          <span class="m-title">${esc(o.plan ? o.plan.name : `#${o.plan_id}`)}</span>
          ${orderStatusPill(o.status)}
        </div>
        <div class="m-meta">
          <span class="mono">${Number(o.total_amount || 0) === 0 ? esc(t("free")) : esc(fmtMoney(o.total_amount))}</span>
          <span>·</span>
          <span class="mono">${fmtDateTime(o.created_at)}</span>
        </div>
        <div class="mono" style="font-size:11px;color:var(--tertiary);word-break:break-all">${esc(o.trade_no)}</div>
        ${Number(o.status) === 0 ? `<div class="row-actions" style="margin-top:4px"><button class="btn btn-sm btn-primary" type="button" data-pay-order="${esc(o.trade_no)}">${esc(t("payNow"))}</button><button class="btn btn-sm btn-danger" type="button" data-cancel-order="${esc(o.trade_no)}">${esc(t("cancelOrder"))}</button></div>` : ""}
      </div>
    `).join("");

    return `
      <section class="hero">
        <div>
          <h1 class="hero-title">${esc(t("ordersTitle"))}</h1>
          <div class="hero-meta">${esc(t("ordersSub"))}</div>
        </div>
      </section>
      ${state.orders.length ? `
        <section class="data-card desktop-table"><div class="table-wrap">
          <table>
            <thead><tr><th>${esc(t("orderNo"))}</th><th>${esc(t("planLabel"))}</th><th>${esc(t("amount"))}</th><th>${esc(t("status"))}</th><th>${esc(t("createdAt"))}</th><th>${esc(t("actions"))}</th></tr></thead>
            <tbody>${rowsD}</tbody>
          </table>
        </div></section>
        <section class="mobile-list">${rowsM}</section>
      ` : `<div class="card"><div class="empty-state">${esc(t("noOrders"))}</div></div>`}
    `;
  }

  function renderInvite() {
    const inv = state.invite || { codes: [], stat: [0, 0, 0, 0, 0] };
    const st = inv.stat || [0, 0, 0, 0, 0];
    const codes = inv.codes || [];
    const origin = location.origin;

    const rowsD = codes.map((c) => `
      <tr>
        <td class="mono" style="font-weight:700">${esc(c.code)}</td>
        <td class="mono" style="color:var(--secondary)">${fmtDateTime(c.created_at)}</td>
        <td class="nowrap">
          <div class="row-actions">
            <button class="btn btn-sm" type="button" data-copy-invite="${esc(`${origin}/#/register?code=${c.code}`)}">${ICONS.copy}<span>${esc(t("copyLink"))}</span></button>
            <button class="btn btn-sm btn-danger" type="button" data-delete-invite="${esc(c.code)}">${ICONS.trash}<span>${esc(t("deleteBtn"))}</span></button>
          </div>
        </td>
      </tr>
    `).join("");

    const rowsM = codes.map((c) => `
      <div class="m-item">
        <div class="m-top">
          <span class="m-title mono">${esc(c.code)}</span>
          <div class="row-actions">
            <button class="btn btn-sm" type="button" data-copy-invite="${esc(`${origin}/#/register?code=${c.code}`)}">${ICONS.copy}<span>${esc(t("copyLink"))}</span></button>
            <button class="btn btn-sm btn-danger" type="button" data-delete-invite="${esc(c.code)}" aria-label="${esc(t("deleteBtn"))}">${ICONS.trash}</button>
          </div>
        </div>
        <div class="m-meta"><span class="mono">${fmtDateTime(c.created_at)}</span></div>
      </div>
    `).join("");

    return `
      <section class="hero">
        <div>
          <h1 class="hero-title">${esc(t("inviteTitle"))}</h1>
          <div class="hero-meta">${esc(t("inviteSub"))}</div>
        </div>
        <div class="hero-actions">
          <button class="btn" type="button" data-act="open-transfer">${esc(t("transferBtn"))}</button>
          ${!state.userConfig.withdraw_close ? `<button class="btn" type="button" data-act="open-withdraw">${esc(t("withdrawBtn"))}</button>` : ""}
          <button class="btn btn-primary" type="button" data-act="gen-invite">${ICONS.plus}<span>${esc(t("genInvite"))}</span></button>
        </div>
      </section>

      <div class="kpi-grid-4">
        <div class="kpi-card"><div class="kpi-k">${esc(t("invitedUsers"))}</div><div class="kpi-v">${Number(st[0] || 0)}</div></div>
        <div class="kpi-card"><div class="kpi-k">${esc(t("commRate"))}</div><div class="kpi-v">${Number(st[3] || 0)}%</div></div>
        <div class="kpi-card"><div class="kpi-k">${esc(t("pendingComm"))}</div><div class="kpi-v">${esc(fmtMoney(st[2]))}</div></div>
        <div class="kpi-card"><div class="kpi-k">${esc(t("availComm"))}</div><div class="kpi-v">${esc(fmtMoney(st[4]))}</div></div>
      </div>

      ${codes.length ? `
        <section class="data-card desktop-table"><div class="table-wrap">
          <table>
            <thead><tr><th>${esc(t("inviteCodeCol"))}</th><th>${esc(t("createdAt"))}</th><th>${esc(t("actions"))}</th></tr></thead>
            <tbody>${rowsD}</tbody>
          </table>
        </div></section>
        <section class="mobile-list">${rowsM}</section>
      ` : `<div class="card"><div class="empty-state">${esc(t("noInviteCodes"))}</div></div>`}
    `;
  }

  function renderDocsBody() {
    const cats = Object.keys(state.docs || {});
    const allItems = [];
    for (const cat of cats) {
      for (const item of (state.docs[cat] || [])) allItems.push(Object.assign({ _cat: cat }, item));
    }
    const q = state.docSearch.trim().toLowerCase();
    const filtered = allItems.filter((it) => {
      if (state.docCat !== "all" && it._cat !== state.docCat) return false;
      if (q && !`${it.title} ${it._cat}`.toLowerCase().includes(q)) return false;
      return true;
    });

    return filtered.length ? `
      <div class="kb-grid">
        ${filtered.map((it) => `
          <button class="kb-card" type="button" data-open-doc="${it.id}">
            <span class="proto-tag" style="width:fit-content">${esc(it._cat)}</span>
            <div class="notice-title" style="margin-top:4px">${esc(it.title)}</div>
            <div class="notice-date">${fmtDate(it.updated_at)}</div>
          </button>
        `).join("")}
      </div>
    ` : `<div class="card"><div class="empty-state">${esc(t("noDocs"))}</div></div>`;
  }

  function renderDocs() {
    const cats = Object.keys(state.docs || {});
    return `
      <section class="hero">
        <div>
          <h1 class="hero-title">${esc(t("docsTitle"))}</h1>
          <div class="hero-meta">${esc(t("docsSub"))}</div>
        </div>
        <div class="search-wrap">
          ${ICONS.search}
          <input id="docSearchInput" class="search-input" type="search" value="${esc(state.docSearch)}" placeholder="${esc(t("searchDocs"))}" />
        </div>
      </section>

      ${cats.length ? `
        <div class="toolbar">
          <div class="filter-pills">
            <button type="button" class="filter-pill ${state.docCat === "all" ? "active" : ""}" data-doc-cat="all">${esc(t("allCats"))}</button>
            ${cats.map((c) => `<button type="button" class="filter-pill ${state.docCat === c ? "active" : ""}" data-doc-cat="${esc(c)}">${esc(c)}</button>`).join("")}
          </div>
        </div>
      ` : ""}

      <div id="docsListBody">${renderDocsBody()}</div>
    `;
  }

  function renderTickets() {
    const prioMap = { 0: t("prioLow"), 1: t("prioMed"), 2: t("prioHigh") };
    const rowsD = state.tickets.map((tk) => `
      <tr>
        <td style="font-weight:600">${esc(tk.subject)}</td>
        <td class="nowrap"><span class="proto-tag">${esc(prioMap[tk.level] || tk.level)}</span></td>
        <td class="nowrap"><span class="pill ${Number(tk.status) === 0 ? "pill-ok" : "pill-muted"}"><span class="pill-dot"></span>${esc(Number(tk.status) === 0 ? t("tkOpen") : t("tkClosed"))}</span></td>
        <td class="mono nowrap" style="color:var(--secondary)">${fmtDateTime(tk.updated_at)}</td>
        <td class="nowrap"><button class="btn btn-sm" type="button" data-open-ticket="${tk.id}">${esc(t("viewTicket"))}</button></td>
      </tr>
    `).join("");

    const rowsM = state.tickets.map((tk) => `
      <div class="m-item">
        <div class="m-top">
          <span class="m-title">${esc(tk.subject)}</span>
          <span class="pill ${Number(tk.status) === 0 ? "pill-ok" : "pill-muted"}"><span class="pill-dot"></span>${esc(Number(tk.status) === 0 ? t("tkOpen") : t("tkClosed"))}</span>
        </div>
        <div class="m-meta"><span>${esc(prioMap[tk.level] || "")}</span><span>·</span><span class="mono">${fmtDateTime(tk.updated_at)}</span></div>
        <div><button class="btn btn-sm" type="button" data-open-ticket="${tk.id}">${esc(t("viewTicket"))}</button></div>
      </div>
    `).join("");

    return `
      <section class="hero">
        <div>
          <h1 class="hero-title">${esc(t("ticketsTitle"))}</h1>
          <div class="hero-meta">${esc(t("ticketsSub"))}</div>
        </div>
        <button class="btn btn-primary" type="button" data-act="new-ticket">${ICONS.plus}<span>${esc(t("newTicket"))}</span></button>
      </section>
      ${state.tickets.length ? `
        <section class="data-card desktop-table"><div class="table-wrap">
          <table>
            <thead><tr><th>${esc(t("subject"))}</th><th>${esc(t("priority"))}</th><th>${esc(t("status"))}</th><th>${esc(t("createdAt"))}</th><th>${esc(t("actions"))}</th></tr></thead>
            <tbody>${rowsD}</tbody>
          </table>
        </div></section>
        <section class="mobile-list">${rowsM}</section>
      ` : `<div class="card"><div class="empty-state">${esc(t("noTickets"))}</div></div>`}
    `;
  }

  /* ==================== MODALS: ACCOUNT, TICKET, INVITE, DOC ==================== */
  function currentTokenId() {
    const raw = String(state.authToken || "").replace(/^Bearer\s+/i, "").trim();
    const pipe = raw.indexOf("|");
    if (pipe > 0) {
      const id = Number(raw.slice(0, pipe));
      if (Number.isFinite(id) && id > 0) return id;
    }
    return null;
  }

  function normalizeSessions(raw, serverCurrentId = null) {
    const curId = serverCurrentId !== null ? Number(serverCurrentId) : currentTokenId();
    const list = [];
    if (Array.isArray(raw)) {
      for (const s of raw) {
        if (!s || typeof s !== "object") continue;
        const sid = String(s.id ?? s.name ?? "");
        if (!sid) continue;
        const isCurrent = Boolean(s.is_current) || (curId !== null && Number(s.id) === curId);
        const sortTs = Date.parse(s.last_used_at || s.updated_at || s.created_at || "") || 0;
        const title = s.ip
          ? s.ip
          : `${t("sessionItem", { id: s.id ?? "-" })}${s.name ? ` · ${String(s.name).slice(0, 8)}` : ""}`;
        const subParts = [];
        if (s.ua) subParts.push(String(s.ua).slice(0, 48));
        else {
          subParts.push(s.last_used_at ? t("lastActive", { t: fmtDateTime(s.last_used_at) }) : t("neverUsed"));
          if (s.created_at) subParts.push(t("createdOn", { t: fmtDateTime(s.created_at) }));
        }
        list.push({ sid, isCurrent, sortTs, title, subtitle: subParts.join(" · ") });
      }
    } else if (raw && typeof raw === "object") {
      for (const [sid, s] of Object.entries(raw)) {
        if (!s || typeof s !== "object") continue;
        list.push({
          sid: String(s.id ?? sid),
          isCurrent: Boolean(s.is_current),
          sortTs: Number(s.login_at || s.created_at || 0) * 1000,
          title: s.ip || t("sessionItem", { id: sid }),
          subtitle: s.ua ? String(s.ua).slice(0, 48) : (s.login_at ? fmtDateTime(s.login_at) : "")
        });
      }
    }
    list.sort((a, b) => (b.isCurrent - a.isCurrent) || (b.sortTs - a.sortTs));
    return list;
  }

  async function openAccountModal() {
    const u = state.user || {};
    let rawSessions = [];
    let currentSessionId = null;
    try {
      const sRes = await api("/api/v1/user/session/active");
      if (sRes.data && Array.isArray(sRes.data.sessions)) {
        rawSessions = sRes.data.sessions;
        currentSessionId = sRes.data.current_session_id ?? null;
      } else {
        rawSessions = sRes.data || [];
      }
    } catch {
      try {
        const sRes = await api("/api/v1/user/getActiveSession");
        rawSessions = sRes.data || [];
      } catch { rawSessions = []; }
    }
    const sessList = normalizeSessions(rawSessions, currentSessionId);
    const hasCurrent = sessList.some((s) => s.isCurrent);
    const otherSessions = hasCurrent ? sessList.filter((s) => !s.isCurrent) : [];

    openModal(`
      <div class="modal-head"><h3>${esc(t("accountTitle"))}</h3><button class="icon-btn" type="button" data-close-modal>×</button></div>
      <div class="modal-summary">
        <div class="ms-row"><span class="ms-k">${esc(t("email"))}</span><span class="ms-v">${esc(u.email)}</span></div>
        <div class="ms-row"><span class="ms-k">${esc(t("joined"))}</span><span class="ms-v">${fmtDate(u.created_at)}</span></div>
        <div class="ms-row"><span class="ms-k">${esc(t("balance"))}</span><span class="ms-v">${esc(fmtMoney(u.balance))}</span></div>
      </div>

      <div class="field">
        <label class="toggle-row"><span>${esc(t("remindExpire"))}</span><input id="accRemExp" class="toggle-switch" type="checkbox" ${u.remind_expire ? "checked" : ""} /></label>
      </div>
      <div class="field">
        <label class="toggle-row"><span>${esc(t("remindTraffic"))}</span><input id="accRemTraf" class="toggle-switch" type="checkbox" ${u.remind_traffic ? "checked" : ""} /></label>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,0.035);border:1px solid var(--hairline);margin-bottom:16px">
        <div>
          <div style="font-size:13px;font-weight:600">${esc(t("resetSubTitle"))}</div>
          <div style="font-size:11.5px;color:var(--tertiary)">${esc(t("resetSubDesc"))}</div>
        </div>
        <button id="accResetSub" class="btn btn-sm btn-danger" type="button">${esc(t("resetSubBtn"))}</button>
      </div>

      <form id="accPwForm">
        <div class="field"><label for="accOldPw">${esc(t("oldPw"))}</label><input id="accOldPw" class="input" type="password" required /></div>
        <div class="field"><label for="accNewPw">${esc(t("newPw"))}</label><input id="accNewPw" class="input" type="password" required minlength="8" /></div>
        <div id="accPwErr" class="alert-err hidden"></div>
        <button class="btn btn-primary btn-block" type="submit">${esc(t("updatePw"))}</button>
      </form>

      ${sessList.length ? `
        <div style="margin-top:18px">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px">
            <div class="card-eyebrow" style="margin-bottom:0">${esc(t("activeSessions"))} (${sessList.length})</div>
            ${otherSessions.length >= 1 ? `<button id="revokeOthersBtn" class="btn btn-sm btn-ghost" style="height:26px;font-size:11.5px;color:#ff6961" type="button">${esc(t("revokeOthers"))}</button>` : ""}
          </div>
          <div class="mini-list sess-list">
            ${sessList.map((s) => `
              <div class="mini-tile" style="padding:10px 13px;flex-wrap:nowrap">
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <span style="font-size:12.5px;font-weight:600;color:var(--text)" class="mono">${esc(s.title)}</span>
                    ${s.isCurrent ? `<span class="pill pill-ok" style="height:20px;padding:0 8px;font-size:10.5px"><span class="pill-dot"></span>${esc(t("currentSession"))}</span>` : ""}
                  </div>
                  ${s.subtitle ? `<div style="font-size:11px;color:var(--tertiary);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(s.subtitle)}</div>` : ""}
                </div>
                ${s.isCurrent ? "" : `<button class="btn btn-sm btn-danger" type="button" data-revoke-sess="${esc(s.sid)}">${esc(t("revoke"))}</button>`}
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}
    `, true);

    const saveNotif = async () => {
      try {
        await api("/api/v1/user/update", {
          method: "POST",
          body: {
            remind_expire: document.getElementById("accRemExp").checked ? 1 : 0,
            remind_traffic: document.getElementById("accRemTraf").checked ? 1 : 0
          }
        });
        state.user.remind_expire = document.getElementById("accRemExp").checked;
        state.user.remind_traffic = document.getElementById("accRemTraf").checked;
        showToast(t("saved"), "success");
      } catch (err) { showToast(err.message, "error"); }
    };
    document.getElementById("accRemExp").addEventListener("change", saveNotif);
    document.getElementById("accRemTraf").addEventListener("change", saveNotif);

    document.getElementById("accResetSub").addEventListener("click", async (e) => {
      e.target.disabled = true;
      try {
        await api("/api/v1/user/resetSecurity");
        showToast(t("resetSubDone"), "success");
        await bootstrapUser();
        closeModal();
      } catch (err) { showToast(err.message, "error"); e.target.disabled = false; }
    });

    document.getElementById("accPwForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const errEl = document.getElementById("accPwErr");
      errEl.classList.add("hidden");
      try {
        await api("/api/v1/user/changePassword", {
          method: "POST",
          body: {
            old_password: document.getElementById("accOldPw").value,
            new_password: document.getElementById("accNewPw").value
          }
        });
        closeModal();
        setAuthToken("");
        showToast(t("pwUpdated"), "success");
        renderApp();
      } catch (err) { errEl.textContent = err.message; errEl.classList.remove("hidden"); }
    });

    modalBox.querySelectorAll("[data-revoke-sess]").forEach((b) => {
      b.addEventListener("click", async () => {
        b.disabled = true;
        try {
          await api("/api/v1/user/removeActiveSession", { method: "POST", body: { session_id: b.dataset.revokeSess } });
          showToast(t("sessionRevoked"), "success");
          openAccountModal();
        } catch (err) { showToast(err.message, "error"); b.disabled = false; }
      });
    });

    document.getElementById("revokeOthersBtn")?.addEventListener("click", async (ev) => {
      const btn = ev.currentTarget;
      btn.disabled = true;
      try {
        await api("/api/v1/user/session/revoke-others", { method: "POST" });
        showToast(t("othersRevoked"), "success");
        openAccountModal();
      } catch (err) { showToast(err.message, "error"); btn.disabled = false; }
    });
  }

  function openNewTicketModal() {
    openModal(`
      <div class="modal-head"><h3>${esc(t("newTicket"))}</h3><button class="icon-btn" type="button" data-close-modal>×</button></div>
      <form id="tkForm">
        <div class="field"><label for="tkSubj">${esc(t("subject"))}</label><input id="tkSubj" class="input" required /></div>
        <div class="field">
          <label for="tkLvl">${esc(t("priority"))}</label>
          <select id="tkLvl" class="select">
            <option value="0">${esc(t("prioLow"))}</option>
            <option value="1" selected>${esc(t("prioMed"))}</option>
            <option value="2">${esc(t("prioHigh"))}</option>
          </select>
        </div>
        <div class="field"><label for="tkMsg">${esc(t("message"))}</label><textarea id="tkMsg" class="textarea" required></textarea></div>
        <div id="tkErr" class="alert-err hidden"></div>
        <div class="modal-actions">
          <button class="btn" type="button" data-close-modal>${esc(t("cancel"))}</button>
          <button class="btn btn-primary" type="submit">${esc(t("confirm"))}</button>
        </div>
      </form>
    `);
    document.getElementById("tkForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const errEl = document.getElementById("tkErr");
      errEl.classList.add("hidden");
      try {
        await api("/api/v1/user/ticket/save", {
          method: "POST",
          body: {
            subject: document.getElementById("tkSubj").value.trim(),
            level: Number(document.getElementById("tkLvl").value),
            message: document.getElementById("tkMsg").value.trim()
          }
        });
        closeModal();
        showToast(t("ticketCreated"), "success");
        await bootstrapUser();
      } catch (err) { errEl.textContent = err.message; errEl.classList.remove("hidden"); }
    });
  }

  async function openTicketThreadModal(id) {
    try {
      const res = await api(`/api/v1/user/ticket/fetch?id=${id}`);
      const tk = res.data || {};
      const msgs = tk.message || [];
      const isOpen = Number(tk.status) === 0;
      openModal(`
        <div class="modal-head"><h3>${esc(tk.subject || `#${id}`)}</h3><button class="icon-btn" type="button" data-close-modal>×</button></div>
        <div class="chat-thread">
          ${msgs.map((m) => `
            <div class="chat-msg ${m.is_me ? "me" : "staff"}">
              <div>${esc(m.message)}</div>
              <div class="chat-time">${fmtDateTime(m.created_at)}</div>
            </div>
          `).join("")}
        </div>
        ${isOpen ? `
          <form id="tkReplyForm">
            <div class="field"><textarea id="tkReplyInput" class="textarea" style="min-height:70px" required placeholder="${esc(t("replyPlaceholder"))}"></textarea></div>
            <div class="modal-actions">
              <button id="tkCloseBtn" class="btn btn-danger" type="button">${esc(t("closeTicket"))}</button>
              <button class="btn btn-primary" type="submit">${esc(t("sendReply"))}</button>
            </div>
          </form>
        ` : `<div class="modal-actions single"><button class="btn" type="button" data-close-modal>${esc(t("close"))}</button></div>`}
      `, true);

      document.getElementById("tkReplyForm")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const message = document.getElementById("tkReplyInput").value.trim();
        if (!message) return;
        try {
          await api("/api/v1/user/ticket/reply", { method: "POST", body: { id, message } });
          openTicketThreadModal(id);
        } catch (err) { showToast(err.message, "error"); }
      });
      document.getElementById("tkCloseBtn")?.addEventListener("click", async () => {
        try {
          await api("/api/v1/user/ticket/close", { method: "POST", body: { id } });
          closeModal();
          await bootstrapUser();
        } catch (err) { showToast(err.message, "error"); }
      });
    } catch (err) { showToast(err.message, "error"); }
  }

  /* ==================== MAIN SHELL RENDER ==================== */
  function renderShell() {
    const tabs = [
      ["overview", t("overview"), ICONS.navOverview],
      ["nodes", t("nodes"), ICONS.navNodes],
      ["plans", t("plans"), ICONS.navPlans],
      ["orders", t("orders"), ICONS.navOrders],
      ["invite", t("invite"), ICONS.navInvite],
      ["docs", t("docs"), ICONS.navDocs],
      ["tickets", t("tickets"), ICONS.navTickets]
    ];
    const tabsHtml = tabs.map(([k, lbl]) => `<button class="nav-tab ${state.tab === k ? "active" : ""}" type="button" data-nav="${k}">${esc(lbl)}</button>`).join("");
    const drawerNavHtml = tabs.map(([k, lbl, icon]) => `
      <button class="drawer-item ${state.tab === k ? "active" : ""}" type="button" data-nav="${k}">
        <span class="drawer-item-icon">${icon}</span>
        <span>${esc(lbl)}</span>
      </button>
    `).join("");
    const logoHtml = BOOT.logo ? `<img src="${esc(BOOT.logo)}" alt="" />` : ICONS.globe;
    const email = (state.user && state.user.email) || "";

    let bodyHtml = "";
    if (state.tab === "overview") bodyHtml = renderOverview();
    else if (state.tab === "nodes") bodyHtml = renderNodes();
    else if (state.tab === "plans") bodyHtml = renderPlans();
    else if (state.tab === "orders") bodyHtml = renderOrders();
    else if (state.tab === "invite") bodyHtml = renderInvite();
    else if (state.tab === "docs") bodyHtml = renderDocs();
    else if (state.tab === "tickets") bodyHtml = renderTickets();

    document.body.classList.toggle("drawer-open", state.drawerOpen);

    rootEl.innerHTML = `
      <header class="nav">
        <div class="nav-inner">
          <div class="nav-left">
            <button id="menuToggleBtn" class="menu-toggle-btn" type="button" data-toggle-drawer aria-label="Menu" aria-expanded="${state.drawerOpen ? "true" : "false"}">${ICONS.menu}</button>
            <div class="brand" data-nav="overview">
              <div class="brand-mark">${logoHtml}</div>
              <span class="brand-name">${esc(BOOT.title)}</span>
            </div>
          </div>
          <nav class="nav-tabs" aria-label="Primary navigation">${tabsHtml}</nav>
          <div class="nav-right">
            ${langSwitcherHtml()}
            <button class="nav-user-btn" type="button" data-act="open-account" title="${esc(t("account"))}">
              ${ICONS.user}
              <span class="nav-user-email">${esc(email)}</span>
            </button>
            <button class="icon-btn" type="button" data-act="refresh" aria-label="${esc(t("refresh"))}" title="${esc(t("refresh"))}">${ICONS.refresh}</button>
            <button class="icon-btn nav-logout-btn" type="button" data-act="logout" aria-label="${esc(t("signOut"))}" title="${esc(t("signOut"))}">${ICONS.logout}</button>
          </div>
        </div>
      </header>

      <div id="drawerBackdrop" class="drawer-backdrop ${state.drawerOpen ? "open" : ""}" data-close-drawer></div>
      <aside id="mobileDrawer" class="mobile-drawer ${state.drawerOpen ? "open" : ""}" aria-label="Mobile navigation">
        <div class="drawer-head">
          <div class="brand" data-nav="overview">
            <div class="brand-mark">${logoHtml}</div>
            <span class="brand-name">${esc(BOOT.title)}</span>
          </div>
          <button class="icon-btn" type="button" data-close-drawer aria-label="${esc(t("close"))}">×</button>
        </div>
        <nav class="drawer-nav">${drawerNavHtml}</nav>
        <div class="drawer-foot">
          <button class="drawer-user-card" type="button" data-act="open-account">
            <span class="drawer-item-icon">${ICONS.user}</span>
            <span class="drawer-user-email">${esc(email || t("account"))}</span>
          </button>
          <button class="btn btn-block drawer-logout" type="button" data-act="logout">${ICONS.logout}<span>${esc(t("signOut"))}</span></button>
        </div>
      </aside>

      <main class="main">${bodyHtml}</main>
    `;

    // Bind dynamic view inputs (in-place DOM update so input never re-mounts or flickers)
    const nSearch = document.getElementById("nodeSearchInput");
    if (nSearch) {
      nSearch.addEventListener("input", () => {
        state.nodeSearch = nSearch.value;
        const body = document.getElementById("nodesListBody");
        if (body) body.innerHTML = renderNodesBody();
      });
    }
    const dSearch = document.getElementById("docSearchInput");
    if (dSearch) {
      dSearch.addEventListener("input", () => {
        state.docSearch = dSearch.value;
        const body = document.getElementById("docsListBody");
        if (body) body.innerHTML = renderDocsBody();
      });
    }
    const giftForm = document.getElementById("giftForm");
    if (giftForm) {
      giftForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const code = document.getElementById("giftCodeInput").value.trim();
        const btn = document.getElementById("giftSubmitBtn");
        if (!code) return;
        btn.disabled = true;
        try {
          await api("/api/v1/user/gift-card/redeem", { method: "POST", body: { code } });
          showToast(t("giftSuccess"), "success");
          document.getElementById("giftCodeInput").value = "";
          await bootstrapUser();
        } catch (err) {
          showToast(err.message, "error");
          btn.disabled = false;
        }
      });
    }
  }

  function renderApp() {
    if (!state.authToken) {
      state.drawerOpen = false;
      document.body.classList.remove("drawer-open");
      renderAuth();
    } else {
      renderShell();
    }
  }

  /* ==================== GLOBAL DELEGATED EVENTS ==================== */
  rootEl.addEventListener("click", async (e) => {
    if (e.target.closest("[data-toggle-drawer]")) return setDrawer(!state.drawerOpen);
    if (e.target.closest("[data-close-drawer]")) return setDrawer(false);

    const langBtn = e.target.closest("[data-set-lang]");
    if (langBtn) return setLang(langBtn.dataset.setLang);

    const authTab = e.target.closest("[data-auth-tab]");
    if (authTab) { state.authMode = authTab.dataset.authTab; return renderAuth(); }

    const navBtn = e.target.closest("[data-nav]");
    if (navBtn) {
      state.tab = navBtn.dataset.nav;
      state.drawerOpen = false;
      document.body.classList.remove("drawer-open");
      renderShell();
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    const dayCol = e.target.closest("[data-day-idx]");
    if (dayCol) { state.selectedDayIdx = Number(dayCol.dataset.dayIdx); return renderShell(); }

    const noticeBtn = e.target.closest("[data-open-notice]");
    if (noticeBtn) {
      const n = state.notices[Number(noticeBtn.dataset.openNotice)];
      if (!n) return;
      openModal(`
        <div class="modal-head"><h3>${esc(n.title)}</h3><button class="icon-btn" type="button" data-close-modal>×</button></div>
        <div class="notice-date" style="margin-bottom:12px">${fmtDateTime(n.created_at)}</div>
        <div class="md-body">${renderSafeMd(n.content || "")}</div>
        <div class="modal-actions single"><button class="btn btn-primary" type="button" data-close-modal>${esc(t("close"))}</button></div>
      `, true);
      return;
    }

    const ppBtn = e.target.closest("[data-plan-period]");
    if (ppBtn) {
      const [pid, key] = ppBtn.dataset.planPeriod.split(":");
      state.planPeriods[Number(pid)] = key;
      return renderShell();
    }

    const buyBtn = e.target.closest("[data-buy-plan]");
    if (buyBtn) return openCheckoutModal(Number(buyBtn.dataset.buyPlan));

    const payBtn = e.target.closest("[data-pay-order]");
    if (payBtn) return openPayOrderModal(payBtn.dataset.payOrder);

    const cancelBtn = e.target.closest("[data-cancel-order]");
    if (cancelBtn) {
      cancelBtn.disabled = true;
      try {
        await api("/api/v1/user/order/cancel", { method: "POST", body: { trade_no: cancelBtn.dataset.cancelOrder } });
        showToast(t("orderCancelled"), "success");
        await bootstrapUser();
      } catch (err) { showToast(err.message, "error"); cancelBtn.disabled = false; }
      return;
    }

    const copyInv = e.target.closest("[data-copy-invite]");
    if (copyInv) return copyText(copyInv.dataset.copyInvite, t("copiedLink"));

    const delInv = e.target.closest("[data-delete-invite]");
    if (delInv) {
      const code = delInv.dataset.deleteInvite;
      openModal(`
        <div class="modal-head"><h3>${esc(t("deleteInviteTitle"))}</h3><button class="icon-btn" type="button" data-close-modal>×</button></div>
        <div class="modal-summary">
          <div class="ms-row"><span class="ms-k">${esc(t("inviteCodeCol"))}</span><span class="ms-v mono" style="font-weight:700">${esc(code)}</span></div>
        </div>
        <p style="font-size:13px;color:var(--secondary);line-height:1.55">${esc(t("deleteInviteDesc"))}</p>
        <div class="modal-actions">
          <button class="btn" type="button" data-close-modal>${esc(t("cancel"))}</button>
          <button id="confirmDelInvBtn" class="btn btn-danger" type="button">${ICONS.trash}<span>${esc(t("deleteBtn"))}</span></button>
        </div>
      `);
      document.getElementById("confirmDelInvBtn")?.addEventListener("click", async (ev) => {
        const b = ev.currentTarget;
        b.disabled = true;
        try {
          await api("/api/v1/user/invite/delete", { method: "POST", body: { code } });
          closeModal();
          showToast(t("inviteDeleted"), "success");
          await bootstrapUser();
        } catch (err) {
          showToast(err.message, "error");
          b.disabled = false;
        }
      });
      return;
    }

    const docCat = e.target.closest("[data-doc-cat]");
    if (docCat) { state.docCat = docCat.dataset.docCat; return renderShell(); }

    const openDoc = e.target.closest("[data-open-doc]");
    if (openDoc) {
      try {
        const res = await api(`/api/v1/user/knowledge/fetch?id=${openDoc.dataset.openDoc}&language=${state.lang === "zh" ? "zh-CN" : "en-US"}`);
        const d = res.data || {};
        openModal(`
          <div class="modal-head"><h3>${esc(d.title || "")}</h3><button class="icon-btn" type="button" data-close-modal>×</button></div>
          <div class="md-body">${renderSafeMd(d.body || "")}</div>
          <div class="modal-actions single"><button class="btn btn-primary" type="button" data-close-modal>${esc(t("close"))}</button></div>
        `, true);
      } catch (err) { showToast(err.message, "error"); }
      return;
    }

    const openTk = e.target.closest("[data-open-ticket]");
    if (openTk) return openTicketThreadModal(Number(openTk.dataset.openTicket));

    const actBtn = e.target.closest("[data-act]");
    if (!actBtn) return;
    const act = actBtn.dataset.act;
    if (act === "open-import") return openImportModal();
    if (act === "copy-sub") return copyText((state.sub && state.sub.subscribe_url) || "", t("copiedSub"));
    if (act === "open-account") { setDrawer(false); return openAccountModal(); }
    if (act === "refresh") { setDrawer(false); return bootstrapUser(); }
    if (act === "logout") { setDrawer(false); setAuthToken(""); return renderApp(); }
    if (act === "new-ticket") return openNewTicketModal();
    if (act === "gen-invite") {
      actBtn.disabled = true;
      try {
        await api("/api/v1/user/invite/save");
        await bootstrapUser();
      } catch (err) { showToast(err.message, "error"); actBtn.disabled = false; }
      return;
    }
    if (act === "open-transfer") {
      openModal(`
        <div class="modal-head"><h3>${esc(t("transferTitle"))}</h3><button class="icon-btn" type="button" data-close-modal>×</button></div>
        <form id="trForm">
          <div class="field"><label for="trAmt">${esc(t("transferAmount"))} (${esc(state.userConfig.currency_symbol || "¥")})</label><input id="trAmt" class="input" type="number" step="0.01" min="0.01" required /></div>
          <div class="modal-actions"><button class="btn" type="button" data-close-modal>${esc(t("cancel"))}</button><button class="btn btn-primary" type="submit">${esc(t("confirm"))}</button></div>
        </form>
      `);
      document.getElementById("trForm").addEventListener("submit", async (ev) => {
        ev.preventDefault();
        try {
          const cents = Math.round(Number(document.getElementById("trAmt").value) * 100);
          await api("/api/v1/user/transfer", { method: "POST", body: { transfer_amount: cents } });
          closeModal();
          showToast(t("transferOk"), "success");
          await bootstrapUser();
        } catch (err) { showToast(err.message, "error"); }
      });
      return;
    }
    if (act === "open-withdraw") {
      const methods = state.userConfig.withdraw_methods || ["Alipay", "USDT"];
      openModal(`
        <div class="modal-head"><h3>${esc(t("withdrawTitle"))}</h3><button class="icon-btn" type="button" data-close-modal>×</button></div>
        <form id="wdForm">
          <div class="field"><label for="wdMet">${esc(t("withdrawMethod"))}</label><select id="wdMet" class="select">${methods.map((m) => `<option value="${esc(m)}">${esc(localizeMethod(m))}</option>`).join("")}</select></div>
          <div class="field"><label for="wdAcc">${esc(t("withdrawAccount"))}</label><input id="wdAcc" class="input" required /></div>
          <div class="modal-actions"><button class="btn" type="button" data-close-modal>${esc(t("cancel"))}</button><button class="btn btn-primary" type="submit">${esc(t("confirm"))}</button></div>
        </form>
      `);
      document.getElementById("wdForm").addEventListener("submit", async (ev) => {
        ev.preventDefault();
        try {
          await api("/api/v1/user/ticket/withdraw", {
            method: "POST",
            body: {
              withdraw_method: document.getElementById("wdMet").value,
              withdraw_account: document.getElementById("wdAcc").value.trim()
            }
          });
          closeModal();
          showToast(t("withdrawOk"), "success");
          await bootstrapUser();
        } catch (err) { showToast(err.message, "error"); }
      });
    }
  });

  /* ==================== INIT ==================== */
  async function init() {
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    if (readInviteFromUrl() && !state.authToken) state.authMode = "register";
    try {
      const gRes = await api("/api/v1/guest/comm/config", { noAuth: true });
      state.guestConfig = gRes.data || {};
    } catch { state.guestConfig = {}; }

    if (state.authToken) {
      await bootstrapUser();
    } else {
      renderAuth();
    }
  }

  init();
})();

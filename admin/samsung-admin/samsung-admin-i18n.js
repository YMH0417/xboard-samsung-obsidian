(() => {
  "use strict";

  /* =========================================================================
   * 1. Fill missing en-US keys natively in window.locales['en-US'] BEFORE React mounts
   *    (never overwrites existing upstream keys; 100% upgrade-safe)
   * ========================================================================= */
  function fillMissing(target, patch) {
    if (!target || typeof target !== "object" || !patch || typeof patch !== "object") return;
    for (const [k, v] of Object.entries(patch)) {
      if (v && typeof v === "object" && !Array.isArray(v)) {
        if (!target[k] || typeof target[k] !== "object") target[k] = {};
        fillMissing(target[k], v);
      } else if (target[k] === undefined || target[k] === null || target[k] === "") {
        target[k] = v;
      }
    }
  }

  const EN_PATCH = {
    common: {
      submit: "Confirm",
      cancel: "Cancel",
      days: "days",
      currency: { yuan: "CNY" },
      time: { day: "day" }
    },
    notice: {
      form: {
        description: "Publish or edit system announcements in Markdown."
      }
    },
    knowledge: {
      form: {
        description: "Publish or edit knowledge base articles with multi-language Markdown."
      }
    },
    coupon: {
      form: {
        description: "Create or edit coupons with fixed or percentage discounts and usage limits."
      }
    },
    plugin: {
      tabs: {
        feature: "Feature",
        payment: "Payment"
      },
      type: {
        feature: "Feature",
        payment: "Payment"
      },
      config: {
        cancel: "Cancel",
        save: "Save Configuration",
        saving: "Saving..."
      },
      messages: {
        configLoadError: "Failed to load configuration",
        configSaveError: "Failed to save configuration",
        configSaveSuccess: "Configuration saved"
      }
    },
    server: {
      columns: {
        select_all: "Select all",
        select_row: "Select node"
      },
      dynamic_form: {
        hysteria: {
          hop_interval: {
            label: "Hop Interval (s)",
            description: "Port hopping interval in seconds",
            placeholder: "e.g. 30"
          }
        },
        routing: {
          outbounds: "Custom Outbounds (JSON)",
          routes: "Custom Routes (JSON)"
        },
        shadowsocks: {
          cert_config: {
            cert_mode: { label: "Certificate Mode" },
            none_desc: "TLS certificate configuration disabled"
          }
        }
      }
    },
    subscribe: {
      plan: {
        form: {
          submit: { error: { validation: "Form validation failed" } },
          tags: {
            label: "Tags",
            placeholder: "Type a tag and press Enter"
          }
        }
      }
    },
    user: {
      columns: {
        select_all: "Select all",
        select_row: "Select user"
      },
      actions: {
        scope: {
          all_suffix: "All",
          filtered_suffix: "Filtered"
        }
      },
      messages: {
        send_mail: {
          required_selected: "Please select at least one user"
        }
      },
      send_mail: {
        apply_system_notice: "Use System Notice Template",
        available_vars: "Available Variables",
        content_placeholder: "Enter email body (placeholders supported)",
        scope: {
          all: "All Users",
          filtered: "Filtered Users"
        },
        subject_placeholder: "e.g. System Notice (placeholders supported)"
      }
    },
    giftCard: {
      template: {
        form: {
          basic: { title: "Basic Settings" },
          sort: { label: "Sort Order" }
        }
      }
    }
  };

  if (window.XBOARD_TRANSLATIONS && window.XBOARD_TRANSLATIONS["en-US"]) {
    fillMissing(window.XBOARD_TRANSLATIONS["en-US"], EN_PATCH);
  }
  if (window.locales && window.locales["en-US"]) {
    fillMissing(window.locales["en-US"], EN_PATCH);
  }

  /* =========================================================================
   * 2. Exact UI Dictionary Translator (ONLY active when Admin language is English)
   *    Covers official Xboard hardcoded JSX Chinese & PluginController Chinese labels
   *    without ever mutating user-entered data, input values, or Markdown editors.
   * ========================================================================= */
  const EXACT_MAP = {
    // PluginController & core Telegram plugin
    "功能": "Feature",
    "支付方式": "Payment",
    "提供功能扩展的插件，如Telegram登录、邮件通知等": "Feature extension plugins such as Telegram Bot and email notifications",
    "提供支付接口的插件，如支付宝、微信支付等": "Payment gateway plugins such as Alipay and WeChat Pay",
    "Telegram Bot 集成": "Telegram Bot Integration",
    "Telegram Bot 消息处理和命令系统": "Telegram Bot message handling and command system",
    "开启工单通知": "Enable Ticket Notifications",
    "是否开启工单创建和回复的 Telegram 通知功能": "Send Telegram notifications when tickets are created or replied to",
    "开启支付通知": "Enable Payment Notifications",
    "是否开启支付成功的 Telegram 通知功能": "Send Telegram notifications when payments succeed",
    "欢迎标题": "Welcome Title",
    "/start 命令显示的欢迎标题": "Welcome title shown for the /start command",
    "机器人描述": "Bot Description",
    "/start 命令显示的机器人功能介绍": "Bot feature introduction shown for the /start command",
    "绑定指导": "Bind Guide",
    "未绑定用户显示的绑定指导文本": "Account binding guide shown to unbound users",
    "已绑定用户命令列表": "Bound User Commands",
    "已绑定用户显示的命令列表": "Command list shown to bound users",
    "未绑定用户命令列表": "Unbound User Commands",
    "未绑定用户显示的命令列表": "Command list shown to unbound users",
    "底部提示": "Footer Hint",
    "/start 命令底部的提示信息": "Footer note shown at the bottom of /start",
    "帮助文本": "Help Text",
    "未知命令时显示的帮助文本": "Help text shown for unrecognized commands",
    "全部状态": "All Status",
    "安装状态": "Install Status",
    "已安装": "Installed",
    "可安装": "Available",
    "插件文档": "Plugin Docs",

    // Modal descriptions & form helper texts hardcoded in Admin JSX
    "发布或编辑系统公告，支持 Markdown 格式。": "Publish or edit system announcements in Markdown.",
    "发布或编辑知识库文章，支持多语言和 Markdown 格式。": "Publish or edit knowledge base articles with multi-language Markdown.",
    "创建或编辑优惠券，支持金额、百分比优惠及多种限制。": "Create or edit coupons with fixed or percentage discounts and usage limits.",
    "content 默认按纯文本处理（会转义），不支持 HTML 富文本。": "Content is rendered as plain text (escaped); HTML rich text is not supported.",
    "自定义系统界面外观，包括主题风格、布局、颜色方案、背景图等个性化选项。": "Customize interface appearance including theme style, layout, color scheme, and background.",
    "将会在后台登录页面进行展示。": "Displayed on the admin sign-in page.",
    "当前仍在有效期内的活跃用户": "Users with a currently active subscription",
    "所有使用该套餐的用户（包括已过期）": "All users on this plan (including expired)",
    "填充数据包以对抗流量特征分析": "Pad packets to resist traffic analysis",
    "最大建立的物理 TCP 数量": "Maximum physical TCP connections",
    "Hop 间隔 (秒)": "Hop Interval (s)",
    "Hop 间隔时间，单位为秒": "Port hopping interval in seconds",
    "自定义Outbounds (JSON)": "Custom Outbounds (JSON)",
    "自定义Routes (JSON)": "Custom Routes (JSON)",
    "证书模式": "Certificate Mode",
    "未启用 TLS 证书配置": "TLS certificate configuration disabled",
    "输入标签后按回车确认": "Type a tag and press Enter",
    "填入系统通知模板": "Use System Notice Template",
    "可用变量": "Available Variables",
    "请输入邮件正文（可使用占位符）": "Enter email body (placeholders supported)",
    "例如：系统通知（支持占位符）": "e.g. System Notice (placeholders supported)",
    "发送范围": "Recipient Scope",
    "全部用户": "All Users",
    "筛选后的用户": "Filtered Users",
    "基础配置": "Basic Settings",
    "保存配置": "Save Configuration",
    "保存中...": "Saving...",
    "配置加载失败": "Failed to load configuration",
    "配置保存失败": "Failed to save configuration",
    "配置保存成功": "Configuration saved",
    "请先选择用户": "Please select at least one user",
    "表单校验失败": "Form validation failed",

    // Hardcoded JSX labels, plan periods, settings & email logs
    "个性化设置": "Personalization",
    "主题色": "Theme Color",
    "边栏风格": "Sidebar Style",
    "头部风格": "Header Style",
    "保存设置": "Save Settings",
    "背景": "Background",
    "暗蓝色": "Dark Blue",
    "奶绿色": "Sage Green",
    "黑色": "Black",
    "默认": "Default",
    "月付": "Monthly",
    "季付": "Quarterly",
    "半年付": "Half-Yearly",
    "年付": "Yearly",
    "两年付": "2 Years",
    "三年付": "3 Years",
    "流量包": "One-time",
    "重置包": "Traffic Reset",
    "总用户数": "Total Users",
    "有效期内用户": "Active Users",
    "发件人": "Sender",
    "收件地址": "Recipient",
    "邮件主题": "Email Subject",
    "发送详情": "Delivery Details",
    "错误信息": "Error Details",
    "加密方式": "Encryption",
    "服务器": "Server",
    "端口": "Port",
    "用户名": "Username",
    "驱动": "Driver",
    "配置信息": "Configuration",
    "模板名称": "Template Name",
    "排序": "Sort Order",
    "标签": "Tags",
    "搜索用户邮箱...": "Search user email...",
    "请输入图片地址": "Enter image URL",
    "请选择": "Please select",
    "请选择加密方式": "Select encryption",
    "请选择重置方式": "Select reset method",
    "选择全部": "Select all",
    "选择用户": "Select user",
    "选择节点": "Select node",
    "取消": "Cancel",
    "确认": "Confirm",

    // Hardcoded PHP backend API error / success / toast / chart messages across Admin & Middleware
    "未登录或登陆已过期": "Session expired — please sign in again",
    "未登录或登录已过期": "Session expired — please sign in again",
    "操作成功": "Operation successful",
    "操作失败": "Operation failed",
    "保存失败": "Save failed",
    "创建失败": "Create failed",
    "更新失败": "Update failed",
    "删除失败": "Delete failed",
    "删除成功": "Deleted successfully",
    "生成失败": "Generation failed",
    "生成成功": "Generated successfully",
    "批量生成成功": "Batch generation succeeded",
    "处理失败": "Processing failed",
    "关闭失败": "Close failed",
    "参数有误": "Invalid parameters",
    "未知错误": "Unknown error",
    "收款金额": "Revenue Amount",
    "收款笔数": "Payment Count",
    "佣金金额(已发放)": "Commission Paid",
    "佣金笔数(已发放)": "Commission Count",
    "推广佣金余额不足": "Insufficient commission balance",
    "优惠券不存在": "Coupon not found",
    "优惠券ID不能为空": "Coupon ID is required",
    "优惠券ID必须为数字": "Coupon ID must be a number",
    "兑换码不存在": "Redemption code not found",
    "模板不存在": "Template not found",
    "模板已被禁用": "Template is disabled",
    "礼品卡不存在": "Gift card not found",
    "礼品卡名称不能为空": "Gift card name is required",
    "礼品卡类型不能为空": "Gift card type is required",
    "无效的礼品卡类型": "Invalid gift card type",
    "奖励配置不能为空": "Reward configuration is required",
    "主题色格式不正确": "Invalid theme color format",
    "背景图片必须是有效的URL": "Background image must be a valid URL",
    "前缀只能包含大写字母和数字": "Prefix may only contain uppercase letters and numbers",
    "单次最多生成10000个兑换码": "Maximum 10,000 codes per batch",
    "请指定生成数量": "Please specify quantity",
    "请选择礼品卡模板": "Please select a gift card template",
    "该模板下存在兑换码，无法删除": "Cannot delete: codes exist under this template",
    "该礼品卡存在使用记录，无法删除": "Cannot delete: gift card has usage history",
    "该礼品卡已被使用，无法删除": "Cannot delete: gift card has already been used",
    "知识不存在": "Article not found",
    "知识库ID不能为空": "Article ID is required",
    "公告不存在": "Notice not found",
    "公告ID不能为空": "Notice ID is required",
    "排序保存失败": "Failed to save sort order",
    "订单不存在": "Order not found",
    "订单创建失败": "Failed to create order",
    "只能对待支付的订单进行操作": "Action only allowed on unpaid orders",
    "该用户不存在": "User not found",
    "用户不存在": "User not found",
    "用户ID不能为空": "User ID is required",
    "user_ids不能为空": "User IDs are required",
    "该用户还有待支付的订单，无法分配": "User has unpaid orders and cannot be assigned",
    "该订阅不存在": "Plan not found",
    "订阅计划不存在": "Plan not found",
    "该订阅下存在用户无法删除": "Cannot delete plan: active users exist",
    "该订阅下存在订单无法删除": "Cannot delete plan: orders exist",
    "支付方式不存在": "Payment method not found",
    "支付方式不存在或未启用": "Payment method not found or disabled",
    "显示名称不能为空": "Display name is required",
    "固定手续费格式有误": "Invalid fixed fee format",
    "百分比手续费范围须在0-100之间": "Percentage fee must be between 0 and 100",
    "网关参数不能为空": "Gateway configuration is required",
    "配置参数不能为空": "Configuration parameters are required",
    "自定义通知域名格式有误": "Invalid custom notify domain format",
    "请在站点配置中配置站点地址": "Please configure Site URL in System Settings first",
    "插件上传成功": "Plugin uploaded successfully",
    "插件删除成功": "Plugin deleted successfully",
    "插件升级成功": "Plugin upgraded successfully",
    "插件卸载成功": "Plugin uninstalled successfully",
    "插件启用成功": "Plugin enabled successfully",
    "插件禁用成功": "Plugin disabled successfully",
    "插件安装成功": "Plugin installed successfully",
    "配置更新成功": "Configuration updated successfully",
    "插件包大小不能超过10MB": "Plugin package cannot exceed 10 MB",
    "插件包必须是zip格式": "Plugin package must be a ZIP file",
    "无效的文件类型": "Invalid file type",
    "该插件为系统核心插件，不允许删除": "Core system plugins cannot be deleted",
    "请先禁用插件后再卸载": "Please disable the plugin before uninstalling",
    "请选择插件包文件": "Please select a plugin package file",
    "主题包大小不能超过10MB": "Theme package cannot exceed 10 MB",
    "主题包必须是zip格式": "Theme package must be a ZIP file",
    "无效的文件类型，仅支持ZIP格式": "Invalid file type — ZIP only",
    "主题包文件名只能包含字母、数字、下划线、中划线和点": "Theme filename may only contain letters, numbers, _, -, and .",
    "上传目录无写入权限": "Upload directory is not writable",
    "主题目录无写入权限": "Theme directory is not writable",
    "请选择主题包文件": "Please select a theme package file",
    "工单不存在": "Ticket not found",
    "工单ID不能为空": "Ticket ID is required",
    "消息不能为空": "Message is required",
    "邮箱已存在于系统中": "Email already exists",
    "邮箱已被使用": "Email is already in use",
    "邀请关系不能形成循环": "Referral hierarchy cannot form a cycle",
    "Telegram Webhook地址未配置": "Telegram Webhook URL is not configured",
    "长期有效": "Lifetime",
    "不限制": "Unlimited",
    "无订阅": "No Plan",
    "未使用": "Unused",
    "已使用": "Redeemed",
    "已过期": "Expired",
    "已禁用": "Disabled",
    "未知状态": "Unknown Status",
    "邮箱不能为空": "Email is required",
    "邮箱格式不正确": "Invalid email format",
    "密码长度最小8位": "Password must be at least 8 characters",
    "标题不能为空": "Title is required",
    "内容不能为空": "Content is required",
    "图片URL格式不正确": "Invalid image URL format",
    "分类不能为空": "Category is required",
    "语言不能为空": "Language is required",
    "显示状态必须为布尔值": "Display status must be a boolean",
    "名称不能为空": "Name is required",
    "类型不能为空": "Type is required",
    "类型格式有误": "Invalid type format",
    "主题不能为空": "Subject is required",
    "发送内容不能为空": "Message body is required",
    "套餐名称不能为空": "Plan name is required",
    "套餐名称不能超过 255 个字符": "Plan name cannot exceed 255 characters",
    "流量配额不能为空": "Traffic quota is required",
    "流量配额必须是整数": "Traffic quota must be an integer",
    "流量配额必须大于 0": "Traffic quota must be greater than 0",
    "价格配置格式错误": "Invalid price configuration",
    "价格必须是数字": "Price must be a number",
    "价格必须是数字格式": "Price must be numeric",
    "价格不能为负数": "Price cannot be negative",
    "标签格式必须是数组": "Tags must be an array",
    "节点名称不能为空": "Node name is required",
    "权限组不能为空": "Permission group is required",
    "节点地址不能为空": "Node host is required",
    "连接端口不能为空": "Connection port is required",
    "后端服务端口不能为空": "Server port is required",
    "倍率不能为空": "Rate is required",
    "传输协议不能为空": "Transport protocol is required",
    "订阅不能为空": "Plan is required",
    "支付金额不能为空": "Payment amount is required",
    "订阅周期不能为空": "Billing cycle is required",
    "站点URL格式不正确，必须携带http(s)://": "Invalid Site URL (must include http:// or https://)",
    "订阅URL格式不正确，必须携带http(s)://": "Invalid Subscribe URL (must include http:// or https://)",
    "通讯密钥长度必须大于16位": "Server token must be longer than 16 characters",
    "服务条款URL格式不正确，必须携带http(s)://": "Invalid Terms of Service URL (must include http:// or https://)",
    "后台路径长度最小为8位": "Admin path must be at least 8 characters",
    "后台路径只能为字母或数字": "Admin path may only contain letters and numbers"
  };

  const REGEX_MAP = [
    [/^仅选中（(\d+)）$/, "Selected ($1)"],
    [/^将对选中的\s*(\d+)\s*个用户执行封禁$/, "Ban $1 selected user(s)"],
    [/^(.+)\s+预览图\s+(\d+)$/, "$1 preview $2"],
    [/^缩略图\s+(\d+)$/, "Thumbnail $1"],
    [/^插件上传失败：(.*)$/, "Plugin upload failed: $1"],
    [/^插件删除失败：(.*)$/, "Plugin delete failed: $1"],
    [/^插件升级失败：(.*)$/, "Plugin upgrade failed: $1"],
    [/^插件卸载失败：(.*)$/, "Plugin uninstall failed: $1"],
    [/^插件启用失败：(.*)$/, "Plugin enable failed: $1"],
    [/^插件安装失败：(.*)$/, "Plugin install failed: $1"],
    [/^获取配置失败：(.*)$/, "Failed to fetch configuration: $1"],
    [/^配置更新失败：(.*)$/, "Failed to update configuration: $1"],
    [/^主题上传失败：(.*)$/, "Theme upload failed: $1"],
    [/^发送失败:\s*(.*)$/, "Send failed: $1"],
    [/^邮箱\s+(.+?)\s+已存在于系统中$/, "Email $1 already exists"],
    [/^不支持的订阅周期:\s*(.*)$/, "Unsupported billing cycle: $1"],
    [/^(.+?)\s+不能为空$/, "$1 is required"],
    [/^(.+?)\s+必须是整数$/, "$1 must be an integer"],
    [/^(.+?)\s+必须是字符串$/, "$1 must be a string"],
    [/^(.+?)\s+的值不合法$/, "Invalid value for $1"]
  ];

  function isEnglishMode() {
    try {
      const lng = (localStorage.getItem("i18nextLng") || "en").toLowerCase();
      return lng.startsWith("en");
    } catch {
      return true;
    }
  }

  function translateString(raw) {
    if (!raw || !/[\u4e00-\u9fff]/.test(raw)) return null;
    const trimmed = raw.trim();
    if (!trimmed) return null;
    if (Object.prototype.hasOwnProperty.call(EXACT_MAP, trimmed)) {
      return raw.replace(trimmed, EXACT_MAP[trimmed]);
    }
    for (const [re, rep] of REGEX_MAP) {
      if (re.test(trimmed)) {
        return raw.replace(trimmed, trimmed.replace(re, rep));
      }
    }
    return null;
  }

  function shouldSkipElement(el) {
    if (!el || el.nodeType !== 1) return false;
    const tag = el.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "CODE" || tag === "PRE") return true;
    if (el.isContentEditable) return true;
    if (el.closest && el.closest(".rc-md-editor, .monaco-editor, [contenteditable='true']")) return true;
    return false;
  }

  function walkAndTranslate(root) {
    if (!isEnglishMode() || !root) return;
    if (root.nodeType === 3) {
      if (shouldSkipElement(root.parentElement)) return;
      const next = translateString(root.nodeValue);
      if (next !== null && next !== root.nodeValue) root.nodeValue = next;
      return;
    }
    if (root.nodeType !== 1 || shouldSkipElement(root)) return;

    // Translate safe UI attributes on this element
    for (const attr of ["placeholder", "title", "aria-label"]) {
      const val = root.getAttribute && root.getAttribute(attr);
      if (val) {
        const next = translateString(val);
        if (next !== null && next !== val) root.setAttribute(attr, next);
      }
    }

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      if (node.nodeType === 3) {
        if (!shouldSkipElement(node.parentElement)) {
          const next = translateString(node.nodeValue);
          if (next !== null && next !== node.nodeValue) node.nodeValue = next;
        }
      } else if (node.nodeType === 1 && !shouldSkipElement(node)) {
        for (const attr of ["placeholder", "title", "aria-label"]) {
          const val = node.getAttribute(attr);
          if (val) {
            const next = translateString(val);
            if (next !== null && next !== val) node.setAttribute(attr, next);
          }
        }
      }
      node = walker.nextNode();
    }
  }

  let scheduled = false;
  const pending = new Set();
  function flush() {
    scheduled = false;
    if (!isEnglishMode()) { pending.clear(); return; }
    for (const n of pending) walkAndTranslate(n);
    pending.clear();
  }
  function queue(node) {
    if (!node) return;
    pending.add(node);
    if (!scheduled) {
      scheduled = true;
      if (typeof queueMicrotask === "function") queueMicrotask(flush);
      else Promise.resolve().then(flush);
    }
  }

  // Ensure same-origin Admin API requests declare Content-Language matching current UI language
  try {
    const origOpen = XMLHttpRequest.prototype.open;
    const origSetHeader = XMLHttpRequest.prototype.setRequestHeader;
    const origSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open = function (method, url) {
      this._xbUrl = String(url || "");
      this._xbHasLang = false;
      return origOpen.apply(this, arguments);
    };
    XMLHttpRequest.prototype.setRequestHeader = function (k, v) {
      if (String(k || "").toLowerCase() === "content-language") this._xbHasLang = true;
      return origSetHeader.apply(this, arguments);
    };
    XMLHttpRequest.prototype.send = function () {
      try {
        const u = this._xbUrl || "";
        const isApi = u.startsWith("/api/") || u.startsWith(location.origin + "/api/");
        if (isApi && !this._xbHasLang) {
          origSetHeader.call(this, "Content-Language", isEnglishMode() ? "en-US" : "zh-CN");
        }
      } catch {}
      return origSend.apply(this, arguments);
    };
  } catch {}

  function startObserver() {
    if (!document.body) return;
    walkAndTranslate(document.body);
    const mo = new MutationObserver((muts) => {
      if (!isEnglishMode()) return;
      for (const m of muts) {
        if (m.type === "characterData") {
          queue(m.target);
        } else if (m.type === "childList") {
          for (const n of m.addedNodes) queue(n);
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startObserver);
  } else {
    startObserver();
  }
})();

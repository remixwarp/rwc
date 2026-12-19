(function () {
    'use strict';

    // ===== 配置 =====
    const GITHUB_REPO_OWNER = 'remixwarp';
    const GITHUB_REPO_NAME = 'rwc';
    // 写转发服务（rw-bot-token Worker）：token 由服务端持有并注入，前端不出现 PAT。
    const FORWARD_BASE = 'https://bot-api.rewp.de5.net';
    const GITHUB_API_BASE = `${FORWARD_BASE}/api/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}`;
    const GITHUB_RAW_BASE = 'https://rw-c.pages.dev';
    const GH_PROXY_PREFIX = 'https://gh-proxy.org/';
    // 第二十五轮：推送仓库不变（remixwarp/rwc），只把推送文件夹从 extensions 改成 plugins。
    const PLUGINS_PATH = 'plugins';
    const CHANNEL = 'rwc-plugin-plaza';

    // ===== 国际化 i18n =====
    const I18N = {
        zh: {
            'search.placeholder': '搜索超级重构插件广场中的插件...',
            'loading.text': '正在加载插件列表...',
            'empty.default': '暂无插件',
            'empty.search': '没有匹配的插件',
            'empty.loadFail': '加载失败: {msg}',
            'unknown.author': '未知作者',
            'author.prefix': '作者: ',
            'safety.approved': '经审核之后可以安全使用',
            'safety.unreviewed': '未知危险',
            'link.docs': '文档',
            'link.sample': '示例作品',
            'toast.loaded': '该插件已加载',
            'toast.loading': '正在加载插件: {name}',
            'toast.upload.success': '插件上传成功！',
            'toast.upload.fail': '上传失败: {msg}',
            'toast.import.success': '已导入到超级重构: {name}',
            'toast.import.fail': '导入失败: {msg}',
            'warning.title': '安全警告',
            'warning.unreviewed': '该插件<strong>未经过 RemixWarp 官方团队审核</strong>。',
            'warning.disclaimer': '使用本插件造成的一切后果由使用者自负。',
            'warning.hint': '请确认您信任该插件的来源，并了解其功能后再决定是否加载。',
            'warning.confirm': '确认加载',
            'warning.cancel': '取消',
            'upload.title': '上传超级重构插件',
            'upload.name': '插件名称 *',
            'upload.author': '作者名称 *',
            'upload.desc': '插件描述 *',
            'upload.jsFile': '插件包文件 * (.zip)',
            'upload.docs': '文档链接',
            'upload.sample': '示例作品链接',
            'upload.selectJs': '选择 .zip 插件包',
            'upload.submit': '上传插件',
            'upload.uploading': '正在上传...',
            'upload.cancel': '取消',
            'upload.name.required': '请输入插件名称',
            'upload.author.required': '请输入作者名称',
            'upload.desc.required': '请输入插件描述',
            'upload.js.required': '请选择 .zip 插件包',
            'upload.json.invalid': '插件包内的 plugin.json 不合法：{msg}',
            'upload.zip.readfail': '无法读取插件包，请确认是正确的 .zip 文件',
            'filter.all': '全部',
            'filter.unreviewed': '未审核',
            'filter.approved': '已审核',
            'lang.switch': 'EN',
            'captcha.hint': '请完成验证后继续上传',
            'theme.toggle': '切换深浅色',
            'detail.title': '插件详细信息',
            'detail.close': '关闭',
            'detail.detailBtn': '详细信息',
            'detail.name': '插件名称',
            'detail.author': '作者',
            'detail.description': '描述',
            'detail.iconURL': '图标',
            'detail.extURL': '插件包 URL',
            'detail.docsURI': '文档链接',
            'detail.sample': '示例作品链接',
            'detail.reviewStatus': '审核状态',
            'detail.uploadDate': '上传日期',
            'detail.extId': '插件 ID',
            'detail.ext': '扩展名',
            'detail.status.approved': '已审核',
            'detail.status.unreviewed': '未审核',
            'detail.copy': '复制',
            'detail.copied': '已复制',
            'status.connecting': '连接中...',
            'status.connected': '已连接',
            'status.disconnected': '未连接',
            'status.text': '必须连接到RemixWarp编辑器才能正常添加插件'
        },
        en: {
            'search.placeholder': 'Search Super Refactor plugins...',
            'loading.text': 'Loading plugin list...',
            'empty.default': 'No plugins yet',
            'empty.search': 'No matching plugins',
            'empty.loadFail': 'Load failed: {msg}',
            'unknown.author': 'Unknown Author',
            'author.prefix': 'By: ',
            'safety.approved': 'Safe to use after review',
            'safety.unreviewed': 'Unknown risk',
            'link.docs': 'Docs',
            'link.sample': 'Sample',
            'toast.loaded': 'This plugin is already loaded',
            'toast.loading': 'Loading plugin: {name}',
            'toast.upload.success': 'Plugin uploaded successfully!',
            'toast.upload.fail': 'Upload failed: {msg}',
            'toast.import.success': 'Imported to Super Refactor: {name}',
            'toast.import.fail': 'Import failed: {msg}',
            'warning.title': 'Security Warning',
            'warning.unreviewed': 'This plugin has <strong>NOT been reviewed</strong> by the RemixWarp team.',
            'warning.disclaimer': 'Use at your own risk.',
            'warning.hint': 'Make sure you trust the source and understand its functionality before loading.',
            'warning.confirm': 'Load Anyway',
            'warning.cancel': 'Cancel',
            'upload.title': 'Upload Super Refactor Plugin',
            'upload.name': 'Plugin Name *',
            'upload.author': 'Author Name *',
            'upload.desc': 'Description *',
            'upload.jsFile': 'Plugin Package * (.zip)',
            'upload.docs': 'Docs URL',
            'upload.sample': 'Sample Project URL',
            'upload.selectJs': 'Select .zip plugin package',
            'upload.submit': 'Upload Plugin',
            'upload.uploading': 'Uploading...',
            'upload.cancel': 'Cancel',
            'upload.name.required': 'Please enter plugin name',
            'upload.author.required': 'Please enter author name',
            'upload.desc.required': 'Please enter plugin description',
            'upload.js.required': 'Please select a .zip plugin package',
            'upload.json.invalid': 'plugin.json inside the package is invalid: {msg}',
            'upload.zip.readfail': 'Cannot read the package, please make sure it is a valid .zip file',
            'filter.all': 'All',
            'filter.unreviewed': 'Unreviewed',
            'filter.approved': 'Approved',
            'lang.switch': '中',
            'captcha.hint': 'Please complete the captcha to continue',
            'theme.toggle': 'Toggle dark/light mode',
            'detail.title': 'Plugin Details',
            'detail.close': 'Close',
            'detail.detailBtn': 'Details',
            'detail.name': 'Name',
            'detail.author': 'Author',
            'detail.description': 'Description',
            'detail.iconURL': 'Icon',
            'detail.extURL': 'Plugin Package URL',
            'detail.docsURI': 'Docs URL',
            'detail.sample': 'Sample Project URL',
            'detail.reviewStatus': 'Review Status',
            'detail.uploadDate': 'Upload Date',
            'detail.extId': 'Plugin ID',
            'detail.ext': 'Extension',
            'detail.status.approved': 'Approved',
            'detail.status.unreviewed': 'Unreviewed',
            'detail.copy': 'Copy',
            'detail.copied': 'Copied',
            'status.connecting': 'Connecting...',
            'status.connected': 'Connected',
            'status.disconnected': 'Disconnected',
            'status.text': 'Must connect to RemixWarp editor to add plugins'
        }
    };

    let currentLang = localStorage.getItem('rwc:language') || 'zh';
    try {
        const parentLocale = localStorage.getItem('tw:language');
        if (parentLocale && parentLocale.startsWith('en')) {
            currentLang = 'en';
        }
    } catch (e) { /* ignore */ }

    function __(key, vars) {
        let text = (I18N[currentLang] && I18N[currentLang][key]) || (I18N.zh[key] || key);
        if (vars) {
            for (const [k, v] of Object.entries(vars)) {
                text = text.replace('{' + k + '}', v);
            }
        }
        return text;
    }

    function setLang(lang) {
        currentLang = lang;
        localStorage.setItem('rwc:language', lang);
        const langBtn = document.getElementById('langToggleBtn');
        if (langBtn) {
            langBtn.title = __('lang.switch');
            langBtn.textContent = __('lang.switch');
        }
        const searchInput = document.getElementById('searchInput');
        if (searchInput) searchInput.placeholder = __('search.placeholder');
        document.querySelectorAll('.filter-btn').forEach(function (btn) {
            const filter = btn.dataset.filter;
            if (filter === 'all') btn.textContent = __('filter.all');
            else if (filter === 'unreviewed') btn.textContent = __('filter.unreviewed');
            else if (filter === 'approved') btn.textContent = __('filter.approved');
        });
        const loadingText = loadingState && loadingState.querySelector('p');
        if (loadingText) loadingText.textContent = __('loading.text');
        const captchaTitle = document.getElementById('captchaModalTitle');
        if (captchaTitle) captchaTitle.textContent = __('warning.title');
        const captchaHint = document.getElementById('captchaHint');
        if (captchaHint) captchaHint.textContent = __('captcha.hint');
        const themeBtn = document.getElementById('themeToggleBtn');
        if (themeBtn) themeBtn.title = __('theme.toggle');
        updateConnectionStatusUI(currentConnectionStatus);
        renderExtensions();
    }

    // ===== 主题切换 =====
    function initThemeToggle() {
        const btn = document.getElementById('themeToggleBtn');
        if (!btn) return;
        var savedTheme = null;
        try { savedTheme = localStorage.getItem('rwc:theme'); } catch (e) { /* ignore */ }
        var editorTheme = null;
        try {
            var twTheme = localStorage.getItem('tw:theme');
            if (twTheme === 'dark' || twTheme === 'deepdark' || (twTheme && twTheme.toLowerCase().includes('dark'))) {
                editorTheme = 'dark';
            } else if (twTheme) {
                editorTheme = 'light';
            }
        } catch (e) { /* ignore */ }
        if (editorTheme) applyTheme(editorTheme);
        else if (savedTheme) applyTheme(savedTheme);
        else applyTheme('auto');

        btn.addEventListener('click', function () {
            const current = document.documentElement.getAttribute('data-theme');
            var next;
            if (current === 'dark') next = 'light';
            else if (current === 'light') next = 'dark';
            else next = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'light' : 'dark';
            applyTheme(next);
            try { localStorage.setItem('rwc:theme', next); } catch (e) { /* ignore */ }
        });

        window.addEventListener('message', function (e) {
            if (e.data && e.data.type === 'editorThemeInfo' && e.data.data && e.data.data.theme) {
                var isDark = e.data.data.theme.isDark;
                applyTheme(isDark ? 'dark' : 'light');
            }
        });
    }

    function applyTheme(theme) {
        if (theme === 'auto') {
            var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
        } else {
            document.documentElement.setAttribute('data-theme', theme);
        }
    }

    // ===== 监听父窗口语言变化 =====
    window.addEventListener('message', function (e) {
        const data = e.data;
        if (data && data.type === 'editorLocale' && data.data && data.data.locale) {
            const newLang = data.data.locale.startsWith('en') ? 'en' : 'zh';
            if (newLang !== currentLang) setLang(newLang);
        }
    });

    const loadedPlugins = new Set();
    let extensions = [];
    let currentFilter = 'all';
    let searchQuery = '';

    const $ = id => document.getElementById(id);
    const grid = $('extensionGrid');
    const emptyState = $('emptyState');
    const loadingState = $('loadingState');
    const searchInput = $('searchInput');
    const uploadBtn = $('uploadBtn');
    const uploadModal = $('uploadModal');
    const warningModal = $('warningModal');
    const toast = $('toast');

    // ===== postMessage 通信 =====
    function sendToEditor(type, data) {
        window.parent.postMessage({ channel: CHANNEL, type, data }, '*');
    }

    let editorReady = false;
    const pendingRequests = new Map();
    let requestCounter = 0;

    function forwardGithubRead(path) {
        return new Promise((resolve, reject) => {
            const requestId = ++requestCounter;
            pendingRequests.set(requestId, { resolve, reject });
            sendToEditor('forwardGithubRead', { path, requestId });
            setTimeout(() => {
                if (pendingRequests.has(requestId)) {
                    pendingRequests.delete(requestId);
                    reject(new Error('GitHub API 请求超时'));
                }
            }, 15000);
        });
    }

    window.addEventListener('message', function (e) {
        if (!e.data || e.data.channel !== CHANNEL) return;
        const { type, data } = e.data;
        switch (type) {
            case 'forwardGithubResponse':
                if (data && data.requestId && pendingRequests.has(data.requestId)) {
                    const { resolve, reject } = pendingRequests.get(data.requestId);
                    pendingRequests.delete(data.requestId);
                    if (data.error) reject(new Error(data.error));
                    else resolve(data.result);
                }
                break;
            case 'pluginLoaded':
                if (data && data.pluginId) {
                    loadedPlugins.add(data.pluginId);
                    updateCardLoadedState(data.pluginId);
                    if (data.success) {
                        showToast(__('toast.import.success', {name: data.name || ''}), 'success');
                    } else {
                        showToast(__('toast.import.fail', {msg: data.error || 'unknown'}), 'error');
                    }
                }
                break;
            case 'editorReady':
                editorReady = true;
                break;
        }
        if (type === 'editorLocale' || type === 'editorReady' || type === 'forwardGithubResponse') {
            setConnectionStatus('connected');
        }
    });

    sendToEditor('plazaReady');

    let currentConnectionStatus = 'connecting';

    function setConnectionStatus(status) {
        currentConnectionStatus = status;
        const dot = $('statusDot');
        const label = $('statusLabel');
        if (dot) dot.className = 'status-dot status-dot--' + status;
        if (label) {
            if (status === 'connected') label.textContent = __('status.connected');
            else if (status === 'disconnected') label.textContent = __('status.disconnected');
            else label.textContent = __('status.connecting');
        }
        const bottom = $('bottomHint');
        if (bottom) bottom.textContent = __('status.text');
    }

    function updateConnectionStatusUI(status) {
        const dot = $('statusDot');
        const label = $('statusLabel');
        if (dot) dot.className = 'status-dot status-dot--' + status;
        if (label) {
            if (status === 'connected') label.textContent = __('status.connected');
            else if (status === 'disconnected') label.textContent = __('status.disconnected');
            else label.textContent = __('status.connecting');
        }
        const bottom = $('bottomHint');
        if (bottom) bottom.textContent = __('status.text');
    }

    async function githubFetch(path) {
        try {
            return await forwardGithubRead(path);
        } catch (e) {
            console.warn('Forward request failed, trying direct fetch:', e.message);
        }
        const res = await fetch(`${GITHUB_API_BASE}${path}`, {
            headers: { 'Accept': 'application/vnd.github.v3+json' }
        });
        if (!res.ok) throw new Error(`GitHub API ${res.status}: ${res.statusText}`);
        return res.json();
    }

    async function githubWrite(path, method, body) {
        const headers = {
            'Accept': 'application/vnd.github.v3+json',
            'Content-Type': 'application/json'
        };
        const res = await fetch(`${GITHUB_API_BASE}${path}`, {
            method,
            headers,
            body: JSON.stringify(body)
        });
        if (!res.ok) {
            let errorBody = '';
            try { errorBody = await res.text(); } catch (_) {}
            throw new Error(`GitHub API ${res.status}: ${errorBody || res.statusText}`);
        }
        return res.json();
    }

    function stringToBase64(str) {
        const bytes = new TextEncoder().encode(str);
        let binary = '';
        for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
        return btoa(binary);
    }
    function arrayBufferToBase64(buffer) {
        let binary = '';
        const bytes = new Uint8Array(buffer);
        for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
        return btoa(binary);
    }
    function base64ToString(base64) {
        const binary = atob(base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < bytes.length; i++) bytes[i] = binary.charCodeAt(i);
        return new TextDecoder('utf-8').decode(bytes);
    }
    function resolveRawUrl(path) {
        return `${GITHUB_RAW_BASE}/${path}`;
    }

    // ===== 加载插件列表 =====
    async function loadExtensions() {
        loadingState.style.display = 'flex';
        grid.style.display = 'none';
        emptyState.style.display = 'none';
        try {
            const tree = await githubFetch(`/git/trees/main?recursive=1`);
            const pluginDirs = new Map();
            if (!tree.tree) throw new Error('无法获取仓库文件树');
            for (const item of tree.tree) {
                if (item.path.startsWith(PLUGINS_PATH + '/')) {
                    const parts = item.path.split('/');
                    if (parts.length >= 3) {
                        const pluginId = parts[1];
                        if (!pluginDirs.has(pluginId)) pluginDirs.set(pluginId, { id: pluginId, files: [] });
                        pluginDirs.get(pluginId).files.push(item);
                    }
                }
            }
            const pluginList = [];
            for (const [pluginId, dir] of pluginDirs) {
                const metaFile = dir.files.find(f => f.path.endsWith('meta.json'));
                if (!metaFile) continue;
                try {
                    const meta = await githubFetch(`/contents/${metaFile.path}`);
                    const m = JSON.parse(base64ToString(meta.content));
                    pluginList.push({
                        id: pluginId,
                        name: m.name || pluginId,
                        author: m.author || __('unknown.author'),
                        description: m.description || '',
                        ext: m.ext || '',
                        icon: m.icon || null,
                        pluginId: m.pluginId || pluginId,
                        pluginURL: resolveRawUrl(`${PLUGINS_PATH}/${pluginId}/${m.pluginFile || 'plugin.zip'}`),
                        docsURI: m.docsURI || '',
                        sampleProject: m.sampleProject || '',
                        reviewStatus: m.reviewStatus || 'unreviewed',
                        uploadDate: m.uploadDate || ''
                    });
                } catch (err) {
                    console.warn(`Failed to load plugin ${pluginId}:`, err);
                }
            }
            pluginList.sort((a, b) => {
                if (a.uploadDate && b.uploadDate) return new Date(b.uploadDate) - new Date(a.uploadDate);
                return 0;
            });
            extensions = pluginList;
            renderExtensions();
        } catch (err) {
            console.error('Failed to load plugins:', err);
            loadingState.style.display = 'none';
            grid.style.display = 'none';
            emptyState.style.display = 'flex';
            emptyState.querySelector('p').textContent = __('empty.loadFail', {msg: err.message});
        }
    }

    // ===== 渲染插件 =====
    function renderExtensions() {
        loadingState.style.display = 'none';
        const filtered = extensions.filter(ext => {
            if (searchQuery) {
                const q = searchQuery.toLowerCase();
                const match = (ext.name + ' ' + ext.description + ' ' + ext.author + ' ' + (ext.ext || '')).toLowerCase().includes(q);
                if (!match) return false;
            }
            if (currentFilter === 'unreviewed' && ext.reviewStatus !== 'unreviewed') return false;
            if (currentFilter === 'approved' && ext.reviewStatus !== 'approved') return false;
            return true;
        });
        if (filtered.length === 0) {
            grid.style.display = 'none';
            emptyState.style.display = 'flex';
            emptyState.querySelector('p').textContent = searchQuery ? __('empty.search') : __('empty.default');
            return;
        }
        grid.style.display = 'grid';
        emptyState.style.display = 'none';
        grid.innerHTML = '';
        filtered.sort((a, b) => {
            const la = loadedPlugins.has(a.pluginId) ? 1 : 0;
            const lb = loadedPlugins.has(b.pluginId) ? 1 : 0;
            return lb - la;
        });
        filtered.forEach(ext => grid.appendChild(createExtensionCard(ext)));
    }

    function iconHtml(icon, name) {
        if (!icon || !icon.kind) return '';
        if (icon.kind === 'emoji' && icon.value) {
            return '<div class="card-cover card-cover-emoji" aria-label="' + escapeAttr(name) + '">' + escapeHtml(icon.value) + '</div>';
        }
        if (icon.kind === 'url' && icon.value) {
            return '<img class="card-cover" src="' + escapeAttr(icon.value) + '" alt="' + escapeAttr(name) + '" draggable="false" crossorigin="anonymous" onerror="this.style.display=\'none\'">';
        }
        return '';
    }

    function createExtensionCard(ext) {
        const card = document.createElement('div');
        card.className = 'extension-card';
        card.dataset.extId = ext.id;

        if (loadedPlugins.has(ext.pluginId)) {
            const check = document.createElement('span');
            check.className = 'card-loaded-check';
            check.title = '已加载';
            check.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>';
            card.appendChild(check);
        }

        const iconMarkup = iconHtml(ext.icon, ext.name);
        if (iconMarkup) {
            const wrap = document.createElement('div');
            wrap.innerHTML = iconMarkup;
            card.appendChild(wrap.firstElementChild);
        } else {
            card.appendChild(createCoverPlaceholder());
        }

        const body = document.createElement('div');
        body.className = 'card-body';
        const name = document.createElement('div');
        name.className = 'card-name';
        name.textContent = ext.name;
        body.appendChild(name);
        const desc = document.createElement('div');
        desc.className = 'card-description';
        desc.textContent = ext.description;
        body.appendChild(desc);
        const author = document.createElement('div');
        author.className = 'card-author';
        author.textContent = __('author.prefix') + ext.author;
        body.appendChild(author);
        if (ext.ext) {
            const extTag = document.createElement('span');
            extTag.className = 'plugin-ext-tag';
            extTag.textContent = '.' + ext.ext;
            body.appendChild(extTag);
        }
        card.appendChild(body);

        const footer = document.createElement('div');
        footer.className = 'card-footer';
        const tag = document.createElement('span');
        if (ext.reviewStatus === 'approved') {
            tag.className = 'safety-tag safety-tag--safe';
            tag.textContent = __('safety.approved');
        } else {
            tag.className = 'safety-tag safety-tag--danger';
            tag.textContent = __('safety.unreviewed');
        }
        footer.appendChild(tag);
        if (ext.uploadDate) {
            const date = document.createElement('span');
            date.style.cssText = 'font-size:0.6875rem;color:var(--text-muted);margin-left:auto;';
            date.textContent = new Date(ext.uploadDate).toLocaleDateString(currentLang === 'zh' ? 'zh-CN' : 'en-US');
            footer.appendChild(date);
        }
        card.appendChild(footer);

        const detailBtn = document.createElement('button');
        detailBtn.className = 'card-detail-icon';
        detailBtn.title = __('detail.detailBtn');
        detailBtn.setAttribute('aria-label', __('detail.detailBtn'));
        detailBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>';
        detailBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            showDetail(ext);
        });
        card.appendChild(detailBtn);

        if (ext.docsURI || ext.sampleProject) {
            const links = document.createElement('div');
            links.className = 'card-links';
            if (ext.docsURI) {
                const a = document.createElement('a');
                a.href = ext.docsURI; a.target = '_blank'; a.rel = 'noreferrer';
                a.textContent = __('link.docs');
                a.onclick = function (e) { e.stopPropagation(); };
                links.appendChild(a);
            }
            if (ext.sampleProject) {
                const a = document.createElement('a');
                a.href = ext.sampleProject; a.target = '_blank'; a.rel = 'noreferrer';
                a.textContent = __('link.sample');
                a.onclick = function (e) { e.stopPropagation(); };
                links.appendChild(a);
            }
            card.appendChild(links);
        }

        card.addEventListener('click', function () { handleExtensionClick(ext); });
        return card;
    }

    function createCoverPlaceholder() {
        const placeholder = document.createElement('div');
        placeholder.className = 'card-cover-placeholder';
        placeholder.innerHTML = '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>';
        return placeholder;
    }

    function updateCardLoadedState(pluginId) {
        const cards = grid.querySelectorAll('.extension-card');
        for (const card of cards) {
            const ext = extensions.find(e => e.pluginId === pluginId);
            if (ext && card.dataset.extId === ext.id) {
                if (!card.querySelector('.card-loaded-check')) {
                    const check = document.createElement('span');
                    check.className = 'card-loaded-check';
                    check.title = '已加载';
                    check.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>';
                    card.insertBefore(check, card.firstChild);
                }
                if (grid.firstElementChild && grid.firstElementChild !== card) {
                    grid.insertBefore(card, grid.firstElementChild);
                }
            }
        }
    }

    function handleExtensionClick(ext) {
        if (loadedPlugins.has(ext.pluginId)) {
            showToast(__('toast.loaded'), 'info');
            return;
        }
        if (ext.reviewStatus === 'approved') loadExtension(ext);
        else showWarning(ext);
    }

    function showWarning(ext) {
        warningModal.style.display = 'flex';
        const warningTitle = warningModal.querySelector('.warning-header h2');
        const warningBody = warningModal.querySelectorAll('.warning-body p');
        if (warningTitle) warningTitle.textContent = __('warning.title');
        if (warningBody[0]) warningBody[0].innerHTML = __('warning.unreviewed');
        if (warningBody[1]) warningBody[1].textContent = __('warning.disclaimer');
        if (warningBody[2]) warningBody[2].textContent = __('warning.hint');
        const confirmBtn = $('warningConfirmBtn');
        const cancelBtn = $('warningCancelBtn');
        confirmBtn.textContent = __('warning.confirm');
        cancelBtn.textContent = __('warning.cancel');
        const newConfirm = confirmBtn.cloneNode(true);
        const newCancel = cancelBtn.cloneNode(true);
        confirmBtn.parentNode.replaceChild(newConfirm, confirmBtn);
        cancelBtn.parentNode.replaceChild(newCancel, cancelBtn);
        newCancel.addEventListener('click', function () { warningModal.style.display = 'none'; });
        newConfirm.addEventListener('click', function () {
            warningModal.style.display = 'none';
            loadExtension(ext);
        });
        warningModal.addEventListener('click', function (e) {
            if (e.target === warningModal) warningModal.style.display = 'none';
        });
    }

    function showDetail(ext) {
        const modal = $('detailModal');
        const titleEl = $('detailTitle');
        const bodyEl = $('detailBody');
        if (!modal || !bodyEl) return;
        titleEl.textContent = __('detail.title');
        const isApproved = ext.reviewStatus === 'approved';
        const statusText = isApproved ? __('detail.status.approved') : __('detail.status.unreviewed');
        const statusClass = isApproved ? 'safety-tag safety-tag--safe' : 'safety-tag safety-tag--danger';

        const rows = [
            { label: __('detail.name'), value: ext.name, copy: false },
            { label: __('detail.author'), value: ext.author, copy: false },
            { label: __('detail.ext'), value: ext.ext || '', copy: false },
            { label: __('detail.extId'), value: ext.pluginId || ext.id, copy: true },
            { label: __('detail.extURL'), value: ext.pluginURL || '', copy: true },
            { label: __('detail.docsURI'), value: ext.docsURI || '', copy: true },
            { label: __('detail.sample'), value: ext.sampleProject || '', copy: true },
            { label: __('detail.uploadDate'), value: ext.uploadDate ? new Date(ext.uploadDate).toLocaleString(currentLang === 'zh' ? 'zh-CN' : 'en-US') : '', copy: false }
        ];
        let rowsHtml = '';
        rows.forEach(function (row) {
            if (!row.value) return;
            rowsHtml += '<div class="detail-row"><div class="detail-row-label">' + row.label + '</div><div class="detail-row-value">';
            if (row.copy) {
                rowsHtml += '<code class="detail-url" title="' + escapeHtml(row.value) + '">' + escapeHtml(row.value) + '</code>';
                rowsHtml += '<button class="detail-copy-btn" data-copy="' + escapeAttr(row.value) + '">' + __('detail.copy') + '</button>';
            } else {
                rowsHtml += '<span>' + escapeHtml(row.value) + '</span>';
            }
            rowsHtml += '</div></div>';
        });
        bodyEl.innerHTML =
            '<div class="detail-status-row"><span class="' + statusClass + '">' + statusText + '</span></div>' +
            rowsHtml +
            '<div class="detail-row"><div class="detail-row-label">' + __('detail.description') + '</div>' +
            '<div class="detail-row-value"><p class="detail-desc">' + escapeHtml(ext.description || '') + '</p></div></div>';
        bodyEl.querySelectorAll('.detail-copy-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const text = btn.getAttribute('data-copy');
                copyText(text).then(function () {
                    const original = btn.textContent;
                    btn.textContent = __('detail.copied');
                    setTimeout(function () { btn.textContent = original; }, 1500);
                });
            });
        });
        modal.style.display = 'flex';
    }

    function closeDetailModal() {
        const modal = $('detailModal');
        if (modal) modal.style.display = 'none';
    }

    function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
        return new Promise(function (resolve) {
            const ta = document.createElement('textarea');
            ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); } catch (e) {}
            document.body.removeChild(ta); resolve();
        });
    }

    function escapeHtml(str) {
        return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function escapeAttr(str) {
        return String(str).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    // 「加载插件」改为「导入到超级重构编辑器」：把插件包 URL 交给编辑器，由编辑器解包并导入配置。
    function loadExtension(ext) {
        showToast(__('toast.loading', {name: ext.name}), 'info');
        sendToEditor('loadPlugin', {
            pluginURL: ext.pluginURL,
            pluginId: ext.pluginId || ext.id,
            name: ext.name,
            ext: ext.ext || ''
        });
    }

    // ===== 上传插件 =====
    let selectedZipFile = null;

    $('extJsFile').addEventListener('change', function () {
        selectedZipFile = this.files[0];
        const label = this.parentElement.querySelector('.file-input-label');
        const preview = $('pluginMetaPreview');
        preview.style.display = 'none';
        if (selectedZipFile) {
            label.textContent = selectedZipFile.name;
            label.style.borderColor = 'var(--success-color)';
            label.style.color = 'var(--success-color)';
            // 立即预校验：读取 zip 内 plugin.json，自动读取图标与扩展名，不合法则报错。
            validatePackage(selectedZipFile).then(info => {
                $('pluginIconValue').textContent = iconToEmoji(info.icon);
                $('pluginExtValue').textContent = '.' + info.ext + (info.name ? '  ·  ' + info.name : '');
                $('pluginMetaOk').textContent = 'plugin.json ✓';
                preview.style.display = 'flex';
            }).catch(err => {
                label.style.borderColor = 'var(--danger-color)';
                label.style.color = 'var(--danger-color)';
                showToast(__('upload.json.invalid', {msg: err.message}), 'error');
            });
        } else {
            label.textContent = __('upload.selectJs');
            label.style.borderColor = '';
            label.style.color = '';
        }
    });

    function iconToEmoji(icon) {
        if (!icon) return '🧩';
        if (icon.kind === 'emoji' && icon.value) return icon.value;
        return '🧩';
    }

    // 读取并校验 zip 内的 plugin.json：不合法则 reject（上传按钮会报错）。
    async function validatePackage(file) {
        let buf;
        try {
            buf = await readFileAsArrayBuffer(file);
        } catch (e) {
            throw new Error(__('upload.zip.readfail'));
        }
        if (!window.JSZip) throw new Error('JSZip unavailable');
        let zip;
        try {
            zip = await window.JSZip.loadAsync(buf);
        } catch (e) {
            throw new Error(__('upload.zip.readfail'));
        }
        const names = Object.keys(zip.files).filter(n => !zip.files[n].dir);
        const jsonName = names.find(n => /plugin\.json$/i.test(n)) || names.find(n => /\.json$/i.test(n));
        if (!jsonName) throw new Error('plugin.json not found');
        let parsed;
        try {
            parsed = JSON.parse(await zip.files[jsonName].async('string'));
        } catch (e) {
            throw new Error('plugin.json is not valid JSON');
        }
        const err = validatePluginJson(parsed);
        if (err) throw new Error(err);
        const extRaw = String((parsed.extension && parsed.extension.ext) || '').trim().toLowerCase()
            .replace(/^\./, '').replace(/[^a-z0-9_-]/g, '');
        const icon = (parsed.extensionIcon && typeof parsed.extensionIcon === 'object' && parsed.extensionIcon.kind !== 'default')
            ? parsed.extensionIcon
            : (parsed.extension && parsed.extension.icon && parsed.extension.icon.kind !== 'default')
                ? parsed.extension.icon : null;
        return {
            payload: parsed,
            ext: extRaw,
            icon: icon,
            name: String((parsed.extension && parsed.extension.label) || ''),
            zipBuffer: buf,
            jsonName: jsonName
        };
    }

    // plugin.json 合法性校验：返回错误字符串，合法返回 null。
    function validatePluginJson(p) {
        if (!p || typeof p !== 'object') return 'plugin.json is not an object';
        if (p.format !== 'sr-ext-plugin') return 'format must be "sr-ext-plugin"';
        if (p.version !== 1) return 'version must be 1';
        const e = p.extension;
        if (!e || typeof e !== 'object') return 'missing "extension" object';
        const ext = String(e.ext || '').trim().toLowerCase().replace(/^\./, '').replace(/[^a-z0-9_-]/g, '');
        if (!ext) return 'extension.ext is empty or invalid';
        if (e.editorButtons !== undefined && !Array.isArray(e.editorButtons)) return 'extension.editorButtons must be an array';
        if (e.pluginItems !== undefined && !Array.isArray(e.pluginItems)) return 'extension.pluginItems must be an array';
        if (e.uiHtml !== undefined && typeof e.uiHtml !== 'string') return 'extension.uiHtml must be a string';
        return null;
    }

    function openUploadModal() {
        uploadModal.style.display = 'flex';
        $('extName').value = '';
        $('extAuthor').value = '';
        $('extDescription').value = '';
        $('extDocs').value = '';
        $('extSample').value = '';
        $('extJsFile').value = '';
        $('pluginMetaPreview').style.display = 'none';
        selectedZipFile = null;
        const label = document.querySelector('#extJsFile').parentElement.querySelector('.file-input-label');
        if (label) {
            label.textContent = __('upload.selectJs');
            label.style.borderColor = '';
            label.style.color = '';
        }
    }

    function closeUploadModal() {
        uploadModal.style.display = 'none';
    }
    window.closeUploadModal = closeUploadModal;

    // ===== 人机验证（保持与实验广场一致，不动） =====
    function verifyCaptcha() {
        return new Promise((resolve, reject) => {
            const captchaModal = $('captchaModal');
            const container = $('captchaContainer');
            const capWidget = document.createElement('cap-widget');
            capWidget.setAttribute('data-cap-api-endpoint', 'https://captcha.gurl.eu.org/api/');
            capWidget.setAttribute('id', 'cap-widget');
            container.innerHTML = '';
            container.appendChild(capWidget);
            let solved = false;
            function onSolve(e) {
                if (solved) return;
                solved = true;
                const token = e.detail.token;
                fetch('https://captcha.gurl.eu.org/api/validate', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ token: token, keepToken: false })
                })
                .then(function (res) { return res.json(); })
                .then(function (result) {
                    if (result.success) {
                        captchaModal.style.display = 'none';
                        container.innerHTML = '';
                        resolve();
                    } else {
                        solved = false;
                        showToast('验证失败，请重试', 'error');
                        resetCaptcha();
                    }
                })
                .catch(function () {
                    solved = false;
                    showToast('验证服务异常，请重试', 'error');
                    resetCaptcha();
                });
            }
            function resetCaptcha() {
                container.innerHTML = '';
                const newWidget = document.createElement('cap-widget');
                newWidget.setAttribute('data-cap-api-endpoint', 'https://captcha.gurl.eu.org/api/');
                newWidget.setAttribute('id', 'cap-widget');
                container.appendChild(newWidget);
            }
            capWidget.addEventListener('solve', onSolve);
            captchaModal.style.display = 'flex';
            captchaModal.addEventListener('click', function (e) {
                if (e.target === captchaModal) {
                    captchaModal.style.display = 'none';
                    container.innerHTML = '';
                    capWidget.removeEventListener('solve', onSolve);
                    reject(new Error('用户取消验证'));
                }
            });
        });
    }

    async function submitUpload() {
        const name = $('extName').value.trim();
        const author = $('extAuthor').value.trim();
        const description = $('extDescription').value.trim();
        const docsURI = $('extDocs').value.trim();
        const sampleProject = $('extSample').value.trim();

        if (!name) { showToast(__('upload.name.required'), 'error'); return; }
        if (!author) { showToast(__('upload.author.required'), 'error'); return; }
        if (!description) { showToast(__('upload.desc.required'), 'error'); return; }
        if (!selectedZipFile) { showToast(__('upload.js.required'), 'error'); return; }

        // 二次校验：确保 plugin.json 合法（不合法直接报错）。
        let info;
        try {
            info = await validatePackage(selectedZipFile);
        } catch (err) {
            showToast(__('upload.json.invalid', {msg: err.message}), 'error');
            return;
        }

        // 人机验证
        try {
            await verifyCaptcha();
        } catch (e) {
            return;
        }

        const submitBtn = $('uploadSubmitBtn');
        submitBtn.disabled = true;
        submitBtn.textContent = __('upload.uploading');

        try {
            const pluginId = 'plugin_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
            const pluginDir = `${PLUGINS_PATH}/${pluginId}`;

            const zipBase64 = arrayBufferToBase64(info.zipBuffer);
            const meta = {
                name: name,
                author: author,
                description: description,
                pluginId: pluginId,
                ext: info.ext,
                pluginFile: 'plugin.zip',
                icon: info.icon,
                docsURI: docsURI || '',
                sampleProject: sampleProject || '',
                reviewStatus: 'unreviewed',
                uploadDate: new Date().toISOString()
            };
            const metaBase64 = stringToBase64(JSON.stringify(meta, null, 2));

            const refData = await githubWrite('/git/refs/heads/main', 'GET');
            const headSha = refData.object.sha;
            const commitData = await githubWrite(`/git/commits/${headSha}`, 'GET');
            const baseTreeSha = commitData.tree.sha;

            const [zipBlob, metaBlob] = await Promise.all([
                githubWrite('/git/blobs', 'POST', { content: zipBase64, encoding: 'base64' }),
                githubWrite('/git/blobs', 'POST', { content: metaBase64, encoding: 'base64' })
            ]);

            const newTree = await githubWrite('/git/trees', 'POST', {
                base_tree: baseTreeSha,
                tree: [
                    { path: `${pluginDir}/plugin.zip`, mode: '100644', type: 'blob', sha: zipBlob.sha },
                    { path: `${pluginDir}/meta.json`, mode: '100644', type: 'blob', sha: metaBlob.sha }
                ]
            });
            const newCommit = await githubWrite('/git/commits', 'POST', {
                message: `Upload Super Refactor plugin: ${name} by ${author}`,
                tree: newTree.sha,
                parents: [headSha]
            });
            await githubWrite('/git/refs/heads/main', 'PATCH', { sha: newCommit.sha, force: false });

            showToast(__('toast.upload.success'), 'success');
            closeUploadModal();
            await loadExtensions();
        } catch (err) {
            console.error('Upload failed:', err);
            showToast(__('toast.upload.fail', {msg: err.message}), 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = __('upload.submit');
        }
    }
    window.submitUpload = submitUpload;

    function readFileAsArrayBuffer(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = function () { resolve(reader.result); };
            reader.onerror = function () { reject(reader.error); };
            reader.readAsArrayBuffer(file);
        });
    }

    function showToast(message, type) {
        toast.textContent = message;
        toast.className = 'toast toast--' + (type || 'info');
        toast.style.display = 'block';
        clearTimeout(toast._hideTimer);
        toast._hideTimer = setTimeout(function () { toast.style.display = 'none'; }, 3000);
    }

    searchInput.addEventListener('input', function () {
        searchQuery = this.value;
        renderExtensions();
    });

    document.querySelectorAll('.filter-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            document.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
            this.classList.add('active');
            currentFilter = this.dataset.filter;
            renderExtensions();
        });
    });

    uploadBtn.addEventListener('click', openUploadModal);
    uploadModal.addEventListener('click', function (e) {
        if (e.target === uploadModal) closeUploadModal();
    });

    function notifyReady() { sendToEditor('plazaReady'); }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        notifyReady();
        initThemeToggle();
        updateConnectionStatusUI(currentConnectionStatus);
        setLang(currentLang);
        const langBtn = document.getElementById('langToggleBtn');
        if (langBtn) {
            langBtn.addEventListener('click', function () {
                setLang(currentLang === 'zh' ? 'en' : 'zh');
            });
        }
        const detailModal = $('detailModal');
        if (detailModal) {
            const closeBtn = $('detailCloseBtn');
            const closeFooterBtn = $('detailCloseFooterBtn');
            if (closeBtn) closeBtn.addEventListener('click', closeDetailModal);
            if (closeFooterBtn) closeFooterBtn.addEventListener('click', closeDetailModal);
            detailModal.addEventListener('click', function (e) {
                if (e.target === detailModal) closeDetailModal();
            });
        }
        loadExtensions();
    }
})();

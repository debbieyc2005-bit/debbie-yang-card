/* ==========================================================================
   DEBBIE YANG PERSONAL CARD DECK — INTERACTIVE TEXT & PHOTO STUDIO EDITOR
   Zero-dependency, bilingual (zh-Hant / en) inline text & photo editor.
   Auto-detects <html lang="en"> vs <html lang="zh-Hant"> and isolates
   localStorage per language. Works on both index.html and en.html.
   ========================================================================== */
(function () {
    'use strict';

    if (window.__DEBBIE_DECK_EDITOR_LOADED__) return;
    window.__DEBBIE_DECK_EDITOR_LOADED__ = true;

    const LANG_RAW = (document.documentElement.getAttribute('lang') || 'zh-Hant').toLowerCase();
    const IS_EN = LANG_RAW.startsWith('en');
    const LANG_KEY = IS_EN ? 'en' : 'zh';
    const STORAGE_KEY = `debbie_deck_studio_v1_${LANG_KEY}`;

    const I18N = IS_EN ? {
        hudEdit: '✎ Edit Mode (E)',
        hudDone: '✓ Done Editing (E)',
        toolbarStatus: 'EDIT MODE · Click text to edit · Link, Font & Photo tools',
        btnLink: 'Link (⌘K)',
        btnFont: 'Fonts',
        btnSaveHtml: 'Save HTML',
        btnPrintPdf: 'Print PDF',
        btnResetAll: 'Reset All',
        btnDone: 'Done',
        hoverPhoto: 'Click to Replace / Crop / Link / Video · Drop Media',
        hoverPhotoLinked: 'Linked · Click to Edit Photo or URL',
        hoverPhotoVideo: 'Video Embedded · Click to Edit Media',
        dropPhoto: 'Drop Image or Video to Apply',
        studioTitle: 'Photo & Video Studio',
        btnReplace: 'Replace Photo',
        dropHint: 'or drag & drop an image / video file here',
        labelX: 'Focus X',
        labelY: 'Focus Y',
        labelZoom: 'Zoom',
        labelFit: 'Display Fit',
        fitCover: 'Cover (Crop)',
        fitContain: 'Contain (Full)',
        labelPhotoLink: 'Photo Link URL (Optional)',
        linkPlaceholder: 'https://example.com or #slide-5',
        labelPhotoVideo: 'Embed Video (YouTube / Vimeo / Drive / MP4)',
        videoPlaceholder: 'Paste YouTube, Vimeo, Drive or .mp4 URL',
        btnApplyVideo: 'Embed',
        btnUploadVideo: 'Upload Video',
        btnRemoveVideo: 'Remove Video',
        labelVideoLoop: 'Autoplay muted loop (Showreel mode)',
        videoStatusYoutube: 'YouTube video embedded',
        videoStatusVimeo: 'Vimeo video embedded',
        videoStatusGdrive: 'Google Drive video embedded',
        videoStatusDirect: 'Direct video embedded',
        videoStatusLocal: 'Local video embedded',
        videoPlayLabel: 'Play Video',
        videoExpandLabel: 'Expand Theater View',
        videoCloseLabel: 'Stop Video',
        toastVideoApplied: 'Video embedded — exit Edit Mode to play.',
        toastVideoRemoved: 'Embedded video removed.',
        toastInvalidVideoUrl: 'Enter a valid YouTube, Vimeo, Google Drive, or direct .mp4/.webm URL.',
        toastVideoTooLarge: 'Video file is over 25 MB. Please use a YouTube / Vimeo link or a smaller clip.',
        toastInvalidMedia: 'Please select or drop a valid image or video file.',
        btnApplyLink: 'Apply',
        btnRemoveLink: 'Remove',
        btnResetLink: 'Reset',
        btnOpenLink: 'Open link',
        pillAddLink: 'Add Link',
        pillEditLink: 'Edit Link',
        pillBold: 'Bold (⌘B)',
        pillSizeDown: 'Decrease font size',
        pillSizeUp: 'Increase font size',
        pillFont: 'Font & size',
        fontStudioTitle: 'Font & Typography Studio',
        fontStudioSub: 'Deck fonts, size & bold styling',
        fontTabGlobal: 'Whole Deck',
        fontTabSelection: 'Selected Text',
        fontPresetsLabel: 'Quick Pairings',
        fontRolesLabel: 'Customize by Role',
        fontRoleSerif: 'Display Serif',
        fontRoleHeading: 'Headings',
        fontRoleBody: 'Body Copy',
        fontRoleMono: 'Labels / Mono',
        fontSizeLabel: 'Font Size',
        fontSizeDefault: 'Default',
        fontSizeReset: 'Reset',
        fontWeightLabel: 'Weight / Bold',
        fontWeightDefault: 'Default',
        fontWeightNormal: 'Regular',
        fontWeightBold: 'Bold',
        fontCustomLabel: 'Custom Local Font (Optional)',
        fontCustomPlaceholder: 'e.g. BiauKai, Helvetica Neue',
        fontApply: 'Apply',
        fontResetGlobal: 'Reset Deck Fonts',
        fontResetBlock: 'Reset Text Style',
        fontTargetNone: 'Click or highlight any text on a slide first.',
        fontTargetBlock: 'Editing block:',
        fontTargetSpan: 'Editing selection:',
        fontSelectLabel: 'Font Family',
        fontGroupDefault: 'Default',
        fontGroupLocal: 'Built-in / Offline-Safe',
        fontGroupWeb: 'Google Fonts (Online)',
        toastFontApplied: 'Text style updated.',
        toastFontReset: 'Text style restored to default.',
        toastFontPresetApplied: 'Font pairing applied to whole deck.',
        toastFontCustomEmpty: 'Please enter a font name.',
        toastSelectTextForFont: 'Click or select text on a slide first.',
        btnResetPhoto: 'Reset Slot',
        btnClose: 'Done',
        confirmResetAll: 'Reset all text edits, fonts, links, and replaced photos back to default? This clears saved browser edits for this deck.',
        toastSavedHtml: 'Clean HTML downloaded with all text, font, link & photo edits.',
        toastResetAll: 'Restored all text, fonts, links, and photos to default.',
        toastResetPhoto: 'Photo restored to default.',
        toastPhotoApplied: 'Photo updated and optimized.',
        toastLinkApplied: 'Hyperlink applied.',
        toastLinkRemoved: 'Hyperlink removed.',
        toastLinkReset: 'Hyperlink restored to default.',
        toastInvalidUrl: 'Please enter a valid URL (e.g. https://...).',
        toastSelectTextFirst: 'Select some text first, or click inside an existing link.',
        toastQuotaWarn: 'Applied to page, but browser storage is full — click "Save HTML" to keep your changes.',
        toastEditOn: 'Edit Mode ON — click text/photo to edit, or select text to add a link.',
        toastEditOff: 'Edit Mode OFF — presentation controls & links active.',
        toastInvalidImage: 'Please select or drop a valid image file.',
        exportFilename: 'Debbie_Yang_Personal_Card_Deck_EN_Edited.html'
    } : {
        hudEdit: '✎ 編輯文字與照片 (E)',
        hudDone: '✓ 完成編輯 (E)',
        toolbarStatus: '編輯模式 · 點文字修改 · 支援超連結、字體與照片編輯',
        btnLink: '超連結 (⌘K)',
        btnFont: '字體',
        btnSaveHtml: '儲存修改版 HTML',
        btnPrintPdf: '匯出 PDF',
        btnResetAll: '還原全部預設',
        btnDone: '完成編輯',
        hoverPhoto: '點擊更換／調整／加連結或影片 · 支援拖放檔案',
        hoverPhotoLinked: '已設超連結 · 點擊編輯照片或網址',
        hoverPhotoVideo: '已嵌入影像 · 點擊編輯封面或影片',
        dropPhoto: '放開滑鼠立即套用圖片或影片',
        studioTitle: 'Photo & Video 照片與影像',
        btnReplace: '更換封面照片',
        dropHint: '或直接將圖片／影片拖曳至此面板或照片上',
        labelX: '焦點水平 X',
        labelY: '焦點垂直 Y',
        labelZoom: '縮放倍率 Zoom',
        labelFit: '顯示模式',
        fitCover: '滿版裁切 (Cover)',
        fitContain: '完整顯示 (Contain)',
        labelPhotoLink: '照片超連結（選填）',
        linkPlaceholder: '貼上網址，如 https://... 或 #slide-5',
        labelPhotoVideo: '嵌入影像（YouTube / Vimeo / 雲端 / MP4）',
        videoPlaceholder: '貼上 YouTube、Vimeo、Drive 或 MP4 網址',
        btnApplyVideo: '嵌入',
        btnUploadVideo: '上傳影片檔',
        btnRemoveVideo: '移除影像',
        labelVideoLoop: '靜音自動循環播放（Showreel 動態封面）',
        videoStatusYoutube: '已嵌入 YouTube 影像',
        videoStatusVimeo: '已嵌入 Vimeo 影像',
        videoStatusGdrive: '已嵌入 Google Drive 影像',
        videoStatusDirect: '已嵌入直連影片',
        videoStatusLocal: '已嵌入本機影片檔',
        videoPlayLabel: '播放影像',
        videoExpandLabel: '放大劇院模式播放',
        videoCloseLabel: '停止並回到封面',
        toastVideoApplied: '已嵌入影像，退出編輯模式後點擊即可播放。',
        toastVideoRemoved: '已移除嵌入影像。',
        toastInvalidVideoUrl: '請輸入有效的 YouTube、Vimeo、Google Drive 或 .mp4/.webm 影片網址。',
        toastVideoTooLarge: '影片檔超過 25 MB，建議改貼 YouTube / Vimeo 網址或壓縮後上傳。',
        toastInvalidMedia: '請選擇或拖放有效的圖片或影片檔案。',
        btnApplyLink: '套用',
        btnRemoveLink: '移除',
        btnResetLink: '還原',
        btnOpenLink: '開啟連結',
        pillAddLink: '加入超連結',
        pillEditLink: '編輯連結',
        pillBold: '粗體 (⌘B)',
        pillSizeDown: '縮小字體',
        pillSizeUp: '放大字體',
        pillFont: '字體與大小',
        fontStudioTitle: 'Font Studio 字體與排版',
        fontStudioSub: '字體風格、字體大小與粗體調整',
        fontTabGlobal: '整份簡報',
        fontTabSelection: '單一文字',
        fontPresetsLabel: '一鍵字體風格組合',
        fontRolesLabel: '分區細部調整',
        fontRoleSerif: '主標襯線（Serif）',
        fontRoleHeading: '副標／標題（Heading）',
        fontRoleBody: '內文（Body）',
        fontRoleMono: '標籤／數字（Mono）',
        fontSizeLabel: '字體大小',
        fontSizeDefault: '預設',
        fontSizeReset: '重設',
        fontWeightLabel: '字重／粗體',
        fontWeightDefault: '預設',
        fontWeightNormal: '標準',
        fontWeightBold: '粗體 B',
        fontCustomLabel: '自訂電腦本機字體（選填）',
        fontCustomPlaceholder: '例如：BiauKai、GenSenRounded TW',
        fontApply: '套用',
        fontResetGlobal: '還原預設字體',
        fontResetBlock: '還原此段樣式',
        fontTargetNone: '請先點擊或反白選取簡報上的任一段文字。',
        fontTargetBlock: '目前套用區塊：',
        fontTargetSpan: '目前套用反白文字：',
        fontSelectLabel: '選擇字體',
        fontGroupDefault: '預設',
        fontGroupLocal: '內建／離線可用',
        fontGroupWeb: 'Google 雲端字體（需連線）',
        toastFontApplied: '已套用文字樣式。',
        toastFontReset: '已還原為預設樣式。',
        toastFontPresetApplied: '已套用整份簡報字體風格。',
        toastFontCustomEmpty: '請輸入要套用的字體名稱。',
        toastSelectTextForFont: '請先點擊或反白選取簡報上的文字。',
        btnResetPhoto: '還原此格預設',
        btnClose: '完成',
        confirmResetAll: '確定要還原所有文字修改、字體、超連結與照片替換嗎？這將清除此版本在瀏覽器中的暫存變更。',
        toastSavedHtml: '已打包下載乾淨的修改版 HTML（含文字、字體、超連結與照片變更）。',
        toastResetAll: '已還原全部文字、字體、超連結與照片為初始預設。',
        toastResetPhoto: '已還原此張照片為預設狀態。',
        toastPhotoApplied: '照片已最佳化並套用。',
        toastLinkApplied: '已套用超連結。',
        toastLinkRemoved: '已移除超連結。',
        toastLinkReset: '已還原為預設連結。',
        toastInvalidUrl: '請輸入有效的網址（例如 https://...）。',
        toastSelectTextFirst: '請先反白選取要加連結的文字，或點擊既有連結。',
        toastQuotaWarn: '已套用於目前畫面，但瀏覽器暫存空間已滿，請點擊「儲存修改版 HTML」永久保存。',
        toastEditOn: '已進入編輯模式：點文字修改、選取文字或點照片可加入超連結。',
        toastEditOff: '已退出編輯模式，恢復簡報播放與超連結點擊。',
        toastInvalidImage: '請選擇或拖放有效的圖片檔案。',
        exportFilename: 'Debbie_Yang_Personal_Card_Deck_ZH_Edited.html'
    };

    const FONT_OPTIONS = [
        { key: 'default', group: 'default', zh: '預設（保留原版）', en: 'Default (Original)', stack: '' },
        // Built-in / Offline-Safe
        { key: 'noto-sans-tc', group: 'local', zh: '思源黑體 Noto Sans TC', en: 'Noto Sans TC', stack: "'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" },
        { key: 'noto-serif-tc', group: 'local', zh: '思源宋體 Noto Serif TC', en: 'Noto Serif TC', stack: "'Noto Serif TC', 'Songti TC', 'PMingLiU', serif" },
        { key: 'pingfang-tc', group: 'local', zh: '蘋方黑體 PingFang TC', en: 'PingFang TC (macOS)', stack: "'PingFang TC', 'Noto Sans TC', -apple-system, sans-serif" },
        { key: 'songti-tc', group: 'local', zh: '宋體 Songti TC', en: 'Songti TC (macOS)', stack: "'Songti TC', 'Noto Serif TC', 'STSong', Georgia, serif" },
        { key: 'kaiti-tc', group: 'local', zh: '楷體／標楷 Kaiti TC', en: 'Kaiti TC / BiauKai', stack: "'Kaiti TC', 'BiauKai', 'DFKai-SB', 'STKaiti', serif" },
        { key: 'heiti-tc', group: 'local', zh: '黑體 Heiti TC', en: 'Heiti TC', stack: "'Heiti TC', 'STHeiti', 'Noto Sans TC', sans-serif" },
        { key: 'instrument-serif', group: 'local', zh: 'Instrument Serif（電影襯線）', en: 'Instrument Serif (Display)', stack: "'Instrument Serif', 'Songti TC', 'Noto Serif TC', Georgia, serif" },
        { key: 'bricolage', group: 'local', zh: 'Bricolage Grotesque（標題無襯線）', en: 'Bricolage Grotesque (Heading)', stack: "'Bricolage Grotesque', 'PingFang TC', 'Noto Sans TC', sans-serif" },
        { key: 'instrument-sans', group: 'local', zh: 'Instrument Sans（俐落無襯線）', en: 'Instrument Sans (Body)', stack: "'Instrument Sans', 'PingFang TC', 'Noto Sans TC', sans-serif" },
        { key: 'ibm-plex-mono', group: 'local', zh: 'IBM Plex Mono（等寬）', en: 'IBM Plex Mono (Mono)', stack: "'IBM Plex Mono', 'PingFang TC', ui-monospace, monospace" },
        // Google Fonts (loaded lazily on demand)
        { key: 'lxgw-wenkai', group: 'web', zh: '霞鶩文楷 LXGW WenKai TC', en: 'LXGW WenKai TC (Calligraphic)', stack: "'LXGW WenKai TC', 'Kaiti TC', 'Noto Serif TC', serif", google: 'LXGW+WenKai+TC:wght@400;700' },
        { key: 'chocolate-sans', group: 'web', zh: '巧克力古典黑體 Chocolate Sans', en: 'Chocolate Classical Sans', stack: "'Chocolate Classical Sans', 'PingFang TC', 'Noto Sans TC', sans-serif", google: 'Chocolate+Classical+Sans' },
        { key: 'cactus-serif', group: 'web', zh: '仙人掌古典明體 Cactus Serif', en: 'Cactus Classical Serif', stack: "'Cactus Classical Serif', 'Songti TC', 'Noto Serif TC', serif", google: 'Cactus+Classical+Serif' },
        { key: 'zen-maru', group: 'web', zh: '圓體 Zen Maru Gothic', en: 'Zen Maru Gothic (Rounded)', stack: "'Zen Maru Gothic', 'PingFang TC', 'Noto Sans TC', sans-serif", google: 'Zen+Maru+Gothic:wght@400;500;700' },
        { key: 'playfair', group: 'web', zh: 'Playfair Display（英文經典襯線）', en: 'Playfair Display (Editorial Serif)', stack: "'Playfair Display', 'Noto Serif TC', 'Songti TC', Georgia, serif", google: 'Playfair+Display:ital,wght@0,400;0,600;0,700;1,400' },
        { key: 'cormorant', group: 'web', zh: 'Cormorant Garamond（英文優雅襯線）', en: 'Cormorant Garamond (Serif)', stack: "'Cormorant Garamond', 'Noto Serif TC', 'Songti TC', Georgia, serif", google: 'Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400' },
        { key: 'inter', group: 'web', zh: 'Inter（英文現代無襯線）', en: 'Inter (Modern Sans)', stack: "'Inter', 'PingFang TC', 'Noto Sans TC', sans-serif", google: 'Inter:wght@400;500;600;700' },
        { key: 'space-grotesk', group: 'web', zh: 'Space Grotesk（英文幾何無襯線）', en: 'Space Grotesk (Geometric)', stack: "'Space Grotesk', 'PingFang TC', 'Noto Sans TC', sans-serif", google: 'Space+Grotesk:wght@400;500;700' }
    ];

    const FONT_MAP = Object.fromEntries(FONT_OPTIONS.map((f) => [f.key, f]));

    const FONT_PRESETS = [
        {
            key: 'default',
            zh: '預設電影誌',
            en: 'Default Cinema',
            subZh: '原版襯線 × 俐落黑體',
            subEn: 'Instrument Serif × Sans',
            roles: { serif: 'default', heading: 'default', body: 'default', mono: 'default' }
        },
        {
            key: 'modern-sans',
            zh: '現代極簡黑體',
            en: 'Modern Sans',
            subZh: '思源黑體 × Inter',
            subEn: 'Inter × Noto Sans TC',
            roles: { serif: 'noto-sans-tc', heading: 'noto-sans-tc', body: 'inter', mono: 'ibm-plex-mono' }
        },
        {
            key: 'classic-serif',
            zh: '典雅書卷明體',
            en: 'Classic Editorial',
            subZh: '古典明體 × Playfair',
            subEn: 'Playfair × Cactus Serif',
            roles: { serif: 'playfair', heading: 'cactus-serif', body: 'noto-serif-tc', mono: 'ibm-plex-mono' }
        },
        {
            key: 'warm-literary',
            zh: '溫潤藝文手寫感',
            en: 'Warm Literary',
            subZh: '霞鶩文楷 × 圓體',
            subEn: 'WenKai × Zen Maru',
            roles: { serif: 'lxgw-wenkai', heading: 'lxgw-wenkai', body: 'zen-maru', mono: 'ibm-plex-mono' }
        }
    ];

    const EDITABLE_SELECTORS = [
        'h1', 'h2', 'h3', 'h4', 'p', 'li', 'blockquote',
        '.folio-section-zh', '.folio-section-en', '.folio-right > span:first-child',
        '.s1-top-meta > span', '.s1-name-en', '.s1-name-zh-sub', '.s1-tag', '.s1-pmp-meta', '.s1-portrait-caption',
        '.s1-contact-item > span:last-child',
        '.s2-dossier-title', '.s2-edu-school', '.s2-edu-period', '.s2-edu-prog', '.s2-facts-list > div',
        '.s2-pillar-en', '.s2-bridge-note', '.s2-bridge-pill',
        '.s3-bts-tag', '.s3-value', '.s3-sub-val', '.s3-label-en',
        '.s4-photo-kicker', '.s4-period', '.s4-role-en', '.s4-org', '.s4-loc', '.s4-footer-note > span',
        '.s5-headline-en', '.s5-year-cat', '.s5-proj-en', '.s5-role-line', '.s5-spec-strip > span',
        '.s5-monitor-code', '.s5-media-badge', '.s5-ott-title-en', '.s5-ott-role', '.s5-ott-kpi > span',
        '.s6-headline-en', '.s6-col-label > span', '.s6-still-cap', '.s6-award-title', '.s6-award-year', '.s6-award-credit',
        '.s6-brand-hero-kicker', '.s6-brand-hero-title', '.s6-brand-hero-clients',
        '.s6-client-name', '.s6-client-year', '.s6-brand-proj', '.s6-brand-role',
        '.s7-headline-en', '.s7-domain-en', '.s7-stack-title', '.s7-cat-zh', '.s7-cat-en', '.s7-tool-chip',
        '.s7-spec-kicker', '.s7-spec-cap strong', '.s7-spec-cap span',
        '.s8-id-kicker', '.s8-name-en', '.s8-loc-pill', '.s8-contact-val', '.s8-tile-title', '.s8-tile-sub',
        '.s8-motto-attr', '.s8-collab-title'
    ].join(', ');

    /* ======================================================================
       INJECTED STYLES (SCOPED WITH .dde-* / #dde*)
       ====================================================================== */
    const CSS_TEXT = `
        /* Hide legacy edit hotzone/toggle from index.html so there is one unified studio switch */
        .edit-hotzone,
        .edit-toggle {
            display: none !important;
        }

        /* HUD Edit Mode Switch Button */
        .dde-hud-btn {
            background: rgba(196, 146, 74, 0.14);
            border: 1px solid rgba(196, 146, 74, 0.58);
            color: #E7BE7C;
            font-family: var(--font-mono, 'IBM Plex Mono', monospace);
            font-size: 12px;
            letter-spacing: 0.04em;
            padding: 5px 12px;
            cursor: pointer;
            white-space: nowrap;
            transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .dde-hud-btn:hover {
            background: rgba(196, 146, 74, 0.28);
            border-color: #D7A863;
            color: #FFF4DF;
        }
        .dde-hud-btn.active {
            background: #C4924A;
            border-color: #D7A863;
            color: #141517;
            font-weight: 700;
            box-shadow: 0 0 18px rgba(196, 146, 74, 0.35);
        }
        .dde-hud-fallback {
            position: fixed;
            right: 22px;
            bottom: 22px;
            z-index: 10040;
            backdrop-filter: blur(12px);
        }

        /* Top Floating Studio Toolbar */
        .dde-toolbar {
            position: fixed;
            top: 14px;
            left: 50%;
            transform: translateX(-50%) translateY(-14px);
            z-index: 10050;
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 8px 14px;
            background: rgba(18, 19, 22, 0.92);
            border: 1px solid rgba(196, 146, 74, 0.48);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            box-shadow: 0 16px 40px rgba(0, 0, 0, 0.48), 0 0 0 1px rgba(255, 255, 255, 0.04) inset;
            color: #F2EFE9;
            font-family: var(--font-body, 'Instrument Sans', -apple-system, sans-serif);
            font-size: 12.5px;
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transition: opacity 0.24s ease, transform 0.24s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.24s ease;
            max-width: calc(100vw - 28px);
            flex-wrap: nowrap;
        }
        .dde-toolbar.open {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
            transform: translateX(-50%) translateY(0);
        }
        .dde-tb-status {
            display: flex;
            align-items: center;
            gap: 8px;
            padding-right: 12px;
            border-right: 1px solid rgba(242, 239, 233, 0.16);
            font-family: var(--font-mono, monospace);
            font-size: 11.5px;
            letter-spacing: 0.04em;
            color: #D9D4CA;
            white-space: nowrap;
        }
        .dde-tb-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #D7A863;
            box-shadow: 0 0 10px rgba(215, 168, 99, 0.85);
            flex-shrink: 0;
        }
        .dde-tb-actions {
            display: flex;
            align-items: center;
            gap: 8px;
            flex-shrink: 0;
        }
        .dde-tb-btn {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(242, 239, 233, 0.2);
            color: #F2EFE9;
            font-family: var(--font-body, sans-serif);
            font-size: 12.5px;
            font-weight: 500;
            padding: 6px 12px;
            cursor: pointer;
            white-space: nowrap;
            transition: background 0.18s ease, border-color 0.18s ease, color 0.18s ease;
        }
        .dde-tb-btn:hover {
            border-color: #D7A863;
            color: #F8DFB4;
            background: rgba(196, 146, 74, 0.14);
        }
        .dde-tb-btn--gold {
            background: #C4924A;
            border-color: #D7A863;
            color: #141517;
            font-weight: 700;
        }
        .dde-tb-btn--gold:hover {
            background: #D7A863;
            color: #141517;
        }
        .dde-tb-btn--danger {
            border-color: rgba(218, 108, 96, 0.42);
            color: #F1B3AC;
        }
        .dde-tb-btn--danger:hover {
            background: rgba(194, 72, 60, 0.24);
            border-color: #E57E73;
            color: #FFD9D5;
        }

        /* Editing Mode Subtle Hints on Text & Images */
        body.dde-editing .slide [contenteditable="true"] {
            outline: 1px dashed rgba(196, 146, 74, 0.52);
            outline-offset: 3px;
            border-radius: 2px;
            cursor: text;
            transition: outline-color 0.15s ease, background-color 0.15s ease;
        }
        body.dde-editing .slide [contenteditable="true"]:hover {
            outline-color: rgba(215, 168, 99, 0.92);
            background-color: rgba(196, 146, 74, 0.08);
        }
        body.dde-editing .slide [contenteditable="true"]:focus {
            outline: 1.5px solid #D7A863;
            background-color: rgba(196, 146, 74, 0.14);
        }
        body.dde-editing .slide img {
            cursor: pointer !important;
            transition: filter 0.18s ease;
        }
        body.dde-editing .slide img.dde-img-selected {
            filter: brightness(1.04);
        }

        /* Viewport-fixed Photo Hover / Drag-Drop Frame */
        .dde-hover-frame {
            position: fixed;
            z-index: 10045;
            pointer-events: none;
            border: 2px dashed rgba(215, 168, 99, 0.92);
            background: rgba(196, 146, 74, 0.08);
            box-shadow: 0 0 0 1px rgba(14, 15, 18, 0.55), inset 0 0 24px rgba(196, 146, 74, 0.12);
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.14s ease;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .dde-hover-frame.show {
            opacity: 1;
            visibility: visible;
        }
        .dde-hover-frame.drag-over {
            border-style: solid;
            border-width: 2.5px;
            border-color: #F0C47C;
            background: rgba(196, 146, 74, 0.24);
        }
        .dde-hover-frame.selected {
            border-style: solid;
            border-color: #D7A863;
            background: transparent;
        }
        .dde-hover-pill {
            background: rgba(16, 17, 20, 0.88);
            border: 1px solid rgba(215, 168, 99, 0.72);
            color: #F7E1BA;
            font-family: var(--font-body, sans-serif);
            font-size: 12px;
            font-weight: 600;
            letter-spacing: 0.03em;
            padding: 6px 12px;
            backdrop-filter: blur(8px);
            box-shadow: 0 8px 22px rgba(0, 0, 0, 0.45);
            white-space: nowrap;
        }
        .dde-hover-frame.selected .dde-hover-pill {
            display: none;
        }

        /* Photo Studio Floating Panel */
        .dde-photo-panel {
            position: fixed;
            z-index: 10060;
            width: 344px;
            max-height: calc(100vh - 110px);
            display: flex;
            flex-direction: column;
            background: rgba(20, 21, 25, 0.94);
            border: 1px solid rgba(196, 146, 74, 0.52);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            box-shadow: 0 28px 64px rgba(0, 0, 0, 0.62), 0 0 0 1px rgba(255, 255, 255, 0.05) inset;
            color: #F2EFE9;
            font-family: -apple-system, BlinkMacSystemFont, 'PingFang TC', 'Noto Sans TC', sans-serif;
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transform: scale(0.96);
            transition: opacity 0.18s ease, transform 0.18s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.18s ease;
        }
        .dde-photo-panel.open {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
            transform: scale(1);
        }
        .dde-photo-panel.panel-drag-over {
            border-color: #F0C47C;
            box-shadow: 0 0 0 2px rgba(215, 168, 99, 0.45), 0 28px 64px rgba(0, 0, 0, 0.62);
        }
        .dde-pp-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 13px 16px;
            border-bottom: 1px solid rgba(242, 239, 233, 0.12);
            cursor: move;
            user-select: none;
        }
        .dde-pp-title-wrap {
            display: flex;
            flex-direction: column;
            gap: 2px;
            min-width: 0;
        }
        .dde-pp-title {
            font-family: var(--font-mono, monospace);
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            color: #D7A863;
        }
        .dde-pp-subtitle {
            font-size: 11.5px;
            color: #9CA1A9;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 246px;
        }
        .dde-pp-close {
            width: 28px;
            height: 28px;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(242, 239, 233, 0.16);
            color: #D9D4CA;
            font-size: 16px;
            line-height: 1;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }
        .dde-pp-close:hover {
            border-color: #D7A863;
            color: #FFF;
        }

        .dde-pp-body {
            padding: 15px 16px 16px 16px;
            display: flex;
            flex-direction: column;
            gap: 13px;
            overflow-y: auto;
        }
        .dde-pp-upload-row {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 10px;
            background: rgba(255, 255, 255, 0.03);
            border: 1px dashed rgba(196, 146, 74, 0.42);
        }
        .dde-pp-thumb {
            width: 56px;
            height: 56px;
            background: #101114;
            border: 1px solid rgba(242, 239, 233, 0.14);
            overflow: hidden;
            flex-shrink: 0;
        }
        .dde-pp-thumb img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }
        .dde-pp-upload-actions {
            flex: 1;
            min-width: 0;
            display: flex;
            flex-direction: column;
            gap: 5px;
        }
        .dde-pp-replace-btn {
            width: 100%;
            background: #C4924A;
            border: 1px solid #D7A863;
            color: #141517;
            font-family: var(--font-body, sans-serif);
            font-size: 13px;
            font-weight: 700;
            padding: 7px 12px;
            cursor: pointer;
            transition: background 0.18s ease;
        }
        .dde-pp-replace-btn:hover {
            background: #D7A863;
        }
        .dde-pp-drop-hint {
            font-size: 11px;
            color: #9CA1A9;
            line-height: 1.35;
        }

        /* Sliders */
        .dde-pp-control {
            display: flex;
            flex-direction: column;
            gap: 6px;
        }
        .dde-pp-label-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 12px;
            color: #D4CFC6;
        }
        .dde-pp-val {
            font-family: var(--font-mono, monospace);
            font-size: 11.5px;
            color: #D7A863;
            font-weight: 700;
        }
        .dde-pp-slider {
            -webkit-appearance: none;
            appearance: none;
            width: 100%;
            height: 4px;
            background: rgba(242, 239, 233, 0.18);
            outline: none;
            cursor: pointer;
        }
        .dde-pp-slider::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: #D7A863;
            border: 2px solid #141517;
            box-shadow: 0 0 0 1px rgba(215, 168, 99, 0.75);
            cursor: pointer;
        }
        .dde-pp-slider::-moz-range-thumb {
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: #D7A863;
            border: 2px solid #141517;
            cursor: pointer;
        }

        /* Fit Mode Segmented Control */
        .dde-pp-fit-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
        }
        .dde-pp-fit-btn {
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid rgba(242, 239, 233, 0.18);
            color: #C8C3BA;
            font-size: 12px;
            padding: 7px 8px;
            cursor: pointer;
            transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease;
        }
        .dde-pp-fit-btn:hover {
            border-color: rgba(215, 168, 99, 0.65);
            color: #FFF;
        }
        .dde-pp-fit-btn.active {
            background: rgba(196, 146, 74, 0.22);
            border-color: #D7A863;
            color: #F8DFB4;
            font-weight: 700;
        }

        /* Panel Footer */
        .dde-pp-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding-top: 12px;
            border-top: 1px solid rgba(242, 239, 233, 0.12);
        }
        .dde-pp-reset-btn {
            background: transparent;
            border: 1px solid rgba(218, 108, 96, 0.45);
            color: #F1B3AC;
            font-size: 12px;
            padding: 6px 12px;
            cursor: pointer;
        }
        .dde-pp-reset-btn:hover {
            background: rgba(194, 72, 60, 0.24);
            color: #FFE0DC;
        }
        .dde-pp-done-btn {
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(242, 239, 233, 0.25);
            color: #F2EFE9;
            font-size: 12px;
            font-weight: 600;
            padding: 6px 16px;
            cursor: pointer;
        }
        .dde-pp-done-btn:hover {
            border-color: #D7A863;
            color: #F8DFB4;
        }

        /* User-Added Text & Photo Hyperlinks (View + Edit Modes) */
        .slide a.dde-text-link {
            color: inherit;
            text-decoration: underline;
            text-decoration-color: rgba(196, 146, 74, 0.78);
            text-underline-offset: 3px;
            text-decoration-thickness: 1.5px;
            cursor: pointer;
            transition: color 0.16s ease, text-decoration-color 0.16s ease;
        }
        .slide--dark a.dde-text-link:hover {
            color: #D7A863;
            text-decoration-color: #D7A863;
        }
        .slide--paper a.dde-text-link:hover {
            color: #966828;
            text-decoration-color: #966828;
        }
        .slide a.dde-img-link {
            display: block;
            width: 100%;
            height: 100%;
            position: relative;
            text-decoration: none;
            color: inherit;
            overflow: hidden;
            cursor: pointer;
        }
        .slide a.dde-img-link--inline {
            display: inline-block;
            width: auto;
            height: auto;
            line-height: 0;
            overflow: visible;
        }
        .slide a.dde-img-link::after {
            content: '↗';
            position: absolute;
            top: 12px;
            right: 12px;
            z-index: 6;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(18, 19, 22, 0.84);
            border: 1px solid rgba(215, 168, 99, 0.78);
            color: #F7E1BA;
            font-family: var(--font-mono, monospace);
            font-size: 14px;
            line-height: 1;
            opacity: 0;
            transform: translateY(3px);
            pointer-events: none;
            transition: opacity 0.18s ease, transform 0.18s ease;
        }
        body:not(.dde-editing) .slide a.dde-img-link:hover::after {
            opacity: 1;
            transform: translateY(0);
        }
        body:not(.dde-editing) .slide a.dde-img-link:hover img {
            filter: brightness(1.06);
        }
        body.dde-editing .slide a.dde-img-link::after {
            opacity: 0.92;
            transform: none;
        }
        .dde-hover-frame.has-link {
            border-color: #E7BE7C;
        }

        /* Photo Studio Link Input */
        .dde-pp-divider {
            height: 1px;
            background: rgba(242, 239, 233, 0.12);
            margin: 2px 0;
        }
        .dde-pp-link-row {
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .dde-pp-input {
            flex: 1;
            min-width: 0;
            background: rgba(10, 11, 14, 0.82);
            border: 1px solid rgba(242, 239, 233, 0.22);
            color: #F2EFE9;
            font-family: var(--font-mono, monospace);
            font-size: 11.5px;
            padding: 7px 9px;
            outline: none;
            transition: border-color 0.16s ease, background 0.16s ease;
        }
        .dde-pp-input:focus {
            border-color: #D7A863;
            background: rgba(14, 15, 19, 0.96);
        }
        .dde-pp-input::placeholder {
            color: #777C84;
            font-family: var(--font-body, sans-serif);
        }
        .dde-pp-mini-btn {
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(242, 239, 233, 0.22);
            color: #F2EFE9;
            font-family: var(--font-body, sans-serif);
            font-size: 11.5px;
            font-weight: 600;
            padding: 7px 10px;
            cursor: pointer;
            white-space: nowrap;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease;
        }
        .dde-pp-mini-btn:hover {
            border-color: #D7A863;
            color: #F8DFB4;
            background: rgba(196, 146, 74, 0.16);
        }
        .dde-pp-mini-btn--gold {
            background: rgba(196, 146, 74, 0.22);
            border-color: rgba(215, 168, 99, 0.72);
            color: #F8DFB4;
        }
        .dde-pp-mini-btn--gold:hover {
            background: #C4924A;
            color: #141517;
        }
        .dde-pp-mini-btn--danger {
            border-color: rgba(218, 108, 96, 0.42);
            color: #F1B3AC;
        }
        .dde-pp-mini-btn--danger:hover {
            background: rgba(194, 72, 60, 0.26);
            border-color: #E57E73;
            color: #FFE0DC;
        }
        .dde-pp-link-status {
            font-family: var(--font-mono, monospace);
            font-size: 10.5px;
            color: #7CA084;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        /* Floating Text Link Popover */
        .dde-link-popover {
            position: fixed;
            z-index: 10065;
            display: flex;
            align-items: center;
            gap: 6px;
            padding: 6px 8px;
            background: rgba(18, 19, 23, 0.96);
            border: 1px solid rgba(215, 168, 99, 0.62);
            backdrop-filter: blur(18px);
            -webkit-backdrop-filter: blur(18px);
            box-shadow: 0 18px 42px rgba(0, 0, 0, 0.58), 0 0 0 1px rgba(255, 255, 255, 0.04) inset;
            color: #F2EFE9;
            font-family: var(--font-body, 'Instrument Sans', -apple-system, sans-serif);
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transform: translateY(4px) scale(0.98);
            transition: opacity 0.14s ease, transform 0.14s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.14s ease;
            max-width: calc(100vw - 24px);
        }
        .dde-link-popover.open {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
            transform: translateY(0) scale(1);
        }
        .dde-lp-form,
        .dde-lp-pill {
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .dde-lp-form[hidden],
        .dde-lp-pill[hidden] {
            display: none;
        }
        .dde-lp-input {
            width: 248px;
            max-width: 52vw;
        }
        .dde-lp-preview {
            font-family: var(--font-mono, monospace);
            font-size: 11px;
            color: #C9C3B8;
            max-width: 170px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            padding: 0 4px;
        }
        @media (max-width: 1120px) {
            .dde-toolbar {
                flex-wrap: wrap;
                justify-content: center;
            }
            .dde-tb-status {
                border-right: none;
                padding-right: 0;
            }
        }

        /* Font Studio Floating Panel */
        .dde-font-panel {
            position: fixed;
            top: 68px;
            right: 22px;
            z-index: 10062;
            width: 344px;
            max-height: calc(100vh - 140px);
            display: flex;
            flex-direction: column;
            background: rgba(20, 21, 25, 0.95);
            border: 1px solid rgba(196, 146, 74, 0.54);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            box-shadow: 0 28px 64px rgba(0, 0, 0, 0.62), 0 0 0 1px rgba(255, 255, 255, 0.05) inset;
            color: #F2EFE9;
            font-family: -apple-system, BlinkMacSystemFont, 'PingFang TC', 'Noto Sans TC', sans-serif;
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transform: translateY(-6px) scale(0.97);
            transition: opacity 0.18s ease, transform 0.18s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.18s ease;
        }
        .dde-font-panel.open {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
            transform: translateY(0) scale(1);
        }
        .dde-fp-tabs {
            display: grid;
            grid-template-columns: 1fr 1fr;
            border-bottom: 1px solid rgba(242, 239, 233, 0.12);
            flex-shrink: 0;
        }
        .dde-fp-tab {
            background: transparent;
            border: none;
            border-bottom: 2px solid transparent;
            color: #9CA1A9;
            font-family: inherit;
            font-size: 12.5px;
            font-weight: 600;
            padding: 10px 8px;
            cursor: pointer;
            transition: color 0.16s ease, border-color 0.16s ease, background 0.16s ease;
        }
        .dde-fp-tab:hover {
            color: #F2EFE9;
            background: rgba(255, 255, 255, 0.03);
        }
        .dde-fp-tab.active {
            color: #F8DFB4;
            border-bottom-color: #D7A863;
            background: rgba(196, 146, 74, 0.10);
        }
        .dde-fp-body {
            padding: 14px 16px 16px 16px;
            display: flex;
            flex-direction: column;
            gap: 14px;
            overflow-y: auto;
        }
        .dde-fp-pane {
            display: flex;
            flex-direction: column;
            gap: 13px;
        }
        .dde-fp-pane[hidden] {
            display: none;
        }
        .dde-fp-section-label {
            font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace;
            font-size: 11px;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: #D7A863;
            margin-bottom: 2px;
        }
        .dde-fp-presets {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
        }
        .dde-fp-preset-btn {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 3px;
            padding: 9px 10px;
            background: rgba(255, 255, 255, 0.035);
            border: 1px solid rgba(242, 239, 233, 0.16);
            color: #F2EFE9;
            text-align: left;
            cursor: pointer;
            transition: border-color 0.16s ease, background 0.16s ease;
        }
        .dde-fp-preset-btn:hover {
            border-color: rgba(215, 168, 99, 0.72);
            background: rgba(196, 146, 74, 0.12);
        }
        .dde-fp-preset-btn.active {
            border-color: #D7A863;
            background: rgba(196, 146, 74, 0.22);
        }
        .dde-fp-preset-name {
            font-size: 13px;
            font-weight: 700;
            color: #F7EFE2;
        }
        .dde-fp-preset-sub {
            font-size: 10.5px;
            color: #A5AAB2;
            line-height: 1.3;
        }
        .dde-fp-role-row {
            display: flex;
            flex-direction: column;
            gap: 5px;
        }
        .dde-fp-role-row label {
            font-size: 12px;
            color: #D4CFC6;
        }
        .dde-fp-select {
            width: 100%;
            background: rgba(10, 11, 14, 0.88);
            border: 1px solid rgba(242, 239, 233, 0.22);
            color: #F2EFE9;
            font-family: inherit;
            font-size: 12.5px;
            padding: 7px 10px;
            outline: none;
            cursor: pointer;
            transition: border-color 0.16s ease;
        }
        .dde-fp-select:focus,
        .dde-fp-select:hover {
            border-color: #D7A863;
        }
        .dde-fp-select option,
        .dde-fp-select optgroup {
            background: #141519;
            color: #F2EFE9;
        }
        .dde-fp-target-box {
            padding: 9px 11px;
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid rgba(242, 239, 233, 0.14);
            font-size: 12px;
            color: #B9B4AB;
            line-height: 1.45;
            word-break: break-word;
        }
        .dde-fp-target-box strong {
            color: #F8DFB4;
            font-weight: 600;
        }
        .dde-fp-size-row {
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .dde-fp-step-btn {
            width: 28px;
            height: 28px;
            flex-shrink: 0;
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(242, 239, 233, 0.22);
            color: #F2EFE9;
            font-size: 14px;
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            transition: border-color 0.16s ease, color 0.16s ease, background 0.16s ease;
        }
        .dde-fp-step-btn:hover {
            border-color: #D7A863;
            color: #F8DFB4;
            background: rgba(196, 146, 74, 0.16);
        }
        .dde-fp-weight-row {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 6px;
        }
        .dde-fp-size-meta {
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .dde-fp-inline-reset {
            background: transparent;
            border: none;
            color: #9CA1A9;
            font-size: 11px;
            cursor: pointer;
            text-decoration: underline;
            padding: 0;
        }
        .dde-fp-inline-reset:hover {
            color: #F8DFB4;
        }
        .dde-pp-mini-btn.active {
            background: #C4924A;
            border-color: #D7A863;
            color: #141517;
        }

        /* Embedded Video Host inside Photo Frames */
        .slide .dde-video-host {
            display: block;
            width: 100%;
            height: 100%;
            position: relative;
            overflow: hidden;
            background: #0F1113;
        }
        .slide .dde-video-host--inline {
            display: inline-block;
            width: auto;
            height: auto;
            line-height: 0;
        }
        .slide .dde-video-host.is-playing {
            z-index: 9;
        }
        .slide .dde-video-overlay {
            position: absolute;
            inset: 0;
            z-index: 5;
            display: flex;
            align-items: center;
            justify-content: center;
            background: radial-gradient(circle at center, rgba(12, 13, 16, 0.16) 0%, rgba(12, 13, 16, 0.42) 100%);
            cursor: pointer;
            transition: background 0.2s ease;
        }
        .slide .dde-video-overlay:hover {
            background: radial-gradient(circle at center, rgba(12, 13, 16, 0.10) 0%, rgba(12, 13, 16, 0.28) 100%);
        }
        body.dde-editing .slide .dde-video-overlay {
            pointer-events: none;
            background: rgba(12, 13, 16, 0.22);
        }
        .slide .dde-video-host.is-playing .dde-video-overlay {
            display: none;
        }
        .slide .dde-video-play-btn {
            width: 62px;
            height: 62px;
            border-radius: 50%;
            background: rgba(18, 19, 23, 0.84);
            border: 1.5px solid rgba(215, 168, 99, 0.88);
            color: #F7E1BA;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 22px;
            padding-left: 4px;
            box-shadow: 0 12px 28px rgba(0, 0, 0, 0.55);
            backdrop-filter: blur(6px);
            cursor: pointer;
            transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background 0.2s ease, color 0.2s ease;
        }
        .slide .dde-video-overlay:hover .dde-video-play-btn {
            transform: scale(1.08);
            background: #C4924A;
            color: #141517;
        }
        .slide .dde-video-badge {
            position: absolute;
            top: 12px;
            left: 12px;
            z-index: 6;
            padding: 3px 9px;
            background: rgba(18, 19, 23, 0.84);
            border: 1px solid rgba(215, 168, 99, 0.65);
            color: #F7E1BA;
            font-family: var(--font-mono, monospace);
            font-size: 11px;
            letter-spacing: 0.10em;
            pointer-events: none;
        }
        .slide .dde-video-expand-corner {
            position: absolute;
            top: 12px;
            right: 12px;
            z-index: 7;
            width: 32px;
            height: 32px;
            background: rgba(18, 19, 23, 0.84);
            border: 1px solid rgba(215, 168, 99, 0.72);
            color: #F7E1BA;
            font-size: 15px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            opacity: 0;
            transition: opacity 0.18s ease, background 0.18s ease, color 0.18s ease;
        }
        .slide .dde-video-host:hover .dde-video-expand-corner {
            opacity: 1;
        }
        .slide .dde-video-expand-corner:hover {
            background: #C4924A;
            color: #141517;
        }
        body.dde-editing .slide .dde-video-expand-corner {
            display: none;
        }
        .slide .dde-video-loop-el {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            z-index: 3;
            background: #0D0E10;
        }
        body.dde-editing .slide .dde-video-loop-el {
            pointer-events: none;
        }
        .slide .dde-video-host.is-loop-mode .dde-video-overlay {
            background: transparent;
        }
        .slide .dde-video-host.is-loop-mode .dde-video-play-btn {
            opacity: 0;
            transform: scale(0.92);
        }
        .slide .dde-video-host.is-loop-mode:hover .dde-video-play-btn {
            opacity: 0.92;
            transform: scale(1);
        }
        .slide .dde-video-stage {
            position: absolute;
            inset: 0;
            z-index: 10;
            background: #000;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .slide .dde-video-stage iframe,
        .slide .dde-video-stage video {
            width: 100%;
            height: 100%;
            border: 0;
            display: block;
            background: #000;
        }
        .slide .dde-video-bar {
            position: absolute;
            top: 10px;
            right: 10px;
            z-index: 12;
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .slide .dde-video-bar-btn {
            width: 30px;
            height: 30px;
            background: rgba(16, 17, 21, 0.86);
            border: 1px solid rgba(215, 168, 99, 0.72);
            color: #F7E1BA;
            font-size: 14px;
            line-height: 1;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: background 0.16s ease, color 0.16s ease;
        }
        .slide .dde-video-bar-btn:hover {
            background: #C4924A;
            color: #141517;
        }

        /* Photo Studio Video Controls */
        .dde-pp-checkbox {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 12px;
            color: #D4CFC6;
            cursor: pointer;
            user-select: none;
        }
        .dde-pp-checkbox input {
            accent-color: #C4924A;
            width: 14px;
            height: 14px;
            cursor: pointer;
        }
        .dde-pp-video-status {
            font-family: var(--font-mono, monospace);
            font-size: 11px;
            color: #8FC09A;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
        }

        /* Cinema Video Lightbox Modal */
        .dde-video-modal {
            position: fixed;
            inset: 0;
            z-index: 10080;
            background: rgba(8, 9, 12, 0.92);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 32px;
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transition: opacity 0.22s ease, visibility 0.22s ease;
        }
        .dde-video-modal.open {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
        }
        .dde-vm-frame {
            width: min(1180px, 92vw);
            aspect-ratio: 16 / 9;
            background: #000;
            border: 1px solid rgba(215, 168, 99, 0.45);
            box-shadow: 0 32px 84px rgba(0, 0, 0, 0.72);
            position: relative;
            overflow: hidden;
        }
        .dde-vm-frame iframe,
        .dde-vm-frame video {
            width: 100%;
            height: 100%;
            border: 0;
            display: block;
            background: #000;
        }
        .dde-vm-top {
            width: min(1180px, 92vw);
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 12px;
            color: #F2EFE9;
            font-family: var(--font-mono, monospace);
            font-size: 12px;
            letter-spacing: 0.08em;
        }
        .dde-vm-actions {
            display: flex;
            align-items: center;
            gap: 8px;
        }

        /* Editor Toast */
        .dde-toast {
            position: fixed;
            bottom: 76px;
            left: 50%;
            transform: translateX(-50%) translateY(10px);
            z-index: 10070;
            background: rgba(20, 21, 25, 0.94);
            border: 1px solid rgba(196, 146, 74, 0.65);
            color: #F2EFE9;
            font-family: var(--font-body, sans-serif);
            font-size: 13px;
            padding: 9px 18px;
            backdrop-filter: blur(12px);
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.22s ease, transform 0.22s ease;
            max-width: 90vw;
            text-align: center;
        }
        .dde-toast.show {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }

        /* Hide all editor UI in Print / PDF and Static Capture Mode (?hud=0) */
        @media print {
            [data-dde-ui="true"],
            .dde-toolbar,
            .dde-photo-panel,
            .dde-font-panel,
            .dde-link-popover,
            .dde-hover-frame,
            .dde-toast,
            .dde-hud-btn,
            .dde-video-modal,
            .slide a.dde-img-link::after,
            .slide .dde-video-overlay,
            .slide .dde-video-stage,
            .slide .dde-video-loop-el,
            .slide .dde-video-expand-corner {
                display: none !important;
            }
            body.dde-editing .slide [contenteditable="true"],
            body.editing-mode [contenteditable="true"] {
                outline: none !important;
                background: transparent !important;
            }
        }
        body.no-hud [data-dde-ui="true"],
        body.no-hud .dde-toolbar,
        body.no-hud .dde-photo-panel,
        body.no-hud .dde-font-panel,
        body.no-hud .dde-link-popover,
        body.no-hud .dde-hover-frame,
        body.no-hud .dde-toast,
        body.no-hud .dde-hud-btn,
        body.no-hud .dde-video-modal {
            display: none !important;
        }
    `;

    /* ======================================================================
       HELPERS
       ====================================================================== */
    function clamp(val, min, max) {
        return Math.max(min, Math.min(max, val));
    }

    function parseObjectPosition(img) {
        const inlinePos = img.style.objectPosition;
        const pos = inlinePos || window.getComputedStyle(img).objectPosition || '50% 50%';
        const parts = pos.trim().split(/\s+/);
        const parseCoord = (token, fallback) => {
            if (!token) return fallback;
            if (token === 'left' || token === 'top') return 0;
            if (token === 'center') return 50;
            if (token === 'right' || token === 'bottom') return 100;
            const num = parseFloat(token);
            return Number.isFinite(num) ? clamp(Math.round(num), 0, 100) : fallback;
        };
        return {
            x: parseCoord(parts[0], 50),
            y: parseCoord(parts[1] || parts[0], 50)
        };
    }

    function parseScalePercent(img) {
        const inlineT = img.style.transform || '';
        const match = inlineT.match(/scale\(\s*([\d.]+)/i);
        if (match) {
            return clamp(Math.round(parseFloat(match[1]) * 100), 100, 200);
        }
        const computed = window.getComputedStyle(img).transform;
        if (computed && computed !== 'none') {
            const m = computed.match(/matrix\(([^)]+)\)/);
            if (m) {
                const vals = m[1].split(',').map((v) => parseFloat(v.trim()));
                if (vals.length >= 2 && Number.isFinite(vals[0]) && Number.isFinite(vals[1])) {
                    const scale = Math.hypot(vals[0], vals[1]);
                    return clamp(Math.round(scale * 100), 100, 200);
                }
            }
        }
        return 100;
    }

    function parseObjectFit(img) {
        const fit = img.style.objectFit || window.getComputedStyle(img).objectFit || 'cover';
        return fit === 'contain' ? 'contain' : 'cover';
    }

    function isTypingElement(el) {
        if (!el || el === document || el === window) return false;
        const tag = (el.tagName || '').toUpperCase();
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
        if (el.isContentEditable) return true;
        if (el.closest && el.closest('[contenteditable="true"]')) return true;
        return false;
    }

    function normalizeUrl(raw) {
        const trimmed = String(raw || '').trim();
        if (!trimmed) return { ok: true, url: '' };
        if (/^(javascript|vbscript|data|file):/i.test(trimmed)) {
            return { ok: false, url: '' };
        }
        if (/^(mailto:|tel:|#|\/|\.\/|\.\.\/)/i.test(trimmed)) {
            return { ok: true, url: trimmed };
        }
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
            return { ok: true, url: `mailto:${trimmed}` };
        }
        const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
        try {
            const parsed = new URL(candidate);
            if (!parsed.hostname || !parsed.hostname.includes('.')) {
                return { ok: false, url: '' };
            }
            return { ok: true, url: candidate };
        } catch (_) {
            return { ok: false, url: '' };
        }
    }

    function isExternalUrl(url) {
        return /^https?:\/\//i.test(String(url || ''));
    }

    function applyAnchorHref(anchor, url) {
        anchor.setAttribute('href', url);
        if (isExternalUrl(url)) {
            anchor.setAttribute('target', '_blank');
            anchor.setAttribute('rel', 'noopener noreferrer');
        } else {
            anchor.removeAttribute('target');
            anchor.removeAttribute('rel');
        }
        anchor.setAttribute('title', url);
    }

    function ensureGoogleFontLoaded(key) {
        const opt = FONT_MAP[key];
        if (!opt || !opt.google) return;
        const id = `dde-gf-${opt.key}`;
        if (document.getElementById(id)) return;
        const link = document.createElement('link');
        link.id = id;
        link.rel = 'stylesheet';
        link.setAttribute('data-dde-font-link', 'true');
        link.setAttribute('data-dde-font-key', opt.key);
        link.href = `https://fonts.googleapis.com/css2?family=${opt.google}&display=swap`;
        document.head.appendChild(link);
    }

    function sanitizeCustomFontName(raw) {
        return String(raw || '').replace(/[;{}'"<>\\]/g, '').trim();
    }

    function resolveFontStack(keyOrCustom) {
        if (!keyOrCustom || keyOrCustom === 'default') return '';
        if (FONT_MAP[keyOrCustom]) {
            ensureGoogleFontLoaded(keyOrCustom);
            return FONT_MAP[keyOrCustom].stack;
        }
        if (String(keyOrCustom).startsWith('custom:')) {
            const name = sanitizeCustomFontName(String(keyOrCustom).slice(7));
            return name ? `'${name}', 'PingFang TC', 'Noto Sans TC', sans-serif` : '';
        }
        return '';
    }

    function parseYouTubeStartSeconds(rawTime) {
        if (!rawTime) return 0;
        const s = String(rawTime).trim();
        if (/^\d+$/.test(s)) return parseInt(s, 10);
        let total = 0;
        const h = s.match(/(\d+)h/i);
        const m = s.match(/(\d+)m/i);
        const sec = s.match(/(\d+)s/i);
        if (h) total += parseInt(h[1], 10) * 3600;
        if (m) total += parseInt(m[1], 10) * 60;
        if (sec) total += parseInt(sec[1], 10);
        return total;
    }

    function parseVideoUrl(raw) {
        const trimmed = String(raw || '').trim();
        if (!trimmed) return { ok: true, video: null };
        if (/^(javascript|vbscript|file):/i.test(trimmed)) {
            return { ok: false, video: null };
        }
        if (/^data:video\//i.test(trimmed)) {
            return {
                ok: true,
                video: { rawUrl: '', embedType: 'video', provider: 'local', embedUrl: trimmed, autoplayLoop: false }
            };
        }
        const candidate = /^https?:\/\//i.test(trimmed) || /^(\/|\.\/|\.\.\/)/.test(trimmed)
            ? trimmed
            : `https://${trimmed}`;

        // Relative direct video file path
        if (/^(\/|\.\/|\.\.\/)/.test(candidate) && /\.(mp4|webm|mov|m4v|ogv|ogg)(\?|#|$)/i.test(candidate)) {
            return {
                ok: true,
                video: { rawUrl: candidate, embedType: 'video', provider: 'direct', embedUrl: candidate, autoplayLoop: false }
            };
        }

        let parsed;
        try {
            parsed = new URL(candidate);
        } catch (_) {
            return { ok: false, video: null };
        }

        const host = parsed.hostname.replace(/^www\./i, '').toLowerCase();
        const path = parsed.pathname || '';

        // YouTube
        if (host === 'youtu.be' || host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
            let vid = '';
            if (host === 'youtu.be') {
                vid = path.split('/').filter(Boolean)[0] || '';
            } else if (path.startsWith('/watch')) {
                vid = parsed.searchParams.get('v') || '';
            } else if (path.startsWith('/embed/') || path.startsWith('/shorts/') || path.startsWith('/live/')) {
                vid = path.split('/').filter(Boolean)[1] || '';
            }
            if (/^[a-zA-Z0-9_-]{6,20}$/.test(vid)) {
                const start = parseYouTubeStartSeconds(parsed.searchParams.get('t') || parsed.searchParams.get('start'));
                const startParam = start > 0 ? `&start=${start}` : '';
                return {
                    ok: true,
                    video: {
                        rawUrl: candidate,
                        embedType: 'iframe',
                        provider: 'youtube',
                        embedUrl: `https://www.youtube.com/embed/${vid}?rel=0&modestbranding=1&autoplay=1${startParam}`,
                        autoplayLoop: false
                    }
                };
            }
            return { ok: false, video: null };
        }

        // Vimeo
        if (host === 'vimeo.com' || host === 'player.vimeo.com') {
            const parts = path.split('/').filter(Boolean);
            let vid = '';
            let hash = parsed.searchParams.get('h') || '';
            if (host === 'player.vimeo.com' && parts[0] === 'video' && /^\d+$/.test(parts[1] || '')) {
                vid = parts[1];
            } else if (/^\d+$/.test(parts[0] || '')) {
                vid = parts[0];
                if (parts[1] && /^[a-zA-Z0-9]+$/.test(parts[1])) hash = parts[1];
            } else {
                const idx = parts.findIndex((p) => /^\d+$/.test(p));
                if (idx >= 0) vid = parts[idx];
            }
            if (vid) {
                const q = hash ? `?h=${encodeURIComponent(hash)}&autoplay=1` : '?autoplay=1';
                return {
                    ok: true,
                    video: {
                        rawUrl: candidate,
                        embedType: 'iframe',
                        provider: 'vimeo',
                        embedUrl: `https://player.vimeo.com/video/${vid}${q}`,
                        autoplayLoop: false
                    }
                };
            }
            return { ok: false, video: null };
        }

        // Google Drive
        if (host === 'drive.google.com') {
            const m = path.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
            const fid = (m && m[1]) || parsed.searchParams.get('id') || '';
            if (fid) {
                return {
                    ok: true,
                    video: {
                        rawUrl: candidate,
                        embedType: 'iframe',
                        provider: 'gdrive',
                        embedUrl: `https://drive.google.com/file/d/${fid}/preview`,
                        autoplayLoop: false
                    }
                };
            }
            return { ok: false, video: null };
        }

        // Direct video URL
        if (/\.(mp4|webm|mov|m4v|ogv|ogg)(\?|#|$)/i.test(path)) {
            return {
                ok: true,
                video: {
                    rawUrl: candidate,
                    embedType: 'video',
                    provider: 'direct',
                    embedUrl: candidate,
                    autoplayLoop: false
                }
            };
        }

        return { ok: false, video: null };
    }

    function readVideoFileAsDataUrl(file) {
        return new Promise((resolve, reject) => {
            if (!file || !file.type || !file.type.startsWith('video/')) {
                reject(new Error('Invalid video file'));
                return;
            }
            const maxBytes = 25 * 1024 * 1024;
            if (file.size > maxBytes) {
                reject(new Error('VIDEO_TOO_LARGE'));
                return;
            }
            const reader = new FileReader();
            reader.onerror = () => reject(new Error('Read error'));
            reader.onload = () => resolve(String(reader.result || ''));
            reader.readAsDataURL(file);
        });
    }

    function optimizeImageFile(file) {
        return new Promise((resolve, reject) => {
            if (!file || !file.type || !file.type.startsWith('image/')) {
                reject(new Error('Invalid image file'));
                return;
            }
            const reader = new FileReader();
            reader.onerror = () => reject(new Error('File read error'));
            reader.onload = () => {
                const rawDataUrl = reader.result;
                const img = new Image();
                img.onerror = () => reject(new Error('Image decode error'));
                img.onload = () => {
                    const maxSide = 1600;
                    let w = img.naturalWidth || img.width;
                    let h = img.naturalHeight || img.height;
                    if (!w || !h) {
                        resolve(rawDataUrl);
                        return;
                    }
                    if (Math.max(w, h) > maxSide) {
                        const ratio = maxSide / Math.max(w, h);
                        w = Math.round(w * ratio);
                        h = Math.round(h * ratio);
                    }

                    const canvas = document.createElement('canvas');
                    canvas.width = w;
                    canvas.height = h;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, w, h);

                    let preserveAlpha = false;
                    if (file.type === 'image/png' || file.type === 'image/webp' || file.type === 'image/svg+xml' || file.type === 'image/gif') {
                        try {
                            const sample = ctx.getImageData(0, 0, w, h).data;
                            const step = Math.max(4, Math.floor(sample.length / 40000) * 4);
                            for (let i = 3; i < sample.length; i += step) {
                                if (sample[i] < 250) {
                                    preserveAlpha = true;
                                    break;
                                }
                            }
                        } catch (_) {
                            preserveAlpha = file.type === 'image/png';
                        }
                    }

                    if (preserveAlpha) {
                        resolve(canvas.toDataURL('image/png'));
                    } else {
                        let out = canvas.toDataURL('image/jpeg', 0.86);
                        if (out.length > 1400000) {
                            out = canvas.toDataURL('image/jpeg', 0.76);
                        }
                        resolve(out);
                    }
                };
                img.src = rawDataUrl;
            };
            reader.readAsDataURL(file);
        });
    }

    /* ======================================================================
       MAIN EDITOR CLASS
       ====================================================================== */
    class DebbieDeckEditor {
        constructor() {
            this.isEditing = false;
            this.editableNodes = [];
            this.imageNodes = [];
            this.linkNodes = [];
            this.initialTexts = {};
            this.initialTextFonts = {};
            this.initialTextStyles = {};
            this.initialGlobalFonts = { serif: '', heading: '', body: '', mono: '' };
            this.initialImages = {};
            this.initialLinks = {};
            this.state = { texts: {}, images: {}, links: {}, globalFonts: {}, textFonts: {}, textStyles: {} };
            this.activeImg = null;
            this.hoveredImg = null;
            this.videoModalOpen = false;
            this.fontPanelOpen = false;
            this.fontPanelTab = 'global';
            this.savedFontEditable = null;
            this.savedFontRange = null;
            this.linkPopoverOpen = false;
            this.linkPopoverMode = 'pill';
            this.savedLinkRange = null;
            this.savedLinkEditable = null;
            this.savedLinkAnchor = null;
            this.savedLinkIsStructural = false;
            this.saveTimer = null;
            this.toastTimer = null;
            this.selectionTimer = null;

            this.injectStyles();
            this.indexDeckElements();
            this.buildUI();
            this.loadFromStorage();
            this.bindGlobalEvents();
            this.bindImageInteractions();
            this.handleInitialQueryParams();
        }

        injectStyles() {
            const style = document.createElement('style');
            style.id = 'ddeStyle';
            style.setAttribute('data-dde-ui', 'true');
            style.textContent = CSS_TEXT;
            document.head.appendChild(style);
        }

        indexDeckElements() {
            const stage = document.getElementById('deckStage') || document.body;

            // Collect editable text elements without nesting contenteditable
            const rawCandidates = Array.from(stage.querySelectorAll(`.slide ${EDITABLE_SELECTORS.split(', ').join(', .slide ')}`));
            const chosenSet = new Set();
            const chosenList = [];

            rawCandidates.forEach((el) => {
                if (el.closest('[data-dde-ui="true"]')) return;
                if (el.tagName === 'BUTTON' || el.classList.contains('s8-copy-btn') || el.classList.contains('s8-open-link')) return;
                // Skip if an ancestor is already chosen
                let parent = el.parentElement;
                while (parent && parent !== stage) {
                    if (chosenSet.has(parent)) return;
                    parent = parent.parentElement;
                }
                chosenSet.add(el);
                chosenList.push(el);
            });

            this.editableNodes = chosenList;
            this.editableNodes.forEach((el, idx) => {
                const id = `t-${idx}`;
                el.dataset.ddeTextId = id;
                this.initialTexts[id] = el.innerHTML;
                this.initialTextFonts[id] = el.style.fontFamily || '';
                this.initialTextStyles[id] = {
                    fontSize: el.style.fontSize || '',
                    fontWeight: el.style.fontWeight || ''
                };
            });

            this.initialGlobalFonts = {
                serif: stage.style.getPropertyValue('--font-serif').trim(),
                heading: stage.style.getPropertyValue('--font-heading').trim(),
                body: stage.style.getPropertyValue('--font-body').trim(),
                mono: stage.style.getPropertyValue('--font-mono').trim()
            };

            // Collect all slide images
            this.imageNodes = Array.from(stage.querySelectorAll('.slide img'));
            this.imageNodes.forEach((img, idx) => {
                const id = `img-${idx}`;
                img.dataset.ddeImgId = id;
                const linkWrap = this.getImageLinkWrapper(img);
                const videoHost = this.getImageVideoHost(img);
                this.initialImages[id] = {
                    src: img.getAttribute('src') || '',
                    objectPosition: img.style.objectPosition || '',
                    objectFit: img.style.objectFit || '',
                    transform: img.style.transform || '',
                    transformOrigin: img.style.transformOrigin || '',
                    href: linkWrap ? (linkWrap.getAttribute('href') || '') : '',
                    video: videoHost ? this.readVideoHostConfig(videoHost) : null
                };
            });

            // Collect structural/pre-existing anchor tags (outside inline user links & image wrappers)
            this.linkNodes = Array.from(stage.querySelectorAll('.slide a')).filter((a) => {
                if (a.closest('[data-dde-ui="true"]')) return false;
                if (a.classList.contains('dde-img-link') || a.classList.contains('dde-text-link')) return false;
                return true;
            });
            this.linkNodes.forEach((a, idx) => {
                const id = `lnk-${idx}`;
                a.dataset.ddeLinkId = id;
                this.initialLinks[id] = {
                    href: a.getAttribute('href') || '',
                    target: a.getAttribute('target') || '',
                    rel: a.getAttribute('rel') || ''
                };
            });
        }

        buildUI() {
            // 1. HUD Toggle Button (injected on right side of .deck-controls)
            const hudBtn = document.createElement('button');
            hudBtn.id = 'ddeHudBtn';
            hudBtn.type = 'button';
            hudBtn.className = 'dde-hud-btn';
            hudBtn.setAttribute('data-dde-ui', 'true');
            hudBtn.textContent = I18N.hudEdit;
            hudBtn.addEventListener('click', () => this.toggleEditMode());

            const deckControls = document.querySelector('.deck-controls');
            if (deckControls) {
                deckControls.appendChild(hudBtn);
            } else {
                hudBtn.classList.add('dde-hud-fallback');
                document.body.appendChild(hudBtn);
            }
            this.hudBtn = hudBtn;

            // 2. Top Floating Toolbar
            const toolbar = document.createElement('div');
            toolbar.id = 'ddeToolbar';
            toolbar.className = 'dde-toolbar';
            toolbar.setAttribute('data-dde-ui', 'true');
            toolbar.setAttribute('role', 'toolbar');
            toolbar.innerHTML = `
                <div class="dde-tb-status">
                    <span class="dde-tb-dot"></span>
                    <span>${I18N.toolbarStatus}</span>
                </div>
                <div class="dde-tb-actions">
                    <button type="button" class="dde-tb-btn" data-act="link">🔗 ${I18N.btnLink}</button>
                    <button type="button" class="dde-tb-btn" data-act="font">Aa ${I18N.btnFont}</button>
                    <button type="button" class="dde-tb-btn dde-tb-btn--gold" data-act="save">${I18N.btnSaveHtml}</button>
                    <button type="button" class="dde-tb-btn" data-act="print">${I18N.btnPrintPdf}</button>
                    <button type="button" class="dde-tb-btn dde-tb-btn--danger" data-act="reset">${I18N.btnResetAll}</button>
                    <button type="button" class="dde-tb-btn" data-act="done">${I18N.btnDone}</button>
                </div>
            `;
            document.body.appendChild(toolbar);
            this.toolbar = toolbar;

            const tbLinkBtn = toolbar.querySelector('[data-act="link"]');
            tbLinkBtn.addEventListener('mousedown', (e) => e.preventDefault());
            tbLinkBtn.addEventListener('click', () => this.openTextLinkFromSelectionOrAnchor(true));
            const tbFontBtn = toolbar.querySelector('[data-act="font"]');
            tbFontBtn.addEventListener('mousedown', (e) => e.preventDefault());
            tbFontBtn.addEventListener('click', () => this.toggleFontStudio());
            this.tbFontBtn = tbFontBtn;
            toolbar.querySelector('[data-act="save"]').addEventListener('click', () => this.exportCleanHTML());
            toolbar.querySelector('[data-act="print"]').addEventListener('click', () => window.print());
            toolbar.querySelector('[data-act="reset"]').addEventListener('click', () => this.resetAll());
            toolbar.querySelector('[data-act="done"]').addEventListener('click', () => this.setEditMode(false));

            // 3. Viewport-fixed Hover / Selected Frame for Photos
            const hoverFrame = document.createElement('div');
            hoverFrame.id = 'ddeHoverFrame';
            hoverFrame.className = 'dde-hover-frame';
            hoverFrame.setAttribute('data-dde-ui', 'true');
            hoverFrame.innerHTML = `<span class="dde-hover-pill">${I18N.hoverPhoto}</span>`;
            document.body.appendChild(hoverFrame);
            this.hoverFrame = hoverFrame;
            this.hoverPill = hoverFrame.querySelector('.dde-hover-pill');

            // 4. Hidden File Input for Replacing Photos
            const fileInput = document.createElement('input');
            fileInput.id = 'ddeFileInput';
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            fileInput.style.display = 'none';
            fileInput.setAttribute('data-dde-ui', 'true');
            document.body.appendChild(fileInput);
            this.fileInput = fileInput;

            fileInput.addEventListener('change', async () => {
                const file = fileInput.files && fileInput.files[0];
                fileInput.value = '';
                if (!file || !this.activeImg) return;
                await this.replaceImageWithFile(this.activeImg, file);
            });

            // 4b. Hidden File Input for Uploading Video
            const videoFileInput = document.createElement('input');
            videoFileInput.id = 'ddeVideoFileInput';
            videoFileInput.type = 'file';
            videoFileInput.accept = 'video/mp4,video/webm,video/quicktime,video/*';
            videoFileInput.style.display = 'none';
            videoFileInput.setAttribute('data-dde-ui', 'true');
            document.body.appendChild(videoFileInput);
            this.videoFileInput = videoFileInput;

            videoFileInput.addEventListener('change', async () => {
                const file = videoFileInput.files && videoFileInput.files[0];
                videoFileInput.value = '';
                if (!file || !this.activeImg) return;
                await this.embedVideoWithFile(this.activeImg, file);
            });

            // 5. Photo Studio Floating Panel
            const panel = document.createElement('aside');
            panel.id = 'ddePhotoPanel';
            panel.className = 'dde-photo-panel';
            panel.setAttribute('data-dde-ui', 'true');
            panel.innerHTML = `
                <div class="dde-pp-header" id="ddePanelDragHandle">
                    <div class="dde-pp-title-wrap">
                        <span class="dde-pp-title">${I18N.studioTitle}</span>
                        <span class="dde-pp-subtitle" id="ddePanelSub"></span>
                    </div>
                    <button type="button" class="dde-pp-close" id="ddePanelClose" aria-label="Close">×</button>
                </div>
                <div class="dde-pp-body">
                    <div class="dde-pp-upload-row">
                        <div class="dde-pp-thumb"><img id="ddeThumbImg" alt=""></div>
                        <div class="dde-pp-upload-actions">
                            <button type="button" class="dde-pp-replace-btn" id="ddeReplaceBtn">${I18N.btnReplace}</button>
                            <span class="dde-pp-drop-hint">${I18N.dropHint}</span>
                        </div>
                    </div>

                    <div class="dde-pp-control">
                        <div class="dde-pp-label-row">
                            <label for="ddeRangeX">${I18N.labelX}</label>
                            <span class="dde-pp-val" id="ddeValX">50%</span>
                        </div>
                        <input id="ddeRangeX" class="dde-pp-slider" type="range" min="0" max="100" step="1" value="50">
                    </div>

                    <div class="dde-pp-control">
                        <div class="dde-pp-label-row">
                            <label for="ddeRangeY">${I18N.labelY}</label>
                            <span class="dde-pp-val" id="ddeValY">50%</span>
                        </div>
                        <input id="ddeRangeY" class="dde-pp-slider" type="range" min="0" max="100" step="1" value="50">
                    </div>

                    <div class="dde-pp-control">
                        <div class="dde-pp-label-row">
                            <label for="ddeRangeZoom">${I18N.labelZoom}</label>
                            <span class="dde-pp-val" id="ddeValZoom">100%</span>
                        </div>
                        <input id="ddeRangeZoom" class="dde-pp-slider" type="range" min="100" max="200" step="1" value="100">
                    </div>

                    <div class="dde-pp-control">
                        <div class="dde-pp-label-row">
                            <span>${I18N.labelFit}</span>
                        </div>
                        <div class="dde-pp-fit-row">
                            <button type="button" class="dde-pp-fit-btn" data-fit="cover">${I18N.fitCover}</button>
                            <button type="button" class="dde-pp-fit-btn" data-fit="contain">${I18N.fitContain}</button>
                        </div>
                    </div>

                    <div class="dde-pp-divider"></div>

                    <div class="dde-pp-control">
                        <div class="dde-pp-label-row">
                            <label for="ddePhotoLinkInput">🔗 ${I18N.labelPhotoLink}</label>
                        </div>
                        <div class="dde-pp-link-row">
                            <input id="ddePhotoLinkInput" class="dde-pp-input" type="url" placeholder="${I18N.linkPlaceholder}" autocomplete="off">
                            <button type="button" class="dde-pp-mini-btn dde-pp-mini-btn--gold" id="ddePhotoLinkApply">${I18N.btnApplyLink}</button>
                        </div>
                        <div class="dde-pp-link-row" id="ddePhotoLinkActions" hidden>
                            <a class="dde-pp-mini-btn" id="ddePhotoLinkOpen" href="#" target="_blank" rel="noopener noreferrer">↗ ${I18N.btnOpenLink}</a>
                            <button type="button" class="dde-pp-mini-btn dde-pp-mini-btn--danger" id="ddePhotoLinkRemove">${I18N.btnRemoveLink}</button>
                        </div>
                    </div>

                    <div class="dde-pp-divider"></div>

                    <div class="dde-pp-control">
                        <div class="dde-pp-label-row">
                            <label for="ddePhotoVideoInput">🎬 ${I18N.labelPhotoVideo}</label>
                        </div>
                        <div class="dde-pp-link-row">
                            <input id="ddePhotoVideoInput" class="dde-pp-input" type="url" placeholder="${I18N.videoPlaceholder}" autocomplete="off">
                            <button type="button" class="dde-pp-mini-btn dde-pp-mini-btn--gold" id="ddePhotoVideoApply">${I18N.btnApplyVideo}</button>
                        </div>
                        <div class="dde-pp-link-row">
                            <button type="button" class="dde-pp-mini-btn" id="ddePhotoVideoUpload">⬆ ${I18N.btnUploadVideo}</button>
                            <button type="button" class="dde-pp-mini-btn dde-pp-mini-btn--danger" id="ddePhotoVideoRemove" hidden>${I18N.btnRemoveVideo}</button>
                        </div>
                        <div class="dde-pp-video-status" id="ddePhotoVideoStatus" hidden></div>
                        <label class="dde-pp-checkbox" id="ddePhotoVideoLoopWrap" hidden>
                            <input type="checkbox" id="ddePhotoVideoLoop">
                            <span>${I18N.labelVideoLoop}</span>
                        </label>
                    </div>

                    <div class="dde-pp-footer">
                        <button type="button" class="dde-pp-reset-btn" id="ddeResetPhotoBtn">${I18N.btnResetPhoto}</button>
                        <button type="button" class="dde-pp-done-btn" id="ddeDonePhotoBtn">${I18N.btnClose}</button>
                    </div>
                </div>
            `;
            document.body.appendChild(panel);
            this.panel = panel;
            this.panelSub = panel.querySelector('#ddePanelSub');
            this.thumbImg = panel.querySelector('#ddeThumbImg');
            this.rangeX = panel.querySelector('#ddeRangeX');
            this.rangeY = panel.querySelector('#ddeRangeY');
            this.rangeZoom = panel.querySelector('#ddeRangeZoom');
            this.valX = panel.querySelector('#ddeValX');
            this.valY = panel.querySelector('#ddeValY');
            this.valZoom = panel.querySelector('#ddeValZoom');
            this.fitButtons = Array.from(panel.querySelectorAll('.dde-pp-fit-btn'));
            this.photoLinkInput = panel.querySelector('#ddePhotoLinkInput');
            this.photoLinkApply = panel.querySelector('#ddePhotoLinkApply');
            this.photoLinkActions = panel.querySelector('#ddePhotoLinkActions');
            this.photoLinkOpen = panel.querySelector('#ddePhotoLinkOpen');
            this.photoLinkRemove = panel.querySelector('#ddePhotoLinkRemove');
            this.photoVideoInput = panel.querySelector('#ddePhotoVideoInput');
            this.photoVideoApply = panel.querySelector('#ddePhotoVideoApply');
            this.photoVideoUpload = panel.querySelector('#ddePhotoVideoUpload');
            this.photoVideoRemove = panel.querySelector('#ddePhotoVideoRemove');
            this.photoVideoStatus = panel.querySelector('#ddePhotoVideoStatus');
            this.photoVideoLoopWrap = panel.querySelector('#ddePhotoVideoLoopWrap');
            this.photoVideoLoop = panel.querySelector('#ddePhotoVideoLoop');

            panel.querySelector('#ddePanelClose').addEventListener('click', () => this.closePhotoStudio());
            panel.querySelector('#ddeDonePhotoBtn').addEventListener('click', () => this.closePhotoStudio());
            panel.querySelector('#ddeReplaceBtn').addEventListener('click', () => this.fileInput.click());
            panel.querySelector('#ddeResetPhotoBtn').addEventListener('click', () => this.resetActivePhoto());

            this.photoLinkApply.addEventListener('click', () => this.submitActivePhotoLink());
            this.photoLinkInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    e.stopPropagation();
                    this.submitActivePhotoLink();
                }
            });
            this.photoLinkRemove.addEventListener('click', () => {
                this.photoLinkInput.value = '';
                this.submitActivePhotoLink();
            });

            this.photoVideoApply.addEventListener('click', () => this.submitActivePhotoVideo());
            this.photoVideoInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    e.stopPropagation();
                    this.submitActivePhotoVideo();
                }
            });
            this.photoVideoUpload.addEventListener('click', () => this.videoFileInput.click());
            this.photoVideoRemove.addEventListener('click', () => this.removeActivePhotoVideo());
            this.photoVideoLoop.addEventListener('change', () => this.toggleActivePhotoVideoLoop());

            const onSliderInput = () => this.applySlidersToActiveImage();
            this.rangeX.addEventListener('input', onSliderInput);
            this.rangeY.addEventListener('input', onSliderInput);
            this.rangeZoom.addEventListener('input', onSliderInput);

            this.fitButtons.forEach((btn) => {
                btn.addEventListener('click', () => {
                    if (!this.activeImg) return;
                    const fit = btn.dataset.fit;
                    this.activeImg.style.objectFit = fit;
                    const host = this.getImageVideoHost(this.activeImg);
                    const loopEl = host && host.querySelector('.dde-video-loop-el');
                    if (loopEl) loopEl.style.objectFit = fit;
                    this.syncFitButtons(fit);
                    this.recordImageState(this.activeImg);
                    this.persistToStorage();
                });
            });

            // Drag & Drop directly onto the Photo Studio panel
            panel.addEventListener('dragover', (e) => {
                if (!this.activeImg) return;
                e.preventDefault();
                panel.classList.add('panel-drag-over');
            });
            panel.addEventListener('dragleave', () => {
                panel.classList.remove('panel-drag-over');
            });
            panel.addEventListener('drop', async (e) => {
                e.preventDefault();
                panel.classList.remove('panel-drag-over');
                if (!this.activeImg) return;
                const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
                if (!file) return;
                if (file.type && file.type.startsWith('video/')) {
                    await this.embedVideoWithFile(this.activeImg, file);
                } else {
                    await this.replaceImageWithFile(this.activeImg, file);
                }
            });

            this.setupPanelDragging(this.panel, panel.querySelector('#ddePanelDragHandle'));

            // 6. Font Studio Floating Panel
            const buildFontOptionsHTML = () => {
                const groups = [
                    { key: 'default', label: I18N.fontGroupDefault },
                    { key: 'local', label: I18N.fontGroupLocal },
                    { key: 'web', label: I18N.fontGroupWeb }
                ];
                return groups.map((g) => {
                    const opts = FONT_OPTIONS.filter((f) => f.group === g.key)
                        .map((f) => `<option value="${f.key}">${IS_EN ? f.en : f.zh}</option>`)
                        .join('');
                    return g.key === 'default' ? opts : `<optgroup label="${g.label}">${opts}</optgroup>`;
                }).join('');
            };
            const optionsHTML = buildFontOptionsHTML();

            const presetsHTML = FONT_PRESETS.map((p) => `
                <button type="button" class="dde-fp-preset-btn" data-preset="${p.key}">
                    <span class="dde-fp-preset-name">${IS_EN ? p.en : p.zh}</span>
                    <span class="dde-fp-preset-sub">${IS_EN ? p.subEn : p.subZh}</span>
                </button>
            `).join('');

            const fontPanel = document.createElement('aside');
            fontPanel.id = 'ddeFontPanel';
            fontPanel.className = 'dde-font-panel';
            fontPanel.setAttribute('data-dde-ui', 'true');
            fontPanel.innerHTML = `
                <div class="dde-pp-header" id="ddeFontDragHandle">
                    <div class="dde-pp-title-wrap">
                        <span class="dde-pp-title">${I18N.fontStudioTitle}</span>
                        <span class="dde-pp-subtitle">${I18N.fontStudioSub}</span>
                    </div>
                    <button type="button" class="dde-pp-close" id="ddeFontClose" aria-label="Close">×</button>
                </div>
                <div class="dde-fp-tabs">
                    <button type="button" class="dde-fp-tab active" data-fp-tab="global">${I18N.fontTabGlobal}</button>
                    <button type="button" class="dde-fp-tab" data-fp-tab="selection">${I18N.fontTabSelection}</button>
                </div>
                <div class="dde-fp-body">
                    <div class="dde-fp-pane" id="ddeFpGlobalPane">
                        <div>
                            <div class="dde-fp-section-label">${I18N.fontPresetsLabel}</div>
                            <div class="dde-fp-presets">${presetsHTML}</div>
                        </div>
                        <div class="dde-pp-divider"></div>
                        <div class="dde-fp-section-label">${I18N.fontRolesLabel}</div>
                        <div class="dde-fp-role-row">
                            <label for="ddeFontRoleSerif">${I18N.fontRoleSerif}</label>
                            <select id="ddeFontRoleSerif" class="dde-fp-select" data-font-role="serif">${optionsHTML}</select>
                        </div>
                        <div class="dde-fp-role-row">
                            <label for="ddeFontRoleHeading">${I18N.fontRoleHeading}</label>
                            <select id="ddeFontRoleHeading" class="dde-fp-select" data-font-role="heading">${optionsHTML}</select>
                        </div>
                        <div class="dde-fp-role-row">
                            <label for="ddeFontRoleBody">${I18N.fontRoleBody}</label>
                            <select id="ddeFontRoleBody" class="dde-fp-select" data-font-role="body">${optionsHTML}</select>
                        </div>
                        <div class="dde-fp-role-row">
                            <label for="ddeFontRoleMono">${I18N.fontRoleMono}</label>
                            <select id="ddeFontRoleMono" class="dde-fp-select" data-font-role="mono">${optionsHTML}</select>
                        </div>
                        <div class="dde-pp-footer">
                            <button type="button" class="dde-pp-reset-btn" id="ddeFontResetGlobalBtn">${I18N.fontResetGlobal}</button>
                            <button type="button" class="dde-pp-done-btn" id="ddeFontDoneBtn1">${I18N.btnClose}</button>
                        </div>
                    </div>

                    <div class="dde-fp-pane" id="ddeFpSelPane" hidden>
                        <div class="dde-fp-target-box" id="ddeFpTargetBox">${I18N.fontTargetNone}</div>
                        <div class="dde-fp-role-row">
                            <label for="ddeFontSelSelect">${I18N.fontSelectLabel}</label>
                            <select id="ddeFontSelSelect" class="dde-fp-select">${optionsHTML}</select>
                        </div>
                        <div class="dde-pp-control">
                            <div class="dde-pp-label-row">
                                <label for="ddeFontSizeRange">${I18N.fontSizeLabel}</label>
                                <div class="dde-fp-size-meta">
                                    <span class="dde-pp-val" id="ddeFontSizeVal">${I18N.fontSizeDefault}</span>
                                    <button type="button" class="dde-fp-inline-reset" id="ddeFontSizeReset">${I18N.fontSizeReset}</button>
                                </div>
                            </div>
                            <div class="dde-fp-size-row">
                                <button type="button" class="dde-fp-step-btn" id="ddeFontSizeDec" aria-label="${I18N.pillSizeDown}">−</button>
                                <input id="ddeFontSizeRange" class="dde-pp-slider" type="range" min="10" max="120" step="1" value="20">
                                <button type="button" class="dde-fp-step-btn" id="ddeFontSizeInc" aria-label="${I18N.pillSizeUp}">+</button>
                            </div>
                        </div>
                        <div class="dde-pp-control">
                            <div class="dde-pp-label-row">
                                <span>${I18N.fontWeightLabel}</span>
                            </div>
                            <div class="dde-fp-weight-row">
                                <button type="button" class="dde-pp-fit-btn" data-weight="default">${I18N.fontWeightDefault}</button>
                                <button type="button" class="dde-pp-fit-btn" data-weight="400">${I18N.fontWeightNormal}</button>
                                <button type="button" class="dde-pp-fit-btn" data-weight="700" style="font-weight:700">${I18N.fontWeightBold}</button>
                            </div>
                        </div>
                        <div class="dde-pp-divider"></div>
                        <div class="dde-fp-role-row">
                            <label for="ddeFontCustomInput">${I18N.fontCustomLabel}</label>
                            <div class="dde-pp-link-row">
                                <input id="ddeFontCustomInput" class="dde-pp-input" type="text" placeholder="${I18N.fontCustomPlaceholder}" autocomplete="off">
                                <button type="button" class="dde-pp-mini-btn dde-pp-mini-btn--gold" id="ddeFontCustomApply">${I18N.fontApply}</button>
                            </div>
                        </div>
                        <div class="dde-pp-footer">
                            <button type="button" class="dde-pp-reset-btn" id="ddeFontResetBlockBtn">${I18N.fontResetBlock}</button>
                            <button type="button" class="dde-pp-done-btn" id="ddeFontDoneBtn2">${I18N.btnClose}</button>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(fontPanel);
            this.fontPanel = fontPanel;
            this.fpTabs = Array.from(fontPanel.querySelectorAll('.dde-fp-tab'));
            this.fpGlobalPane = fontPanel.querySelector('#ddeFpGlobalPane');
            this.fpSelPane = fontPanel.querySelector('#ddeFpSelPane');
            this.fpPresetButtons = Array.from(fontPanel.querySelectorAll('.dde-fp-preset-btn'));
            this.fpRoleSelects = {
                serif: fontPanel.querySelector('#ddeFontRoleSerif'),
                heading: fontPanel.querySelector('#ddeFontRoleHeading'),
                body: fontPanel.querySelector('#ddeFontRoleBody'),
                mono: fontPanel.querySelector('#ddeFontRoleMono')
            };
            this.fpTargetBox = fontPanel.querySelector('#ddeFpTargetBox');
            this.fpSelSelect = fontPanel.querySelector('#ddeFontSelSelect');
            this.fpSizeRange = fontPanel.querySelector('#ddeFontSizeRange');
            this.fpSizeVal = fontPanel.querySelector('#ddeFontSizeVal');
            this.fpWeightButtons = Array.from(fontPanel.querySelectorAll('[data-weight]'));
            this.fpCustomInput = fontPanel.querySelector('#ddeFontCustomInput');

            // Preserve text selection when clicking panel buttons/tabs (allow input/select focus)
            fontPanel.addEventListener('mousedown', (e) => {
                const tag = (e.target.tagName || '').toUpperCase();
                if (tag !== 'INPUT' && tag !== 'SELECT' && tag !== 'OPTION') {
                    e.preventDefault();
                }
            });
            fontPanel.querySelector('#ddeFontClose').addEventListener('click', () => this.closeFontStudio());
            fontPanel.querySelector('#ddeFontDoneBtn1').addEventListener('click', () => this.closeFontStudio());
            fontPanel.querySelector('#ddeFontDoneBtn2').addEventListener('click', () => this.closeFontStudio());
            fontPanel.querySelector('#ddeFontResetGlobalBtn').addEventListener('click', () => this.resetGlobalFonts());
            fontPanel.querySelector('#ddeFontResetBlockBtn').addEventListener('click', () => this.resetSelectedTextFont());
            fontPanel.querySelector('#ddeFontCustomApply').addEventListener('click', () => this.applyCustomSelectedFont());
            this.fpCustomInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    e.stopPropagation();
                    this.applyCustomSelectedFont();
                }
            });

            this.fpTabs.forEach((tab) => {
                tab.addEventListener('click', () => this.switchFontTab(tab.dataset.fpTab));
            });

            this.fpPresetButtons.forEach((btn) => {
                btn.addEventListener('click', () => this.applyFontPreset(btn.dataset.preset));
            });

            Object.entries(this.fpRoleSelects).forEach(([role, sel]) => {
                sel.addEventListener('change', () => {
                    this.setGlobalFontRole(role, sel.value, true);
                });
            });

            this.fpSelSelect.addEventListener('change', () => {
                this.applySelectedTextStyle({ fontKey: this.fpSelSelect.value });
            });
            this.fpSizeRange.addEventListener('input', () => {
                const px = clamp(parseInt(this.fpSizeRange.value, 10) || 18, 10, 120);
                this.applySelectedTextStyle({ fontSize: `${px}px` }, false);
            });
            fontPanel.querySelector('#ddeFontSizeDec').addEventListener('click', () => this.stepSelectedFontSize(-2));
            fontPanel.querySelector('#ddeFontSizeInc').addEventListener('click', () => this.stepSelectedFontSize(2));
            fontPanel.querySelector('#ddeFontSizeReset').addEventListener('click', () => {
                this.applySelectedTextStyle({ fontSize: '' }, true);
            });
            this.fpWeightButtons.forEach((btn) => {
                btn.addEventListener('click', () => {
                    const w = btn.dataset.weight;
                    this.applySelectedTextStyle({ fontWeight: w === 'default' ? '' : w }, true);
                });
            });

            this.setupPanelDragging(this.fontPanel, fontPanel.querySelector('#ddeFontDragHandle'));

            // 7. Floating Text Link Popover (Pill trigger + URL form)
            const linkPop = document.createElement('div');
            linkPop.id = 'ddeLinkPopover';
            linkPop.className = 'dde-link-popover';
            linkPop.setAttribute('data-dde-ui', 'true');
            linkPop.setAttribute('role', 'dialog');
            linkPop.innerHTML = `
                <div class="dde-lp-pill" id="ddeLpPill">
                    <span class="dde-lp-preview" id="ddeLpPreview" hidden></span>
                    <button type="button" class="dde-pp-mini-btn dde-pp-mini-btn--gold" id="ddeLpTriggerBtn">🔗 ${I18N.pillAddLink}</button>
                    <button type="button" class="dde-pp-mini-btn" id="ddeLpBoldBtn" title="${I18N.pillBold}" style="font-weight:700">B</button>
                    <button type="button" class="dde-pp-mini-btn" id="ddeLpSizeDownBtn" title="${I18N.pillSizeDown}">A−</button>
                    <button type="button" class="dde-pp-mini-btn" id="ddeLpSizeUpBtn" title="${I18N.pillSizeUp}">A+</button>
                    <button type="button" class="dde-pp-mini-btn" id="ddeLpFontBtn" title="${I18N.pillFont}">Aa</button>
                    <a class="dde-pp-mini-btn" id="ddeLpPillOpen" href="#" target="_blank" rel="noopener noreferrer" title="${I18N.btnOpenLink}" hidden>↗</a>
                    <button type="button" class="dde-pp-mini-btn dde-pp-mini-btn--danger" id="ddeLpPillRemove" hidden>${I18N.btnRemoveLink}</button>
                </div>
                <div class="dde-lp-form" id="ddeLpForm" hidden>
                    <input id="ddeTextLinkInput" class="dde-pp-input dde-lp-input" type="url" placeholder="${I18N.linkPlaceholder}" autocomplete="off">
                    <button type="button" class="dde-pp-mini-btn dde-pp-mini-btn--gold" id="ddeLpApplyBtn">${I18N.btnApplyLink}</button>
                    <a class="dde-pp-mini-btn" id="ddeLpOpenBtn" href="#" target="_blank" rel="noopener noreferrer" title="${I18N.btnOpenLink}" hidden>↗</a>
                    <button type="button" class="dde-pp-mini-btn dde-pp-mini-btn--danger" id="ddeLpRemoveBtn" hidden>${I18N.btnRemoveLink}</button>
                    <button type="button" class="dde-pp-mini-btn" id="ddeLpCloseBtn" aria-label="Close">×</button>
                </div>
            `;
            document.body.appendChild(linkPop);
            this.linkPop = linkPop;
            this.lpPill = linkPop.querySelector('#ddeLpPill');
            this.lpPreview = linkPop.querySelector('#ddeLpPreview');
            this.lpTriggerBtn = linkPop.querySelector('#ddeLpTriggerBtn');
            this.lpBoldBtn = linkPop.querySelector('#ddeLpBoldBtn');
            this.lpSizeDownBtn = linkPop.querySelector('#ddeLpSizeDownBtn');
            this.lpSizeUpBtn = linkPop.querySelector('#ddeLpSizeUpBtn');
            this.lpFontBtn = linkPop.querySelector('#ddeLpFontBtn');
            this.lpPillOpen = linkPop.querySelector('#ddeLpPillOpen');
            this.lpPillRemove = linkPop.querySelector('#ddeLpPillRemove');
            this.lpForm = linkPop.querySelector('#ddeLpForm');
            this.textLinkInput = linkPop.querySelector('#ddeTextLinkInput');
            this.lpApplyBtn = linkPop.querySelector('#ddeLpApplyBtn');
            this.lpOpenBtn = linkPop.querySelector('#ddeLpOpenBtn');
            this.lpRemoveBtn = linkPop.querySelector('#ddeLpRemoveBtn');
            this.lpCloseBtn = linkPop.querySelector('#ddeLpCloseBtn');

            // Preserve text selection when clicking popover buttons (but allow input focus)
            linkPop.addEventListener('mousedown', (e) => {
                if (e.target !== this.textLinkInput) {
                    e.preventDefault();
                }
            });
            this.lpTriggerBtn.addEventListener('click', () => this.showLinkPopoverForm());
            const syncPillFontTarget = () => {
                if (this.savedLinkEditable) {
                    this.savedFontEditable = this.savedLinkEditable;
                    this.savedFontRange = this.savedLinkRange && !this.savedLinkRange.collapsed
                        ? this.savedLinkRange.cloneRange()
                        : null;
                }
            };
            this.lpBoldBtn.addEventListener('click', () => {
                syncPillFontTarget();
                this.toggleBoldOnTarget();
                if (this.savedFontRange) this.savedLinkRange = this.savedFontRange.cloneRange();
                this.syncLinkPillStyleButtons();
            });
            this.lpSizeDownBtn.addEventListener('click', () => {
                syncPillFontTarget();
                this.stepSelectedFontSize(-2);
                if (this.savedFontRange) this.savedLinkRange = this.savedFontRange.cloneRange();
            });
            this.lpSizeUpBtn.addEventListener('click', () => {
                syncPillFontTarget();
                this.stepSelectedFontSize(2);
                if (this.savedFontRange) this.savedLinkRange = this.savedFontRange.cloneRange();
            });
            this.lpFontBtn.addEventListener('click', () => {
                syncPillFontTarget();
                this.closeLinkPopover(false);
                this.openFontStudio('selection');
            });
            this.lpApplyBtn.addEventListener('click', () => this.submitTextLink());
            this.lpRemoveBtn.addEventListener('click', () => this.removeTextLink());
            this.lpPillRemove.addEventListener('click', () => this.removeTextLink());
            this.lpCloseBtn.addEventListener('click', () => this.closeLinkPopover(true));
            this.textLinkInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    e.stopPropagation();
                    this.submitTextLink();
                }
            });

            // 8. Cinema Video Lightbox Modal
            const videoModal = document.createElement('div');
            videoModal.id = 'ddeVideoModal';
            videoModal.className = 'dde-video-modal';
            videoModal.setAttribute('data-dde-ui', 'true');
            videoModal.setAttribute('aria-hidden', 'true');
            videoModal.innerHTML = `
                <div class="dde-vm-top">
                    <span id="ddeVmTitle">VIDEO PREVIEW</span>
                    <div class="dde-vm-actions">
                        <a class="dde-pp-mini-btn" id="ddeVmOpenLink" href="#" target="_blank" rel="noopener noreferrer" hidden>↗ ${I18N.btnOpenLink}</a>
                        <button type="button" class="dde-pp-mini-btn dde-pp-mini-btn--gold" id="ddeVmCloseBtn">${I18N.btnClose} (ESC)</button>
                    </div>
                </div>
                <div class="dde-vm-frame" id="ddeVmFrame"></div>
            `;
            document.body.appendChild(videoModal);
            this.videoModal = videoModal;
            this.vmTitle = videoModal.querySelector('#ddeVmTitle');
            this.vmOpenLink = videoModal.querySelector('#ddeVmOpenLink');
            this.vmFrame = videoModal.querySelector('#ddeVmFrame');
            videoModal.querySelector('#ddeVmCloseBtn').addEventListener('click', () => this.closeVideoModal());
            videoModal.addEventListener('click', (e) => {
                if (e.target === videoModal) this.closeVideoModal();
            });

            // 9. Editor Toast
            const toast = document.createElement('div');
            toast.id = 'ddeToast';
            toast.className = 'dde-toast';
            toast.setAttribute('data-dde-ui', 'true');
            toast.setAttribute('role', 'status');
            toast.setAttribute('aria-live', 'polite');
            document.body.appendChild(toast);
            this.toast = toast;
        }

        setupPanelDragging(panelEl, handle) {
            let dragging = false;
            let startX = 0;
            let startY = 0;
            let origLeft = 0;
            let origTop = 0;

            handle.addEventListener('mousedown', (e) => {
                if (e.target.closest('button')) return;
                dragging = true;
                const rect = panelEl.getBoundingClientRect();
                startX = e.clientX;
                startY = e.clientY;
                origLeft = rect.left;
                origTop = rect.top;
                panelEl.style.right = 'auto';
                e.preventDefault();
            });

            window.addEventListener('mousemove', (e) => {
                if (!dragging) return;
                const pw = panelEl.offsetWidth || 328;
                const ph = Math.min(panelEl.offsetHeight || 420, window.innerHeight - 90);
                const nx = clamp(origLeft + (e.clientX - startX), 12, window.innerWidth - pw - 12);
                const ny = clamp(origTop + (e.clientY - startY), 64, window.innerHeight - ph - 12);
                panelEl.style.left = `${nx}px`;
                panelEl.style.top = `${ny}px`;
            });

            window.addEventListener('mouseup', () => {
                dragging = false;
            });
        }

        showToast(msg) {
            if (!this.toast) return;
            this.toast.textContent = msg;
            this.toast.classList.add('show');
            clearTimeout(this.toastTimer);
            this.toastTimer = setTimeout(() => this.toast.classList.remove('show'), 2800);
        }

        /* ==================================================================
           STORAGE (PERSISTENCE PER LANGUAGE)
           ================================================================== */
        loadFromStorage() {
            // Load any Google Fonts already embedded in an exported HTML file
            document.querySelectorAll('.slide [data-dde-font-key]').forEach((sp) => {
                ensureGoogleFontLoaded(sp.getAttribute('data-dde-font-key'));
            });

            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                if (!raw) return;
                const parsed = JSON.parse(raw);
                if (!parsed || typeof parsed !== 'object') return;
                this.state = {
                    texts: parsed.texts && typeof parsed.texts === 'object' ? parsed.texts : {},
                    images: parsed.images && typeof parsed.images === 'object' ? parsed.images : {},
                    links: parsed.links && typeof parsed.links === 'object' ? parsed.links : {},
                    globalFonts: parsed.globalFonts && typeof parsed.globalFonts === 'object' ? parsed.globalFonts : {},
                    textFonts: parsed.textFonts && typeof parsed.textFonts === 'object' ? parsed.textFonts : {},
                    textStyles: parsed.textStyles && typeof parsed.textStyles === 'object' ? parsed.textStyles : {}
                };

                Object.entries(this.state.texts).forEach(([id, html]) => {
                    const el = document.querySelector(`[data-dde-text-id="${id}"]`);
                    if (el && typeof html === 'string') {
                        el.innerHTML = html;
                        el.querySelectorAll('[data-dde-font-key]').forEach((sp) => {
                            ensureGoogleFontLoaded(sp.getAttribute('data-dde-font-key'));
                        });
                    }
                });

                Object.entries(this.state.images).forEach(([id, rec]) => {
                    const img = document.querySelector(`img[data-dde-img-id="${id}"]`);
                    if (!img || !rec) return;
                    if (rec.src) img.src = rec.src;
                    if (rec.objectPosition) img.style.objectPosition = rec.objectPosition;
                    if (rec.transformOrigin) img.style.transformOrigin = rec.transformOrigin;
                    if (rec.transform) img.style.transform = rec.transform;
                    if (rec.objectFit) img.style.objectFit = rec.objectFit;
                    if (rec.video && rec.video.embedUrl) {
                        this.applyImageVideo(img, rec.video);
                    } else if (typeof rec.href === 'string') {
                        this.applyImageLink(img, rec.href);
                    }
                    this.ensureContainerClips(img);
                });

                Object.entries(this.state.links).forEach(([id, href]) => {
                    const a = document.querySelector(`a[data-dde-link-id="${id}"]`);
                    if (a && typeof href === 'string' && href) {
                        applyAnchorHref(a, href);
                    }
                });

                ['serif', 'heading', 'body', 'mono'].forEach((role) => {
                    const key = this.state.globalFonts[role];
                    if (typeof key === 'string' && key && key !== 'default') {
                        this.applyGlobalFontRoleToDOM(role, key);
                    }
                });

                Object.entries(this.state.textFonts).forEach(([id, keyOrCustom]) => {
                    const el = document.querySelector(`[data-dde-text-id="${id}"]`);
                    if (el && typeof keyOrCustom === 'string' && keyOrCustom) {
                        const stack = resolveFontStack(keyOrCustom);
                        if (stack) el.style.fontFamily = stack;
                    }
                });

                Object.entries(this.state.textStyles).forEach(([id, st]) => {
                    const el = document.querySelector(`[data-dde-text-id="${id}"]`);
                    if (!el || !st || typeof st !== 'object') return;
                    if (st.fontSize) el.style.fontSize = st.fontSize;
                    if (st.fontWeight) el.style.fontWeight = st.fontWeight;
                });
            } catch (_) {
                // Ignore corrupted storage gracefully
            }
        }

        persistToStorage() {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
            } catch (err) {
                this.showToast(I18N.toastQuotaWarn);
            }
        }

        scheduleTextSave(el) {
            const id = el.dataset.ddeTextId;
            if (!id) return;
            const current = el.innerHTML;
            if (current === this.initialTexts[id]) {
                delete this.state.texts[id];
            } else {
                this.state.texts[id] = current;
            }
            clearTimeout(this.saveTimer);
            this.saveTimer = setTimeout(() => this.persistToStorage(), 260);
        }

        recordImageState(img) {
            const id = img.dataset.ddeImgId;
            if (!id) return;
            const init = this.initialImages[id];
            const linkWrap = this.getImageLinkWrapper(img);
            const videoHost = this.getImageVideoHost(img);
            const videoCfg = videoHost ? this.readVideoHostConfig(videoHost) : null;
            const rec = {
                src: img.getAttribute('src') || '',
                objectPosition: img.style.objectPosition || '',
                objectFit: img.style.objectFit || '',
                transform: img.style.transform || '',
                transformOrigin: img.style.transformOrigin || '',
                href: linkWrap ? (linkWrap.getAttribute('href') || '') : '',
                video: videoCfg
            };
            const unchanged =
                init &&
                rec.src === init.src &&
                rec.objectPosition === init.objectPosition &&
                rec.objectFit === init.objectFit &&
                rec.transform === init.transform &&
                rec.transformOrigin === init.transformOrigin &&
                rec.href === (init.href || '') &&
                JSON.stringify(rec.video || null) === JSON.stringify(init.video || null);

            if (unchanged) {
                delete this.state.images[id];
            } else {
                this.state.images[id] = rec;
            }
        }

        /* ==================================================================
           EDIT MODE TOGGLE
           ================================================================== */
        toggleEditMode() {
            this.setEditMode(!this.isEditing);
        }

        setEditMode(nextState, silent = false) {
            this.isEditing = Boolean(nextState);
            document.body.classList.toggle('dde-editing', this.isEditing);
            document.body.classList.toggle('editing-mode', this.isEditing);
            this.hudBtn.classList.toggle('active', this.isEditing);
            this.hudBtn.textContent = this.isEditing ? I18N.hudDone : I18N.hudEdit;
            this.toolbar.classList.toggle('open', this.isEditing);

            this.editableNodes.forEach((el) => {
                if (this.isEditing) {
                    el.setAttribute('contenteditable', 'true');
                    el.setAttribute('spellcheck', 'false');
                } else {
                    el.removeAttribute('contenteditable');
                    el.removeAttribute('spellcheck');
                }
            });

            if (this.isEditing) {
                this.stopAllInlineVideos();
                this.closeVideoModal();
            } else {
                this.closePhotoStudio();
                this.closeFontStudio();
                this.closeLinkPopover(false);
                this.hideHoverFrame();
            }

            if (!silent) {
                this.showToast(this.isEditing ? I18N.toastEditOn : I18N.toastEditOff);
            }
        }

        /* ==================================================================
           GLOBAL EVENTS (CAPTURE-PHASE KEYBOARD & LINK GUARDS)
           ================================================================== */
        bindGlobalEvents() {
            // Capture-phase keydown prevents slide flip while typing or using Photo Studio sliders,
            // and supersedes legacy 'E' handler in index.html cleanly.
            document.addEventListener('keydown', (e) => {
                const typing = isTypingElement(e.target);

                if ((e.key === 'e' || e.key === 'E') && !e.metaKey && !e.ctrlKey && !e.altKey) {
                    if (typing) {
                        e.stopPropagation();
                        return;
                    }
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    this.toggleEditMode();
                    return;
                }

                // Cmd/Ctrl + K to add/edit hyperlink while editing
                if (this.isEditing && (e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey) && !e.altKey) {
                    if (e.target && e.target.closest && e.target.closest('#ddePhotoPanel')) {
                        e.preventDefault();
                        e.stopImmediatePropagation();
                        if (this.photoLinkInput) this.photoLinkInput.focus();
                        return;
                    }
                    if (typing || (e.target && e.target.closest && e.target.closest('.slide'))) {
                        e.preventDefault();
                        e.stopImmediatePropagation();
                        this.openTextLinkFromSelectionOrAnchor(true);
                        return;
                    }
                }

                // Cmd/Ctrl + B to toggle bold while editing text
                if (this.isEditing && (e.key === 'b' || e.key === 'B') && (e.metaKey || e.ctrlKey) && !e.altKey) {
                    const activeEditable = e.target && e.target.closest ? e.target.closest('.slide [contenteditable="true"]') : null;
                    if (activeEditable) {
                        e.preventDefault();
                        e.stopImmediatePropagation();
                        this.captureFontTargetFromDOM(activeEditable);
                        this.toggleBoldOnTarget();
                        return;
                    }
                }

                if (e.key === 'Escape') {
                    if (this.videoModalOpen) {
                        e.preventDefault();
                        e.stopImmediatePropagation();
                        this.closeVideoModal();
                        return;
                    }
                    if (this.linkPopoverOpen) {
                        e.preventDefault();
                        e.stopImmediatePropagation();
                        this.closeLinkPopover(true);
                        return;
                    }
                    if (this.fontPanelOpen) {
                        e.preventDefault();
                        e.stopImmediatePropagation();
                        this.closeFontStudio();
                        return;
                    }
                    if (this.activeImg) {
                        e.preventDefault();
                        e.stopImmediatePropagation();
                        this.closePhotoStudio();
                        return;
                    }
                    if (this.isEditing && typing && document.activeElement && document.activeElement.blur) {
                        document.activeElement.blur();
                        e.stopPropagation();
                        return;
                    }
                }

                // Block slide-flip keys whenever typing in contenteditable/input, inside panels, or while video modal is open
                const navKeys = ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'g', 'G'];
                if (this.videoModalOpen && navKeys.includes(e.key)) {
                    e.stopPropagation();
                    return;
                }
                if (this.isEditing && navKeys.includes(e.key)) {
                    if (typing || (this.activeImg && e.target && e.target.closest && e.target.closest('#ddePhotoPanel')) || (this.fontPanelOpen && e.target && e.target.closest && e.target.closest('#ddeFontPanel'))) {
                        e.stopPropagation();
                    }
                }
            }, true);

            // Prevent mouse wheel slide-flipping while in Edit Mode
            document.addEventListener('wheel', (e) => {
                if (this.isEditing) {
                    e.stopPropagation();
                }
            }, { capture: true, passive: true });

            // Save text edits on input / blur, and track active text block for Font Studio
            this.editableNodes.forEach((el) => {
                el.addEventListener('focus', () => {
                    if (!this.isEditing) return;
                    this.captureFontTargetFromDOM(el);
                });
                el.addEventListener('input', () => {
                    if (this.isEditing) this.scheduleTextSave(el);
                });
                el.addEventListener('blur', () => {
                    if (this.isEditing) this.scheduleTextSave(el);
                });
            });

            // Prevent anchor navigation when editing text inside a link;
            // in view mode, support #slide-N internal jumps smoothly.
            document.addEventListener('click', (e) => {
                const link = e.target && e.target.closest ? e.target.closest('.slide a') : null;
                if (!this.isEditing) {
                    // Handle embedded video playback in view mode
                    const vHost = e.target && e.target.closest ? e.target.closest('.slide .dde-video-host') : null;
                    if (vHost) {
                        const expandBtn = e.target.closest('.dde-video-expand-corner, [data-vid-act="expand"]');
                        if (expandBtn) {
                            e.preventDefault();
                            e.stopPropagation();
                            this.openVideoModal(vHost);
                            return;
                        }
                        const closeBtn = e.target.closest('[data-vid-act="close"]');
                        if (closeBtn) {
                            e.preventDefault();
                            e.stopPropagation();
                            this.stopInlineVideo(vHost);
                            return;
                        }
                        if (!vHost.classList.contains('is-playing') && !e.target.closest('a')) {
                            e.preventDefault();
                            e.stopPropagation();
                            this.startInlineVideo(vHost);
                            return;
                        }
                    }

                    if (link && !link.closest('[data-dde-ui="true"]')) {
                        const rawHref = (link.getAttribute('href') || '').trim();
                        const slideMatch = rawHref.match(/^#slide-(\d+)$/i);
                        if (slideMatch) {
                            const idx = parseInt(slideMatch[1], 10) - 1;
                            const dots = document.querySelectorAll('#ctrlDots .ctrl-dot');
                            if (dots[idx]) {
                                e.preventDefault();
                                dots[idx].click();
                            }
                        }
                    }
                    return;
                }

                if (link && !link.closest('[data-dde-ui="true"]')) {
                    e.preventDefault();
                }

                // Close Photo Studio when clicking outside panel and outside images/video hosts
                if (this.activeImg && !e.target.closest('#ddePhotoPanel') && !e.target.closest('.slide img') && !e.target.closest('.slide .dde-video-host')) {
                    this.closePhotoStudio();
                }

                // Close Link Popover when clicking outside popover and toolbar link button
                // (in pill mode, allow clicks inside contenteditable so selectionchange can update it)
                if (this.linkPopoverOpen && !e.target.closest('#ddeLinkPopover') && !e.target.closest('[data-act="link"]')) {
                    if (this.linkPopoverMode === 'form' || !e.target.closest('.slide [contenteditable="true"]')) {
                        this.closeLinkPopover(false);
                    }
                }
            }, true);

            // Detect text selection or cursor inside an existing link to show floating link pill
            document.addEventListener('selectionchange', () => {
                if (!this.isEditing) return;
                // Don't react while user is typing or sliding inside popovers / Font Studio
                if (
                    document.activeElement === this.textLinkInput ||
                    document.activeElement === this.fpCustomInput ||
                    document.activeElement === this.fpSelSelect ||
                    document.activeElement === this.fpSizeRange
                ) return;
                this.captureFontTargetFromDOM();
                clearTimeout(this.selectionTimer);
                this.selectionTimer = setTimeout(() => this.handleSelectionChange(), 90);
            });

            // Reposition hover/selected frame on resize or slide switch, and stop off-slide videos
            const syncFrame = () => {
                document.querySelectorAll('.slide .dde-video-host.is-playing').forEach((h) => {
                    if (!this.isElementInActiveSlide(h)) this.stopInlineVideo(h);
                });
                if (this.linkPopoverOpen && this.savedLinkEditable && !this.isElementInActiveSlide(this.savedLinkEditable)) {
                    this.closeLinkPopover(false);
                }
                if (this.activeImg) {
                    if (!this.isElementInActiveSlide(this.activeImg)) {
                        this.closePhotoStudio();
                    } else {
                        this.positionHoverFrame(this.activeImg, true);
                    }
                } else if (this.hoveredImg && this.isEditing) {
                    this.positionHoverFrame(this.hoveredImg, false);
                }
            };
            window.addEventListener('resize', syncFrame);

            // Watch slide class mutations to close Photo Studio if user clicks Prev/Next
            const stage = document.getElementById('deckStage');
            if (stage && window.MutationObserver) {
                const obs = new MutationObserver(() => syncFrame());
                obs.observe(stage, { attributes: true, subtree: true, attributeFilter: ['class'] });
            }
        }

        isElementInActiveSlide(el) {
            const slide = el && el.closest ? el.closest('.slide') : null;
            return Boolean(slide && (slide.classList.contains('active') || slide.classList.contains('visible')));
        }

        /* ==================================================================
           IMAGE INTERACTIONS (HOVER, CLICK, DRAG & DROP, PHOTO STUDIO)
           ================================================================== */
        bindImageInteractions() {
            this.imageNodes.forEach((img) => {
                const container = this.getImageDropTarget(img);

                img.addEventListener('mouseenter', () => {
                    if (!this.isEditing) return;
                    this.hoveredImg = img;
                    if (this.activeImg !== img) {
                        const hasVideo = Boolean(this.getImageVideoHost(img));
                        const hasLink = Boolean(this.getImageLinkWrapper(img));
                        this.hoverPill.textContent = hasVideo
                            ? I18N.hoverPhotoVideo
                            : (hasLink ? I18N.hoverPhotoLinked : I18N.hoverPhoto);
                        this.hoverFrame.classList.toggle('has-link', hasLink || hasVideo);
                        this.positionHoverFrame(img, false);
                    }
                });

                img.addEventListener('mouseleave', () => {
                    if (!this.isEditing) return;
                    if (this.hoveredImg === img) this.hoveredImg = null;
                    if (this.activeImg) {
                        this.positionHoverFrame(this.activeImg, true);
                    } else {
                        this.hideHoverFrame();
                    }
                });

                img.addEventListener('click', (e) => {
                    if (!this.isEditing) return;
                    e.preventDefault();
                    e.stopPropagation();
                    this.openPhotoStudio(img);
                });

                // Drag & Drop directly onto image or its wrapper
                container.addEventListener('dragover', (e) => {
                    if (!this.isEditing) return;
                    e.preventDefault();
                    e.stopPropagation();
                    this.hoverPill.textContent = I18N.dropPhoto;
                    this.hoverFrame.classList.add('drag-over');
                    this.positionHoverFrame(img, false);
                });

                container.addEventListener('dragleave', (e) => {
                    if (!this.isEditing) return;
                    if (container.contains(e.relatedTarget)) return;
                    this.hoverFrame.classList.remove('drag-over');
                    if (this.activeImg) {
                        this.positionHoverFrame(this.activeImg, true);
                    } else {
                        this.hideHoverFrame();
                    }
                });

                container.addEventListener('drop', async (e) => {
                    if (!this.isEditing) return;
                    e.preventDefault();
                    e.stopPropagation();
                    this.hoverFrame.classList.remove('drag-over');
                    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
                    if (!file) return;
                    if (file.type && file.type.startsWith('video/')) {
                        await this.embedVideoWithFile(img, file);
                    } else {
                        await this.replaceImageWithFile(img, file);
                    }
                    this.openPhotoStudio(img);
                });
            });
        }

        getImageLinkWrapper(img) {
            if (!img || !img.parentElement) return null;
            return img.parentElement.classList.contains('dde-img-link') ? img.parentElement : null;
        }

        getImageVideoHost(img) {
            if (!img || !img.parentElement) return null;
            return img.parentElement.classList.contains('dde-video-host') ? img.parentElement : null;
        }

        readVideoHostConfig(host) {
            if (!host) return null;
            const embedUrl = host.getAttribute('data-dde-video-embed') || '';
            if (!embedUrl) return null;
            return {
                rawUrl: host.getAttribute('data-dde-video-raw') || '',
                embedType: host.getAttribute('data-dde-video-type') || 'iframe',
                provider: host.getAttribute('data-dde-video-provider') || 'youtube',
                embedUrl,
                autoplayLoop: host.getAttribute('data-dde-video-loop') === '1'
            };
        }

        getImageDropTarget(img) {
            if (!img) return img;
            let parent = img.parentElement;
            while (parent && (parent.classList.contains('dde-img-link') || parent.classList.contains('dde-video-host'))) {
                parent = parent.parentElement;
            }
            if (!parent) return img;
            const wrapperClasses = [
                's1-right', 's2-photo-wrap', 's3-bts-frame', 's4-photo-thumb',
                's5-feature-media', 's5-monitor-screen', 's5-ott-hero-media',
                's6-still-box', 's6-brand-hero-img', 's7-spec-img', 's8-avatar'
            ];
            if (wrapperClasses.some((cls) => parent.classList.contains(cls))) {
                return parent;
            }
            return img;
        }

        applyImageVideo(img, videoCfg) {
            if (!img) return;
            const existingHost = this.getImageVideoHost(img);
            if (!videoCfg || !videoCfg.embedUrl) {
                if (existingHost && existingHost.parentNode) {
                    this.stopInlineVideo(existingHost);
                    existingHost.parentNode.insertBefore(img, existingHost);
                    existingHost.remove();
                }
                return;
            }

            // Video embed takes precedence over photo anchor wrapper so click plays the video cleanly
            this.applyImageLink(img, '');

            let host = existingHost;
            if (!host) {
                host = document.createElement('div');
                host.className = 'dde-video-host';
                const target = this.getImageDropTarget(img);
                if (target === img) {
                    host.classList.add('dde-video-host--inline');
                }
                if (img.parentNode) {
                    img.parentNode.insertBefore(host, img);
                    host.appendChild(img);
                }
            }

            host.setAttribute('data-dde-video-type', videoCfg.embedType || 'iframe');
            host.setAttribute('data-dde-video-provider', videoCfg.provider || 'direct');
            host.setAttribute('data-dde-video-embed', videoCfg.embedUrl);
            host.setAttribute('data-dde-video-raw', videoCfg.rawUrl || '');
            host.setAttribute('data-dde-video-loop', videoCfg.autoplayLoop ? '1' : '0');

            // Rebuild overlay / loop preview
            host.querySelectorAll('.dde-video-overlay, .dde-video-loop-el, .dde-video-expand-corner').forEach((n) => n.remove());
            this.stopInlineVideo(host);

            const isLoop = videoCfg.embedType === 'video' && Boolean(videoCfg.autoplayLoop);
            host.classList.toggle('is-loop-mode', isLoop);

            if (isLoop) {
                const loopVid = document.createElement('video');
                loopVid.className = 'dde-video-loop-el';
                loopVid.src = videoCfg.embedUrl;
                loopVid.autoplay = true;
                loopVid.muted = true;
                loopVid.loop = true;
                loopVid.playsInline = true;
                loopVid.setAttribute('autoplay', '');
                loopVid.setAttribute('muted', '');
                loopVid.setAttribute('loop', '');
                loopVid.setAttribute('playsinline', '');
                if (img.src) loopVid.poster = img.src;
                if (img.style.objectFit) loopVid.style.objectFit = img.style.objectFit;
                if (img.style.objectPosition) loopVid.style.objectPosition = img.style.objectPosition;
                host.appendChild(loopVid);
                loopVid.play().catch(() => {});
            }

            const overlay = document.createElement('div');
            overlay.className = 'dde-video-overlay';
            overlay.setAttribute('title', I18N.videoPlayLabel);
            const providerLabel = videoCfg.provider === 'youtube' ? 'YOUTUBE'
                : (videoCfg.provider === 'vimeo' ? 'VIMEO'
                    : (videoCfg.provider === 'gdrive' ? 'DRIVE' : 'VIDEO'));
            overlay.innerHTML = `
                <span class="dde-video-badge">▶ ${providerLabel}</span>
                <button type="button" class="dde-video-play-btn" aria-label="${I18N.videoPlayLabel}">▶</button>
            `;
            host.appendChild(overlay);

            const expandBtn = document.createElement('button');
            expandBtn.type = 'button';
            expandBtn.className = 'dde-video-expand-corner';
            expandBtn.setAttribute('title', I18N.videoExpandLabel);
            expandBtn.setAttribute('aria-label', I18N.videoExpandLabel);
            expandBtn.textContent = '⤢';
            host.appendChild(expandBtn);
        }

        startInlineVideo(host) {
            if (!host) return;
            const cfg = this.readVideoHostConfig(host);
            if (!cfg) return;
            this.stopAllInlineVideos(host);

            const stage = document.createElement('div');
            stage.className = 'dde-video-stage';

            if (cfg.embedType === 'video') {
                const vid = document.createElement('video');
                vid.src = cfg.embedUrl;
                vid.controls = true;
                vid.autoplay = true;
                vid.playsInline = true;
                const coverImg = host.querySelector('img');
                if (coverImg && coverImg.src) vid.poster = coverImg.src;
                stage.appendChild(vid);
                vid.play().catch(() => {});
            } else {
                const iframe = document.createElement('iframe');
                iframe.src = cfg.embedUrl;
                iframe.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture; encrypted-media');
                iframe.setAttribute('allowfullscreen', '');
                iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
                stage.appendChild(iframe);
            }

            const bar = document.createElement('div');
            bar.className = 'dde-video-bar';
            const openBtnHtml = cfg.rawUrl && isExternalUrl(cfg.rawUrl)
                ? `<a class="dde-video-bar-btn" href="${cfg.rawUrl.replace(/"/g, '&quot;')}" target="_blank" rel="noopener noreferrer" title="${I18N.btnOpenLink}">↗</a>`
                : '';
            bar.innerHTML = `
                <button type="button" class="dde-video-bar-btn" data-vid-act="expand" title="${I18N.videoExpandLabel}">⤢</button>
                ${openBtnHtml}
                <button type="button" class="dde-video-bar-btn" data-vid-act="close" title="${I18N.videoCloseLabel}">×</button>
            `;
            stage.appendChild(bar);

            const loopEl = host.querySelector('.dde-video-loop-el');
            if (loopEl && loopEl.pause) loopEl.pause();

            host.appendChild(stage);
            host.classList.add('is-playing');
        }

        stopInlineVideo(host) {
            if (!host) return;
            host.querySelectorAll('.dde-video-stage').forEach((s) => {
                const v = s.querySelector('video');
                if (v && v.pause) v.pause();
                s.remove();
            });
            host.classList.remove('is-playing');
            const loopEl = host.querySelector('.dde-video-loop-el');
            if (loopEl && loopEl.play) loopEl.play().catch(() => {});
        }

        stopAllInlineVideos(exceptHost) {
            document.querySelectorAll('.slide .dde-video-host.is-playing').forEach((h) => {
                if (h !== exceptHost) this.stopInlineVideo(h);
            });
        }

        openVideoModal(host) {
            const cfg = this.readVideoHostConfig(host);
            if (!cfg) return;
            this.stopAllInlineVideos();

            const coverImg = host.querySelector('img');
            this.vmTitle.textContent = (coverImg && coverImg.getAttribute('alt')) || 'VIDEO';
            if (cfg.rawUrl && isExternalUrl(cfg.rawUrl)) {
                this.vmOpenLink.hidden = false;
                this.vmOpenLink.setAttribute('href', cfg.rawUrl);
            } else {
                this.vmOpenLink.hidden = true;
            }

            this.vmFrame.innerHTML = '';
            if (cfg.embedType === 'video') {
                const vid = document.createElement('video');
                vid.src = cfg.embedUrl;
                vid.controls = true;
                vid.autoplay = true;
                vid.playsInline = true;
                this.vmFrame.appendChild(vid);
                vid.play().catch(() => {});
            } else {
                const iframe = document.createElement('iframe');
                iframe.src = cfg.embedUrl;
                iframe.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture; encrypted-media');
                iframe.setAttribute('allowfullscreen', '');
                iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
                this.vmFrame.appendChild(iframe);
            }

            this.videoModal.classList.add('open');
            this.videoModal.setAttribute('aria-hidden', 'false');
            this.videoModalOpen = true;
        }

        closeVideoModal() {
            if (!this.videoModal) return;
            const v = this.vmFrame.querySelector('video');
            if (v && v.pause) v.pause();
            this.vmFrame.innerHTML = '';
            this.videoModal.classList.remove('open');
            this.videoModal.setAttribute('aria-hidden', 'true');
            this.videoModalOpen = false;
        }

        syncPhotoVideoUI(img) {
            const host = this.getImageVideoHost(img);
            const cfg = host ? this.readVideoHostConfig(host) : null;
            if (!cfg) {
                this.photoVideoInput.value = '';
                this.photoVideoRemove.hidden = true;
                this.photoVideoStatus.hidden = true;
                this.photoVideoLoopWrap.hidden = true;
                this.photoVideoLoop.checked = false;
                return;
            }
            this.photoVideoInput.value = cfg.provider === 'local' ? '' : (cfg.rawUrl || '');
            this.photoVideoRemove.hidden = false;
            const statusMap = {
                youtube: I18N.videoStatusYoutube,
                vimeo: I18N.videoStatusVimeo,
                gdrive: I18N.videoStatusGdrive,
                direct: I18N.videoStatusDirect,
                local: I18N.videoStatusLocal
            };
            const extra = cfg.provider === 'local' && cfg.rawUrl ? ` (${cfg.rawUrl})` : '';
            this.photoVideoStatus.textContent = `✓ ${statusMap[cfg.provider] || I18N.videoStatusDirect}${extra}`;
            this.photoVideoStatus.hidden = false;
            const isDirect = cfg.embedType === 'video';
            this.photoVideoLoopWrap.hidden = !isDirect;
            this.photoVideoLoop.checked = Boolean(cfg.autoplayLoop);
            this.hoverFrame.classList.add('has-link');
        }

        submitActivePhotoVideo() {
            if (!this.activeImg) return;
            const raw = this.photoVideoInput.value.trim();
            if (!raw) {
                this.removeActivePhotoVideo();
                return;
            }
            const res = parseVideoUrl(raw);
            if (!res.ok || !res.video) {
                this.showToast(I18N.toastInvalidVideoUrl);
                return;
            }
            this.applyImageVideo(this.activeImg, res.video);
            this.syncPhotoLinkUI(this.activeImg);
            this.syncPhotoVideoUI(this.activeImg);
            this.recordImageState(this.activeImg);
            this.persistToStorage();
            this.showToast(I18N.toastVideoApplied);
        }

        async embedVideoWithFile(img, file) {
            try {
                const dataUrl = await readVideoFileAsDataUrl(file);
                this.applyImageVideo(img, {
                    rawUrl: file.name || 'video',
                    embedType: 'video',
                    provider: 'local',
                    embedUrl: dataUrl,
                    autoplayLoop: false
                });
                if (this.activeImg === img) {
                    this.syncPhotoLinkUI(img);
                    this.syncPhotoVideoUI(img);
                }
                this.recordImageState(img);
                this.persistToStorage();
                this.showToast(I18N.toastVideoApplied);
            } catch (err) {
                if (err && err.message === 'VIDEO_TOO_LARGE') {
                    this.showToast(I18N.toastVideoTooLarge);
                } else {
                    this.showToast(I18N.toastInvalidMedia);
                }
            }
        }

        removeActivePhotoVideo() {
            if (!this.activeImg) return;
            this.applyImageVideo(this.activeImg, null);
            this.syncPhotoVideoUI(this.activeImg);
            this.recordImageState(this.activeImg);
            this.persistToStorage();
            this.showToast(I18N.toastVideoRemoved);
        }

        toggleActivePhotoVideoLoop() {
            if (!this.activeImg) return;
            const host = this.getImageVideoHost(this.activeImg);
            const cfg = host ? this.readVideoHostConfig(host) : null;
            if (!cfg || cfg.embedType !== 'video') return;
            cfg.autoplayLoop = Boolean(this.photoVideoLoop.checked);
            this.applyImageVideo(this.activeImg, cfg);
            this.syncPhotoVideoUI(this.activeImg);
            this.recordImageState(this.activeImg);
            this.persistToStorage();
        }

        applyImageLink(img, url) {
            if (!img) return;
            const existing = this.getImageLinkWrapper(img);
            const cleanUrl = String(url || '').trim();
            if (!cleanUrl) {
                if (existing && existing.parentNode) {
                    existing.parentNode.insertBefore(img, existing);
                    existing.remove();
                }
                return;
            }
            let a = existing;
            if (!a) {
                a = document.createElement('a');
                a.className = 'dde-img-link';
                const target = this.getImageDropTarget(img);
                if (target === img) {
                    a.classList.add('dde-img-link--inline');
                    a.setAttribute('style', 'display:inline-block;line-height:0;text-decoration:none;color:inherit;position:relative;');
                } else if (target.classList.contains('s6-still-box--anim')) {
                    a.setAttribute('style', 'display:flex;align-items:center;justify-content:center;width:100%;height:100%;text-decoration:none;color:inherit;position:relative;overflow:hidden;');
                } else {
                    a.setAttribute('style', 'display:block;width:100%;height:100%;text-decoration:none;color:inherit;position:relative;overflow:hidden;');
                }
                if (img.parentNode) {
                    img.parentNode.insertBefore(a, img);
                    a.appendChild(img);
                }
            }
            applyAnchorHref(a, cleanUrl);
        }

        syncPhotoLinkUI(img) {
            const wrap = this.getImageLinkWrapper(img);
            const href = wrap ? (wrap.getAttribute('href') || '') : '';
            this.photoLinkInput.value = href;
            if (href) {
                this.photoLinkActions.hidden = false;
                this.photoLinkOpen.setAttribute('href', href);
            } else {
                this.photoLinkActions.hidden = true;
                this.photoLinkOpen.setAttribute('href', '#');
            }
            this.hoverFrame.classList.toggle('has-link', Boolean(href));
        }

        submitActivePhotoLink() {
            if (!this.activeImg) return;
            const res = normalizeUrl(this.photoLinkInput.value);
            if (!res.ok) {
                this.showToast(I18N.toastInvalidUrl);
                return;
            }
            if (res.url) {
                this.applyImageVideo(this.activeImg, null);
                this.syncPhotoVideoUI(this.activeImg);
            }
            this.applyImageLink(this.activeImg, res.url);
            this.syncPhotoLinkUI(this.activeImg);
            this.recordImageState(this.activeImg);
            this.persistToStorage();
            this.showToast(res.url ? I18N.toastLinkApplied : I18N.toastLinkRemoved);
        }

        ensureContainerClips(img) {
            const target = this.getImageDropTarget(img);
            if (target && target !== img) {
                target.style.overflow = 'hidden';
            }
        }

        positionHoverFrame(img, isSelected) {
            const target = this.getImageDropTarget(img);
            const rect = target.getBoundingClientRect();
            if (rect.width < 4 || rect.height < 4) return;
            this.hoverFrame.style.left = `${rect.left}px`;
            this.hoverFrame.style.top = `${rect.top}px`;
            this.hoverFrame.style.width = `${rect.width}px`;
            this.hoverFrame.style.height = `${rect.height}px`;
            this.hoverFrame.classList.toggle('selected', Boolean(isSelected));
            this.hoverFrame.classList.add('show');
        }

        hideHoverFrame() {
            this.hoverFrame.classList.remove('show', 'drag-over', 'selected', 'has-link');
        }

        openPhotoStudio(img) {
            if (!img) return;
            if (!this.isEditing) this.setEditMode(true, true);
            this.closeLinkPopover(false);
            this.closeFontStudio();

            if (this.activeImg) {
                this.activeImg.classList.remove('dde-img-selected');
            }
            this.activeImg = img;
            img.classList.add('dde-img-selected');
            this.ensureContainerClips(img);

            const pos = parseObjectPosition(img);
            const zoom = parseScalePercent(img);
            const fit = parseObjectFit(img);

            this.panelSub.textContent = img.getAttribute('alt') || `Photo #${img.dataset.ddeImgId || ''}`;
            this.thumbImg.src = img.src;
            this.rangeX.value = String(pos.x);
            this.rangeY.value = String(pos.y);
            this.rangeZoom.value = String(zoom);
            this.valX.textContent = `${pos.x}%`;
            this.valY.textContent = `${pos.y}%`;
            this.valZoom.textContent = `${zoom}%`;
            this.syncFitButtons(fit);
            this.syncPhotoLinkUI(img);
            this.syncPhotoVideoUI(img);

            this.positionHoverFrame(img, true);
            this.positionPhotoPanel(img);
            this.panel.classList.add('open');
        }

        closePhotoStudio() {
            if (this.activeImg) {
                this.activeImg.classList.remove('dde-img-selected');
                this.activeImg = null;
            }
            this.panel.classList.remove('open', 'panel-drag-over');
            this.hideHoverFrame();
        }

        positionPhotoPanel(img) {
            const rect = this.getImageDropTarget(img).getBoundingClientRect();
            const pw = 328;
            const ph = this.panel.offsetHeight || 435;
            const margin = 16;
            const topSafe = 68;
            const bottomSafe = 78;

            // Prefer right of image, else left of image, else clamped inside viewport
            let left;
            if (rect.right + margin + pw <= window.innerWidth - margin) {
                left = rect.right + margin;
            } else if (rect.left - margin - pw >= margin) {
                left = rect.left - margin - pw;
            } else {
                left = clamp(window.innerWidth - pw - margin, margin, window.innerWidth - pw - margin);
            }

            const idealTop = rect.top + (rect.height - ph) / 2;
            const maxTop = Math.max(topSafe, window.innerHeight - ph - bottomSafe);
            const top = clamp(idealTop, topSafe, maxTop);

            this.panel.style.left = `${Math.round(left)}px`;
            this.panel.style.top = `${Math.round(top)}px`;
        }

        syncFitButtons(fit) {
            this.fitButtons.forEach((btn) => {
                btn.classList.toggle('active', btn.dataset.fit === fit);
            });
        }

        applySlidersToActiveImage() {
            if (!this.activeImg) return;
            const x = clamp(parseInt(this.rangeX.value, 10) || 50, 0, 100);
            const y = clamp(parseInt(this.rangeY.value, 10) || 50, 0, 100);
            const zoom = clamp(parseInt(this.rangeZoom.value, 10) || 100, 100, 200);

            this.valX.textContent = `${x}%`;
            this.valY.textContent = `${y}%`;
            this.valZoom.textContent = `${zoom}%`;

            this.ensureContainerClips(this.activeImg);
            this.activeImg.style.objectPosition = `${x}% ${y}%`;
            this.activeImg.style.transformOrigin = `${x}% ${y}%`;
            this.activeImg.style.transform = `scale(${(zoom / 100).toFixed(2)})`;
            const host = this.getImageVideoHost(this.activeImg);
            const loopEl = host && host.querySelector('.dde-video-loop-el');
            if (loopEl) loopEl.style.objectPosition = `${x}% ${y}%`;

            this.recordImageState(this.activeImg);
            clearTimeout(this.saveTimer);
            this.saveTimer = setTimeout(() => this.persistToStorage(), 180);
        }

        async replaceImageWithFile(img, file) {
            try {
                const optimizedUrl = await optimizeImageFile(file);
                img.src = optimizedUrl;
                // Reset framing to neutral center cover so new photo looks clean immediately
                img.style.objectPosition = '50% 50%';
                img.style.transformOrigin = '50% 50%';
                img.style.transform = 'scale(1)';
                this.ensureContainerClips(img);
                const host = this.getImageVideoHost(img);
                const loopEl = host && host.querySelector('.dde-video-loop-el');
                if (loopEl) loopEl.poster = optimizedUrl;

                if (this.activeImg === img) {
                    this.thumbImg.src = optimizedUrl;
                    this.rangeX.value = '50';
                    this.rangeY.value = '50';
                    this.rangeZoom.value = '100';
                    this.valX.textContent = '50%';
                    this.valY.textContent = '50%';
                    this.valZoom.textContent = '100%';
                }

                this.recordImageState(img);
                this.persistToStorage();
                this.showToast(I18N.toastPhotoApplied);
            } catch (_) {
                this.showToast(I18N.toastInvalidImage);
            }
        }

        resetActivePhoto() {
            if (!this.activeImg) return;
            const id = this.activeImg.dataset.ddeImgId;
            const init = this.initialImages[id];
            if (!init) return;

            this.activeImg.setAttribute('src', init.src);
            this.activeImg.style.objectPosition = init.objectPosition;
            this.activeImg.style.objectFit = init.objectFit;
            this.activeImg.style.transform = init.transform;
            this.activeImg.style.transformOrigin = init.transformOrigin;
            this.applyImageVideo(this.activeImg, init.video || null);
            this.applyImageLink(this.activeImg, init.href || '');

            delete this.state.images[id];
            this.persistToStorage();

            // Refresh Photo Studio controls to match restored defaults
            this.openPhotoStudio(this.activeImg);
            this.showToast(I18N.toastResetPhoto);
        }

        /* ==================================================================
           TEXT HYPERLINK POPOVER & SELECTION ACTIONS
           ================================================================== */
        inspectCurrentTextSelection() {
            const sel = window.getSelection();
            if (!sel || sel.rangeCount === 0) return null;
            const range = sel.getRangeAt(0);
            const common = range.commonAncestorContainer;
            const el = common.nodeType === 1 ? common : common.parentElement;
            if (!el || el.closest('[data-dde-ui="true"]')) return null;

            const editable = el.closest('.slide [contenteditable="true"]');
            if (!editable) return null;

            const anchor = el.closest('.slide a');
            const isCollapsed = range.collapsed;
            const hasText = !isCollapsed && range.toString().trim().length > 0;

            if (anchor) {
                const isStructural = anchor === editable || !editable.contains(anchor) || Boolean(anchor.dataset.ddeLinkId);
                return { editable, range, anchor, isStructural, hasText };
            }
            if (hasText) {
                return { editable, range, anchor: null, isStructural: false, hasText: true };
            }
            return null;
        }

        handleSelectionChange() {
            if (this.linkPopoverOpen && this.linkPopoverMode === 'form') return;
            const info = this.inspectCurrentTextSelection();
            if (!info) {
                if (this.linkPopoverOpen && this.linkPopoverMode === 'pill') {
                    this.closeLinkPopover(false);
                }
                return;
            }
            this.captureLinkTarget(info);
            this.showLinkPopoverPill();
        }

        captureLinkTarget(info) {
            this.savedLinkEditable = info.editable;
            this.savedLinkRange = info.range.cloneRange();
            this.savedLinkAnchor = info.anchor || null;
            this.savedLinkIsStructural = Boolean(info.isStructural);
        }

        openTextLinkFromSelectionOrAnchor(showToastIfEmpty) {
            const info = this.inspectCurrentTextSelection();
            if (!info) {
                if (showToastIfEmpty) this.showToast(I18N.toastSelectTextFirst);
                return;
            }
            this.closePhotoStudio();
            this.captureLinkTarget(info);
            this.showLinkPopoverForm();
        }

        getLinkAnchorRect() {
            if (this.savedLinkRange) {
                const rect = this.savedLinkRange.getBoundingClientRect();
                if (rect && (rect.width > 0 || rect.height > 0)) return rect;
            }
            if (this.savedLinkAnchor) {
                return this.savedLinkAnchor.getBoundingClientRect();
            }
            if (this.savedLinkEditable) {
                return this.savedLinkEditable.getBoundingClientRect();
            }
            return null;
        }

        positionLinkPopover() {
            const rect = this.getLinkAnchorRect();
            if (!rect) return;
            const pw = this.linkPop.offsetWidth || 320;
            const ph = this.linkPop.offsetHeight || 42;
            const margin = 12;
            const topSafe = 68;
            const bottomSafe = 74;

            let left = rect.left + (rect.width - pw) / 2;
            left = clamp(left, margin, Math.max(margin, window.innerWidth - pw - margin));

            let top = rect.top - ph - 10;
            if (top < topSafe) {
                top = rect.bottom + 10;
            }
            top = clamp(top, topSafe, Math.max(topSafe, window.innerHeight - ph - bottomSafe));

            this.linkPop.style.left = `${Math.round(left)}px`;
            this.linkPop.style.top = `${Math.round(top)}px`;
        }

        showLinkPopoverPill() {
            const anchor = this.savedLinkAnchor;
            this.linkPopoverMode = 'pill';
            this.lpForm.hidden = true;
            this.lpPill.hidden = false;

            if (anchor) {
                const href = anchor.getAttribute('href') || '';
                this.lpPreview.textContent = href.replace(/^https?:\/\//i, '');
                this.lpPreview.hidden = !href;
                this.lpTriggerBtn.textContent = `🔗 ${I18N.pillEditLink}`;
                this.lpPillOpen.setAttribute('href', href || '#');
                this.lpPillOpen.hidden = !href;
                this.lpPillRemove.textContent = this.savedLinkIsStructural ? I18N.btnResetLink : I18N.btnRemoveLink;
                this.lpPillRemove.hidden = false;
            } else {
                this.lpPreview.hidden = true;
                this.lpTriggerBtn.textContent = `🔗 ${I18N.pillAddLink}`;
                this.lpPillOpen.hidden = true;
                this.lpPillRemove.hidden = true;
            }

            this.linkPop.classList.add('open');
            this.linkPopoverOpen = true;
            this.syncLinkPillStyleButtons();
            this.positionLinkPopover();
        }

        syncLinkPillStyleButtons() {
            if (!this.lpBoldBtn) return;
            const targetEl = this.getStyleReferenceElement(this.savedLinkEditable, this.savedLinkRange);
            if (!targetEl) {
                this.lpBoldBtn.classList.remove('active');
                return;
            }
            const cw = parseInt(window.getComputedStyle(targetEl).fontWeight, 10) || 400;
            this.lpBoldBtn.classList.toggle('active', cw >= 600);
        }

        showLinkPopoverForm() {
            const anchor = this.savedLinkAnchor;
            const href = anchor ? (anchor.getAttribute('href') || '') : '';
            this.linkPopoverMode = 'form';
            this.lpPill.hidden = true;
            this.lpForm.hidden = false;

            this.textLinkInput.value = href;
            this.lpOpenBtn.setAttribute('href', href || '#');
            this.lpOpenBtn.hidden = !href;
            this.lpRemoveBtn.textContent = this.savedLinkIsStructural ? I18N.btnResetLink : I18N.btnRemoveLink;
            this.lpRemoveBtn.hidden = !anchor;

            this.linkPop.classList.add('open');
            this.linkPopoverOpen = true;
            this.positionLinkPopover();

            setTimeout(() => {
                this.textLinkInput.focus();
                this.textLinkInput.select();
            }, 0);
        }

        closeLinkPopover(restoreFocus) {
            this.linkPop.classList.remove('open');
            this.linkPopoverOpen = false;
            if (restoreFocus && this.savedLinkEditable && this.isEditing) {
                this.savedLinkEditable.focus({ preventScroll: true });
            }
        }

        submitTextLink() {
            const res = normalizeUrl(this.textLinkInput.value);
            if (!res.ok) {
                this.showToast(I18N.toastInvalidUrl);
                return;
            }
            if (!res.url) {
                this.removeTextLink();
                return;
            }

            const editable = this.savedLinkEditable;
            const anchor = this.savedLinkAnchor;

            if (anchor) {
                applyAnchorHref(anchor, res.url);
                if (this.savedLinkIsStructural && anchor.dataset.ddeLinkId) {
                    const id = anchor.dataset.ddeLinkId;
                    const init = this.initialLinks[id];
                    if (init && init.href === res.url) {
                        delete this.state.links[id];
                    } else {
                        this.state.links[id] = res.url;
                    }
                    this.persistToStorage();
                } else if (editable) {
                    this.scheduleTextSave(editable);
                    this.persistToStorage();
                }
                this.showToast(I18N.toastLinkApplied);
                this.closeLinkPopover(true);
                return;
            }

            const range = this.savedLinkRange;
            if (!editable || !range || range.collapsed || !editable.contains(range.commonAncestorContainer)) {
                this.showToast(I18N.toastSelectTextFirst);
                this.closeLinkPopover(false);
                return;
            }

            const a = document.createElement('a');
            a.className = 'dde-text-link';
            a.setAttribute('style', 'color:inherit;text-decoration:underline;text-decoration-color:#C4924A;text-underline-offset:3px;');
            applyAnchorHref(a, res.url);

            const frag = range.extractContents();
            // Avoid nested <a> tags inside extracted fragment
            frag.querySelectorAll('a').forEach((inner) => {
                while (inner.firstChild) inner.parentNode.insertBefore(inner.firstChild, inner);
                inner.remove();
            });
            a.appendChild(frag);
            range.insertNode(a);

            this.scheduleTextSave(editable);
            this.persistToStorage();
            this.showToast(I18N.toastLinkApplied);
            this.closeLinkPopover(false);

            const sel = window.getSelection();
            if (sel) sel.removeAllRanges();
        }

        removeTextLink() {
            const anchor = this.savedLinkAnchor;
            const editable = this.savedLinkEditable;
            if (!anchor) {
                this.closeLinkPopover(true);
                return;
            }

            if (this.savedLinkIsStructural && anchor.dataset.ddeLinkId) {
                const id = anchor.dataset.ddeLinkId;
                const init = this.initialLinks[id];
                if (init) {
                    if (init.href) anchor.setAttribute('href', init.href);
                    else anchor.removeAttribute('href');
                    if (init.target) anchor.setAttribute('target', init.target);
                    else anchor.removeAttribute('target');
                    if (init.rel) anchor.setAttribute('rel', init.rel);
                    else anchor.removeAttribute('rel');
                    anchor.removeAttribute('title');
                }
                delete this.state.links[id];
                this.persistToStorage();
                this.showToast(I18N.toastLinkReset);
                this.closeLinkPopover(true);
                return;
            }

            // Unwrap inline user-created anchor
            const parent = anchor.parentNode;
            if (parent) {
                while (anchor.firstChild) {
                    parent.insertBefore(anchor.firstChild, anchor);
                }
                anchor.remove();
            }
            if (editable) {
                this.scheduleTextSave(editable);
                this.persistToStorage();
            }
            this.savedLinkAnchor = null;
            this.showToast(I18N.toastLinkRemoved);
            this.closeLinkPopover(true);
        }

        /* ==================================================================
           FONT STUDIO (GLOBAL TYPOGRAPHY & PER-ELEMENT / SELECTION FONTS)
           ================================================================== */
        toggleFontStudio() {
            if (this.fontPanelOpen) {
                this.closeFontStudio();
            } else {
                this.captureFontTargetFromDOM();
                const sel = window.getSelection();
                const hasSelection = sel && sel.rangeCount > 0 && !sel.getRangeAt(0).collapsed && this.savedFontEditable;
                this.openFontStudio(hasSelection ? 'selection' : 'global');
            }
        }

        openFontStudio(tabName) {
            if (!this.isEditing) this.setEditMode(true, true);
            this.closePhotoStudio();
            if (tabName === 'global' || tabName === 'selection') {
                this.fontPanelTab = tabName;
            }
            this.switchFontTab(this.fontPanelTab);
            this.syncFontStudioUI();
            this.fontPanel.classList.add('open');
            this.fontPanelOpen = true;
            if (this.tbFontBtn) this.tbFontBtn.classList.add('dde-tb-btn--gold');
        }

        closeFontStudio() {
            this.fontPanel.classList.remove('open');
            this.fontPanelOpen = false;
            if (this.tbFontBtn) this.tbFontBtn.classList.remove('dde-tb-btn--gold');
        }

        switchFontTab(tabName) {
            this.fontPanelTab = tabName === 'selection' ? 'selection' : 'global';
            this.fpTabs.forEach((t) => t.classList.toggle('active', t.dataset.fpTab === this.fontPanelTab));
            this.fpGlobalPane.hidden = this.fontPanelTab !== 'global';
            this.fpSelPane.hidden = this.fontPanelTab !== 'selection';
            this.syncFontStudioUI();
        }

        captureFontTargetFromDOM(explicitEditable) {
            const sel = window.getSelection();
            if (sel && sel.rangeCount > 0) {
                const range = sel.getRangeAt(0);
                const common = range.commonAncestorContainer;
                const el = common.nodeType === 1 ? common : common.parentElement;
                if (el && !el.closest('[data-dde-ui="true"]')) {
                    const editable = el.closest('.slide [contenteditable="true"]');
                    if (editable) {
                        this.savedFontEditable = editable;
                        this.savedFontRange = !range.collapsed && range.toString().trim() ? range.cloneRange() : null;
                        if (this.fontPanelOpen && this.fontPanelTab === 'selection') {
                            this.syncFontSelectionUI();
                        }
                        return;
                    }
                }
            }
            if (explicitEditable) {
                this.savedFontEditable = explicitEditable;
                this.savedFontRange = null;
                if (this.fontPanelOpen && this.fontPanelTab === 'selection') {
                    this.syncFontSelectionUI();
                }
            }
        }

        applyGlobalFontRoleToDOM(role, key) {
            const varName = `--font-${role}`;
            const stage = document.getElementById('deckStage') || document.body;
            const overview = document.getElementById('overviewGrid');
            const stack = resolveFontStack(key);
            const applyTo = (node) => {
                if (!node) return;
                if (stack) {
                    node.style.setProperty(varName, stack);
                    if (role === 'serif') {
                        node.style.setProperty('--font-serif-cjk', stack);
                    }
                } else {
                    const orig = this.initialGlobalFonts[role];
                    if (orig) node.style.setProperty(varName, orig);
                    else node.style.removeProperty(varName);
                    if (role === 'serif') node.style.removeProperty('--font-serif-cjk');
                }
            };
            applyTo(stage);
            applyTo(overview);
        }

        setGlobalFontRole(role, key, showFeedback) {
            const normalized = key && key !== 'default' ? key : 'default';
            if (normalized === 'default') {
                delete this.state.globalFonts[role];
            } else {
                this.state.globalFonts[role] = normalized;
            }
            this.applyGlobalFontRoleToDOM(role, normalized);
            this.persistToStorage();
            this.syncFontStudioUI();
            if (showFeedback) {
                this.showToast(normalized === 'default' ? I18N.toastFontReset : I18N.toastFontApplied);
            }
        }

        applyFontPreset(presetKey) {
            const preset = FONT_PRESETS.find((p) => p.key === presetKey);
            if (!preset) return;
            ['serif', 'heading', 'body', 'mono'].forEach((role) => {
                this.setGlobalFontRole(role, preset.roles[role], false);
            });
            this.showToast(presetKey === 'default' ? I18N.toastFontReset : I18N.toastFontPresetApplied);
        }

        resetGlobalFonts() {
            this.applyFontPreset('default');
        }

        findActiveFontSpan(editable, range) {
            if (!editable || !range || range.collapsed || !editable.contains(range.commonAncestorContainer)) {
                return null;
            }
            const commonEl = range.commonAncestorContainer.nodeType === 1
                ? range.commonAncestorContainer
                : range.commonAncestorContainer.parentElement;
            const directNode = range.startContainer.nodeType === 1
                ? range.startContainer.childNodes[range.startOffset]
                : null;
            if (directNode && directNode.nodeType === 1 && directNode.matches('span.dde-font-span') && range.endOffset === range.startOffset + 1) {
                return directNode;
            }
            const closest = commonEl && commonEl.closest ? commonEl.closest('span.dde-font-span') : null;
            if (closest && editable.contains(closest) && closest.textContent.trim() === range.toString().trim()) {
                return closest;
            }
            return null;
        }

        getStyleReferenceElement(editable, range) {
            if (!editable || !document.contains(editable)) return null;
            if (range && !range.collapsed && editable.contains(range.commonAncestorContainer)) {
                const sp = this.findActiveFontSpan(editable, range);
                if (sp) return sp;
                const node = range.startContainer;
                return node.nodeType === 1 ? node : (node.parentElement || editable);
            }
            return editable;
        }

        applySelectedTextStyle(patch, showFeedback = true) {
            const editable = this.savedFontEditable;
            if (!editable || !document.contains(editable)) {
                this.showToast(I18N.toastSelectTextForFont);
                return;
            }
            const id = editable.dataset.ddeTextId;
            const range = this.savedFontRange;
            const hasFontKey = Object.prototype.hasOwnProperty.call(patch, 'fontKey');
            const hasSize = Object.prototype.hasOwnProperty.call(patch, 'fontSize');
            const hasWeight = Object.prototype.hasOwnProperty.call(patch, 'fontWeight');

            if (range && !range.collapsed && editable.contains(range.commonAncestorContainer)) {
                let span = this.findActiveFontSpan(editable, range);
                const wantsRemoveOnly =
                    (!hasFontKey || !patch.fontKey || patch.fontKey === 'default') &&
                    (!hasSize || !patch.fontSize) &&
                    (!hasWeight || !patch.fontWeight || patch.fontWeight === 'default');

                if (!span && !wantsRemoveOnly) {
                    span = document.createElement('span');
                    span.className = 'dde-font-span';
                    const frag = range.extractContents();
                    frag.querySelectorAll('span.dde-font-span').forEach((inner) => {
                        if (hasFontKey) {
                            inner.style.fontFamily = '';
                            inner.removeAttribute('data-dde-font-key');
                        }
                        if (hasSize) inner.style.fontSize = '';
                        if (hasWeight) inner.style.fontWeight = '';
                        if (!inner.style.fontFamily && !inner.style.fontSize && !inner.style.fontWeight) {
                            while (inner.firstChild) inner.parentNode.insertBefore(inner.firstChild, inner);
                            inner.remove();
                        }
                    });
                    span.appendChild(frag);
                    range.insertNode(span);
                } else if (!span && wantsRemoveOnly) {
                    // Reset matching properties on any inner spans inside selection
                    const frag = range.extractContents();
                    frag.querySelectorAll('span.dde-font-span').forEach((inner) => {
                        if (hasFontKey) {
                            inner.style.fontFamily = '';
                            inner.removeAttribute('data-dde-font-key');
                        }
                        if (hasSize) inner.style.fontSize = '';
                        if (hasWeight) inner.style.fontWeight = '';
                        if (!inner.style.fontFamily && !inner.style.fontSize && !inner.style.fontWeight) {
                            while (inner.firstChild) inner.parentNode.insertBefore(inner.firstChild, inner);
                            inner.remove();
                        }
                    });
                    range.insertNode(frag);
                    this.savedFontRange = null;
                }

                if (span) {
                    if (hasFontKey) {
                        const isDef = !patch.fontKey || patch.fontKey === 'default';
                        if (isDef) {
                            span.style.fontFamily = '';
                            span.removeAttribute('data-dde-font-key');
                        } else {
                            span.style.fontFamily = resolveFontStack(patch.fontKey);
                            span.setAttribute('data-dde-font-key', patch.fontKey);
                        }
                    }
                    if (hasSize) {
                        span.style.fontSize = patch.fontSize || '';
                    }
                    if (hasWeight) {
                        const w = patch.fontWeight === 'default' ? '' : (patch.fontWeight || '');
                        span.style.fontWeight = w;
                    }

                    // If span has no remaining custom styles, unwrap it cleanly
                    if (!span.style.fontFamily && !span.style.fontSize && !span.style.fontWeight) {
                        const parent = span.parentNode;
                        if (parent) {
                            const first = span.firstChild;
                            const last = span.lastChild;
                            while (span.firstChild) parent.insertBefore(span.firstChild, span);
                            span.remove();
                            if (first && last) {
                                const nextRange = document.createRange();
                                nextRange.setStartBefore(first);
                                nextRange.setEndAfter(last);
                                this.savedFontRange = nextRange;
                            } else {
                                this.savedFontRange = null;
                            }
                        }
                    } else {
                        const nextRange = document.createRange();
                        nextRange.selectNode(span);
                        this.savedFontRange = nextRange;
                    }
                }

                this.scheduleTextSave(editable);
                clearTimeout(this.saveTimer);
                this.saveTimer = setTimeout(() => this.persistToStorage(), 180);
            } else {
                // Apply to whole editable block
                if (hasFontKey) {
                    const isDef = !patch.fontKey || patch.fontKey === 'default';
                    if (isDef) {
                        editable.style.fontFamily = (id && this.initialTextFonts[id]) || '';
                        if (id) delete this.state.textFonts[id];
                    } else {
                        editable.style.fontFamily = resolveFontStack(patch.fontKey);
                        if (id) this.state.textFonts[id] = patch.fontKey;
                    }
                }
                if (hasSize || hasWeight) {
                    const initSt = (id && this.initialTextStyles[id]) || { fontSize: '', fontWeight: '' };
                    const cur = (id && this.state.textStyles[id]) ? { ...this.state.textStyles[id] } : {};
                    if (hasSize) {
                        if (!patch.fontSize) {
                            editable.style.fontSize = initSt.fontSize || '';
                            delete cur.fontSize;
                        } else {
                            editable.style.fontSize = patch.fontSize;
                            cur.fontSize = patch.fontSize;
                        }
                    }
                    if (hasWeight) {
                        const w = patch.fontWeight === 'default' ? '' : (patch.fontWeight || '');
                        if (!w) {
                            editable.style.fontWeight = initSt.fontWeight || '';
                            delete cur.fontWeight;
                        } else {
                            editable.style.fontWeight = w;
                            cur.fontWeight = w;
                        }
                    }
                    if (id) {
                        if (Object.keys(cur).length === 0) delete this.state.textStyles[id];
                        else this.state.textStyles[id] = cur;
                    }
                }
                clearTimeout(this.saveTimer);
                this.saveTimer = setTimeout(() => this.persistToStorage(), 180);
            }

            this.syncFontSelectionUI();
            if (showFeedback) {
                const isReset =
                    (!hasFontKey || !patch.fontKey || patch.fontKey === 'default') &&
                    (!hasSize || !patch.fontSize) &&
                    (!hasWeight || !patch.fontWeight || patch.fontWeight === 'default');
                this.showToast(isReset ? I18N.toastFontReset : I18N.toastFontApplied);
            }
        }

        applySelectedTextFont(keyOrCustom) {
            this.applySelectedTextStyle({ fontKey: keyOrCustom }, true);
        }

        stepSelectedFontSize(delta) {
            const refEl = this.getStyleReferenceElement(this.savedFontEditable, this.savedFontRange);
            if (!refEl) {
                this.showToast(I18N.toastSelectTextForFont);
                return;
            }
            const currentPx = Math.round(parseFloat(window.getComputedStyle(refEl).fontSize) || 18);
            const nextPx = clamp(currentPx + delta, 10, 120);
            this.applySelectedTextStyle({ fontSize: `${nextPx}px` }, false);
        }

        toggleBoldOnTarget() {
            const refEl = this.getStyleReferenceElement(this.savedFontEditable, this.savedFontRange);
            if (!refEl) {
                this.showToast(I18N.toastSelectTextForFont);
                return;
            }
            const currentW = parseInt(window.getComputedStyle(refEl).fontWeight, 10) || 400;
            const nextWeight = currentW >= 600 ? '400' : '700';
            this.applySelectedTextStyle({ fontWeight: nextWeight }, true);
        }

        applyCustomSelectedFont() {
            const name = sanitizeCustomFontName(this.fpCustomInput.value);
            if (!name) {
                this.showToast(I18N.toastFontCustomEmpty);
                return;
            }
            this.applySelectedTextStyle({ fontKey: `custom:${name}` }, true);
        }

        resetSelectedTextFont() {
            const editable = this.savedFontEditable;
            if (!editable || !document.contains(editable)) {
                this.showToast(I18N.toastSelectTextForFont);
                return;
            }
            const id = editable.dataset.ddeTextId;
            const initSt = (id && this.initialTextStyles[id]) || { fontSize: '', fontWeight: '' };
            editable.style.fontFamily = (id && this.initialTextFonts[id]) || '';
            editable.style.fontSize = initSt.fontSize || '';
            editable.style.fontWeight = initSt.fontWeight || '';
            if (id) {
                delete this.state.textFonts[id];
                delete this.state.textStyles[id];
            }

            // Unwrap any inline .dde-font-span inside the block
            let changed = false;
            editable.querySelectorAll('span.dde-font-span').forEach((sp) => {
                while (sp.firstChild) sp.parentNode.insertBefore(sp.firstChild, sp);
                sp.remove();
                changed = true;
            });
            if (changed) this.scheduleTextSave(editable);
            this.savedFontRange = null;
            this.fpCustomInput.value = '';
            this.persistToStorage();
            this.syncFontSelectionUI();
            this.showToast(I18N.toastFontReset);
        }

        syncFontStudioUI() {
            ['serif', 'heading', 'body', 'mono'].forEach((role) => {
                const sel = this.fpRoleSelects[role];
                if (sel) sel.value = this.state.globalFonts[role] || 'default';
            });

            this.fpPresetButtons.forEach((btn) => {
                const preset = FONT_PRESETS.find((p) => p.key === btn.dataset.preset);
                if (!preset) return;
                const match = ['serif', 'heading', 'body', 'mono'].every(
                    (r) => (this.state.globalFonts[r] || 'default') === preset.roles[r]
                );
                btn.classList.toggle('active', match);
            });

            this.syncFontSelectionUI();
        }

        syncFontSelectionUI() {
            const editable = this.savedFontEditable;
            if (!editable || !document.contains(editable)) {
                this.fpTargetBox.textContent = I18N.fontTargetNone;
                this.fpSelSelect.value = 'default';
                this.fpSizeVal.textContent = I18N.fontSizeDefault;
                this.fpSizeRange.value = '20';
                this.fpWeightButtons.forEach((b) => b.classList.toggle('active', b.dataset.weight === 'default'));
                return;
            }
            const range = this.savedFontRange;
            const hasSpan = range && !range.collapsed && editable.contains(range.commonAncestorContainer);
            const rawText = (hasSpan ? range.toString() : editable.textContent || '').replace(/\s+/g, ' ').trim();
            const snippet = rawText.length > 28 ? `${rawText.slice(0, 28)}…` : (rawText || '…');
            this.fpTargetBox.textContent = '';
            const labelNode = document.createTextNode(`${hasSpan ? I18N.fontTargetSpan : I18N.fontTargetBlock} `);
            const strong = document.createElement('strong');
            strong.textContent = `「${snippet}」`;
            this.fpTargetBox.appendChild(labelNode);
            this.fpTargetBox.appendChild(strong);

            const id = editable.dataset.ddeTextId;
            const activeSpan = hasSpan ? this.findActiveFontSpan(editable, range) : null;
            let activeKey = 'default';
            let explicitSize = '';
            let explicitWeight = '';

            if (hasSpan) {
                if (activeSpan) {
                    activeKey = activeSpan.getAttribute('data-dde-font-key') || 'default';
                    explicitSize = activeSpan.style.fontSize || '';
                    explicitWeight = activeSpan.style.fontWeight || '';
                }
            } else {
                if (id && this.state.textFonts[id]) activeKey = this.state.textFonts[id];
                const st = (id && this.state.textStyles[id]) || {};
                explicitSize = st.fontSize || '';
                explicitWeight = st.fontWeight || '';
            }

            if (FONT_MAP[activeKey]) {
                this.fpSelSelect.value = activeKey;
                this.fpCustomInput.value = '';
            } else if (String(activeKey).startsWith('custom:')) {
                this.fpSelSelect.value = 'default';
                this.fpCustomInput.value = String(activeKey).slice(7);
            } else {
                this.fpSelSelect.value = 'default';
            }

            const refEl = this.getStyleReferenceElement(editable, range) || editable;
            const computedPx = clamp(Math.round(parseFloat(window.getComputedStyle(refEl).fontSize) || 18), 10, 120);
            this.fpSizeRange.value = String(computedPx);
            this.fpSizeVal.textContent = explicitSize ? `${computedPx}px` : `${I18N.fontSizeDefault} (${computedPx}px)`;

            const activeWeightKey = explicitWeight === '700' || explicitWeight === 'bold'
                ? '700'
                : (explicitWeight === '400' || explicitWeight === 'normal' ? '400' : 'default');
            this.fpWeightButtons.forEach((b) => {
                b.classList.toggle('active', b.dataset.weight === activeWeightKey);
            });
        }

        /* ==================================================================
           RESET ALL & EXPORT CLEAN STANDALONE HTML
           ================================================================== */
        resetAll() {
            if (!window.confirm(I18N.confirmResetAll)) return;

            try {
                localStorage.removeItem(STORAGE_KEY);
            } catch (_) {
                // Ignore storage errors
            }
            this.state = { texts: {}, images: {}, links: {}, globalFonts: {}, textFonts: {}, textStyles: {} };

            this.editableNodes.forEach((el) => {
                const id = el.dataset.ddeTextId;
                if (id && Object.prototype.hasOwnProperty.call(this.initialTexts, id)) {
                    el.innerHTML = this.initialTexts[id];
                }
                el.style.fontFamily = (id && this.initialTextFonts[id]) || '';
                const initSt = (id && this.initialTextStyles[id]) || { fontSize: '', fontWeight: '' };
                el.style.fontSize = initSt.fontSize || '';
                el.style.fontWeight = initSt.fontWeight || '';
            });

            ['serif', 'heading', 'body', 'mono'].forEach((role) => {
                this.applyGlobalFontRoleToDOM(role, 'default');
            });

            this.imageNodes.forEach((img) => {
                const id = img.dataset.ddeImgId;
                const init = this.initialImages[id];
                if (!init) return;
                img.setAttribute('src', init.src);
                img.style.objectPosition = init.objectPosition;
                img.style.objectFit = init.objectFit;
                img.style.transform = init.transform;
                img.style.transformOrigin = init.transformOrigin;
                this.applyImageVideo(img, init.video || null);
                this.applyImageLink(img, init.href || '');
            });

            this.linkNodes.forEach((a) => {
                const id = a.dataset.ddeLinkId;
                const init = this.initialLinks[id];
                if (!init) return;
                if (init.href) a.setAttribute('href', init.href);
                else a.removeAttribute('href');
                if (init.target) a.setAttribute('target', init.target);
                else a.removeAttribute('target');
                if (init.rel) a.setAttribute('rel', init.rel);
                else a.removeAttribute('rel');
                a.removeAttribute('title');
            });

            this.closePhotoStudio();
            this.closeFontStudio();
            this.closeLinkPopover(false);
            this.closeVideoModal();
            this.showToast(I18N.toastResetAll);
        }

        exportCleanHTML() {
            // Ensure latest state is persisted first
            this.persistToStorage();

            // Clone entire document cleanly without disrupting active session
            const clone = document.documentElement.cloneNode(true);

            // 1. Remove all editor-injected UI elements, styles, and browser-extension artifacts
            clone.querySelectorAll('[data-dde-ui="true"], #ddeStyle, #ddeToolbar, #ddePhotoPanel, #ddeFontPanel, #ddeLinkPopover, #ddeHoverFrame, #ddeToast, #ddeHudBtn, #ddeFileInput, #ddeVideoFileInput, #ddeVideoModal, grammarly-extension, grammarly-desktop-integration, grammarly-popups, #aiFabShadowRoot').forEach((node) => {
                node.remove();
            });

            // 1a. Reset any active inline video stages in the clone & ensure standalone playback fallback if videos exist
            clone.querySelectorAll('.dde-video-stage').forEach((n) => n.remove());
            clone.querySelectorAll('.dde-video-host.is-playing').forEach((h) => h.classList.remove('is-playing'));
            clone.querySelectorAll('[data-dde-video-export="true"]').forEach((n) => n.remove());
            if (clone.querySelector('.dde-video-host')) {
                const cloneHead = clone.querySelector('head');
                const cloneBodyEl = clone.querySelector('body');
                if (cloneHead) {
                    const vStyle = document.createElement('style');
                    vStyle.setAttribute('data-dde-video-export', 'true');
                    vStyle.textContent = `.slide .dde-video-host{display:block;width:100%;height:100%;position:relative;overflow:hidden;background:#0F1113}.slide .dde-video-host--inline{display:inline-block;width:auto;height:auto;line-height:0}.slide .dde-video-overlay{position:absolute;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;background:rgba(12,13,16,.32);cursor:pointer}.slide .dde-video-host.is-playing .dde-video-overlay{display:none}.slide .dde-video-play-btn{width:62px;height:62px;border-radius:50%;background:rgba(18,19,23,.84);border:1.5px solid rgba(215,168,99,.88);color:#F7E1BA;font-size:22px;padding-left:4px;cursor:pointer}.slide .dde-video-badge{position:absolute;top:12px;left:12px;padding:3px 9px;background:rgba(18,19,23,.84);border:1px solid rgba(215,168,99,.65);color:#F7E1BA;font:11px monospace}.slide .dde-video-loop-el,.slide .dde-video-stage,.slide .dde-video-stage iframe,.slide .dde-video-stage video{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:#000}.slide .dde-video-loop-el{object-fit:cover;z-index:3}.slide .dde-video-stage{z-index:10}.slide .dde-video-bar{position:absolute;top:10px;right:10px;z-index:12;display:flex;gap:6px}.slide .dde-video-bar-btn{width:30px;height:30px;background:rgba(16,17,21,.86);border:1px solid rgba(215,168,99,.72);color:#F7E1BA;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}@media print{.slide .dde-video-overlay,.slide .dde-video-stage,.slide .dde-video-loop-el,.slide .dde-video-expand-corner{display:none!important}}`;
                    cloneHead.appendChild(vStyle);
                }
                if (cloneBodyEl) {
                    const vScript = document.createElement('script');
                    vScript.setAttribute('data-dde-video-export', 'true');
                    vScript.textContent = `(function(){window.addEventListener('DOMContentLoaded',function(){if(window.__DEBBIE_DECK_EDITOR_LOADED__)return;document.addEventListener('click',function(e){var h=e.target&&e.target.closest&&e.target.closest('.dde-video-host');if(!h)return;if(e.target.closest('[data-vid-act="close"]')){h.querySelectorAll('.dde-video-stage').forEach(function(s){s.remove()});h.classList.remove('is-playing');return;}if(h.classList.contains('is-playing'))return;var u=h.getAttribute('data-dde-video-embed');if(!u)return;var t=h.getAttribute('data-dde-video-type');var st=document.createElement('div');st.className='dde-video-stage';if(t==='video'){var v=document.createElement('video');v.src=u;v.controls=true;v.autoplay=true;v.playsInline=true;st.appendChild(v);}else{var f=document.createElement('iframe');f.src=u;f.allow='autoplay;fullscreen;picture-in-picture';f.allowFullscreen=true;st.appendChild(f);}var b=document.createElement('div');b.className='dde-video-bar';b.innerHTML='<button type="button" class="dde-video-bar-btn" data-vid-act="close">×</button>';st.appendChild(b);h.appendChild(st);h.classList.add('is-playing');});});})();`;
                    cloneBodyEl.appendChild(vScript);
                }
            }

            // 1b. Keep only dynamically loaded Google Fonts that are actually used
            const usedFontKeys = new Set([
                ...Object.values(this.state.globalFonts || {}),
                ...Object.values(this.state.textFonts || {})
            ]);
            clone.querySelectorAll('[data-dde-font-key]').forEach((el) => {
                if (el.tagName !== 'LINK') usedFontKeys.add(el.getAttribute('data-dde-font-key'));
            });
            clone.querySelectorAll('link[data-dde-font-link="true"]').forEach((lnk) => {
                if (!usedFontKeys.has(lnk.getAttribute('data-dde-font-key'))) {
                    lnk.remove();
                }
            });

            // 2. Clean body state classes
            const cloneBody = clone.querySelector('body');
            if (cloneBody) {
                cloneBody.classList.remove('dde-editing', 'editing-mode', 'no-hud');
            }

            // 3. Remove contenteditable, spellcheck, and editor data attributes while preserving edited content, links & image styles
            clone.querySelectorAll('[contenteditable]').forEach((el) => el.removeAttribute('contenteditable'));
            clone.querySelectorAll('[spellcheck]').forEach((el) => el.removeAttribute('spellcheck'));
            clone.querySelectorAll('[data-dde-text-id]').forEach((el) => el.removeAttribute('data-dde-text-id'));
            clone.querySelectorAll('[data-dde-img-id]').forEach((el) => el.removeAttribute('data-dde-img-id'));
            clone.querySelectorAll('[data-dde-link-id]').forEach((el) => el.removeAttribute('data-dde-link-id'));
            clone.querySelectorAll('.dde-img-selected').forEach((el) => el.classList.remove('dde-img-selected'));

            // 4. Reset overview overlay & set Slide 1 as initial active slide
            const ov = clone.querySelector('#overviewOverlay');
            if (ov) {
                ov.classList.remove('open');
                ov.setAttribute('aria-hidden', 'true');
            }
            const cloneSlides = clone.querySelectorAll('.slide');
            cloneSlides.forEach((s, idx) => {
                s.classList.toggle('active', idx === 0);
                s.classList.toggle('visible', idx === 0);
            });

            const htmlOutput = '<!DOCTYPE html>\n' + clone.outerHTML;
            const blob = new Blob([htmlOutput], { type: 'text/html;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = I18N.exportFilename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1500);

            this.showToast(I18N.toastSavedHtml);
        }

        handleInitialQueryParams() {
            const params = new URLSearchParams(window.location.search);
            if (params.get('edit') === '1') {
                setTimeout(() => {
                    this.setEditMode(true, true);
                    const photoIdx = params.get('photo');
                    if (photoIdx !== null) {
                        const activeSlide = document.querySelector('.slide.active') || document.querySelector('.slide');
                        if (activeSlide) {
                            const imgs = activeSlide.querySelectorAll('img');
                            const target = imgs[parseInt(photoIdx, 10) || 0];
                            if (target) this.openPhotoStudio(target);
                        }
                    }
                }, 120);
            }
        }
    }

    function init() {
        window.DebbieDeckEditor = new DebbieDeckEditor();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

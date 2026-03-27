const CMS_ELEMENT_NAME = 'great-cms-twig';
const PUBLISHING_KEY = CMS_ELEMENT_NAME + '__config-element';

if (sw.location.is(sw.location.MAIN_HIDDEN)) {

    void sw.cms.registerCmsElement({
        name: CMS_ELEMENT_NAME,
        label: 'Freies HTML/CSS/JS Element',
        defaultConfig: {
            contentHTML: { source: 'static', value: '<section>\n  <h1>Überschrift</h1>\n  <p>Dein freier HTML-Inhalt</p>\n</section>' },
            contentCSS:  { source: 'static', value: 'section {\n  padding: 40px;\n  background: #E8751A;\n  color: #fff;\n}' },
            contentJS:   { source: 'static', value: "console.log('GreatCmsTwig geladen');" }
        }
    });

    void sw.cms.registerCmsBlock({
        name: CMS_ELEMENT_NAME,
        label: 'Freies HTML/CSS/JS Element',
        category: 'text',
        slots: [{ name: 'content', element: CMS_ELEMENT_NAME }],
        slotLayout: { grid: 'auto / 1fr' },
        previewImage: 'https://placehold.co/350x100/1a1a2e/E8751A?text=HTML+CSS+JS'
    });

} else if (sw.location.is(CMS_ELEMENT_NAME + '-config')) {
    renderConfig();
} else if (sw.location.is(CMS_ELEMENT_NAME + '-element')) {
    renderElement();
} else if (sw.location.is(CMS_ELEMENT_NAME + '-preview')) {
    renderPreview();
}

function renderConfig() {
    sw.data.get({ id: PUBLISHING_KEY }).then(function(element) {
        if (!element) return;

        document.body.innerHTML = `
            <div style="padding:16px;font-family:sans-serif;">
                <div style="background:linear-gradient(135deg,#E8751A,#c45e10);color:#fff;padding:10px 14px;border-radius:4px;margin-bottom:16px;font-weight:600;font-size:13px;">
                    ✦ GreatCmsTwig by great2gether
                </div>
                <label style="display:block;font-size:13px;font-weight:600;margin-bottom:4px;color:#333;">HTML Inhalt</label>
                <textarea id="html" style="width:100%;height:120px;font-family:monospace;font-size:12px;padding:8px;box-sizing:border-box;border:1px solid #ddd;border-radius:4px;resize:vertical;">${esc(element.config.contentHTML.value)}</textarea>
                <label style="display:block;font-size:13px;font-weight:600;margin:12px 0 4px;color:#333;">CSS Inhalt</label>
                <textarea id="css" style="width:100%;height:80px;font-family:monospace;font-size:12px;padding:8px;box-sizing:border-box;border:1px solid #ddd;border-radius:4px;resize:vertical;">${esc(element.config.contentCSS.value)}</textarea>
                <label style="display:block;font-size:13px;font-weight:600;margin:12px 0 4px;color:#333;">JavaScript Inhalt</label>
                <textarea id="js" style="width:100%;height:80px;font-family:monospace;font-size:12px;padding:8px;box-sizing:border-box;border:1px solid #ddd;border-radius:4px;resize:vertical;">${esc(element.config.contentJS.value)}</textarea>
            </div>
        `;

        ['html','css','js'].forEach(function(id) {
            document.getElementById(id).addEventListener('input', function() {
                element.config.contentHTML.value = document.getElementById('html').value;
                element.config.contentCSS.value  = document.getElementById('css').value;
                element.config.contentJS.value   = document.getElementById('js').value;
                sw.data.update({ id: PUBLISHING_KEY, data: element });
            });
        });
    });
}

function renderElement() {
    sw.data.get({ id: PUBLISHING_KEY }).then(function(element) {
        update(element);
    });
    sw.data.subscribe(PUBLISHING_KEY, update);

    function update(el) {
        if (!el) return;
        document.body.innerHTML = `
            <div style="background:#1a1a2e;border:2px solid #E8751A;border-radius:4px;padding:12px;font-family:monospace;font-size:11px;color:#a8ff78;min-height:60px;">
                <div style="color:#E8751A;font-weight:700;margin-bottom:6px;">&lt;/&gt; GreatCmsTwig</div>
                <pre style="margin:0;white-space:pre-wrap;word-break:break-all;">${esc(el.config.contentHTML.value)}</pre>
            </div>`;
    }
}

function renderPreview() {
    document.body.style.cssText = 'margin:0;padding:0;height:100%;';
    document.body.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:80px;background:#1a1a2e;border:2px solid #E8751A;color:#E8751A;font-family:sans-serif;font-size:12px;font-weight:700;gap:4px;">
            <span style="font-size:20px;">&lt;/&gt;</span>
            <span>HTML / CSS / JS</span>
        </div>`;
}

function esc(str) {
    return (str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

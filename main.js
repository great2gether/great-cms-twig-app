// GreatCmsTwig - Meteor Admin SDK App
// https://great2gether.github.io/great-cms-twig-app

const CMS_ELEMENT_NAME = 'great-cms-twig';
const PUBLISHING_KEY = CMS_ELEMENT_NAME + '__config-element';

// Warte bis SDK geladen ist
window.addEventListener('load', function() {
    if (typeof sw === 'undefined') {
        console.error('Meteor Admin SDK not loaded');
        return;
    }

    try {
        if (sw.location.is(sw.location.MAIN_HIDDEN)) {
            registerElements();
        } else if (sw.location.is(CMS_ELEMENT_NAME + '-config')) {
            renderConfig();
        } else if (sw.location.is(CMS_ELEMENT_NAME + '-element')) {
            renderElement();
        } else if (sw.location.is(CMS_ELEMENT_NAME + '-preview')) {
            renderPreview();
        }
    } catch(e) {
        console.error('GreatCmsTwig error:', e);
    }
});

function registerElements() {
    void sw.cms.registerCmsElement({
        name: CMS_ELEMENT_NAME,
        label: 'Freies HTML/CSS/JS Element',
        defaultConfig: {
            contentHTML: {
                source: 'static',
                value: '<section class="great-hero">\n  <h1>Überschrift</h1>\n  <p>Dein freier HTML-Inhalt</p>\n</section>'
            },
            contentCSS: {
                source: 'static',
                value: '.great-hero {\n  padding: 40px;\n  background: #E8751A;\n  color: #fff;\n  text-align: center;\n}'
            },
            contentJS: {
                source: 'static',
                value: "console.log('GreatCmsTwig geladen');"
            }
        }
    });

    void sw.cms.registerCmsBlock({
        name: CMS_ELEMENT_NAME,
        label: 'Freies HTML/CSS/JS Element',
        category: 'text',
        slots: [{ name: 'content', element: CMS_ELEMENT_NAME }],
        slotLayout: { grid: 'auto / 1fr' },
        previewImage: 'https://placehold.co/350x100/1a1a2e/E8751A?text=%3C%2F%3E+HTML+%7C+CSS+%7C+JS'
    });
}

function renderConfig() {
    sw.location.startAutoResizer();

    sw.data.get({ id: PUBLISHING_KEY }).then(function(element) {
        if (!element) return;

        document.body.innerHTML = [
            '<div style="padding:16px;font-family:-apple-system,sans-serif;">',
            '<div style="background:linear-gradient(135deg,#E8751A,#c45e10);color:#fff;padding:10px 14px;border-radius:4px;margin-bottom:16px;font-weight:600;font-size:13px;">',
            '✦ GreatCmsTwig by great2gether',
            '</div>',
            '<label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;color:#444;">HTML Inhalt</label>',
            '<textarea id="html" rows="6" style="width:100%;font-family:monospace;font-size:11px;padding:8px;box-sizing:border-box;border:1px solid #ddd;border-radius:4px;resize:vertical;">' + esc(element.config.contentHTML.value) + '</textarea>',
            '<label style="display:block;font-size:12px;font-weight:600;margin:10px 0 4px;color:#444;">CSS Inhalt</label>',
            '<textarea id="css" rows="4" style="width:100%;font-family:monospace;font-size:11px;padding:8px;box-sizing:border-box;border:1px solid #ddd;border-radius:4px;resize:vertical;">' + esc(element.config.contentCSS.value) + '</textarea>',
            '<label style="display:block;font-size:12px;font-weight:600;margin:10px 0 4px;color:#444;">JavaScript Inhalt</label>',
            '<textarea id="js" rows="4" style="width:100%;font-family:monospace;font-size:11px;padding:8px;box-sizing:border-box;border:1px solid #ddd;border-radius:4px;resize:vertical;">' + esc(element.config.contentJS.value) + '</textarea>',
            '</div>'
        ].join('');

        function save() {
            element.config.contentHTML.value = document.getElementById('html').value;
            element.config.contentCSS.value  = document.getElementById('css').value;
            element.config.contentJS.value   = document.getElementById('js').value;
            sw.data.update({ id: PUBLISHING_KEY, data: element });
        }

        document.getElementById('html').addEventListener('input', save);
        document.getElementById('css').addEventListener('input', save);
        document.getElementById('js').addEventListener('input', save);
    });
}

function renderElement() {
    sw.location.startAutoResizer();

    function update(el) {
        if (!el) return;
        document.body.innerHTML = [
            '<div style="background:#1a1a2e;border:2px solid #E8751A;border-radius:4px;padding:10px;font-family:monospace;font-size:11px;color:#a8ff78;min-height:50px;">',
            '<div style="color:#E8751A;font-weight:700;margin-bottom:5px;">&lt;/&gt; GreatCmsTwig</div>',
            '<pre style="margin:0;white-space:pre-wrap;word-break:break-all;font-size:10px;">' + esc(el.config.contentHTML.value) + '</pre>',
            '</div>'
        ].join('');
    }

    sw.data.get({ id: PUBLISHING_KEY }).then(update);
    sw.data.subscribe(PUBLISHING_KEY, update);
}

function renderPreview() {
    document.body.style.cssText = 'margin:0;padding:0;';
    document.body.innerHTML = [
        '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;',
        'min-height:80px;background:#1a1a2e;border:2px solid #E8751A;',
        'color:#E8751A;font-family:sans-serif;font-size:12px;font-weight:700;gap:4px;">',
        '<span style="font-size:20px;">&lt;/&gt;</span>',
        '<span>HTML / CSS / JS</span>',
        '</div>'
    ].join('');
}

function esc(str) {
    return (str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

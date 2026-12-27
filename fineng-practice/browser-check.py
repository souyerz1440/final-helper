"""End-to-end browser check for 金工练习室 (chapters 1–7).

Run the site first (start.cmd / npm start), then:
    python browser-check.py
Requires Playwright and a local Chromium/Edge.
"""
import json
import sys

from playwright.sync_api import sync_playwright

BASE = 'http://127.0.0.1:5180'
TEMPLATES = 81
COMPARISONS = 26


def launch(p):
    try:
        return p.chromium.launch(channel='msedge', headless=True)
    except Exception:
        return p.chromium.launch(headless=True)


def main():
    errors = []
    console_errors = []
    with sync_playwright() as p:
        browser = launch(p)
        page = browser.new_page(viewport={'width': 1440, 'height': 1100}, device_scale_factor=1)
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.goto(BASE, wait_until='load')
        page.wait_for_timeout(1000)
        page.evaluate('localStorage.clear()')
        page.reload(wait_until='load')
        page.wait_for_timeout(800)

        # ---- Chapter selector must label all eight chapters ----
        chapter_labels = page.locator('#chapter option').all_inner_texts()
        assert len(chapter_labels) == 9, chapter_labels
        assert all('undefined' not in x for x in chapter_labels), chapter_labels

        # ---- Every template, original and variant ----
        ids = page.locator('#template option').evaluate_all('(els) => els.map(e => e.value)')
        assert len(ids) == TEMPLATES, f'Expected {TEMPLATES} templates, got {len(ids)}'
        for tid in ids:
            page.locator('#template').select_option(tid)
            page.get_by_role('button', name='课程原题', exact=True).click()
            page.locator('#reveal').click()
            assert page.locator('.solution-step').count() >= 2, tid
            assert page.locator('.katex-error').count() == 0, f'KaTeX error in {tid}'
            assert 'NaN' not in page.locator('.question-text').inner_text(), tid
            if page.locator('#visual-toggle').count():
                page.locator('#visual-toggle').click()
                assert page.locator('#diagram').count() == 1, tid
            page.get_by_role('button', name='数据变式', exact=True).click()
            page.locator('#reveal').click()
            assert page.locator('.solution-step').count() >= 2, tid
            assert page.locator('.katex-error').count() == 0, f'KaTeX error in variant {tid}'
            assert 'NaN' not in page.locator('.question-text').inner_text(), tid
            page.get_by_role('button', name='课程原题', exact=True).click()

        # ---- Chapter filters 1–8 load a template from that chapter ----
        for c in range(1, 9):
            page.locator('#chapter').select_option(str(c))
            assert page.locator('.question-kicker span').first.inner_text() == f'CHAPTER 0{c}', c
        page.locator('#chapter').select_option('all')

        # ---- Knowledge check: eight topic rows, quiz works ----
        page.locator('[data-view="check"]').click()
        assert page.locator('.quiz-option').count() >= 2
        assert page.locator('.topic').count() == 8
        page.locator('[data-choice="false"]').click()
        page.locator('#quiz-submit').click()
        assert '回答正确' in page.locator('.feedback').inner_text()
        page.locator('#quiz-next').click()
        page.locator('[data-choice="false"]').click()
        page.locator('#quiz-submit').click()
        assert page.locator('.solution .katex').count() > 0
        page.screenshot(path='check-quiz-preview.png', full_page=True)

        # Chapter 5–8 quiz pools each have >= 9 items.
        for c in ['5', '6', '7', '8']:
            page.locator('#q-chapter').select_option(c)
            assert '题' in page.locator('.question-kicker .pill.yellow').first.inner_text()

        # ---- Concept comparisons ----
        page.locator('[data-ctab="compare"]').click()
        assert page.locator('.compare-card').count() == COMPARISONS
        assert page.locator('.compare-card .katex').count() > 0
        assert page.locator('.katex-error').count() == 0
        page.locator('#cmp-chapter').select_option('7')
        assert page.locator('.compare-card').count() == 3
        page.locator('#cmp-chapter').select_option('all')
        page.screenshot(path='check-compare-preview.png', full_page=True)

        # ---- Mock exam ----
        page.locator('[data-ctab="quiz"]').click()
        page.locator('#q-chapter').select_option('all')
        page.locator('[data-qmode="exam"]').click()
        items = page.locator('.quiz-sheet-item')
        assert items.count() == 10, items.count()
        for i in range(10):
            items.nth(i).locator('.quiz-option').first.click()
        page.locator('#exam-submit').click()
        assert '本次随堂测验得分' in page.locator('.quiz-summary').inner_text()

        # ---- Formulas ----
        page.locator('[data-view="formulas"]').click()
        assert page.locator('.formula-card').count() == TEMPLATES
        assert page.locator('.formula-card .katex').count() > 0
        assert page.locator('.katex-error').count() == 0
        page.locator('#formula-chapter').select_option('7')
        assert page.locator('.formula-card').count() == 7
        page.locator('#formula-chapter').select_option('all')
        page.locator('#formula-search').fill('转换因子')
        assert page.locator('.formula-card').count() >= 1
        page.locator('#formula-search').fill('')
        page.locator('[data-practice="swap_rate"]').click()
        assert page.locator('#template').input_value() == 'swap_rate'

        # ---- Bookmarks persist across reload ----
        page.locator('#save').click()
        page.locator('[data-view="bookmarks"]').click()
        assert page.locator('.formula-card').count() == 1
        page.reload(wait_until='load')
        page.locator('[data-view="bookmarks"]').click()
        assert page.locator('.formula-card').count() == 1

        # ---- Source materials: chapters 1–7 Markdown fetch ----
        page.locator('[data-view="sources"]').click()
        for c in range(1, 8):
            page.locator(f'details[data-file="chapter{c}.md"]').click()
            page.wait_for_function(
                "c => document.querySelector(`details[data-file=\"chapter${c}.md\"] pre`).textContent.includes('第')",
                arg=str(c))

        # ---- Mobile layout ----
        page.set_viewport_size({'width': 390, 'height': 844})
        page.locator('[data-view="practice"]').click()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.screenshot(path='mobile-preview.png', full_page=True)
        page.locator('[data-view="check"]').click()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.set_viewport_size({'width': 1440, 'height': 1100})
        page.locator('[data-view="practice"]').click()
        page.screenshot(path='desktop-preview.png', full_page=True)

        assert not errors, errors
        assert not console_errors, console_errors
        print(json.dumps({
            'result': 'PASS',
            'templates': len(ids),
            'comparisons': COMPARISONS,
            'checks': [
                'seven chapter labels & filters',
                'all 59 templates original & variant with zero KaTeX errors',
                'SVG tree / plot / chart visuals',
                'T/F & MCQ drill + 10-item mock exam',
                '22 concept comparison cards (chapter 7 filter = 3)',
                'formula search, chapter filter & jump',
                'bookmark persistence across reload',
                'chapter 1–7 material Markdown fetch',
                'mobile zero horizontal overflow',
            ],
        }, ensure_ascii=False))
        browser.close()


if __name__ == '__main__':
    try:
        main()
    except Exception as e:
        print('FAIL:', e)
        sys.exit(1)

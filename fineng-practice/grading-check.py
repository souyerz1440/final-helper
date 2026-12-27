from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    browser=p.chromium.launch(channel='msedge',headless=True)
    page=browser.new_page()
    page.goto('http://127.0.0.1:5180',wait_until='load')
    answers=page.evaluate("async()=>{const e=await import('/engine.js');return e.generate('put').answers.map(a=>a.value)}")
    for i,a in enumerate(answers): page.locator(f'#answer-{i}').fill(str(a))
    page.locator('#check').click()
    assert '数值答案正确' in page.locator('#feedback').inner_text()
    page.locator('#template').select_option('law')
    assert '除题设明确给出的交易费用外' in page.locator('.assumption').inner_text()
    page.locator('#template').select_option('put')
    page.locator('#answer-0').fill('100')
    page.locator('#answer-1').fill('100')
    page.locator('#check').click()
    assert '再检查' in page.locator('#feedback').inner_text()
    page.locator('#visual-toggle').click()
    with page.expect_download() as download:
        page.locator('#download-svg').click()
    assert download.value.suggested_filename=='put-diagram.svg'
    print('PASS: correct/incorrect grading, explicit transaction fee assumptions, SVG download')
    browser.close()

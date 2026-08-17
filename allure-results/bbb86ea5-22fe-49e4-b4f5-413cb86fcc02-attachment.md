# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dragAnddrop.spec.js >> Nested Frames Handled
- Location: tests\dragAnddrop.spec.js:43:1

# Error details

```
Error: locator.click: Unexpected token "" while parsing css selector "shadow-host[//*[@id="destiny"]". Did you mean to CSS.escape it?
Call log:
  - waiting for //*[@id="pact1"] >> internal:control=enter-frame >> //*[@class="container"] >> //*[@id="shadow-host"] >> shadow-host[//*[@id="destiny"]

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - banner [ref=e3]:
      - generic [ref=e5]:
        - link "XQA" [ref=e6] [cursor=pointer]:
          - /url: /
        - navigation [ref=e7]:
          - link "Home" [ref=e8] [cursor=pointer]:
            - /url: /
          - link "About" [ref=e9] [cursor=pointer]:
            - /url: /about
          - link "Blog" [ref=e10] [cursor=pointer]:
            - /url: /blog
          - link "Practice" [ref=e11] [cursor=pointer]:
            - /url: /practice
          - link "Learn" [ref=e12] [cursor=pointer]:
            - /url: /learn
          - link "Contact" [ref=e13] [cursor=pointer]:
            - /url: /contact
    - generic [ref=e15]:
      - complementary [ref=e16]:
        - generic [ref=e18]:
          - generic [ref=e19]:
            - heading "QA Practice" [level=2] [ref=e20]
            - paragraph [ref=e21]: Sharpen your automation skills
          - generic [ref=e23]:
            - generic [ref=e24]:
              - button "Elements" [ref=e25]:
                - generic [ref=e26]:
                  - img [ref=e27]
                  - generic [ref=e29]: Elements
                - img [ref=e30]
              - generic [ref=e32]:
                - link "Text Box" [ref=e33] [cursor=pointer]:
                  - /url: /practice/text-box
                  - img [ref=e34]
                  - text: Text Box
                - link "Check Box" [ref=e36] [cursor=pointer]:
                  - /url: /practice/check-box
                  - img [ref=e37]
                  - text: Check Box
                - link "Radio Button" [ref=e40] [cursor=pointer]:
                  - /url: /practice/radio-button
                  - img [ref=e41]
                  - text: Radio Button
                - link "Web Tables" [ref=e47] [cursor=pointer]:
                  - /url: /practice/web-tables
                  - img [ref=e48]
                  - text: Web Tables
                - link "Buttons" [ref=e50] [cursor=pointer]:
                  - /url: /practice/buttons
                  - img [ref=e51]
                  - text: Buttons
                - link "Dynamic Properties" [ref=e57] [cursor=pointer]:
                  - /url: /practice/dynamic-properties
                  - img [ref=e58]
                  - text: Dynamic Properties
            - generic [ref=e60]:
              - button "Advanced Level" [ref=e61]:
                - generic [ref=e62]:
                  - img [ref=e63]
                  - generic [ref=e65]: Advanced Level
                - img [ref=e66]
              - generic [ref=e68]:
                - link "Shadow DOM" [ref=e69] [cursor=pointer]:
                  - /url: /practice/shadow-dom
                  - img [ref=e70]
                  - text: Shadow DOM
                - link "Shadow DOM in Iframe" [ref=e72] [cursor=pointer]:
                  - /url: /practice/shadow-dom-in-iframe
                  - img [ref=e73]
                  - text: Shadow DOM in Iframe
                - link "Iframe in Shadow DOM" [ref=e75] [cursor=pointer]:
                  - /url: /practice/iframe-in-shadow-dom
                  - img [ref=e76]
                  - text: Iframe in Shadow DOM
                - link "Nested Frames in Shadow DOM" [ref=e78] [cursor=pointer]:
                  - /url: /practice/nested-frames-in-shadow-dom
                  - img [ref=e79]
                  - text: Nested Frames in Shadow DOM
                - link "Shadow DOM in Nested Frames" [ref=e81] [cursor=pointer]:
                  - /url: /practice/shadow-dom-in-nested-frames
                  - img [ref=e82]
                  - text: Shadow DOM in Nested Frames
                - link "Spinners & Wait" [ref=e84] [cursor=pointer]:
                  - /url: /practice/spinners
                  - img [ref=e85]
                  - text: Spinners & Wait
                - link "SVG Elements" [ref=e87] [cursor=pointer]:
                  - /url: /practice/svg-elements
                  - img [ref=e88]
                  - text: SVG Elements
            - generic [ref=e90]:
              - button "Forms" [ref=e91]:
                - generic [ref=e92]:
                  - img [ref=e93]
                  - generic [ref=e96]: Forms
                - img [ref=e97]
              - link "Practice Form" [ref=e100] [cursor=pointer]:
                - /url: /practice/practice-form
                - img [ref=e101]
                - text: Practice Form
            - generic [ref=e104]:
              - button "Alerts, Frame & Windows" [ref=e105]:
                - generic [ref=e106]:
                  - img [ref=e107]
                  - generic [ref=e109]: Alerts, Frame & Windows
                - img [ref=e110]
              - generic [ref=e112]:
                - link "Browser Windows" [ref=e113] [cursor=pointer]:
                  - /url: /practice/browser-windows
                  - img [ref=e114]
                  - text: Browser Windows
                - link "Alerts" [ref=e116] [cursor=pointer]:
                  - /url: /practice/alerts
                  - img [ref=e117]
                  - text: Alerts
                - link "Frames" [ref=e119] [cursor=pointer]:
                  - /url: /practice/frames
                  - img [ref=e120]
                  - text: Frames
                - link "Nested Frames" [ref=e122] [cursor=pointer]:
                  - /url: /practice/nested-frames
                  - img [ref=e123]
                  - text: Nested Frames
                - link "Modal Dialogs" [ref=e125] [cursor=pointer]:
                  - /url: /practice/modal-dialogs
                  - img [ref=e126]
                  - text: Modal Dialogs
            - generic [ref=e128]:
              - button "Widgets" [ref=e129]:
                - generic [ref=e130]:
                  - img [ref=e131]
                  - generic [ref=e133]: Widgets
                - img [ref=e134]
              - generic [ref=e136]:
                - link "Accordian" [ref=e137] [cursor=pointer]:
                  - /url: /practice/accordian
                  - img [ref=e138]
                  - text: Accordian
                - link "Auto Complete" [ref=e139] [cursor=pointer]:
                  - /url: /practice/auto-complete
                  - img [ref=e140]
                  - text: Auto Complete
                - link "Date Picker" [ref=e142] [cursor=pointer]:
                  - /url: /practice/date-picker
                  - img [ref=e143]
                  - text: Date Picker
                - link "Slider" [ref=e145] [cursor=pointer]:
                  - /url: /practice/slider
                  - img [ref=e146]
                  - text: Slider
                - link "Progress Bar" [ref=e147] [cursor=pointer]:
                  - /url: /practice/progress-bar
                  - img [ref=e148]
                  - text: Progress Bar
                - link "Tabs" [ref=e149] [cursor=pointer]:
                  - /url: /practice/tabs
                  - img [ref=e150]
                  - text: Tabs
                - link "Tool Tips" [ref=e152] [cursor=pointer]:
                  - /url: /practice/tool-tips
                  - img [ref=e153]
                  - text: Tool Tips
                - link "Menu" [ref=e155] [cursor=pointer]:
                  - /url: /practice/menu
                  - img [ref=e156]
                  - text: Menu
                - link "Select Menu" [ref=e157] [cursor=pointer]:
                  - /url: /practice/select-menu
                  - img [ref=e158]
                  - text: Select Menu
            - generic [ref=e159]:
              - button "Interactions" [ref=e160]:
                - generic [ref=e161]:
                  - img [ref=e162]
                  - generic [ref=e167]: Interactions
                - img [ref=e168]
              - generic [ref=e170]:
                - link "Sortable" [ref=e171] [cursor=pointer]:
                  - /url: /practice/sortable
                  - img [ref=e172]
                  - text: Sortable
                - link "Selectable" [ref=e177] [cursor=pointer]:
                  - /url: /practice/selectable
                  - img [ref=e178]
                  - text: Selectable
                - link "Resizable" [ref=e180] [cursor=pointer]:
                  - /url: /practice/resizable
                  - img [ref=e181]
                  - text: Resizable
                - link "Droppable" [ref=e186] [cursor=pointer]:
                  - /url: /practice/droppable
                  - img [ref=e187]
                  - text: Droppable
                - link "Dragabble" [ref=e189] [cursor=pointer]:
                  - /url: /practice/dragabble
                  - img [ref=e190]
                  - text: Dragabble
                - link "File Upload" [ref=e195] [cursor=pointer]:
                  - /url: /practice/file-upload
                  - img [ref=e196]
                  - text: File Upload
                - link "Context Menu" [ref=e199] [cursor=pointer]:
                  - /url: /practice/context-menu
                  - img [ref=e200]
                  - text: Context Menu
                - link "Infinite Scroll" [ref=e204] [cursor=pointer]:
                  - /url: /practice/infinite-scroll
                  - img [ref=e205]
                  - text: Infinite Scroll
            - generic [ref=e207]:
              - button "Book Store Application" [ref=e208]:
                - generic [ref=e209]:
                  - img [ref=e210]
                  - generic [ref=e213]: Book Store Application
                - img [ref=e214]
              - generic [ref=e216]:
                - link "Login" [ref=e217] [cursor=pointer]:
                  - /url: /practice/login
                  - img [ref=e218]
                  - text: Login
                - link "Book Store" [ref=e223] [cursor=pointer]:
                  - /url: /practice/books
                  - img [ref=e224]
                  - text: Book Store
                - link "Profile" [ref=e227] [cursor=pointer]:
                  - /url: /practice/profile
                  - img [ref=e228]
                  - text: Profile
                - link "Book Store API" [ref=e233] [cursor=pointer]:
                  - /url: /practice/book-api
                  - img [ref=e234]
                  - text: Book Store API
            - generic [ref=e236]:
              - button "Accessibility Testing" [ref=e237]:
                - generic [ref=e238]:
                  - img [ref=e239]
                  - generic [ref=e244]: Accessibility Testing
                - img [ref=e245]
              - generic [ref=e247]:
                - link "Keyboard Navigation" [ref=e248] [cursor=pointer]:
                  - /url: /practice/keyboard-navigation
                  - img [ref=e249]
                  - text: Keyboard Navigation
                - link "Screen Reader" [ref=e251] [cursor=pointer]:
                  - /url: /practice/screen-reader
                  - img [ref=e252]
                  - text: Screen Reader
                - link "Color Contrast" [ref=e254] [cursor=pointer]:
                  - /url: /practice/color-contrast
                  - img [ref=e255]
                  - text: Color Contrast
                - link "Skip Links" [ref=e257] [cursor=pointer]:
                  - /url: /practice/skip-links
                  - img [ref=e258]
                  - text: Skip Links
            - generic [ref=e260]:
              - button "API Testing" [ref=e261]:
                - generic [ref=e262]:
                  - img [ref=e263]
                  - generic [ref=e265]: API Testing
                - img [ref=e266]
              - generic [ref=e268]:
                - link "REST API Playground" [ref=e269] [cursor=pointer]:
                  - /url: /practice/rest-api-playground
                  - img [ref=e270]
                  - text: REST API Playground
                - link "WebSocket Testing" [ref=e272] [cursor=pointer]:
                  - /url: /practice/websocket-testing
                  - img [ref=e273]
                  - text: WebSocket Testing
                - link "API Error Handling" [ref=e275] [cursor=pointer]:
                  - /url: /practice/api-error-handling
                  - img [ref=e276]
                  - text: API Error Handling
            - generic [ref=e278]:
              - button "Security Testing" [ref=e279]:
                - generic [ref=e280]:
                  - img [ref=e281]
                  - generic [ref=e283]: Security Testing
                - img [ref=e284]
              - link "XSS Demo" [ref=e287] [cursor=pointer]:
                - /url: /practice/xss-demo
                - img [ref=e288]
                - text: XSS Demo
            - generic [ref=e290]:
              - button "Performance Testing" [ref=e291]:
                - generic [ref=e292]:
                  - img [ref=e293]
                  - generic [ref=e295]: Performance Testing
                - img [ref=e296]
              - link "Lazy Loading" [ref=e299] [cursor=pointer]:
                - /url: /practice/lazy-loading
                - img [ref=e300]
                - text: Lazy Loading
            - generic [ref=e302]:
              - button "Mobile Testing" [ref=e303]:
                - generic [ref=e304]:
                  - img [ref=e305]
                  - generic [ref=e306]: Mobile Testing
                - img [ref=e307]
              - link "Responsive Viewport" [ref=e310] [cursor=pointer]:
                - /url: /practice/responsive-viewport
                - img [ref=e311]
                - text: Responsive Viewport
            - generic [ref=e313]:
              - button "Ads Testing" [ref=e314]:
                - generic [ref=e315]:
                  - img [ref=e316]
                  - generic [ref=e318]: Ads Testing
                - img [ref=e319]
              - generic [ref=e321]:
                - link "Simple Ads Testing" [ref=e322] [cursor=pointer]:
                  - /url: /practice/simple-ads-testing
                  - img [ref=e323]
                  - text: Simple Ads Testing
                - link "Dynamic Ads Testing" [ref=e325] [cursor=pointer]:
                  - /url: /practice/dynamic-ads-testing
                  - img [ref=e326]
                  - text: Dynamic Ads Testing
                - link "Responsive Ads Testing" [ref=e328] [cursor=pointer]:
                  - /url: /practice/responsive-ads-testing
                  - img [ref=e329]
                  - text: Responsive Ads Testing
      - main [ref=e331]:
        - generic [ref=e333]:
          - link "Back to Practice" [ref=e334] [cursor=pointer]:
            - /url: /practice
            - img [ref=e335]
            - text: Back to Practice
          - generic [ref=e337]:
            - img [ref=e339]
            - heading "Shadow DOM in Iframe" [level=1] [ref=e341]
          - generic [ref=e343]:
            - generic [ref=e344]:
              - heading "Shadow DOM inside Iframe" [level=2] [ref=e345]
              - generic [ref=e346]:
                - paragraph [ref=e347]: "This scenario requires traversing two boundaries: first switch to the Iframe, then traverse the Shadow DOM."
                - iframe [ref=e349]:
                  - generic [ref=f1e2]:
                    - heading "Iframe Content Area" [level=3] [ref=f1e3]
                    - paragraph [ref=f1e4]: Inside this iframe, there is a Shadow DOM.
                    - generic [ref=f1e7]:
                      - heading "Shadow DOM Context" [level=4] [ref=f1e8]
                      - paragraph [ref=f1e9]: This button is inside a Shadow Root, which is inside an Iframe.
                      - button "Click Destiny" [ref=f1e10]
            - generic [ref=e351]:
              - generic [ref=e352] [cursor=pointer]:
                - generic [ref=e353]:
                  - img [ref=e354]
                  - heading "QA Automation Helper" [level=3] [ref=e356]
                - button [ref=e357]:
                  - img [ref=e358]
              - generic [ref=e360]:
                - generic [ref=e362]:
                  - heading "Target IDs Key Element IDs" [level=4] [ref=e363]:
                    - generic [ref=e364]: Target IDs
                    - text: Key Element IDs
                  - generic [ref=e365]:
                    - generic [ref=e366]:
                      - generic [ref=e367]: "#pact1"
                      - button "Copy ID" [ref=e368]:
                        - img [ref=e369]
                    - generic [ref=e372]:
                      - generic [ref=e373]: "#shadow-host"
                      - button "Copy ID" [ref=e374]:
                        - img [ref=e375]
                    - generic [ref=e378]:
                      - generic [ref=e379]: "#destiny"
                      - button "Copy ID" [ref=e380]:
                        - img [ref=e381]
                - generic [ref=e384]:
                  - heading "Advance Testing Tips" [level=4] [ref=e385]:
                    - img [ref=e386]
                    - text: Advance Testing Tips
                  - list [ref=e388]:
                    - listitem [ref=e389]: "Step 1: Switch to Iframe using driver.switchTo().frame('pact1')."
                    - listitem [ref=e390]: "Step 2: Locate the Shadow Host element (#shadow-host)."
                    - listitem [ref=e391]: "Step 3: Get Shadow Root (e.g. shadowHost.getShadowRoot() or Javascript executor)."
                    - listitem [ref=e392]: "Step 4: Find the button (#destiny) inside the Shadow Root."
    - generic [ref=e396]:
      - generic [ref=e397]: Ad Blocked
      - paragraph [ref=e398]: Support Free Automation Practice
      - paragraph [ref=e399]: Please consider disabling your ad blocker to keep XQA free for everyone.
    - contentinfo [ref=e400]:
      - generic [ref=e401]:
        - generic [ref=e402]:
          - generic [ref=e403]:
            - heading "About XQA" [level=3] [ref=e404]
            - paragraph [ref=e405]: XQA is your trusted platform for quality content, professional insights, and valuable resources. We are dedicated to delivering excellence and empowering our community with knowledge and expertise.
          - generic [ref=e406]:
            - heading "Quick Links" [level=3] [ref=e407]
            - list [ref=e408]:
              - listitem [ref=e409]:
                - link "Home" [ref=e410] [cursor=pointer]:
                  - /url: /
              - listitem [ref=e411]:
                - link "About" [ref=e412] [cursor=pointer]:
                  - /url: /about
              - listitem [ref=e413]:
                - link "Blog" [ref=e414] [cursor=pointer]:
                  - /url: /blog
              - listitem [ref=e415]:
                - link "Contact" [ref=e416] [cursor=pointer]:
                  - /url: /contact
              - listitem [ref=e417]:
                - link "Practice" [ref=e418] [cursor=pointer]:
                  - /url: /practice
              - listitem [ref=e419]:
                - link "Learn" [ref=e420] [cursor=pointer]:
                  - /url: /learn
          - generic [ref=e421]:
            - heading "Contact Info" [level=3] [ref=e422]
            - list [ref=e423]:
              - listitem [ref=e424]:
                - img [ref=e425]
                - generic [ref=e428]: contact@xqa.io
              - listitem [ref=e429]:
                - img [ref=e430]
                - generic [ref=e432]: +1 (555) 123-4567
              - listitem [ref=e433]:
                - img [ref=e434]
                - generic [ref=e437]: 123 Business Street, Suite 100, City, State 12345
        - generic [ref=e438]:
          - paragraph [ref=e439]: © 2026 xqa.io. All rights reserved.
          - generic [ref=e440]:
            - link "Privacy Policy" [ref=e441] [cursor=pointer]:
              - /url: /privacy
            - link "Terms of Service" [ref=e442] [cursor=pointer]:
              - /url: /privacy#terms
  - alert [ref=e443]
```

# Test source

```ts
  1  | const{test,expect}=require('@playwright/test');
  2  | 
  3  | // test('Drag and Drop the file',async({page})=>{
  4  | // await page.goto("https://demoqa.com/droppable");
  5  | 
  6  | // const source=await page.locator("//*[text()='Drag Me']").first();   
  7  | // const target=await page.locator('//*[@id="droppable"]').first();
  8  | // //await source.click();
  9  | // //await target.click();
  10 | 
  11 | 
  12 | // // await source.hover();
  13 | // // await page.mouse.down();
  14 | 
  15 | // // await target.hover();
  16 | // // await page.mouse.up();
  17 | 
  18 | // await source.dragTo(target);
  19 | 
  20 | // await expect(target).toContainText('Dropped');
  21 | 
  22 | 
  23 | 
  24 | //});
  25 | 
  26 | test('Drag and Drop the file1',async({page})=>{
  27 |   await page.goto("https://demoqa.com/automation-practice-form");
  28 | await page.waitForSelector('//*[@id="uploadPicture"]');
  29 | await page.locator('//*[@id="uploadPicture"]').setInputFiles("C://Users//Akshaym//Downloads//NIReconFile_preprod1_b2857dfe-f94b-4e59-93ad-8c246451b0fa_PROCESS_process_5aae4408-6085-41c4-bb96-409a39d87f49_PROCESS_process_b2d4be48-13d7-4d53-be4f-f468b4a3c745_PROCESS_process_893a48f3-91f7-4129-a9f3-7765eef.xlsx");
  30 | //await uploadfile.setInputFiles("C://Users//Akshaym//Downloads//NIReconFile_preprod1_b2857dfe-f94b-4e59-93ad-8c246451b0fa_PROCESS_process_5aae4408-6085-41c4-bb96-409a39d87f49_PROCESS_process_b2d4be48-13d7-4d53-be4f-f468b4a3c745_PROCESS_process_893a48f3-91f7-4129-a9f3-7765eef.xlsx");
  31 | await page.waitForTimeout(5000);
  32 | 
  33 | //For multiple files uploading
  34 | //await page.locator('//*[@id="uploadPicture"]').setInputFiles(['first file Path','Second File Path']);
  35 | await page.locator('//*[@id="uploadPicture"]').setInputFiles("C://Users//Akshaym//Downloads//NIReconFile_preprod1_b2857dfe-f94b-4e59-93ad-8c246451b0fa_PROCESS_process_5aae4408-6085-41c4-bb96-409a39d87f49_PROCESS_process_b2d4be48-13d7-4d53-be4f-f468b4a3c745_PROCESS_process_893a48f3-91f7-4129-a9f3-7765eef.xlsx");
  36 | 
  37 | 
  38 | //For remove multiple files we need to pass empty array
  39 | //await page.locator('//*[@id="uploadPicture"]').setInputFiles([]);
  40 | 
  41 | });
  42 | 
  43 | test('Nested Frames Handled',async({page})=>{
  44 |   await page.goto("https://xqa.io/practice/shadow-dom-in-iframe");
  45 |   const firstFrame=await page.frameLocator('//*[@id="pact1"]');
  46 |   const secondFrame=await firstFrame.locator('//*[@class="container"]');
  47 |   const thirdFrame=await secondFrame.locator('//*[@id="shadow-host"]');
  48 |   const button=await thirdFrame.locator('shadow-host[//*[@id="destiny"]');
> 49 |   await button.click();
     |                ^ Error: locator.click: Unexpected token "" while parsing css selector "shadow-host[//*[@id="destiny"]". Did you mean to CSS.escape it?
  50 | 
  51 | 
  52 | });
  53 | test('Shadow DOM inside Iframe', async ({ page }) => {
  54 | 
  55 |     await page.goto("https://xqa.io/practice/shadow-dom-in-iframe");
  56 | 
  57 |     const firstFrame = page.frameLocator('#pact1');
  58 | 
  59 |     const shadowHost = firstFrame.locator('#shadow-host');
  60 | 
  61 |     const button = shadowHost.locator('#destiny');
  62 | 
  63 |     await button.click();
  64 | 
  65 | });
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Eligibility.spec.ts >> eligible patient
- Location: src\tests\normalcases\EligibiltyCheck\Eligibility.spec.ts:7:1

# Error details

```
TimeoutError: locator.click: Timeout 20000ms exceeded.
Call log:
  - waiting for getByText(' Family Doctor ', { exact: true })

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img [ref=e9] [cursor=pointer]
    - img [ref=e12] [cursor=pointer]
  - generic [ref=e14]:
    - generic [ref=e17]:
      - textbox "Search for patients by name/mobile number/ UHID/ Insurance ID" [ref=e20]
      - generic [ref=e21]:
        - generic [ref=e22]:
          - text: Language
          - generic [ref=e23] [cursor=pointer]: English
        - generic [ref=e25]:
          - text: Governance
          - generic [ref=e26] [cursor=pointer]: Port Said
        - generic [ref=e28]:
          - text: Facility
          - generic [ref=e29] [cursor=pointer]: El Arab Center - UAT
        - generic [ref=e31] [cursor=pointer]: TT
    - generic [ref=e37]:
      - generic [ref=e38]:
        - generic [ref=e39] [cursor=pointer]: Family Medicine
        - generic [ref=e42]:
          - textbox "Date" [ref=e44] [cursor=pointer]: Wed, 30 Dec
          - generic [ref=e47] [cursor=pointer]: Actions
          - generic [ref=e48] [cursor=pointer]
      - generic [ref=e50]:
        - generic [ref=e55]:
          - generic [ref=e56]: Practitioner
          - generic [ref=e57] [cursor=pointer]:
            - generic [ref=e58]: akbar sherif
            - generic [ref=e59]: "31"
            - checkbox [ref=e63]
          - generic [ref=e64] [cursor=pointer]:
            - generic [ref=e65]: Doctor El Zohour Inpatient 01
            - generic [ref=e66]: "31"
            - checkbox [ref=e70]
          - generic [ref=e71] [cursor=pointer]:
            - generic [ref=e72]: DOCOPD
            - generic [ref=e73]: "31"
            - checkbox [ref=e77]
          - generic [ref=e78] [cursor=pointer]:
            - generic [ref=e79]: Doctor Out El Arab Center
            - generic [ref=e80]: "31"
            - checkbox [ref=e84]
          - generic [ref=e85] [cursor=pointer]:
            - generic [ref=e86]: MOHAMED EMAD SAYED
            - generic [ref=e87]: "31"
            - checkbox [ref=e91]
          - generic [ref=e92] [cursor=pointer]:
            - generic [ref=e93]: Dr Rajeesh
            - generic [ref=e94]: "31"
            - checkbox [ref=e98]
          - generic [ref=e99] [cursor=pointer]:
            - generic [ref=e100]: IPFORMS
            - generic [ref=e101]: "31"
            - checkbox [ref=e105]
          - generic [ref=e106] [cursor=pointer]:
            - generic [ref=e107]: Mahmoud Abozaid - A1
            - generic [ref=e108]: "31"
            - checkbox [ref=e112]
          - generic [ref=e113] [cursor=pointer]:
            - generic [ref=e114]: Mai Samir El-Meligy
            - generic [ref=e115]: "94"
            - checkbox [ref=e119]
          - generic [ref=e120] [cursor=pointer]:
            - generic [ref=e121]: Dr Shaimaa Madgy el Sayed
            - generic [ref=e122]: "0"
            - checkbox [ref=e126]
          - generic [ref=e127] [cursor=pointer]:
            - generic [ref=e128]: gu udqd vdpb prkdphg
            - generic [ref=e129]: "16"
            - checkbox [ref=e133]
          - generic [ref=e134] [cursor=pointer]:
            - generic [ref=e135]: GP El Nasr Hospital
            - generic [ref=e136]: "31"
            - checkbox [ref=e140]
          - generic [ref=e141] [cursor=pointer]:
            - generic [ref=e142]: Dr Ali Mohamed Ali Mohamed ?sa
            - generic [ref=e143]: "4"
            - checkbox [ref=e147]
          - generic [ref=e148] [cursor=pointer]:
            - generic [ref=e149]: Dr Alaa Suleiman Mustafa
            - generic [ref=e150]: "0"
            - checkbox [ref=e154]
          - generic [ref=e155] [cursor=pointer]:
            - generic [ref=e156]: mahitab abdeldayem
            - generic [ref=e157]: "0"
            - checkbox [ref=e161]
          - generic [ref=e162] [cursor=pointer]:
            - generic [ref=e163]: norhan ezzat elsayed hussein
            - generic [ref=e164]: "4"
            - checkbox [ref=e168]
          - generic [ref=e169] [cursor=pointer]:
            - generic [ref=e170]: Dr. Mohamed Rohayem
            - generic [ref=e171]: "16"
            - checkbox [ref=e175]
          - generic [ref=e176] [cursor=pointer]:
            - generic [ref=e177]: Yasmine Mamdoud Mohamed
            - generic [ref=e178]: "31"
            - checkbox [ref=e182]
          - generic [ref=e183] [cursor=pointer]:
            - generic [ref=e184]: Mohamed Fathy Rohayem
            - generic [ref=e185]: "16"
            - checkbox [ref=e189]
          - generic [ref=e190] [cursor=pointer]:
            - generic [ref=e191]: test99
            - generic [ref=e192]: "0"
            - checkbox [ref=e196]
        - generic [ref=e200]:
          - generic [ref=e201]: No results found
          - generic [ref=e202]: Your search results not found
```

# Test source

```ts
  118 |     );
  119 |     this.cancelAppointmentButton = page.locator(
  120 |       "//div[normalize-space()='Cancel Appointment']"
  121 |     );
  122 |     this.wrongEntryRadio = page.locator(
  123 |       "//label[normalize-space()='Wrong Entry']"
  124 |     );
  125 |     this.continueAppointmentCancellation = page.locator(
  126 |       'body > app-root > app-crm > div > div > app-clinical-diary > app-cancel-appointment > div > div.ex-cancel-appointment > div > div.cancel-appt-footer.border-top > button'
  127 |     );
  128 |     this.continueVisitCancellation = page.locator(
  129 |       "//button[contains(@class, 'primary-button') and normalize-space()='Continue']"
  130 |     );
  131 |     this.languageMenu = page.locator('#language-menu');
  132 |     this.arabicLanguage = page.locator(
  133 |       'div.col-12.facility-menu-item'
  134 |     ).filter({ hasText: 'عربى' });
  135 |     this.onlineEligibilityButton = page.getByRole('button', {
  136 |       name: 'Online eligibility',
  137 |       exact: true
  138 |     });
  139 |     this.eligibilityFailureModal = page.locator(
  140 |       'app-alert-modal .alert-content'
  141 |     );
  142 |     this.eligibilityFailureProceedButton = page
  143 |       .locator('app-alert-modal .footer button')
  144 |       .last();
  145 |     this.proceedWithCashButton = page.getByRole('button', {
  146 |       name: 'Proceed with cash',
  147 |       exact: true
  148 |     });
  149 |     this.noResults = page.locator(
  150 |       "//div[contains(@class, 'title') and normalize-space()='لم يتم العثور على نتائج']"
  151 |     );
  152 |     this.globalSearch = page.locator(
  153 |       'body > app-root > app-crm > div > div > app-clinical-diary > app-crm-header > div > div > div.col-5.custom-head-col > input'
  154 |     );
  155 |     this.patientIdInput = page.locator(
  156 |       "input[placeholder='Enter Patient ID']"
  157 |     );
  158 |     this.findButton = page.locator("//button[text()='Find']");
  159 |     this.firstName = page.locator('#first_name');
  160 |     this.nationalId = page.locator(
  161 |       "input[placeholder*='National ID']"
  162 |     );
  163 |     this.male = page.locator("//label[contains(., 'Male')]");
  164 |     this.female = page.locator("//label[contains(.,'Female')]");
  165 |     this.eligibilitySuccessMessage = page.getByText(
  166 |       'Member is eligible for the selected coverage.',
  167 |       { exact: true }
  168 |     );
  169 |     this.proceedRegistrationButton = page.getByRole('button', {
  170 |       name: 'Continue',
  171 |       exact: true
  172 |     });
  173 |     this.patientList = page.locator(
  174 |       'body > app-root > app-crm > div > div > app-clinical-diary > div.find-patient.ng-tns-c29-4.ng-star-inserted > app-find-patient-detail > div > div > app-flash-card > div > div > div.front > div > div > div.find-patient-content > div.patients-list.border-left > div.list-content > div'
  175 |     );
  176 |     this.actionsButton = page.locator(
  177 |       'body > app-root > app-crm > div > div > app-clinical-diary > div > div.diary-header.border-bottom > div.diary-header-content > div > div.btn-actn.cursor-pointer'
  178 |     );
  179 |     this.manageBillButton = page.getByText('Manage Bills', {
  180 |       exact: true
  181 |     });
  182 |     this.searchBillPatient = page
  183 |       .locator(
  184 |         'body > app-root > app-crm > div > div > app-clinical-diary > app-ex-manage-bills input'
  185 |       )
  186 |       .first();
  187 |     this.findBillButton = page
  188 |       .locator(
  189 |         'body > app-root > app-crm > div > div > app-clinical-diary > app-ex-manage-bills span'
  190 |       )
  191 |       .first();
  192 |     this.searchPatientList = page
  193 |       .locator(
  194 |         'body > app-root > app-crm > div > div > app-clinical-diary > app-ex-manage-bills .patients-list .list-content > div'
  195 |       )
  196 |       .first();
  197 |     this.chooseVisitForBill = page.locator(
  198 |       'body > app-root > app-crm > div > div > app-clinical-diary > app-ex-manage-bills table tbody tr:nth-child(6) td:nth-child(2)'
  199 |     );
  200 |     this.printBillButton = page.locator(
  201 |       'body > app-root > app-crm > div > div > app-clinical-diary > app-ex-manage-bills table tbody tr:nth-child(2) td:nth-child(7) img:nth-child(2)'
  202 |     );
  203 |     this.printButton = page.locator('cr-button.action-button');
  204 |     this.closeButton = page.locator(
  205 |       'body > app-root > app-crm > div > div > app-clinical-diary > app-ex-manage-bills .book-appt-header > div'
  206 |     );
  207 |     this.paymentBillButton = page
  208 |       .locator(
  209 |         'body > app-root > app-crm > div > div > app-clinical-diary > app-ex-manage-bills .book-appt-footer button'
  210 |       )
  211 |       .last();
  212 |     this.payBillButton = page.locator(
  213 |       'body > app-root > app-crm > div > div > app-clinical-diary > app-ex-manage-bills table tbody tr:nth-child(1) td:nth-child(7) img:nth-child(1)'
  214 |     );
  215 |   }
  216 | 
  217 |   private async click(locator: Locator, timeout = 20000) {
> 218 |     await locator.click({ timeout });
      |                   ^ TimeoutError: locator.click: Timeout 20000ms exceeded.
  219 |   }
  220 | 
  221 |   private async fill(locator: Locator, value: string, timeout = 20000) {
  222 |     await locator.waitFor({ state: 'visible', timeout });
  223 |     await locator.fill(value);
  224 |   }
  225 | 
  226 |   async selectClinic() {
  227 |     await this.click(this.clinicButton);
  228 |     await this.click(this.clinicSelection);
  229 |     return this;
  230 |   }
  231 | 
  232 |   async selectPractitioner() {
  233 |     await this.click(this.practitionerSelection);
  234 |     return this;
  235 |   }
  236 | 
  237 |   async isNoResultsMessageDisplayed() {
  238 |     try {
  239 |       await this.noResults.waitFor({
  240 |         state: 'visible',
  241 |         timeout: 10000
  242 |       });
  243 |       return true;
  244 |     } catch {
  245 |       return false;
  246 |     }
  247 |   }
  248 | 
  249 |   async bookTimeSlot(timeText: string) {
  250 |     console.log(`⏰ Selecting time slot: ${timeText}`);
  251 | 
  252 |     const slot = this.page.locator(
  253 |       `//p[contains(text(),'${timeText}')]/parent::div`
  254 |     );
  255 | 
  256 |     await slot.waitFor({
  257 |       state: 'attached',
  258 |       timeout: 20000
  259 |     });
  260 | 
  261 |     await slot.evaluate((element) => {
  262 |       (element as HTMLElement).scrollIntoView({
  263 |         block: 'center',
  264 |         inline: 'nearest'
  265 |       });
  266 |     });
  267 | 
  268 |     await slot.evaluate((element) => {
  269 |       (element as HTMLElement).click();
  270 |     });
  271 | 
  272 |     return this;
  273 |   }
  274 | 
  275 |   async bookNextAvailableTimeSlot() {
  276 |     console.log(
  277 |       '🔄 [Smart Logic] Starting Robust Chronological Slot Selection with JS Fallback...'
  278 |     );
  279 | 
  280 |     const now = new Date();
  281 |     const currentMinutes =
  282 |       now.getHours() * 60 +
  283 |       now.getMinutes() +
  284 |       now.getSeconds() / 60;
  285 | 
  286 |     console.log('⏰ Current Machine Time:', now.toTimeString());
  287 | 
  288 |     const freeSlotTexts = this.page.locator(
  289 |       'div.free-slots p.no-margin'
  290 |     );
  291 | 
  292 |     await freeSlotTexts.first().waitFor({
  293 |       state: 'attached',
  294 |       timeout: 15000
  295 |     });
  296 | 
  297 |     const count = await freeSlotTexts.count();
  298 |     const timePattern = /(\d{1,2}:\d{2}\s*(am|pm))/i;
  299 |     let slotSelected = false;
  300 | 
  301 |     for (let i = 0; i < count; i++) {
  302 |       const slotElement = freeSlotTexts.nth(i);
  303 | 
  304 |       try {
  305 |         const fullText = (await slotElement.textContent() ?? '').trim();
  306 |         const match = fullText.match(timePattern);
  307 | 
  308 |         if (!match) continue;
  309 | 
  310 |         const cleanTimeStr = match[1]
  311 |           .toLowerCase()
  312 |           .replace(/\s+/g, ' ');
  313 | 
  314 |         const parsed = cleanTimeStr.match(
  315 |           /^(\d{1,2}):(\d{2})\s*(am|pm)$/i
  316 |         );
  317 | 
  318 |         if (!parsed) continue;
```
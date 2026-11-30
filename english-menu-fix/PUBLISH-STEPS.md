# Publish: English menu + English Gratkorn page (only after Mo types "publish english menu" in this thread)

Do NOT shut down or sleep the laptop. Do not change /anmeldung/, /schwimmstunden/, the smo-booking plugin, prices or any other page. Never enter passwords. Do not submit or pay in any form.
Files: C:\Users\cmuha\Documents\ClaudeCode\english-menu-fix\

## 1. English menu (site-wide, English pages only)
- WPCode → Add snippet → HTML. Title: "EN-Seiten: ein englisches Menü (Mo 30.11.2026)". Location: Site Wide Footer. Content: en-menu-snippet.html (whole file). Activate.
- It rebuilds the menu on /english/, /swimming-lessons-gratkorn/, /english/blog/ and English blog posts (html lang="en"). German pages are not touched (it exits early).
- Undo = deactivate the snippet.

## 2. English Gratkorn page 38948 (/swimming-lessons-gratkorn/), Elementor HTML widget data-id 5510902
1. Save the widget's raw HTML to backup-38948-before-2026-11-30.html (complete).
2. Build new-38948.html from the backup:
   a. Find `<div class="gk">`. Its content runs to the closing `</div>` just before the `<script>` that starts with `var GG=[],API='/wp-json/smo-booking/v1'`.
   b. Replace everything from `<div class="gk">` to that closing `</div>` (inclusive) with `<div class="gk">` + sections-v2.html (with `<!--GK-FORM-->` replaced by form-section-fixed.html) + `</div>`.
   c. Keep everything before and after unchanged (header, form script, data-gkpick script).
   d. Check: exactly one id="anmeldung", one id="gkForm", one id="kurse", one class="gp-hero"; no class="gkh", no "119 €", no id="privat".
3. Put new-38948.html into the widget, Update page 38948.

## 3. After publish
- Purge LiteSpeed (all) + Hummingbird (+ Hostinger CDN if offered).
- Visitor check (incognito, 1366 px + 390 px) on /english/, /swimming-lessons-gratkorn/, /english/blog/:
  menu = Kids & Adults · Courses & Prices · Gratkorn NEW · About Mo · Guide · (Contact on phone) · Deutsch · Book now.
  On /english/: "Kids & Adults" → "Lessons for every age", "About Mo" → Coach Mo section, no German page opens.
  Gratkorn EN: navy/gold design like the German page, 2 course cards, form loads courses, "Secure a place" (Learn front crawl) selects that course. No sideways scroll on phone.
- If anything breaks: deactivate the snippet and/or restore backup-38948-before-2026-11-30.html.

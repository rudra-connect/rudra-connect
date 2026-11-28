RUDRA CONNECT – शुरुआती MVP (Demo Mode)
=========================================

इस ZIP में क्या है?
- मोबाइल-फ्रेंडली Hindi/English dashboard
- Customer database (इस ब्राउज़र के localStorage में)
- Opt-in checkbox
- CSV export
- Ovira Paint / Pensol / RCM Store category
- Campaign drafts और audience preview
- Auto-reply rules के draft
- PWA manifest और service worker

महत्वपूर्ण:
यह पहला frontend MVP है, लाइव WhatsApp sender नहीं। कोई WhatsApp message नहीं भेजता।
असली ग्राहक डेटा जोड़ने से पहले सुरक्षित backend/database और privacy controls जोड़ें।
Meta token, app secret या verification token कभी index.html में न रखें।

Android पर शुरू करने के आसान चरण:
1. ZIP को Android Files में Extract करें।
2. GitHub account बनाएं: https://github.com/
3. New public repository बनाएं: rudra-connect
4. index.html, manifest.json और sw.js सहित सभी फाइलें repository में upload करें।
5. Repository → Settings → Pages → Deploy from a branch → main → /(root) → Save.
6. GitHub Pages का URL खोलें। Chrome menu → Add to Home screen.
7. Dashboard को demo data से test करें। Browser data साफ करने पर local demo contacts मिट सकते हैं।

अगला production चरण:
1. Meta Business Portfolio और Meta Developer App बनाएं।
2. WhatsApp Cloud API onboarding में existing WhatsApp Business number के लिए Coexistence उपलब्धता जांचें।
3. Number को बिना जांचे deregister या migrate न करें; पहले backup लें और Meta का flow पढ़ें।
4. Secure backend (उदा. Node.js server) और database जोड़ें।
5. Access token server-side environment secret में रखें।
6. Webhook verify करके incoming messages और delivery status संभालें।
7. Approved templates, opt-in evidence, opt-out/suppression list, rate limits और audit logs लागू करें।
8. पहले test number / सीमित opted-in test audience पर जांचें।

Hosting:
GitHub Pages static frontend को host कर सकता है; यह backend, database या WhatsApp API secrets host नहीं करता।
Free-tier backend/database के लिए अलग सेवा और उसकी current limits जांचनी होंगी।
WhatsApp API marketing messages पर Meta charges लागू हो सकते हैं। Free hosting का अर्थ free WhatsApp sending नहीं है।

सुरक्षा/अनुपालन:
- केवल उन ग्राहकों को marketing भेजें जिन्होंने स्पष्ट opt-in दिया हो।
- STOP/बंद जैसे opt-out अनुरोधों को तुरंत लागू करें।
- CSV और ग्राहक फोन नंबर निजी रखें।
- Bulk unofficial WhatsApp sender/automation extensions का उपयोग न करें।

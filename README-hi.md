<div align="center">

# dsh-intelligence-workbench

**DeepSeek Harness के लिए उद्योग और निवेश शोध वर्कबेंच (स्किल-ओनली + प्रीसेट): `intelligence-industry`, `intelligence-investment`, `/intelligence` कमांड और `Industry & investment research` प्रीसेट पंजीकृत करता है।**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | **हिन्दी** | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.6` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [मार्केट विवरण](docs/MARKET-en.md)

</div>

`dsh-intelligence-workbench` (Cordis पंक्ति ID `perrylink-intelligence-workbench`) इंस्टॉल किए गए उद्योग और फंड शोध टूल को स्रोत, तिथि और `verified` / `mismatch` / `not_found` स्थिति के साथ केवल-पठन कार्यप्रवाह में जोड़ता है। यह स्वयं कोई नया टूल, संग्रहण या नेटवर्क कॉल नहीं जोड़ता।

## त्वरित शुरुआत

1. अपने DSH कार्यक्षेत्र में इंस्टॉल करें (`dsh-research-pack`, `dsh-industry-research`, `dsh-fund-research`, `dsh-deliverables` के साथ अनुशंसित):

```bash
dsh plugin --profile <name> add dsh-intelligence-workbench
```

2. `dsh web` या `dsh tui` खोलें और **Industry & investment research** प्रीसेट चुनें (या **Standard** में `/intelligence` चलाएँ)।

3. पहला प्रॉम्प्ट आज़माएँ:

> Industry & investment research या Standard प्रीसेट में `/intelligence industry एनर्जी स्टोरेज उद्योग शोध` चलाकर केवल-पठन शोध प्रारंभ करें।

## मुख्य क्षमताएँ

- **उद्योग शोध कौशल (`intelligence-industry`)**: उद्योग मानचित्र, नीति/समाचार ट्रैकिंग, कंपनी स्कैन और स्रोत-तिथि युक्त रिपोर्ट।
- **निवेश व फंड विश्लेषण कौशल (`intelligence-investment`)**: फंड/कंपनी शोध, स्नैपशॉट, तुलना, पोर्टफ़ोलियो विश्लेषण और निवेश मेमो।
- **बहु-प्रारूप वितरण**: `dsh-deliverables` होने पर HTML / Word / PPT, अन्यथा संरचित Markdown और साक्ष्य सूची।
- **पारदर्शी गिरावट**: पूर्व-आवश्यक टूल न होने पर चरण को स्पष्ट रूप से अनुपलब्ध चिह्नित करता है।

## कमांड, टूल और UI

2 कौशल, 1 कमांड और 1 प्रीसेट पंजीकृत करता है, कोई अलग रनटाइम टूल या Web UI नहीं:

| प्रकार | नाम | विवरण |
| --- | --- | --- |
| Skill | `intelligence-industry` | उद्योग मानचित्र, नीति ट्रैकिंग, कंपनी स्कैन और रिपोर्ट ऑर्केस्ट्रेशन |
| Skill | `intelligence-investment` | फंड/कंपनी शोध, तुलना, पोर्टफ़ोलियो विश्लेषण और निवेश मेमो |
| Command | `/intelligence` | उद्योग या निवेश कार्यप्रवाह प्रारंभ करना |
| Preset | `Industry & investment research` (`id: intelligence`) | मौजूद शोध प्लगइन्स और केवल-पठन साक्ष्य नियम जोड़ता है |

## कॉन्फ़िगरेशन

कोई अनिवार्य कॉन्फ़िगरेशन कुंजी या अलग संग्रहण नहीं; `cordis.patch.yml` प्रीसेट व कौशल स्वतः पंजीकृत करता है। विवरण [docs/configuration.md](docs/configuration.md) में देखें।

## सुरक्षा सीमाएँ और संगतता

- **निवेश सलाह नहीं**: मूल्य या रिटर्न की भविष्यवाणी, स्टॉक सिफारिश या ट्रेडिंग नहीं करता।
- **अनुपालन व शून्य नेटवर्क**: पेवॉल या लॉगिन स्रोत नहीं खंगालता और क्रेडेंशियल नहीं छूता; स्वयं शून्य नेटवर्क/टेलीमेट्री।
- **संगतता व अस्वीकरण**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`, शून्य रनटाइम निर्भरता। स्वतंत्र सामुदायिक प्लगइन, DeepSeek से संबद्ध नहीं ([docs/family.md](docs/family.md))।

## विकास और लाइसेंस

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) लाइसेंस के अंतर्गत जारी। विवरण के लिए [docs/MARKET-en.md](docs/MARKET-en.md) और [docs/MARKET-zh.md](docs/MARKET-zh.md) देखें।

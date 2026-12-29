import type { TranslationKey } from './en'

const hi: Record<TranslationKey, string> = {
  'ping.description': 'बॉट की लेटेंसी जाँचें',
  'ping.calculating': 'लेटेंसी की गणना हो रही है...',
  'ping.title': '🏓 पॉन्ग!',
  'ping.latency': 'लेटेंसी',
  'ping.api': 'API',
  'ping.websocket': 'मेरी **वेबसॉकेट** लेटेंसी **{latency}** ms है।',
  'ping.refresh': 'रीफ़्रेश',

  'botinfo.description': 'बॉट की जानकारी देखें',

  'language.description': 'बॉट की भाषा बदलें',
  'language.option': 'इस्तेमाल करने की भाषा',
  'language.invalid': 'यह भाषा समर्थित नहीं है।',
  'language.current': 'मौजूदा भाषा: {language}',
  'language.updated': 'भाषा {language} कर दी गई।',

  'permission.dev': 'यह कमांड सिर्फ़ डेवलपर्स के लिए है',
  'permission.admin': 'इस कमांड के लिए एडमिनिस्ट्रेटर अनुमति चाहिए',
  'permission.staff': 'इस कमांड के लिए स्टाफ रोल चाहिए',
  'permission.denied': 'आपके पास यह कमांड इस्तेमाल करने की अनुमति नहीं है',

  'cooldown.command': 'इस कमांड को फिर इस्तेमाल करने से पहले **{seconds} सेकंड** रुकें',
  'cooldown.interaction': 'फिर कोशिश करने से पहले **{seconds} सेकंड** रुकें',

  'error.command': 'कमांड चलाते समय गड़बड़ी हुई',
  'error.interaction': 'इंटरैक्शन संभालते समय गड़बड़ी हुई',
  'error.guildOnly': 'यह कमांड सिर्फ़ सर्वर में इस्तेमाल हो सकता है।',

  'prefix.description': 'सर्वर प्रीफ़िक्स देखें या बदलें',
  'prefix.set.description': 'सर्वर प्रीफ़िक्स बदलें',
  'prefix.set.option': 'इस सर्वर के लिए नया प्रीफ़िक्स',
  'prefix.current': '{user} · [**Guild Prefix**]({url}) इस **सर्वर** का प्रीफ़िक्स `{prefix}` है',
  'prefix.changed': '{user} · [**Guild Prefix**]({url}) को `{prefix}` में **बदल** दिया गया है',
  'prefix.mention':
    '{user} {guild} में मेरा प्रीफ़िक्स **{prefix}** है\nइसे `{prefix}prefix set (prefix)` से बदलें',
  'prefix.support': 'सपोर्ट सर्वर',
  'prefix.invalid': 'प्रीफ़िक्स 1-10 अक्षर का होना चाहिए और उसमें स्पेस नहीं हो सकता।',
  'prefix.permission': 'प्रीफ़िक्स बदलने के लिए आपको सर्वर प्रबंधित करें अनुमति चाहिए।',
  'prefix.usage': 'प्रीफ़िक्स बदलने के लिए `{prefix}prefix set (prefix)` इस्तेमाल करें।',

  'help.description': 'कमांड सूची देखें',
  'help.placeholder': 'एक श्रेणी चुनें',
  'help.category.general': 'सामान्य',
  'help.category.utility': 'उपयोगिता',
  'help.category.roleplay': 'रोलप्ले',
  'help.category.settings': 'बॉट सेटिंग्स',
  'help.home': 'होम',

  'roleplay.description': 'रोलप्ले GIF भेजें',
  'roleplay.option': 'जिस यूज़र पर इस्तेमाल करना है',
  'roleplay.subcommand': '{action} GIF भेजें',

  'avatar.description': 'यूज़र का अवतार देखें',
  'banner.description': 'यूज़र का बैनर देखें',
  'guildbanner.description': 'सर्वर का बैनर देखें',
  'guildicon.description': 'सर्वर का आइकन देखें',
  'utility.option': 'देखने के लिए यूज़र',
  'utility.userNotFound': 'यूज़र नहीं मिला।',
  'utility.noBanner': 'इस यूज़र का कोई बैनर नहीं है।',
  'utility.noGuildBanner': 'इस सर्वर का कोई बैनर नहीं है।',
  'utility.noGuildIcon': 'इस सर्वर का कोई आइकन नहीं है।',
  'utility.unavailable': 'तस्वीर उपलब्ध नहीं है।'
}

export default hi

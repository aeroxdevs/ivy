import type { TranslationKey } from './en'

const hi: Record<TranslationKey, string> = {
  'ping.description': 'बॉट की लेटेंसी जाँचें',
  'ping.calculating': 'लेटेंसी की गणना हो रही है...',
  'ping.title': '🏓 पॉन्ग!',
  'ping.latency': 'लेटेंसी',
  'ping.api': 'API',
  'ping.websocket': 'मेरी **वेबसॉकेट** लेटेंसी **{latency}** ms है।',
  'ping.refresh': 'रीफ़्रेश',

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
  'error.guildOnly': 'यह कमांड सिर्फ़ सर्वर में इस्तेमाल हो सकता है।'
}

export default hi

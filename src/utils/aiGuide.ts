import { BRAND_CONTACT } from '../data/treatments';
import type { LanguageCode } from '../data/translations';

export interface AiGuideReply {
  answer: string;
  mode: 'gemini' | 'faq';
  error?: string;
}

export const AI_GUIDE_SUGGESTED_QUESTIONS: string[] = [
  'What documents are needed for an Indian medical visa?',
  'Which medical reports should I send before traveling?',
  'How many days should I plan to stay in India?',
  'Do hospitals provide airport pickup and translators?',
];

export function answerTravelFaq(question: string, language: LanguageCode = 'en'): string {
  const q = question.toLowerCase();

  if (language === 'ar') {
    if (/(visa|تأشير|فيزا|دعوة)/.test(q)) {
      return `للتأشيرة الطبية الهندية (e-Medical Visa)، تصدر المستشفيات المعتمدة خطاب دعوة رسمي خلال 24–48 ساعة بعد مراجعة تقاريرك الطبية. ستحتاج إلى جواز سفر سارٍ لمدة 6 أشهر وصورة شخصية وخطاب المستشفى. تواصل معنا عبر واتساب (${BRAND_CONTACT.phoneDisplay}) لمساعدتك في الخطوات.`;
    }
    if (/(report|تقرير|فحص|أشعة|ملف)/.test(q)) {
      return `يُفضّل إرسال ملخص الحالة من الطبيب المعالج، أحدث فحوصات الدم، وتقارير الأشعة (CT / MRI / Echo) أو الخزعة مع نسخة من جواز السفر عند الاستعداد لخطاب التأشيرة.`;
    }
    if (/(stay|day|مدة|أيام|إقامة)/.test(q)) {
      return `تعتمد مدة الإقامة التقريبية على نوع العلاج: عادةً 7–12 يوماً لعلاج الأسنان، و10–16 يوماً لجراحات القلب أو المفاصل، و25–35 يوماً لزراعة الأعضاء شاملة المتابعة بعد الخروج.`;
    }
    return `يقدم دليل MedBridge معلومات عامة حول إجراءات السفر والتأشيرة والإقامة في دلهي ومومباي وتشيناي وبنغالور وحيدر أباد. للحصول على رأي استشاري وتكلفة تقديرية، أرسل تقاريرك عبر النموذج أو واتساب (${BRAND_CONTACT.phoneDisplay}).`;
  }

  if (language === 'hi') {
    if (/(visa|वीज़ा|वीजा|निमंत्रण)/.test(q)) {
      return `भारतीय मेडिकल वीज़ा (e-Medical Visa) के लिए आपकी मेडिकल रिपोर्ट समीक्षा के बाद अस्पताल 24–48 घंटे में आधिकारिक वीज़ा निमंत्रण पत्र जारी करता है। इसके लिए कम से कम 6 महीने वैध पासपोर्ट और फोटो की आवश्यकता होती है। सहायता के लिए WhatsApp (${BRAND_CONTACT.phoneDisplay}) पर संपर्क करें।`;
    }
    if (/(report|रिपोर्ट|जांच|स्कैन)/.test(q)) {
      return `डॉक्टर मूल्यांकन के लिए कृपया नवीनतम डॉक्टर समरी, रक्त जांच रिपोर्ट, तथा MRI / CT / Echo / बायोप्सी रिपोर्ट साझा करें। वीज़ा पत्र के लिए पासपोर्ट कॉपी की आवश्यकता होती है।`;
    }
    if (/(stay|day|दिन|रुकना|अवधि)/.test(q)) {
      return `भारत में अनुमानित प्रवास अवधि उपचार पर निर्भर करती है: डेंटल के लिए लगभग 7–12 दिन, कार्डियक व ऑर्थोपेडिक सर्जरी के लिए 10–16 दिन, और ऑर्गन ट्रांसप्लांट के लिए 25–35 दिन।`;
    }
    return `MedBridge गाइड भारत में मेडिकल वीज़ा, रिपोर्ट तैयारी, एयरपोर्ट पिकअप और प्रवास अवधि से जुड़ी सामान्य जानकारी देता है। सटीक डॉक्टर राय और अनुमानित लागत के लिए पूछताछ फ़ॉर्म भरें या WhatsApp (${BRAND_CONTACT.phoneDisplay}) करें।`;
  }

  // English rules
  if (/(diagnos|prescrib|medicine|dosage|symptom|pain|emergency|cure)/.test(q)) {
    return `I provide general travel and coordination guidance only—not medical diagnoses or prescriptions. For a clinical opinion from an accredited Indian specialist, please submit your medical reports in our Inquiry Form or message our international desk on WhatsApp at ${BRAND_CONTACT.phoneDisplay}.`;
  }

  if (/(visa|embassy|passport|invitation|e-medical|attendant)/.test(q)) {
    return `To apply for an Indian e-Medical Visa, you need a passport valid for at least 6 months, a recent photo, and an official hospital Visa Invitation Letter. Once a specialist reviews your reports, partner hospitals typically issue the invitation letter within 24–48 hours—covering the patient and up to two Medical Attendants.`;
  }

  if (/(report|document|scan|bring|mri|ct|echo|biopsy|x-ray)/.test(q)) {
    return `Before traveling, please prepare your current physician summary, recent blood work, imaging reports (MRI, CT, Echo, or angiogram), pathology/biopsy notes if applicable, and a list of current medications. You can share digital copies first via our form or WhatsApp (${BRAND_CONTACT.phoneDisplay}) for an advance specialist opinion.`;
  }

  if (/(stay|long|days|week|duration|recovery|flight)/.test(q)) {
    return `Approximate hospital and post-discharge stays vary by procedure and doctor clearance: Dental & Cosmetic typically takes 7–12 days, Cardiac or Joint Replacement 10–16 days, Fertility/IVF 18–22 days, and Organ Transplants 25–35 days. Your specialist will advise your exact fitness-to-fly timeline after evaluation.`;
  }

  if (/(airport|pickup|hotel|translator|language|arabic|french|food|accommodation)/.test(q)) {
    return `Most JCI/NABH accredited hospitals in Delhi NCR, Mumbai, Chennai, Bengaluru, and Hyderabad arrange complimentary airport pickup, dedicated international patient lounges, bilingual interpreters (including Arabic, French, Russian, and Swahili), and assistance booking nearby guest houses or serviced apartments.`;
  }

  if (/(cost|price|estimate|hospital|apollo|fortis|max|medanta|manipal|pay)/.test(q)) {
    return `Costs vary depending on the hospital, room category, and your clinical evaluation—typically 60–80% lower than comparable US or European private-pay rates. Use the Treatment & Cost Estimator above for approximate ranges, or submit the Inquiry Form to receive an itemized hospital estimate.`;
  }

  return `I can help with general questions about Indian Medical Visas, what medical reports to bring, approximate stay durations, hospital hubs (Delhi NCR, Mumbai, Chennai, Bengaluru, Hyderabad), and airport/translator coordination. For a personalized treatment estimate, please submit the Inquiry Form or chat on WhatsApp (${BRAND_CONTACT.phoneDisplay}).`;
}

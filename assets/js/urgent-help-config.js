window.URGENT_HELP_CONFIG = Object.freeze({
  WHATSAPP_NUMBER: '233505647938',
  WHATSAPP_DISPLAY_NUMBER: '+233 (0)505 647 938',
  OFFICE_HOURS: Object.freeze({
    days: Object.freeze([1, 2, 3, 4, 5]),
    start: '08:00',
    end: '17:00',
    label: 'Mon-Fri, 08:00-17:00'
  }),
  TIMEZONE: 'Africa/Accra',
  RESPONSE_TIME_TEXT: 'Replies in minutes',
  OFFLINE_REPLY_TIME: '8am next working day',
  TOPICS: Object.freeze([
    Object.freeze({ label: 'Payment', message: 'URGENT: Payment enquiry' }),
    Object.freeze({ label: 'Claim', message: 'URGENT: Claim enquiry' }),
    Object.freeze({ label: 'Login', message: 'URGENT: Login/access problem' }),
    Object.freeze({ label: 'Other', message: 'URGENT: General enquiry' })
  ])
});

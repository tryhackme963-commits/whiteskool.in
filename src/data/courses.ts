export interface CourseModule {
  title: string;
  description: string;
  topics: string[];
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  category: 'Mobile Safety' | 'Device Hardening' | 'Malware Defense' | 'Social & Identity' | 'Messaging' | 'Gaming';
  priceDisplay: string;
  pricePKR: number;
  originalPricePKR: number;
  image: string;
  description: string;
  urduExplanation: string;
  duration: string;
  lessonsCount: number;
  attackVectorExplained: string;
  defenseTaught: string;
  modules: CourseModule[];
  includedHighlights: string[];
  sampleCommands: string[];
  whatsappText: string;
}

export const WHATSAPP_NUMBER = '923219022104';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const COURSES: Course[] = [
  {
    id: 'course-1',
    title: 'How Hackers Find Anyone Live Location',
    slug: 'find-anyone-live-location',
    category: 'Mobile Safety',
    priceDisplay: 'Rs 799 PKR',
    pricePKR: 799,
    originalPricePKR: 2499,
    image: '/images/live_location_gps_radar_1795882245367.jpg',
    description: 'In this method you will learn how to hack anyone live location with single link.',
    urduExplanation: 'Iss course me sikhaya jata hai ke kisi ki live location kaise hack ki jati hai ek single link se aur apne phone ko live tracking se kaise bachayein.',
    duration: '3.5 Hours',
    lessonsCount: 14,
    attackVectorExplained: 'How malicious short links trigger HTML5 Geolocation API & IP lookups to pinpoint live coordinates when clicked.',
    defenseTaught: 'Browser permission sandboxing, WebRTC leak prevention, spoofing defenses, and URL header inspection.',
    modules: [
      {
        title: 'Module 1: Location Tracking Fundamentals',
        description: 'How IP geolocation vs GPS sensor hardware queries function.',
        topics: ['IP Geolocation vs GPS sensor queries', 'HTML5 Geolocation API parameters', 'Masked URL shorteners']
      },
      {
        title: 'Module 2: Attack Vector Breakdown',
        description: 'Detailed analysis of tracking links and webhook endpoints.',
        topics: ['Webhook triggers', 'Social engineering lures', 'Automated EXIF photo geotag extraction']
      },
      {
        title: 'Module 3: Defensive Countermeasures',
        description: 'Hardening mobile browser permissions and detecting tracking links.',
        topics: ['Mobile browser permission locks', 'Detecting malicious redirects', 'DNS-level tracker blocking']
      }
    ],
    includedHighlights: [
      'Free Tools & Scripts',
      'All Commands (Termux & Linux)',
      'Personal Guidance on WhatsApp'
    ],
    sampleCommands: [
      'curl -I -L "https://tracking-link.com"',
      'whois <ip_address>',
      'tshark -i any -Y "http.request"'
    ],
    whatsappText: 'Salam Whitehatskool! Mujhe How Hackers Find Anyone Live Location course me enroll hona hai. Please details & payment guide send karein.'
  },
  {
    id: 'course-2',
    title: 'How Hackers Hack Mobile Camera',
    slug: 'hack-mobile-camera-defense',
    category: 'Device Hardening',
    priceDisplay: 'Rs 799 PKR',
    pricePKR: 799,
    originalPricePKR: 2499,
    image: '/images/mobile_camera_cyber_lens_1795882245589.jpg',
    description: 'In this course you will learn all techniques to hack anyone mobile or laptop camera without knowing them.',
    urduExplanation: 'Iss me sikhaya jata hai ke kisi ke mobile ya laptop ka camera kaise background me hack karte hain bina unhe pata chale, aur isko hardware level pe kaise block karein.',
    duration: '4.0 Hours',
    lessonsCount: 16,
    attackVectorExplained: 'Trojanized helper APKs or browser media streams invoking camera sensors silently without waking the screen.',
    defenseTaught: 'Hardware camera indicator audit, runtime permission revocation, ADB-level camera service lockdown.',
    modules: [
      {
        title: 'Module 1: Mobile Media Architecture',
        description: 'How Android & iOS manage Camera2 API and hardware sensors.',
        topics: ['Camera2 API permissions', 'Background service restrictions', 'Hardware access indicator mechanisms']
      },
      {
        title: 'Module 2: Silent Camera Vectors',
        description: 'Analysis of CamPhish scripts and trojanized APK background services.',
        topics: ['Overlay window permissions', 'CamPhish script mechanics', 'Malicious APK reverse engineering']
      },
      {
        title: 'Module 3: Camera Lockdown & Detection',
        description: 'Techniques to audit active camera clients and block unauthorized capture.',
        topics: ['ADB shell permission audit', 'Access dots & system log inspection', 'Physical privacy killswitches']
      }
    ],
    includedHighlights: [
      'Free Camera Audit Script',
      'All ADB Command Cheat Sheets',
      'Personal 1-on-1 Guidance'
    ],
    sampleCommands: [
      'adb shell cmd appops get <package> CAMERA',
      'adb shell dumpsys media.camera',
      'adb shell pm revoke <package> android.permission.CAMERA'
    ],
    whatsappText: 'Salam Whitehatskool! Mujhe How Hackers Hack Mobile Camera course me enroll hona hai. Please details & payment guide send karein.'
  },
  {
    id: 'course-3',
    title: 'How Hackers Make Phone Lock and Destroy Virus',
    slug: 'phone-lock-and-destroy-virus-defense',
    category: 'Malware Defense',
    priceDisplay: 'Rs 799 PKR',
    pricePKR: 799,
    originalPricePKR: 2999,
    image: '/images/cloned/course_img_3.jpg',
    description: 'In this Course you will make virus to lock anyone device and destroy someone phone.',
    urduExplanation: 'Iss me sikhaya jata hai ke malware aur screen locker viruses kaise phone ko lock ya brick karte hain aur device ko bina reset kiye kaise bachayein.',
    duration: '4.5 Hours',
    lessonsCount: 18,
    attackVectorExplained: 'Malicious apps tricking users into granting Accessibility or Device Admin rights, preventing uninstall and locking user interface.',
    defenseTaught: 'Safe Mode recovery, ADB commands to revoke rogue Device Administrators without factory reset, analyzing APK smali code.',
    modules: [
      {
        title: 'Module 1: Android Malware Architecture',
        description: 'APK structure, manifests, and high-privilege Android permissions.',
        topics: ['Device Admin privileges', 'Accessibility Service misuse', 'Overlay drawing permissions (SYSTEM_ALERT_WINDOW)']
      },
      {
        title: 'Module 2: Locker Payloads Analysis',
        description: 'How boot-loops are triggered and how ransomware locks the display.',
        topics: ['Bootloop trigger files', 'Locker APK disassembly with JADX', 'Storage encryption vectors']
      },
      {
        title: 'Module 3: Emergency Disinfection & Rescue',
        description: 'Step-by-step rescue techniques when a phone is completely locked or frozen.',
        topics: ['Safe Mode bypass', 'ADB uninstall via USB debugging', 'Custom recovery data recovery']
      }
    ],
    includedHighlights: [
      'Emergency Disinfection Scripts',
      'All Terminal Rescue Commands',
      'Direct Support for Locked Devices'
    ],
    sampleCommands: [
      'adb reboot safe-mode',
      'adb shell dpm remove-active-admin <component>',
      'adb uninstall --user 0 <package_name>'
    ],
    whatsappText: 'Salam Whitehatskool! Mujhe How Hackers Make Phone Lock and Destroy Virus course me enroll hona hai. Please details & payment guide send karein.'
  },
  {
    id: 'course-4',
    title: 'How Hackers Hack Facebook',
    slug: 'facebook-hack',
    category: 'Social & Identity',
    priceDisplay: 'Rs 899 PKR',
    pricePKR: 899,
    originalPricePKR: 2699,
    image: '/images/cloned/course_img_4.jpg',
    description: 'In this course you will learn all hacking methods to hack someone Facebook Account.',
    urduExplanation: 'Facebook account hack karne ke saare real-world tareeqe (phishing, cookie hijacking, token abuse) aur 100% security settings.',
    duration: '3.8 Hours',
    lessonsCount: 15,
    attackVectorExplained: 'Phishing lookalike portals, meta business email impersonation, and stealer malware extracting c_user and xs session cookies.',
    defenseTaught: 'FIDO2 security keys, active session audits, trusted contacts setup, and OAuth application permission revocation.',
    modules: [
      {
        title: 'Module 1: Authentication & Session Tokens',
        description: 'How Meta manages sessions, c_user cookies, and OAuth access tokens.',
        topics: ['c_user and xs cookies', 'OAuth 2.0 app permissions', 'Session fingerprinting']
      },
      {
        title: 'Module 2: Account Takeover Tactics',
        description: 'Analyzing phishing lures, fake copyright notices, and stealer malware.',
        topics: ['Meta Business Suite phishing emails', 'Session cookie extraction', 'SIM swap verification intercept']
      },
      {
        title: 'Module 3: Hardened Account Lockdown',
        description: 'Hardening protocols to ensure your account cannot be compromised.',
        topics: ['FIDO2 hardware key configuration', 'Active sessions audit & remote kick', 'Identity challenge recovery']
      }
    ],
    includedHighlights: [
      'Facebook Security Audit Checklist',
      'Phishing Inspection Scripts',
      'Personal 1-on-1 Guidance'
    ],
    sampleCommands: [
      'grep -i "c_user" cookies.txt',
      'curl -s "https://graph.facebook.com/me?access_token=TOKEN"',
      'python3 meta_security_checker.py'
    ],
    whatsappText: 'Salam Whitehatskool! Mujhe How Hackers Hack Facebook course me enroll hona hai. Please details & payment guide send karein.'
  },
  {
    id: 'course-5',
    title: 'How Hackers Hack Instagram (and Account Recovery)',
    slug: 'instagram-hack-and-account-recovery',
    category: 'Social & Identity',
    priceDisplay: 'Rs 899 PKR',
    pricePKR: 899,
    originalPricePKR: 2699,
    image: '/images/cloned/course_img_5.jpg',
    description: 'In this course you will learn all hacking methods to hack someone Instagram Account.',
    urduExplanation: 'Instagram account hack karne ke tactics aur agar hack ho jaye to official selfie video verification se recover karne ka complete method.',
    duration: '4.2 Hours',
    lessonsCount: 17,
    attackVectorExplained: 'Fake badge verification DMs, password reset loops, and session hijacking targeting content creators.',
    defenseTaught: 'Third-party authenticator setup, video selfie biometric recovery, cold backup code storage, and login alert tracing.',
    modules: [
      {
        title: 'Module 1: Instagram Social Engineering',
        description: 'Deconstructing DM and email scams targeting creators.',
        topics: ['Fake badge verification DMs', 'Influencer sponsorship brand scams', 'Automated brute-force limits']
      },
      {
        title: 'Module 2: 2FA Hijack & Email Takeover',
        description: 'How attackers lock victims out by altering contact email and phone.',
        topics: ['Email inbox forwarding rules', 'OAuth API key leaks in tools', 'Session replay attacks']
      },
      {
        title: 'Module 3: Official Account Recovery',
        description: 'The exact roadmap to recovering lost, hacked, or disabled Instagram accounts.',
        topics: ['Video selfie verification mastery', 'Escalation to Meta Concierge Support', 'Disabling rogue linked accounts']
      }
    ],
    includedHighlights: [
      'IG Account Recovery Appeal Templates',
      'Login Alert Monitoring Scripts',
      'Personal 1-on-1 Guidance'
    ],
    sampleCommands: [
      'python3 ig_login_monitor.py --check-alerts',
      'cat ~/.instagram_backup_codes.gpg',
      'openssl rand -base64 32'
    ],
    whatsappText: 'Salam Whitehatskool! Mujhe How Hackers Hack Instagram course me enroll hona hai. Please details & payment guide send karein.'
  },
  {
    id: 'course-6',
    title: 'How Hackers Hack TikTok (and Privacy Protection)',
    slug: 'tiktok-hack-and-privacy-protection',
    category: 'Social & Identity',
    priceDisplay: 'Rs 899 PKR',
    pricePKR: 899,
    originalPricePKR: 2499,
    image: '/images/cloned/course_img_6.jpg',
    description: 'In this course you will learn all hacking methods to hack someone TikTok Account.',
    urduExplanation: 'TikTok hack karne ke methods, device fingerprinting, session hijacking, aur apni privacy ko 100% protect karne ka tarika.',
    duration: '3.2 Hours',
    lessonsCount: 13,
    attackVectorExplained: 'Web login session hijacking, QR authorization interception, and clipboard data harvesting in in-app browsers.',
    defenseTaught: 'Restricting in-app browser access, clipboard permission revocation, disabling tracking telemetry, and 2-step verification.',
    modules: [
      {
        title: 'Module 1: TikTok Telemetry & Fingerprinting',
        description: 'What data TikTok collects from device hardware and clipboard.',
        topics: ['Hardware ID collection', 'Clipboard reading behavior', 'In-app browser tracking scripts']
      },
      {
        title: 'Module 2: Session Hijacking & QR Baiting',
        description: 'How web sessions are hijacked and creator payouts intercepted.',
        topics: ['QR authorization interception', 'Session token cloning', 'Creator fund withdrawal security']
      },
      {
        title: 'Module 3: Complete Privacy Hardening',
        description: 'Configuring TikTok for maximum personal privacy and zero tracking.',
        topics: ['Disabling contact sync & location tracking', 'External browser enforcement', 'Private browsing containers']
      }
    ],
    includedHighlights: [
      'TikTok Privacy Lockdown Script',
      'Telemetry Disabling Commands',
      'Personal Guidance on WhatsApp'
    ],
    sampleCommands: [
      'adb shell cmd appops set com.zhiliaoapp.musically CLIPBOARD_READ ignore',
      'adb shell pm disable-user com.zhiliaoapp.musically/telemetry',
      'tcpdump -i wlan0 -n "host tiktokv.com"'
    ],
    whatsappText: 'Salam Whitehatskool! Mujhe How Hackers Hack TikTok course me enroll hona hai. Please details & payment guide send karein.'
  },
  {
    id: 'course-7',
    title: 'How Hackers Hack Snapchat (and Secure Settings)',
    slug: 'snapchat-hack-and-secure-settings',
    category: 'Social & Identity',
    priceDisplay: 'Rs 899 PKR',
    pricePKR: 899,
    originalPricePKR: 2499,
    image: '/images/cloned/course_img_7.png',
    description: 'In this course you will learn all hacking methods to hack someone Snapchat Account.',
    urduExplanation: 'Snapchat accounts hack hone ke vulnerabilities, Snap Map leaks, hidden cache extraction, aur secure configuration.',
    duration: '3.4 Hours',
    lessonsCount: 14,
    attackVectorExplained: 'Snap Map precision leaks, physical device forensic extraction of cached unopened snaps, and credential stuffing.',
    defenseTaught: 'Ghost Mode configuration, cache encryption, ephemeral message wiping, and login verification hardening.',
    modules: [
      {
        title: 'Module 1: Snap Map & Location Leak Points',
        description: 'How Snap Map coordinates can be harvested by third parties.',
        topics: ['Snap Map API reverse engineering', 'Ghost Mode limitations', 'Background refresh vulnerabilities']
      },
      {
        title: 'Module 2: Ephemeral Media Forensics',
        description: 'How "disappearing" snaps are recovered from device RAM and cache.',
        topics: ['Android cache analysis', 'Screen recording bypass methods', 'Third-party client trojans']
      },
      {
        title: 'Module 3: Snapchat Lockdown Protocol',
        description: 'Configuring Snapchat for maximum anonymity and anti-stalking.',
        topics: ['Disabling Quick Add discovery', 'Encrypted local cache wiping', 'Session killswitches']
      }
    ],
    includedHighlights: [
      'Snapchat Cache Sanitizer Script',
      'Forensic Defense Command Sheet',
      'Personal 1-on-1 Guidance'
    ],
    sampleCommands: [
      'adb shell rm -rf /data/data/com.snapchat.android/cache/*',
      'adb shell pm revoke com.snapchat.android android.permission.ACCESS_FINE_LOCATION',
      'python3 snap_audit.py --check-sessions'
    ],
    whatsappText: 'Salam Whitehatskool! Mujhe How Hackers Hack Snapchat course me enroll hona hai. Please details & payment guide send karein.'
  },
  {
    id: 'course-8',
    title: 'How Hackers Hack WhatsApp',
    slug: 'whatsapp-hack',
    category: 'Messaging',
    priceDisplay: 'Rs 999 PKR',
    pricePKR: 999,
    originalPricePKR: 2999,
    image: '/images/cloned/course_img_8.jpg',
    description: 'In this Course you will learn All techniques that black hat hackers Use to get someone Account without touching their phone.',
    urduExplanation: 'WhatsApp account hack karne ke saare black hat tareeqe (Linked Devices, QR spoofing, OTP traps) aur bina phone touch kiye monitoring se bachne ka 100% solution.',
    duration: '4.8 Hours',
    lessonsCount: 20,
    attackVectorExplained: 'Attackers deploy fake web portals with hidden WhatsApp Web QR codes (QRLJacking), extract unencrypted local database backups, or spoof registration.',
    defenseTaught: 'End-to-end encrypted backup 64-digit password locks, two-step verification PIN with custom email, active linked-devices monitoring.',
    modules: [
      {
        title: 'Module 1: WhatsApp Security Architecture',
        description: 'Signal Protocol end-to-end encryption fundamentals and session keys.',
        topics: ['Signal Protocol double ratchet', 'Noise framework handshakes', 'Identity key change alerts']
      },
      {
        title: 'Module 2: Real-World Takeover Tactics',
        description: 'How accounts get compromised without access to physical devices.',
        topics: ['QRLJacking (QR Link Hijacking)', 'Voicemail PIN default exploit', 'Google Drive backup extraction (msgstore.db.crypt15)']
      },
      {
        title: 'Module 3: WhatsApp Defense & Anti-Spy Hardening',
        description: 'Turning WhatsApp into an impenetrable vault.',
        topics: ['Enforcing 64-digit encrypted backups', 'Two-step verification defense', 'Audit linked devices and network flows']
      }
    ],
    includedHighlights: [
      'WhatsApp Spy & QRLJacking Detector Tool',
      'Database Crypt15 Decryption & Audit Script',
      'Personal Guidance & Priority Helpline'
    ],
    sampleCommands: [
      'adb shell ls -la /sdcard/WhatsApp/Databases/',
      'python3 decrypt_crypt15.py -k keyfile -d msgstore.db.crypt15',
      'ss -tulpn | grep 5222'
    ],
    whatsappText: 'Salam Whitehatskool! Mujhe How Hackers Hack WhatsApp course me enroll hona hai. Please details & payment guide send karein.'
  },
  {
    id: 'course-9',
    title: 'How Hackers Hack PUBG or Free Fire',
    slug: 'pubg-or-free-fire-hack',
    category: 'Gaming',
    priceDisplay: 'Rs 999 PKR',
    pricePKR: 999,
    originalPricePKR: 2999,
    image: '/images/cloned/course_img_9.jpg',
    description: 'In this Course you will learn how to hack someone Pubg OR Free Fire ID Without knowing them.',
    urduExplanation: 'PUBG ya Free Fire ki ID hack hone ke tareeqay (fake tournament links, free UC/diamonds scams, token theft) aur apni ID hamesha mehfooz rakhne ka tareeqa.',
    duration: '3.6 Hours',
    lessonsCount: 15,
    attackVectorExplained: 'Scammers launch fake "Free Royal Pass" or "Free Diamonds" phishing portals mimicking Krafton/Garena login portals to harvest auth tokens.',
    defenseTaught: 'Multi-platform account binding, unlinking unauthorized third-party apps, checking active session tokens, and official ID recovery escalation.',
    modules: [
      {
        title: 'Module 1: Gaming Account Economy & Threats',
        description: 'Why PUBG and Free Fire accounts are targeted and how black markets operate.',
        topics: ['UID valuation metrics', 'Secondary market credential trading', 'Account unlinking vulnerabilities']
      },
      {
        title: 'Module 2: Phishing & Token Theft Exploits',
        description: 'Deconstructing fake esports registration and diamond generator portals.',
        topics: ['Phishing script cloning (Garena/Krafton)', 'OAuth token extraction via malicious APKs', 'Session replay against game servers']
      },
      {
        title: 'Module 3: Fortress Gaming Defense',
        description: 'How to lock your game ID with triple-layered authentication.',
        topics: ['Secondary password verification', 'Binding multiple independent auth providers', 'Recovering stolen IDs via purchase receipts']
      }
    ],
    includedHighlights: [
      'Gaming Phishing URL Blacklist Database',
      'Token Audit & Revocation Commands',
      'Personal 1-on-1 Guidance for Lost IDs'
    ],
    sampleCommands: [
      'python3 check_phish_game.py --url "http://claim-freefire-gems.xyz"',
      'adb shell pm list packages -3 | grep -E "mod|hack|cheat"',
      'grep -i "access_token" app_data.json'
    ],
    whatsappText: 'Salam Whitehatskool! Mujhe How Hackers Hack PUBG or Free Fire course me enroll hona hai. Please details & payment guide send karein.'
  }
];

export const BUNDLE_DETAILS = {
  badge: 'Limited Offer',
  heading: 'Buy everything in one course at sale only Rs 3999',
  subtitle: 'Get access to the complete Whitehatskool bundle and learn the full security awareness path in one value-packed offer.',
  priceDisplay: 'Rs 3999',
  pricePKR: 3999,
  regularValueText: 'Rs 9500',
  whatsappText: 'Salam Whitehatskool! Mujhe All 9 Courses Bundle (Rs 3999 wala offer) me enroll hona hai. Please payment details send karein.'
};

export const INCLUDED_SECTION = {
  heading: 'Everything You Get Included',
  subtitle: 'All commands, tools, and personal guidance are provided absolutely free with every course.',
  items: [
    'Free Tools & Scripts',
    'All Commands',
    'Personal Guidance'
  ]
};

export const CONTACT_SECTION = {
  heading: 'Get Direct Access with Whitehatskool',
  subtitle: 'Have questions or want to enroll directly? Chat with our team instantly on WhatsApp.',
  buttonText: 'Chat on WhatsApp',
  whatsappUrl: `${WHATSAPP_BASE_URL}?text=Hello%20Whitehat`
};


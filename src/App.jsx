import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Camera,
  Upload,
  CheckCircle2,
  XCircle,
  Lock,
  Unlock,
  Plus,
  Trash2,
  Copy,
  Check,
  Eye,
  Search,
  Tag,
  PieChart,
  LayoutGrid,
  UserPlus,
  FileText,
  Share2,
  X,
  Building2,
  Users,
  Wallet,
  Receipt,
  Globe,
  ShieldCheck,
  Ban,
  RotateCcw,
  Smartphone,
  Download,
  HelpCircle,
  Volume2,
  Square,
  Pencil,
  Fingerprint,
  KeyRound,
} from 'lucide-react';

// ============================================================================
// 1. DUAL GOOGLE DRIVE VAULT CONFIG (ACCOUNT A PRIMARY & ACCOUNT B BACKUP)
// ============================================================================
const DRIVE_VAULTS = {
  primaryWebAppUrl:
    'https://script.google.com/macros/s/AKfycbwR0G1dBdCFBQDGcnnaqv9_-Tps0xPULRjXUOumGfehBwaUb9azOKFKbcZG37u6gaYcXw/exec',
  backupWebAppUrl:
    'https://script.google.com/macros/s/AKfycbwfvmAfdgXaaiaSvqUa4FnHcTpUK3_S58IEY6SM59PhSrHNwf22e7J-g8qQJ4Nmw_tw/exec',
};

const PAYMENT_MODES = ['UPI', 'Bank Transfer', 'Cash', 'Card', 'Cheque'];

const INITIAL_CATEGORIES = ['Materials', 'Plumbing', 'Electrical', 'Labor', 'Paint', 'Transport'];

const INITIAL_BANKS = [];

const INITIAL_PARTNERS = [];

const INITIAL_EMPLOYEES = [];

const INITIAL_VENDORS = [];

const INITIAL_INVESTMENTS = [];

const INITIAL_BILLS = [];

// ============================================================================
// 2. TRANSLATIONS (ENGLISH, HINDI, PUNJABI)
// ============================================================================
const UI_TEXT = {
  en: {
    appTitle: 'Crown Club Billing',
    appSubtitle: 'Dual Google Drive Connected',
    ownerRole: 'Owner (Admin)',
    vendorPortal: 'Vendor Portal',
    partnerPortal: 'Partner Portal',
    employeePortal: 'Employee Portal',
    homeTab: 'Dashboard & Bills',
    banksTab: 'Bank Accounts',
    partnersTab: 'Partner Access',
    employeesTab: 'Employees',
    vendorsTab: 'Vendors & Links',
    addNewBillBtn: 'Add New Bill',
    addMoneyBtn: 'Add Money Put In',
    addBankBtn: 'Add Bank Account',
    addPartnerBtn: 'Add New Partner',
    addEmployeeBtn: 'Add New Employee',
    addVendorBtn: 'Add Permanent Vendor',
    addCategoryBtn: 'Add Category',
    totalMoneyIn: 'Total Money Put In',
    totalSpent: 'Total Approved Spent',
    moneyLeft: 'Money Left',
    pendingBills: 'Pending Approval',
    takePhotoBtn: 'Take Photo (Camera)',
    uploadFileBtn: 'Gallery / PDF',
    approved: 'Approved',
    pending: 'Pending',
    rejected: 'Rejected',
    paid: 'Paid',
    unpaid: 'Unpaid',
    sharedCategories: 'Shared Work Categories',
    categoryPlaceholder: 'e.g. Plumbing, Paint',
    hideCharts: 'Hide Charts',
    showCharts: 'Show Charts',
    spendingByCategory: 'Approved Spending by Category',
    bankBalances: 'Bank Balances',
    searchPlaceholder: 'Search vendor, bill #, person...',
    allStatus: 'All Status',
    allCategories: 'All Categories',
    billLabel: 'Bill',
    receiptLabel: 'Receipt',
    none: 'None',
    manage: 'Manage',
    byLabel: 'By',
    bankAccountsTitle: 'Bank Accounts',
    partnersTitle: 'Partners & Device-Locked Links',
    employeesTitle: 'Employees & Device-Locked Links',
    vendorsTitle: 'Permanent Vendors & Device-Locked Links',
    viewInvestments: 'View Investments',
    viewExpenses: 'View Expenses',
    copyPartnerLink: 'Copy Partner Link',
    copyEmployeeLink: 'Copy Employee Link',
    copyVendorLink: 'Copy Vendor Link',
    copiedLink: 'Copied Link',
    resetDeviceLock: 'Reset Device Lock',
    deactivateLink: 'Deactivate Link',
    reactivateLink: 'Reactivate Link',
    linkDeactivated: 'Link Deactivated',
    partnerView: 'Partner View',
    lockedByOwner: 'Locked by Owner',
    vendorBillPortal: 'Vendor Bill Upload Portal',
    selectVendorOpt: 'Select Registered Vendor (Optional)',
    shopNamePlaceholder: 'Shop / Company Name',
    invoicePlaceholder: 'Invoice #',
    otherCategoryOpt: 'Other (Write your own)',
    writeCategoryPlaceholder: 'Write your work category',
    totalAmountPlaceholder: 'Total Amount (₹)',
    attached: 'Attached',
    submitBillBtn: 'Submit Bill to Owner',
    syncingDrive: 'Syncing to Drive A & B...',
    checkBillStatus: 'Check Bill Status',
    enterInvoicePlaceholder: 'Enter Invoice # (e.g. INV-2026-104)',
    vendorNamePlaceholder: 'Vendor / Shop Name',
    billOptionalPlaceholder: 'Bill # (Optional)',
    saveApprovedBill: 'Save Approved Bill',
    saveBill: 'Save Bill',
    save: 'Save',
    bankNamePlaceholder: 'Bank Name',
    nicknamePlaceholder: 'Nickname',
    last4Placeholder: 'Last 4 Digits',
    balancePlaceholder: 'Balance (₹)',
    saveBank: 'Save Bank',
    addPartnerTitle: 'Add Partner',
    savePartner: 'Save Partner',
    addEmployeeTitle: 'Add Employee',
    rolePlaceholder: 'Role',
    saveEmployee: 'Save Employee',
    addVendorTitle: 'Add Vendor',
    phonePlaceholder: 'Phone',
    saveVendor: 'Save Vendor',
    approve: 'Approve',
    reject: 'Reject',
    utrPlaceholder: 'UTR / Transaction Ref #',
    snapReceipt: 'Snap Receipt',
    markPaidBtn: 'Mark as Paid & Save Receipt',
    syncingReceipt: 'Syncing receipt...',
    history: 'History',
    confirmDelete: 'Confirm Delete',
    removeConfirm: 'Remove',
    cancel: 'Cancel',
    delete: 'Delete',
    accessBlockedTitle: 'Access Blocked — Forwarded Link',
    accessBlockedMsg: 'This link is locked to another mobile device.',
    deactivatedTitle: 'Link Deactivated by Owner',
    deactivatedMsg: 'This portal link has been disabled by the Admin. Please contact the Owner for a new link.',
    syncSuccess: 'Synced to Drive A & B!',
    noBillsFound: 'No bills match your search.',
    shareLinkTitle: 'Shareable Portal Link',
    shareLinkHint: 'Tap Copy Link below, or press and hold the link box to copy it manually.',
    shareBtn: 'Share Link',
    noPartnersYet: 'No partners added yet. Add a partner from the Owner (Admin) tab to generate their portal link.',
    noEmployeesYet: 'No employees added yet. Add an employee from the Owner (Admin) tab to generate their portal link.',
    lockedPortalBadge: 'Locked Portal',
    installTipTitle: 'Save as an App Icon on Your Phone',
    installTipSubtitle: 'Open this portal with one tap right from your home screen.',
    installBtn: 'Install App (One Tap)',
    installAndroid: 'Android (Chrome): Tap the ⋮ menu (top right) → "Install and create shortcut" or "Add to Home screen".',
    installIos: 'iPhone (Safari): Tap the Share icon (bottom) → "Add to Home Screen".',
    installGotIt: "Got it, don't show again",
    helpTitle: 'Quick Guide',
    helpClose: 'Got It',
    listenGuide: 'Listen (Voice)',
    stopVoice: 'Stop',
    helpAdminSteps: [
      'Tap "Add New Bill" or "Add Money Put In" to record expenses and funds.',
      'Open "Manage" on any bill to Approve/Reject it, enter the UTR #, and snap the payment receipt.',
      'Go to Partner Access, Employees, or Vendors & Links to copy device-locked links for WhatsApp.',
      'Use "Deactivate Link" or "Reset Device Lock" anytime to control phone access in real time.',
    ],
    helpPartnerSteps: [
      'Tap "Add New Bill" to submit a bill with a camera photo or PDF.',
      'Submitted bills stay Pending until the Owner approves them.',
      'Total Money Put In and Total Approved Spent appear only if unlocked by the Owner.',
      'Your portal link is locked to this phone and cannot be forwarded to another device.',
    ],
    helpEmployeeSteps: [
      'Tap "Add New Bill" to upload a bill photo or PDF from the site.',
      'Enter the Vendor/Shop name, category, and total amount before saving.',
      'Every bill goes directly to the Owner for approval and saves to Google Drive.',
      'Your portal link is locked to this phone and cannot be forwarded to another device.',
    ],
    helpVendorSteps: [
      'Select your registered name (or type your shop/company name) and enter the Invoice #.',
      'Attach your bill using "Take Photo (Camera)" or "Gallery / PDF", then tap "Submit Bill to Owner".',
      'Use "Check Bill Status" with your Invoice # anytime to see if it is Approved and Paid.',
      'Your portal link is locked to this phone and cannot be forwarded to another device.',
    ],
  },
  hi: {
    appTitle: 'Crown Club Billing (क्राउन क्लब बिलिंग)',
    appSubtitle: 'डुअल गूगल ड्राइव कनेक्टेड',
    ownerRole: 'मालिक (एडमिन)',
    vendorPortal: 'वेंडर पोर्टल',
    partnerPortal: 'पार्टनर पोर्टल',
    employeePortal: 'कर्मचारी पोर्टल',
    homeTab: 'डैशबोर्ड और बिल',
    banksTab: 'बैंक खाते',
    partnersTab: 'पार्टनर अधिकार',
    employeesTab: 'कर्मचारी',
    vendorsTab: 'वेंडर और लिंक',
    addNewBillBtn: 'नया बिल जोड़ें',
    addMoneyBtn: 'नया पैसा जोड़ें',
    addBankBtn: 'बैंक खाता जोड़ें',
    addPartnerBtn: 'नया पार्टनर जोड़ें',
    addEmployeeBtn: 'नया कर्मचारी जोड़ें',
    addVendorBtn: 'पक्का वेंडर जोड़ें',
    addCategoryBtn: 'कैटेगरी जोड़ें',
    totalMoneyIn: 'कुल लगाया गया पैसा',
    totalSpent: 'कुल मंजूर खर्च',
    moneyLeft: 'बचा हुआ पैसा',
    pendingBills: 'मंजूरी के लिए बिल',
    takePhotoBtn: 'कैमरे से फोटो लें',
    uploadFileBtn: 'गैलरी / PDF',
    approved: 'मंजूर',
    pending: 'बाकी',
    rejected: 'रद्द',
    paid: 'भुगतान हुआ',
    unpaid: 'भुगतान बाकी',
    sharedCategories: 'साझा कार्य कैटेगरी',
    categoryPlaceholder: 'जैसे: प्लंबिंग, पेंट',
    hideCharts: 'चार्ट छुपाएं',
    showCharts: 'चार्ट दिखाएं',
    spendingByCategory: 'कैटेगरी के अनुसार मंजूर खर्च',
    bankBalances: 'बैंक बैलेंस',
    searchPlaceholder: 'वेंडर, बिल #, व्यक्ति खोजें...',
    allStatus: 'सभी स्थिति',
    allCategories: 'सभी कैटेगरी',
    billLabel: 'बिल',
    receiptLabel: 'रसीद',
    none: 'नहीं',
    manage: 'प्रबंधित करें',
    byLabel: 'द्वारा',
    bankAccountsTitle: 'बैंक खाते',
    partnersTitle: 'पार्टनर और डिवाइस-लॉक लिंक',
    employeesTitle: 'कर्मचारी और डिवाइस-लॉक लिंक',
    vendorsTitle: 'पक्के वेंडर और डिवाइस-लॉक लिंक',
    viewInvestments: 'निवेश देखें',
    viewExpenses: 'खर्च देखें',
    copyPartnerLink: 'पार्टनर लिंक कॉपी करें',
    copyEmployeeLink: 'कर्मचारी लिंक कॉपी करें',
    copyVendorLink: 'वेंडर लिंक कॉपी करें',
    copiedLink: 'लिंक कॉपी हुआ',
    resetDeviceLock: 'डिवाइस लॉक रीसेट करें',
    deactivateLink: 'लिंक बंद करें',
    reactivateLink: 'लिंक चालू करें',
    linkDeactivated: 'लिंक बंद है',
    partnerView: 'पार्टनर व्यू',
    lockedByOwner: 'मालिक द्वारा लॉक',
    vendorBillPortal: 'वेंडर बिल अपलोड पोर्टल',
    selectVendorOpt: 'पंजीकृत वेंडर चुनें (वैकल्पिक)',
    shopNamePlaceholder: 'दुकान / कंपनी का नाम',
    invoicePlaceholder: 'इनवॉइस #',
    otherCategoryOpt: 'अन्य (खुद लिखें)',
    writeCategoryPlaceholder: 'अपनी काम की कैटेगरी लिखें',
    totalAmountPlaceholder: 'कुल राशि (₹)',
    attached: 'संलग्न',
    submitBillBtn: 'मालिक को बिल भेजें',
    syncingDrive: 'Drive A और B में सेव हो रहा है...',
    checkBillStatus: 'बिल की स्थिति देखें',
    enterInvoicePlaceholder: 'इनवॉइस # डालें (जैसे INV-2026-104)',
    vendorNamePlaceholder: 'वेंडर / दुकान का नाम',
    billOptionalPlaceholder: 'बिल # (वैकल्पिक)',
    saveApprovedBill: 'मंजूर बिल सेव करें',
    saveBill: 'बिल सेव करें',
    save: 'सेव करें',
    bankNamePlaceholder: 'बैंक का नाम',
    nicknamePlaceholder: 'उपनाम (Nickname)',
    last4Placeholder: 'आखिरी 4 अंक',
    balancePlaceholder: 'बैलेंस (₹)',
    saveBank: 'बैंक सेव करें',
    addPartnerTitle: 'पार्टनर जोड़ें',
    savePartner: 'पार्टनर सेव करें',
    addEmployeeTitle: 'कर्मचारी जोड़ें',
    rolePlaceholder: 'भूमिका (Role)',
    saveEmployee: 'कर्मचारी सेव करें',
    addVendorTitle: 'वेंडर जोड़ें',
    phonePlaceholder: 'फोन नंबर',
    saveVendor: 'वेंडर सेव करें',
    approve: 'मंजूर करें',
    reject: 'रद्द करें',
    utrPlaceholder: 'UTR / ट्रांजैक्शन रेफरेंस #',
    snapReceipt: 'रसीद की फोटो लें',
    markPaidBtn: 'भुगतान हुआ चिह्नित करें और रसीद सेव करें',
    syncingReceipt: 'रसीद सेव हो रही है...',
    history: 'इतिहास',
    confirmDelete: 'हटाने की पुष्टि करें',
    removeConfirm: 'हटाएं',
    cancel: 'रद्द करें',
    delete: 'हटाएं',
    accessBlockedTitle: 'एक्सेस ब्लॉक — फॉरवर्ड किया गया लिंक',
    accessBlockedMsg: 'यह लिंक किसी दूसरे मोबाइल डिवाइस पर लॉक है।',
    deactivatedTitle: 'मालिक द्वारा लिंक बंद किया गया',
    deactivatedMsg: 'यह पोर्टल लिंक एडमिन द्वारा बंद कर दिया गया है। कृपया मालिक से संपर्क करें।',
    syncSuccess: 'Drive A और B में सेव हुआ!',
    noBillsFound: 'कोई बिल नहीं मिला।',
    shareLinkTitle: 'शेयर करने योग्य पोर्टल लिंक',
    shareLinkHint: 'नीचे कॉपी लिंक पर टैप करें, या बॉक्स पर दबाकर रखें और खुद कॉपी करें।',
    shareBtn: 'लिंक शेयर करें',
    noPartnersYet: 'अभी कोई पार्टनर नहीं जोड़ा गया है। लिंक बनाने के लिए एडमिन टैब से पार्टनर जोड़ें।',
    noEmployeesYet: 'अभी कोई कर्मचारी नहीं जोड़ा गया है। लिंक बनाने के लिए एडमिन टैब से कर्मचारी जोड़ें।',
    lockedPortalBadge: 'लॉक पोर्टल',
    installTipTitle: 'अपने फोन पर ऐप आइकन के रूप में सेव करें',
    installTipSubtitle: 'होम स्क्रीन से एक टैप में इस पोर्टल को खोलें।',
    installBtn: 'ऐप इंस्टॉल करें (एक टैप)',
    installAndroid: 'Android (Chrome): ऊपर दाईं ओर ⋮ मेनू दबाएं → "Install and create shortcut" या "Add to Home screen"।',
    installIos: 'iPhone (Safari): नीचे Share आइकन दबाएं → "Add to Home Screen"।',
    installGotIt: 'समझ गया, दोबारा न दिखाएं',
    helpTitle: 'त्वरित गाइड (Help)',
    helpClose: 'समझ गया',
    listenGuide: 'सुनें (आवाज़)',
    stopVoice: 'रोकें',
    helpAdminSteps: [
      'खर्च और फंड दर्ज करने के लिए "नया बिल जोड़ें" या "नया पैसा जोड़ें" पर टैप करें।',
      'किसी भी बिल को मंजूर/रद्द करने, UTR # डालने और रसीद की फोटो लगाने के लिए "प्रबंधित करें" खोलें।',
      'व्हाट्सएप पर डिवाइस-लॉक लिंक भेजने के लिए पार्टनर, कर्मचारी या वेंडर टैब में जाएं।',
      'किसी भी समय फोन एक्सेस कंट्रोल करने के लिए "लिंक बंद करें" या "डिवाइस लॉक रीसेट करें" का उपयोग करें।',
    ],
    helpPartnerSteps: [
      'कैमरे की फोटो या PDF के साथ बिल भेजने के लिए "नया बिल जोड़ें" पर टैप करें।',
      'मालिक की मंजूरी मिलने तक बिल "बाकी (Pending)" स्थिति में रहता है।',
      'कुल पैसा और कुल खर्च केवल तभी दिखते हैं जब मालिक उन्हें अनलॉक करते हैं।',
      'आपका पोर्टल लिंक इस फोन पर लॉक है और किसी दूसरे फोन पर नहीं चलेगा।',
    ],
    helpEmployeeSteps: [
      'साइट से बिल की फोटो या PDF अपलोड करने के लिए "नया बिल जोड़ें" पर टैप करें।',
      'सेव करने से पहले दुकान का नाम, कैटेगरी और कुल राशि दर्ज करें।',
      'हर बिल मंजूरी के लिए सीधे मालिक के पास जाता है और गूगल ड्राइव में सेव होता है।',
      'आपका पोर्टल लिंक इस फोन पर लॉक है और किसी दूसरे फोन पर नहीं चलेगा।',
    ],
    helpVendorSteps: [
      'अपना पंजीकृत नाम चुनें (या दुकान का नाम लिखें) और इनवॉइस # डालें।',
      '"कैमरे से फोटो लें" या "गैलरी / PDF" से बिल जोड़कर "मालिक को बिल भेजें" पर टैप करें।',
      'बिल मंजूर हुआ या भुगतान हुआ, यह देखने के लिए "बिल की स्थिति देखें" में इनवॉइस # डालें।',
      'आपका पोर्टल लिंक इस फोन पर लॉक है और किसी दूसरे फोन पर नहीं चलेगा।',
    ],
  },
  pa: {
    appTitle: 'Crown Club Billing (ਕਰਾਊਨ ਕਲੱਬ ਬਿਲਿੰਗ)',
    appSubtitle: 'ਡਿਊਲ ਗੂਗਲ ਡਰਾਈਵ ਕਨੈਕਟਡ',
    ownerRole: 'ਮਾਲਕ (ਐਡਮਿਨ)',
    vendorPortal: 'ਵੇਂਡਰ ਪੋਰਟਲ',
    partnerPortal: 'ਪਾਰਟਨਰ ਪੋਰਟਲ',
    employeePortal: 'ਕਰਮਚਾਰੀ ਪੋਰਟਲ',
    homeTab: 'ਡੈਸ਼ਬੋਰਡ ਅਤੇ ਬਿੱਲ',
    banksTab: 'ਬੈਂਕ ਖਾਤੇ',
    partnersTab: 'ਪਾਰਟਨਰ ਅਧਿਕਾਰ',
    employeesTab: 'ਕਰਮਚਾਰੀ',
    vendorsTab: 'ਵੇਂਡਰ ਅਤੇ ਲਿੰਕ',
    addNewBillBtn: 'ਨਵਾਂ ਬਿੱਲ ਜੋੜੋ',
    addMoneyBtn: 'ਨਵਾਂ ਪੈਸਾ ਜੋੜੋ',
    addBankBtn: 'ਬੈਂਕ ਖਾਤਾ ਜੋੜੋ',
    addPartnerBtn: 'ਨਵਾਂ ਪਾਰਟਨਰ ਜੋੜੋ',
    addEmployeeBtn: 'ਨਵਾਂ ਕਰਮਚਾਰੀ ਜੋੜੋ',
    addVendorBtn: 'ਪੱਕਾ ਵੇਂਡਰ ਜੋੜੋ',
    addCategoryBtn: 'ਕੈਟਾਗਰੀ ਜੋੜੋ',
    totalMoneyIn: 'ਕੁੱਲ ਲਗਾਇਆ ਪੈਸਾ',
    totalSpent: 'ਕੁੱਲ ਮਨਜ਼ੂਰ ਖਰਚ',
    moneyLeft: 'ਬਚਿਆ ਪੈਸਾ',
    pendingBills: 'ਮਨਜ਼ੂਰੀ ਲਈ ਬਿੱਲ',
    takePhotoBtn: 'ਕੈਮਰੇ ਨਾਲ ਫੋਟੋ ਲਓ',
    uploadFileBtn: 'ਗੈਲਰੀ / PDF',
    approved: 'ਮਨਜ਼ੂਰ',
    pending: 'ਬਾਕੀ',
    rejected: 'ਰੱਦ',
    paid: 'ਭੁਗਤਾਨ ਹੋਇਆ',
    unpaid: 'ਭੁਗਤਾਨ ਬਾਕੀ',
    sharedCategories: 'ਸਾਂਝੀਆਂ ਕੰਮ ਕੈਟਾਗਰੀਆਂ',
    categoryPlaceholder: 'ਜਿਵੇਂ: ਪਲੰਬਿੰਗ, ਪੇਂਟ',
    hideCharts: 'ਚਾਰਟ ਲੁਕਾਓ',
    showCharts: 'ਚਾਰਟ ਦਿਖਾਓ',
    spendingByCategory: 'ਕੈਟਾਗਰੀ ਮੁਤਾਬਕ ਮਨਜ਼ੂਰ ਖਰਚ',
    bankBalances: 'ਬੈਂਕ ਬੈਲੇਂਸ',
    searchPlaceholder: 'ਵੇਂਡਰ, ਬਿੱਲ #, ਵਿਅਕਤੀ ਲੱਭੋ...',
    allStatus: 'ਸਾਰੀ ਸਥਿਤੀ',
    allCategories: 'ਸਾਰੀਆਂ ਕੈਟਾਗਰੀਆਂ',
    billLabel: 'ਬਿੱਲ',
    receiptLabel: 'ਰਸੀਦ',
    none: 'ਕੋਈ ਨਹੀਂ',
    manage: 'ਪ੍ਰਬੰਧਨ ਕਰੋ',
    byLabel: 'ਵੱਲੋਂ',
    bankAccountsTitle: 'ਬੈਂਕ ਖਾਤੇ',
    partnersTitle: 'ਪਾਰਟਨਰ ਅਤੇ ਡਿਵਾਈਸ-ਲਾਕ ਲਿੰਕ',
    employeesTitle: 'ਕਰਮਚਾਰੀ ਅਤੇ ਡਿਵਾਈਸ-ਲਾਕ ਲਿੰਕ',
    vendorsTitle: 'ਪੱਕੇ ਵੇਂਡਰ ਅਤੇ ਡਿਵਾਈਸ-ਲਾਕ ਲਿੰਕ',
    viewInvestments: 'ਨਿਵੇਸ਼ ਦੇਖੋ',
    viewExpenses: 'ਖਰਚ ਦੇਖੋ',
    copyPartnerLink: 'ਪਾਰਟਨਰ ਲਿੰਕ ਕਾਪੀ ਕਰੋ',
    copyEmployeeLink: 'ਕਰਮਚਾਰੀ ਲਿੰਕ ਕਾਪੀ ਕਰੋ',
    copyVendorLink: 'ਵੇਂਡਰ ਲਿੰਕ ਕਾਪੀ ਕਰੋ',
    copiedLink: 'ਲਿੰਕ ਕਾਪੀ ਹੋਇਆ',
    resetDeviceLock: 'ਡਿਵਾਈਸ ਲਾਕ ਰੀਸੈਟ ਕਰੋ',
    deactivateLink: 'ਲਿੰਕ ਬੰਦ ਕਰੋ',
    reactivateLink: 'ਲਿੰਕ ਚਾਲੂ ਕਰੋ',
    linkDeactivated: 'ਲਿੰਕ ਬੰਦ ਹੈ',
    partnerView: 'ਪਾਰਟਨਰ ਵਿਊ',
    lockedByOwner: 'ਮਾਲਕ ਵੱਲੋਂ ਲਾਕ',
    vendorBillPortal: 'ਵੇਂਡਰ ਬਿੱਲ ਅਪਲੋਡ ਪੋਰਟਲ',
    selectVendorOpt: 'ਰਜਿਸਟਰਡ ਵੇਂਡਰ ਚੁਣੋ (ਵਿਕਲਪਿਕ)',
    shopNamePlaceholder: 'ਦੁਕਾਨ / ਕੰਪਨੀ ਦਾ ਨਾਮ',
    invoicePlaceholder: 'ਇਨਵੌਇਸ #',
    otherCategoryOpt: 'ਹੋਰ (ਖੁਦ ਲਿਖੋ)',
    writeCategoryPlaceholder: 'ਆਪਣੀ ਕੰਮ ਦੀ ਕੈਟਾਗਰੀ ਲਿਖੋ',
    totalAmountPlaceholder: 'ਕੁੱਲ ਰਕਮ (₹)',
    attached: 'ਨੱਥੀ ਕੀਤਾ',
    submitBillBtn: 'ਮਾਲਕ ਨੂੰ ਬਿੱਲ ਭੇਜੋ',
    syncingDrive: 'Drive A ਅਤੇ B ਵਿੱਚ ਸੇਵ ਹੋ ਰਿਹਾ ਹੈ...',
    checkBillStatus: 'ਬਿੱਲ ਦੀ ਸਥਿਤੀ ਦੇਖੋ',
    enterInvoicePlaceholder: 'ਇਨਵੌਇਸ # ਪਾਓ (ਜਿਵੇਂ INV-2026-104)',
    vendorNamePlaceholder: 'ਵੇਂਡਰ / ਦੁਕਾਨ ਦਾ ਨਾਮ',
    billOptionalPlaceholder: 'ਬਿੱਲ # (ਵਿਕਲਪਿਕ)',
    saveApprovedBill: 'ਮਨਜ਼ੂਰ ਬਿੱਲ ਸੇਵ ਕਰੋ',
    saveBill: 'ਬਿੱਲ ਸੇਵ ਕਰੋ',
    save: 'ਸੇਵ ਕਰੋ',
    bankNamePlaceholder: 'ਬੈਂਕ ਦਾ ਨਾਮ',
    nicknamePlaceholder: 'ਉਪਨਾਮ (Nickname)',
    last4Placeholder: 'ਆਖਰੀ 4 ਅੰਕ',
    balancePlaceholder: 'ਬੈਲੇਂਸ (₹)',
    saveBank: 'ਬੈਂਕ ਸੇਵ ਕਰੋ',
    addPartnerTitle: 'ਪਾਰਟਨਰ ਜੋੜੋ',
    savePartner: 'ਪਾਰਟਨਰ ਸੇਵ ਕਰੋ',
    addEmployeeTitle: 'ਕਰਮਚਾਰੀ ਜੋੜੋ',
    rolePlaceholder: 'ਭੂਮਿਕਾ (Role)',
    saveEmployee: 'ਕਰਮਚਾਰੀ ਸੇਵ ਕਰੋ',
    addVendorTitle: 'ਵੇਂਡਰ ਜੋੜੋ',
    phonePlaceholder: 'ਫੋਨ ਨੰਬਰ',
    saveVendor: 'ਵੇਂਡਰ ਸੇਵ ਕਰੋ',
    approve: 'ਮਨਜ਼ੂਰ ਕਰੋ',
    reject: 'ਰੱਦ ਕਰੋ',
    utrPlaceholder: 'UTR / ਟ੍ਰਾਂਜੈਕਸ਼ਨ ਰੈਫਰੈਂਸ #',
    snapReceipt: 'ਰਸੀਦ ਦੀ ਫੋਟੋ ਲਓ',
    markPaidBtn: 'ਭੁਗਤਾਨ ਹੋਇਆ ਮਾਰਕ ਕਰੋ ਅਤੇ ਰਸੀਦ ਸੇਵ ਕਰੋ',
    syncingReceipt: 'ਰਸੀਦ ਸੇਵ ਹੋ ਰਹੀ ਹੈ...',
    history: 'ਇਤਿਹਾਸ',
    confirmDelete: 'ਹਟਾਉਣ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
    removeConfirm: 'ਹਟਾਓ',
    cancel: 'ਰੱਦ ਕਰੋ',
    delete: 'ਹਟਾਓ',
    accessBlockedTitle: 'ਐਕਸੈਸ ਬਲਾਕ — ਫਾਰਵਰਡ ਕੀਤਾ ਲਿੰਕ',
    accessBlockedMsg: 'ਇਹ ਲਿੰਕ ਕਿਸੇ ਹੋਰ ਮੋਬਾਈਲ ਡਿਵਾਈਸ ਤੇ ਲਾਕ ਹੈ।',
    deactivatedTitle: 'ਮਾਲਕ ਵੱਲੋਂ ਲਿੰਕ ਬੰਦ ਕੀਤਾ ਗਿਆ',
    deactivatedMsg: 'ਇਹ ਪੋਰਟਲ ਲਿੰਕ ਐਡਮਿਨ ਵੱਲੋਂ ਬੰਦ ਕਰ ਦਿੱਤਾ ਗਿਆ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਮਾਲਕ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।',
    syncSuccess: 'Drive A ਅਤੇ B ਵਿੱਚ ਸੇਵ ਹੋਇਆ!',
    noBillsFound: 'ਕੋਈ ਬਿੱਲ ਨਹੀਂ ਮਿਲਿਆ।',
    shareLinkTitle: 'ਸ਼ੇਅਰ ਕਰਨ ਯੋਗ ਪੋਰਟਲ ਲਿੰਕ',
    shareLinkHint: 'ਹੇਠਾਂ ਕਾਪੀ ਲਿੰਕ ਤੇ ਟੈਪ ਕਰੋ, ਜਾਂ ਬਾਕਸ ਤੇ ਦਬਾ ਕੇ ਖੁਦ ਕਾਪੀ ਕਰੋ।',
    shareBtn: 'ਲਿੰਕ ਸ਼ੇਅਰ ਕਰੋ',
    noPartnersYet: 'ਹਾਲੇ ਕੋਈ ਪਾਰਟਨਰ ਨਹੀਂ ਜੋੜਿਆ ਗਿਆ। ਲਿੰਕ ਬਣਾਉਣ ਲਈ ਐਡਮਿਨ ਟੈਬ ਤੋਂ ਪਾਰਟਨਰ ਜੋੜੋ।',
    noEmployeesYet: 'ਹਾਲੇ ਕੋਈ ਕਰਮਚਾਰੀ ਨਹੀਂ ਜੋੜਿਆ ਗਿਆ। ਲਿੰਕ ਬਣਾਉਣ ਲਈ ਐਡਮਿਨ ਟੈਬ ਤੋਂ ਕਰਮਚਾਰੀ ਜੋੜੋ।',
    lockedPortalBadge: 'ਲਾਕ ਪੋਰਟਲ',
    installTipTitle: 'ਆਪਣੇ ਫੋਨ ਤੇ ਐਪ ਆਈਕਨ ਵਜੋਂ ਸੇਵ ਕਰੋ',
    installTipSubtitle: 'ਹੋਮ ਸਕਰੀਨ ਤੋਂ ਇੱਕ ਟੈਪ ਨਾਲ ਇਸ ਪੋਰਟਲ ਨੂੰ ਖੋਲ੍ਹੋ।',
    installBtn: 'ਐਪ ਇੰਸਟਾਲ ਕਰੋ (ਇੱਕ ਟੈਪ)',
    installAndroid: 'Android (Chrome): ਉੱਪਰ ਸੱਜੇ ਪਾਸੇ ⋮ ਮੀਨੂ ਦਬਾਓ → "Install and create shortcut" ਜਾਂ "Add to Home screen"।',
    installIos: 'iPhone (Safari): ਹੇਠਾਂ Share ਆइकਨ ਦਬਾਓ → "Add to Home Screen"।',
    installGotIt: 'ਸਮਝ ਗਿਆ, ਦੁਬਾਰਾ ਨਾ ਦਿਖਾਓ',
    helpTitle: 'ਤੁਰੰਤ ਗਾਈਡ (Help)',
    helpClose: 'ਸਮਝ ਗਿਆ',
    listenGuide: 'ਸੁਣੋ (ਆਵਾਜ਼)',
    stopVoice: 'ਰੋਕੋ',
    helpAdminSteps: [
      'ਖਰਚ ਅਤੇ ਫੰਡ ਦਰਜ ਕਰਨ ਲਈ "ਨਵਾਂ ਬਿੱਲ ਜੋੜੋ" ਜਾਂ "ਨਵਾਂ ਪੈਸਾ ਜੋੜੋ" ਤੇ ਟੈਪ ਕਰੋ।',
      'ਕਿਸੇ ਵੀ ਬਿੱਲ ਨੂੰ ਮਨਜ਼ੂਰ/ਰੱਦ ਕਰਨ, UTR # ਪਾਉਣ ਅਤੇ ਰਸੀਦ ਦੀ ਫੋਟੋ ਲਗਾਉਣ ਲਈ "ਪ੍ਰਬੰਧਨ ਕਰੋ" ਖੋਲ੍ਹੋ।',
      'ਵਟਸਐਪ ਤੇ ਡਿਵਾਈਸ-ਲਾਕ ਲਿੰਕ ਭੇਜਣ ਲਈ ਪਾਰਟਨਰ, ਕਰਮਚਾਰੀ ਜਾਂ ਵੇਂਡਰ ਟੈਬ ਵਿੱਚ ਜਾਓ।',
      'ਕਿਸੇ ਵੀ ਸਮੇਂ ਫੋਨ ਐਕਸੈਸ ਕੰਟਰੋਲ ਕਰਨ ਲਈ "ਲਿੰਕ ਬੰਦ ਕਰੋ" ਜਾਂ "ਡਿਵਾਈਸ ਲਾਕ ਰੀਸੈਟ ਕਰੋ" ਵਰਤੋ।',
    ],
    helpPartnerSteps: [
      'ਕੈਮਰੇ ਦੀ ਫੋਟੋ ਜਾਂ PDF ਨਾਲ ਬਿੱਲ ਭੇਜਣ ਲਈ "ਨਵਾਂ ਬਿੱਲ ਜੋੜੋ" ਤੇ ਟੈਪ ਕਰੋ।',
      'ਮਾਲਕ ਦੀ ਮਨਜ਼ੂਰੀ ਮਿਲਣ ਤੱਕ ਬਿੱਲ "ਬਾਕੀ (Pending)" ਸਥਿਤੀ ਵਿੱਚ ਰਹਿੰਦਾ ਹੈ।',
      'ਕੁੱਲ ਪੈਸਾ ਅਤੇ ਕੁੱਲ ਖਰਚ ਸਿਰਫ਼ ਤਦ ਹੀ ਦਿਖਦੇ ਹਨ ਜਦੋਂ ਮਾਲਕ ਉਨ੍ਹਾਂ ਨੂੰ ਅਨਲਾਕ ਕਰਦੇ ਹਨ।',
      'ਤੁਹਾਡਾ ਪੋਰਟਲ ਲਿੰਕ ਇਸ ਫੋਨ ਤੇ ਲਾਕ ਹੈ ਅਤੇ ਕਿਸੇ ਹੋਰ ਫੋਨ ਤੇ ਨਹੀਂ ਚੱਲੇਗਾ।',
    ],
    helpEmployeeSteps: [
      'ਸਾਈਟ ਤੋਂ ਬਿੱਲ ਦੀ ਫੋਟੋ ਜਾਂ PDF ਅਪਲੋਡ ਕਰਨ ਲਈ "ਨਵਾਂ ਬਿੱਲ ਜੋੜੋ" ਤੇ ਟੈਪ ਕਰੋ।',
      'ਸੇਵ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਦੁਕਾਨ ਦਾ ਨਾਮ, ਕੈਟਾਗਰੀ ਅਤੇ ਕੁੱਲ ਰਕਮ ਦਰਜ ਕਰੋ।',
      'ਹਰ ਬਿੱਲ ਮਨਜ਼ੂਰੀ ਲਈ ਸਿੱਧਾ ਮਾਲਕ ਕੋਲ ਜਾਂਦਾ ਹੈ ਅਤੇ ਗੂਗਲ ਡਰਾਈਵ ਵਿੱਚ ਸੇਵ ਹੁੰਦਾ ਹੈ।',
      'ਤੁਹਾਡਾ ਪੋਰਟਲ ਲਿੰਕ ਇਸ ਫੋਨ ਤੇ ਲਾਕ ਹੈ ਅਤੇ ਕਿਸੇ ਹੋਰ ਫੋਨ ਤੇ ਨਹੀਂ ਚੱਲੇਗਾ।',
    ],
    helpVendorSteps: [
      'ਆਪਣਾ ਰਜਿਸਟਰਡ ਨਾਮ ਚੁਣੋ (ਜਾਂ ਦੁਕਾਨ ਦਾ ਨਾਮ ਲਿਖੋ) ਅਤੇ ਇਨਵੌਇਸ # ਪਾਓ।',
      '"ਕੈਮਰੇ ਨਾਲ ਫੋਟੋ ਲਓ" ਜਾਂ "ਗੈਲਰੀ / PDF" ਨਾਲ ਬਿੱਲ ਜੋੜ ਕੇ "ਮਾਲਕ ਨੂੰ ਬਿੱਲ ਭੇਜੋ" ਤੇ ਟੈਪ ਕਰੋ।',
      'ਬਿੱਲ ਮਨਜ਼ੂਰ ਹੋਇਆ ਜਾਂ ਭੁਗਤਾਨ ਹੋਇਆ, ਇਹ ਦੇਖਣ ਲਈ "ਬਿੱਲ ਦੀ ਸਥਿਤੀ ਦੇਖੋ" ਵਿੱਚ ਇਨਵੌਇਸ # ਪਾਓ।',
      'ਤੁਹਾਡਾ ਪੋਰਟਲ ਲਿੰਕ ਇਸ ਫੋਨ ਤੇ ਲਾਕ ਹੈ ਅਤੇ ਕਿਸੇ ਹੋਰ ਫੋਨ ਤੇ ਨਹੀਂ ਚੱਲੇਗਾ।',
    ],
  },
};

// ============================================================================
// 3. HELPERS
// ============================================================================
function formatINR(num) {
  return '₹' + Number(num || 0).toLocaleString('en-IN');
}

function getOrCreateDeviceId() {
  try {
    let id = localStorage.getItem('ccb_device_id');
    if (!id) {
      id = 'dev_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
      localStorage.setItem('ccb_device_id', id);
    }
    return id;
  } catch {
    return 'dev_session';
  }
}

async function copyTextSafely(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textArea);
    return ok;
  } catch {
    return false;
  }
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function uploadToDualGoogleDrives(file, meta) {
  if (!file) return { ok: false, skipped: true };
  try {
    const base64Data = await fileToBase64(file);
    const payload = {
      roleFolder: meta.roleFolder || 'Admin',
      personName: meta.personName || 'General',
      date: meta.date || new Date().toISOString().slice(0, 10),
      vendorName: meta.vendorName || 'Vendor',
      invoiceNumber: meta.invoiceNumber || 'BILL',
      docType: meta.docType || 'bill',
      fileName: file.name,
      mimeType: file.type || 'image/jpeg',
      base64Data,
    };

    const send = async (url) => {
      if (!url) return { ok: false, skipped: true };
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });
      return res.json();
    };

    const [primary, backup] = await Promise.allSettled([
      send(DRIVE_VAULTS.primaryWebAppUrl),
      send(DRIVE_VAULTS.backupWebAppUrl),
    ]);

    return {
      ok: true,
      primary: primary.status === 'fulfilled' ? primary.value : { ok: false },
      backup: backup.status === 'fulfilled' ? backup.value : { ok: false },
    };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

// ============================================================================
// REAL-TIME LINK CONTROL & FULL CLOUD DATA SYNC (PRIMARY GOOGLE APPS SCRIPT)
// ============================================================================
async function syncLinkStateToCloud(deactivatedLinks, deletedLinks, deviceLocks) {
  const url = DRIVE_VAULTS.primaryWebAppUrl;
  if (!url) return { ok: false };
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'syncLinkState',
        deactivatedLinks,
        deletedLinks,
        deviceLocks,
      }),
    });
    return await res.json();
  } catch {
    return { ok: false };
  }
}

async function checkRemoteLinkStatus(lockKey, deviceId) {
  const url = DRIVE_VAULTS.primaryWebAppUrl;
  if (!url) return null;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'checkLinkStatus',
        lockKey,
        deviceId,
      }),
    });
    return await res.json();
  } catch {
    return null;
  }
}

async function saveAppDataToCloud(payload, ownerPin) {
  const url = DRIVE_VAULTS.primaryWebAppUrl;
  if (!url) return { ok: false };
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'saveAppData',
        ownerPin: String(ownerPin || '').trim(),
        payload,
      }),
    });
    return await res.json();
  } catch {
    return { ok: false };
  }
}

async function loadAppDataFromCloud(ownerPin, token) {
  const url = DRIVE_VAULTS.primaryWebAppUrl;
  if (!url) return null;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'getAppData',
        ownerPin: String(ownerPin || '').trim(),
        token: String(token || '').trim(),
      }),
    });
    return await res.json();
  } catch {
    return null;
  }
}

// ============================================================================
// STEP 2: OWNER 6-DIGIT PIN, BIOMETRICS & SECRET INVITE TOKEN HELPERS
// ============================================================================
async function verifyOwnerPinRemote(pin) {
  const url = DRIVE_VAULTS.primaryWebAppUrl;
  if (!url) return { ok: false, error: 'Missing Apps Script URL' };
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'verifyOwnerPin',
        pin: String(pin || '').trim(),
      }),
    });
    return await res.json();
  } catch {
    return { ok: false, error: 'Network error. Please try again.' };
  }
}

async function setOwnerPinRemote(oldPin, newPin) {
  const url = DRIVE_VAULTS.primaryWebAppUrl;
  if (!url) return { ok: false, error: 'Missing Apps Script URL' };
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'setOwnerPin',
        oldPin: String(oldPin || '').trim(),
        newPin: String(newPin || '').trim(),
      }),
    });
    return await res.json();
  } catch {
    return { ok: false, error: 'Network error. Please try again.' };
  }
}

async function savePortalTokenRemote(ownerPin, token, role, entityId) {
  const url = DRIVE_VAULTS.primaryWebAppUrl;
  if (!url) return { ok: false };
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'savePortalToken',
        ownerPin: String(ownerPin || '').trim(),
        token,
        role,
        entityId,
      }),
    });
    return await res.json();
  } catch {
    return { ok: false };
  }
}

async function verifyPortalTokenRemote(token) {
  const url = DRIVE_VAULTS.primaryWebAppUrl;
  if (!url) return { ok: false };
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'verifyPortalToken',
        token: String(token || '').trim(),
      }),
    });
    return await res.json();
  } catch {
    return { ok: false };
  }
}

function generateSecretToken() {
  const bytes = new Uint8Array(16);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return 'tok_' + Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function isBiometricAvailable() {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.PublicKeyCredential) &&
    Boolean(navigator.credentials)
  );
}

async function registerDeviceBiometric() {
  if (!isBiometricAvailable()) {
    throw new Error('Fingerprint / Face ID is not supported on this browser.');
  }
  const challenge = new Uint8Array(32);
  window.crypto.getRandomValues(challenge);
  const userId = new Uint8Array(16);
  window.crypto.getRandomValues(userId);
  const cred = await navigator.credentials.create({
    publicKey: {
      challenge,
      rp: { name: 'Crown Club Billing' },
      user: {
        id: userId,
        name: 'owner@crownclub',
        displayName: 'Owner (Admin)',
      },
      pubKeyCredParams: [
        { type: 'public-key', alg: -7 },
        { type: 'public-key', alg: -257 },
      ],
      authenticatorSelection: {
        authenticatorAttachment: 'platform',
        userVerification: 'required',
      },
      timeout: 60000,
    },
  });
  if (!cred) throw new Error('Biometric registration cancelled.');
  const rawId = btoa(String.fromCharCode(...new Uint8Array(cred.rawId)));
  localStorage.setItem('ccb_bio_cred_id', rawId);
  return true;
}

async function verifyDeviceBiometric() {
  const saved = localStorage.getItem('ccb_bio_cred_id');
  if (!saved || !isBiometricAvailable()) return false;
  const challenge = new Uint8Array(32);
  window.crypto.getRandomValues(challenge);
  const rawId = Uint8Array.from(atob(saved), (c) => c.charCodeAt(0));
  const assertion = await navigator.credentials.get({
    publicKey: {
      challenge,
      allowCredentials: [{ type: 'public-key', id: rawId }],
      userVerification: 'required',
      timeout: 60000,
    },
  });
  return Boolean(assertion);
}

function StatusPill({ status, t }) {
  const styles = {
    approved: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    pending: 'bg-amber-100 text-amber-800 border-amber-200',
    rejected: 'bg-rose-100 text-rose-800 border-rose-200',
    paid: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    unpaid: 'bg-slate-200 text-slate-700 border-slate-300',
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase border ${styles[status] || styles.pending}`}>
      {t[status] || status}
    </span>
  );
}

// ============================================================================
// 4. MAIN APP COMPONENT
// ============================================================================
export default function App() {
  const [lang, setLang] = useState('en');
  const t = UI_TEXT[lang] || UI_TEXT.en;

  // Core navigation & UI state
  const [activeRole, setActiveRole] = useState('admin');
  const [adminTab, setAdminTab] = useState('home');
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showCharts, setShowCharts] = useState(true);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState(null);

  // Filters & search state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [newCategoryName, setNewCategoryName] = useState('');
  const [selectedVendorName, setSelectedVendorName] = useState(null);

  // Custom employee roles state
  const [employeeRoles, setEmployeeRoles] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('ccb_employee_roles') || 'null');
      return Array.isArray(saved) && saved.length > 0 ? saved : ['Staff', 'Manager', 'Accountant'];
    } catch {
      return ['Staff', 'Manager', 'Accountant'];
    }
  });
  const [newRoleName, setNewRoleName] = useState('');

  // Modals & targets
  const [showAddBillModal, setShowAddBillModal] = useState(false);
  const [showAddMoneyModal, setShowAddMoneyModal] = useState(false);
  const [showAddBankModal, setShowAddBankModal] = useState(false);
  const [showAddPartnerModal, setShowAddPartnerModal] = useState(false);
  const [showAddEmployeeModal, setShowAddEmployeeModal] = useState(false);
  const [showAddVendorModal, setShowAddVendorModal] = useState(false);
  const [inspectBill, setInspectBill] = useState(null);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [shareModal, setShareModal] = useState(null);

  // Core data state (persisted in localStorage & synced to Google Cloud)
  const [categories, setCategories] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('ccb_categories') || 'null');
      return Array.isArray(saved) && saved.length > 0 ? saved : INITIAL_CATEGORIES;
    } catch {
      return INITIAL_CATEGORIES;
    }
  });
  const [banks, setBanks] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('ccb_banks') || 'null');
      return Array.isArray(saved) ? saved : INITIAL_BANKS;
    } catch {
      return INITIAL_BANKS;
    }
  });
  const [partners, setPartners] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('ccb_partners') || 'null');
      return Array.isArray(saved) ? saved : INITIAL_PARTNERS;
    } catch {
      return INITIAL_PARTNERS;
    }
  });
  const [employees, setEmployees] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('ccb_employees') || 'null');
      return Array.isArray(saved) ? saved : INITIAL_EMPLOYEES;
    } catch {
      return INITIAL_EMPLOYEES;
    }
  });
  const [vendors, setVendors] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('ccb_vendors') || 'null');
      return Array.isArray(saved) ? saved : INITIAL_VENDORS;
    } catch {
      return INITIAL_VENDORS;
    }
  });
  const [investments, setInvestments] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('ccb_investments') || 'null');
      return Array.isArray(saved) ? saved : INITIAL_INVESTMENTS;
    } catch {
      return INITIAL_INVESTMENTS;
    }
  });
  const [bills, setBills] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('ccb_bills') || 'null');
      return Array.isArray(saved) ? saved : INITIAL_BILLS;
    } catch {
      return INITIAL_BILLS;
    }
  });

  const cloudLoadedRef = useRef(false);

  // Detect if opened via a secret token link (?token=tok_...) or legacy link (?role=...&id=...)
  const urlTokenParam = useMemo(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('token') || null;
    } catch {
      return null;
    }
  }, []);

  const [resolvedTokenParams, setResolvedTokenParams] = useState(null);
  const [tokenChecking, setTokenChecking] = useState(() => Boolean(urlTokenParam));
  const [invalidTokenError, setInvalidTokenError] = useState(false);

  // Detect if opened via a shared portal link (?role=partner|employee|vendor&id=...)
  const lockedPortalParams = useMemo(() => {
    if (resolvedTokenParams) return resolvedTokenParams;
    try {
      const params = new URLSearchParams(window.location.search);
      const role = params.get('role');
      const id = params.get('id');
      if (role && id && ['partner', 'employee', 'vendor'].includes(role)) {
        return { role, id };
      }
    } catch {
      // ignore
    }
    return null;
  }, [resolvedTokenParams]);

  const isLockedPortalSession = Boolean(lockedPortalParams || urlTokenParam);

  // Owner 6-Digit PIN & Biometric Lock State
  const [ownerUnlocked, setOwnerUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem('ccb_owner_unlocked') === '1';
    } catch {
      return false;
    }
  });
  const [sessionOwnerPin, setSessionOwnerPin] = useState(() => {
    try {
      return sessionStorage.getItem('ccb_owner_pin') || '';
    } catch {
      return '';
    }
  });

  // Load saved app data from Google Cloud on startup
  useEffect(() => {
    let cancelled = false;
    loadAppDataFromCloud(sessionOwnerPin, urlTokenParam).then((res) => {
      if (cancelled) return;
      if (res && res.ok && res.data) {
        const d = res.data;
        if (Array.isArray(d.categories) && d.categories.length > 0) setCategories(d.categories);
        if (Array.isArray(d.banks)) setBanks(d.banks);
        if (Array.isArray(d.partners)) setPartners(d.partners);
        if (Array.isArray(d.employees)) setEmployees(d.employees);
        if (Array.isArray(d.vendors)) setVendors(d.vendors);
        if (Array.isArray(d.investments)) setInvestments(d.investments);
        if (Array.isArray(d.bills)) setBills(d.bills);
      }
      cloudLoadedRef.current = true;
    });
    return () => {
      cancelled = true;
    };
  }, [sessionOwnerPin, urlTokenParam]);

  // Persist locally & push to Google Cloud whenever core data changes
  useEffect(() => {
    try {
      localStorage.setItem('ccb_categories', JSON.stringify(categories));
      localStorage.setItem('ccb_banks', JSON.stringify(banks));
      localStorage.setItem('ccb_partners', JSON.stringify(partners));
      localStorage.setItem('ccb_employees', JSON.stringify(employees));
      localStorage.setItem('ccb_vendors', JSON.stringify(vendors));
      localStorage.setItem('ccb_investments', JSON.stringify(investments));
      localStorage.setItem('ccb_bills', JSON.stringify(bills));
    } catch {
      // ignore storage errors
    }
    if (!cloudLoadedRef.current || !ownerUnlocked || !sessionOwnerPin) return;
    const timer = setTimeout(() => {
      saveAppDataToCloud(
        {
          categories,
          banks,
          partners,
          employees,
          vendors,
          investments,
          bills,
        },
        sessionOwnerPin
      );
    }, 600);
    return () => clearTimeout(timer);
  }, [categories, banks, partners, employees, vendors, investments, bills, ownerUnlocked, sessionOwnerPin]);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleOneTapInstall = async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    setDeferredInstallPrompt(null);
    setShowInstallModal(false);
  };

  const dismissInstallTip = () => {
    try {
      localStorage.setItem('ccb_install_dismissed', '1');
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (!urlTokenParam) return;
    let cancelled = false;
    setTokenChecking(true);
    verifyPortalTokenRemote(urlTokenParam).then((res) => {
      if (cancelled) return;
      setTokenChecking(false);
      if (res && res.ok && res.role && res.entityId) {
        setResolvedTokenParams({ role: res.role, id: res.entityId });
        if (res.role === 'vendor') setActiveRole('vendor');
        else setActiveRole(res.entityId);
      } else {
        setInvalidTokenError(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [urlTokenParam]);

  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [pinLoading, setPinLoading] = useState(false);
  const [bioRegistered, setBioRegistered] = useState(() => {
    try {
      return Boolean(localStorage.getItem('ccb_bio_cred_id'));
    } catch {
      return false;
    }
  });
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [oldPinInput, setOldPinInput] = useState('');
  const [newPinInput, setNewPinInput] = useState('');
  const [pinChangeMsg, setPinChangeMsg] = useState('');
  const [portalTokens, setPortalTokens] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ccb_portal_tokens') || '{}');
    } catch {
      return {};
    }
  });

  const handleUnlockWithPin = async (e) => {
    if (e) e.preventDefault();
    const clean = pinInput.trim();
    if (!/^\d{6}$/.test(clean)) {
      setPinError('Please enter your 6-digit Owner PIN.');
      return;
    }
    setPinLoading(true);
    setPinError('');
    const res = await verifyOwnerPinRemote(clean);
    setPinLoading(false);
    if (res && res.ok) {
      setOwnerUnlocked(true);
      setSessionOwnerPin(clean);
      setPinInput('');
      try {
        sessionStorage.setItem('ccb_owner_unlocked', '1');
        sessionStorage.setItem('ccb_owner_pin', clean);
        localStorage.setItem('ccb_bio_owner_pin', btoa(clean));
      } catch {
        // ignore
      }
    } else {
      setPinError(res?.error || 'Incorrect 6-digit Owner PIN.');
    }
  };

  const handleUnlockWithBiometric = async () => {
    try {
      setPinError('');
      const ok = await verifyDeviceBiometric();
      if (ok) {
        setOwnerUnlocked(true);
        try {
          sessionStorage.setItem('ccb_owner_unlocked', '1');
          const savedBioPin = localStorage.getItem('ccb_bio_owner_pin');
          if (savedBioPin) {
            const decoded = atob(savedBioPin);
            setSessionOwnerPin(decoded);
            sessionStorage.setItem('ccb_owner_pin', decoded);
          }
        } catch {
          // ignore
        }
      }
    } catch {
      setPinError('Fingerprint / Face ID cancelled. Use your 6-digit PIN.');
    }
  };

  const handleEnableBiometric = async () => {
    try {
      await registerDeviceBiometric();
      setBioRegistered(true);
      showToast('Fingerprint / Face ID enabled! ✓');
    } catch (err) {
      showToast(err?.message || 'Could not enable biometrics on this device.');
    }
  };

  const handleLockOwnerPortal = () => {
    setOwnerUnlocked(false);
    setShowSecurityModal(false);
    try {
      sessionStorage.removeItem('ccb_owner_unlocked');
    } catch {
      // ignore
    }
  };

  const handleChangeOwnerPin = async (e) => {
    e.preventDefault();
    setPinChangeMsg('');
    const res = await setOwnerPinRemote(oldPinInput, newPinInput);
    if (res && res.ok) {
      setSessionOwnerPin(newPinInput.trim());
      try {
        sessionStorage.setItem('ccb_owner_pin', newPinInput.trim());
      } catch {
        // ignore
      }
      setOldPinInput('');
      setNewPinInput('');
      setPinChangeMsg('PIN updated successfully!');
      showToast('Owner PIN updated! ✓');
    } else {
      setPinChangeMsg(res?.error || 'Could not update PIN.');
    }
  };

  const [copiedId, setCopiedId] = useState(null);
  const [toast, setToast] = useState('');
  const [blockedLinkInfo, setBlockedLinkInfo] = useState(false);
  const [deactivatedLinkInfo, setDeactivatedLinkInfo] = useState(false);

  const [deviceLocks, setDeviceLocks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ccb_device_locks') || '{}');
    } catch {
      return {};
    }
  });

  const [deactivatedLinks, setDeactivatedLinks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ccb_deactivated_links') || '{}');
    } catch {
      return {};
    }
  });

  const [deletedLinks, setDeletedLinks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ccb_deleted_links') || '{}');
    } catch {
      return {};
    }
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  // Enforce deactivation, deletion & first-device lock across ALL devices via cloud
  useEffect(() => {
    if (!lockedPortalParams) return;
    let cancelled = false;
    const { role, id } = lockedPortalParams;
    const lockKey = `${role}:${id}`;
    const currentDevice = getOrCreateDeviceId();

    try {
      const savedDeactivated = JSON.parse(localStorage.getItem('ccb_deactivated_links') || '{}');
      const savedDeleted = JSON.parse(localStorage.getItem('ccb_deleted_links') || '{}');
      if (savedDeactivated[lockKey] || savedDeleted[lockKey]) {
        setDeactivatedLinkInfo(true);
        return;
      }
      const savedLocks = JSON.parse(localStorage.getItem('ccb_device_locks') || '{}');
      if (savedLocks[lockKey] && savedLocks[lockKey] !== currentDevice) {
        setBlockedLinkInfo(true);
        return;
      }
      if (!savedLocks[lockKey]) {
        savedLocks[lockKey] = currentDevice;
        localStorage.setItem('ccb_device_locks', JSON.stringify(savedLocks));
        setDeviceLocks(savedLocks);
      }
      if (role === 'partner') setActiveRole(id);
      if (role === 'employee') setActiveRole(id);
      if (role === 'vendor') setActiveRole('vendor');
    } catch {
      // ignore URL parsing errors
    }

    checkRemoteLinkStatus(lockKey, currentDevice).then((remote) => {
      if (cancelled || !remote || !remote.ok) return;
      if (remote.deactivated || remote.deleted) {
        setDeactivatedLinkInfo(true);
        return;
      }
      if (remote.lockedDeviceId && remote.lockedDeviceId !== currentDevice) {
        setBlockedLinkInfo(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [lockedPortalParams]);

  const totalMoneyIn = useMemo(() => investments.reduce((s, i) => s + Number(i.amount || 0), 0), [investments]);
  const totalApprovedSpend = useMemo(
    () => bills.filter((b) => b.approvalStatus === 'approved').reduce((s, b) => s + Number(b.totalAmount || 0), 0),
    [bills]
  );
  const moneyLeft = totalMoneyIn - totalApprovedSpend;
  const pendingCount = useMemo(() => bills.filter((b) => b.approvalStatus === 'pending').length, [bills]);

  const spendingByCategory = useMemo(() => {
    const map = {};
    bills
      .filter((b) => b.approvalStatus === 'approved')
      .forEach((b) => {
        map[b.category] = (map[b.category] || 0) + Number(b.totalAmount || 0);
      });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [bills]);

  const filteredBills = useMemo(() => {
    return bills.filter((b) => {
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        b.vendorName.toLowerCase().includes(q) ||
        b.invoiceNumber.toLowerCase().includes(q) ||
        (b.submittedByName || '').toLowerCase().includes(q);
      const matchStatus =
        statusFilter === 'ALL' || b.approvalStatus === statusFilter || b.settlementStatus === statusFilter;
      const matchCat = categoryFilter === 'ALL' || b.category === categoryFilter;
      return matchQuery && matchStatus && matchCat;
    });
  }, [bills, searchQuery, statusFilter, categoryFilter]);

  const activePartner =
    partners.find((p) => p.id === activeRole) ||
    (lockedPortalParams?.role === 'partner'
      ? {
          id: lockedPortalParams.id,
          name: t.partnerPortal,
          canViewInvestments: false,
          canViewExpenses: false,
        }
      : null);

  const activeEmployee =
    employees.find((e) => e.id === activeRole) ||
    (lockedPortalParams?.role === 'employee'
      ? {
          id: lockedPortalParams.id,
          name: t.employeePortal,
          role: 'Staff',
        }
      : null);

  const activeVendor =
    lockedPortalParams?.role === 'vendor'
      ? vendors.find((v) => v.id === lockedPortalParams.id) || null
      : null;

  // Determine which portal tutorial to show when the user taps the `?` icon
  const currentHelpContent = useMemo(() => {
    if (activeRole === 'vendor' || lockedPortalParams?.role === 'vendor') {
      return { title: t.vendorPortal, steps: t.helpVendorSteps };
    }
    if (activePartner || activeRole === 'partner_portal' || lockedPortalParams?.role === 'partner') {
      return { title: t.partnerPortal, steps: t.helpPartnerSteps };
    }
    if (activeEmployee || activeRole === 'employee_portal' || lockedPortalParams?.role === 'employee') {
      return { title: t.employeePortal, steps: t.helpEmployeeSteps };
    }
    return { title: t.ownerRole, steps: t.helpAdminSteps };
  }, [activeRole, activePartner, activeEmployee, lockedPortalParams, t]);

  const stopSpeaking = () => {
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // ignore
    }
    setIsSpeaking(false);
  };

  const handleToggleSpeakHelp = () => {
    try {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        showToast('Voice guide is not supported on this browser.');
        return;
      }
      if (isSpeaking) {
        stopSpeaking();
        return;
      }
      window.speechSynthesis.cancel();
      const text = `${currentHelpContent.title}. ${currentHelpContent.steps.join('. ')}`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-IN';
      utterance.rate = 0.92;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
    }
  };

  useEffect(() => {
    if (!showHelpModal) {
      stopSpeaking();
    }
    return () => stopSpeaking();
  }, [showHelpModal, lang]);

  // CRUD Handlers
  const ensureCategorySaved = (cat) => {
    const clean = String(cat || '').trim();
    if (clean && !categories.includes(clean)) {
      setCategories((prev) => [...prev, clean]);
    }
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    ensureCategorySaved(newCategoryName);
    setNewCategoryName('');
  };

  const handleAddBill = (billData) => {
    ensureCategorySaved(billData.category);
    const newBill = {
      id: 'bill-' + Date.now(),
      vendorName: billData.vendorName,
      invoiceNumber: billData.invoiceNumber || `BILL-${Math.floor(100 + Math.random() * 900)}`,
      category: billData.category,
      totalAmount: Number(billData.totalAmount),
      date: new Date().toISOString().slice(0, 10),
      paymentMode: billData.paymentMode || 'UPI',
      submittedByRole: activeRole,
      submittedByName:
        activeRole === 'admin' && !isLockedPortalSession
          ? t.ownerRole
          : activePartner?.name || activeEmployee?.name || billData.vendorName,
      approvalStatus: activeRole === 'admin' && !isLockedPortalSession ? 'approved' : 'pending',
      settlementStatus: 'unpaid',
      invoiceFile: billData.invoiceFile || null,
      receiptFile: billData.receiptFile || null,
      utr: '',
      history: [
        `Submitted (${billData.vendorName})`,
        ...(billData.receiptFile ? [`Payment/Card Slip attached: ${billData.receiptFile}`] : []),
      ],
      changes: [],
    };
    setBills((prev) => [newBill, ...prev]);
    setShowAddBillModal(false);
    showToast(t.saveBill + ' ✓');
  };

  const handleUpdateBill = (id, patch) => {
    if (patch.category) ensureCategorySaved(patch.category);
    const actorName =
      activeRole === 'admin' && !isLockedPortalSession
        ? t.ownerRole
        : activeEmployee?.name || activePartner?.name || 'User';
    const timestamp = new Date().toLocaleString('en-IN');

    setBills((prev) =>
      prev.map((b) => {
        if (b.id !== id) return b;
        const nextHistory = [...(b.history || [])];
        const nextChanges = [...(b.changes || [])];
        const trackField = (field, label, oldVal, newVal) => {
          if (newVal !== undefined && String(oldVal ?? '') !== String(newVal ?? '')) {
            nextChanges.unshift({
              field: label,
              oldValue: String(oldVal || '—'),
              newValue: String(newVal || '—'),
              changedBy: actorName,
              timestamp,
            });
          }
        };

        trackField('vendorName', 'Vendor', b.vendorName, patch.vendorName);
        trackField('invoiceNumber', 'Invoice #', b.invoiceNumber, patch.invoiceNumber);
        trackField('category', 'Category', b.category, patch.category);
        trackField('totalAmount', 'Amount', b.totalAmount, patch.totalAmount);
        trackField('paymentMode', 'Payment Mode', b.paymentMode, patch.paymentMode);
        trackField('approvalStatus', 'Approval', b.approvalStatus, patch.approvalStatus);
        trackField('settlementStatus', 'Payment', b.settlementStatus, patch.settlementStatus);
        trackField('utr', 'UTR #', b.utr, patch.utr);

        if (patch.approvalStatus && patch.approvalStatus !== b.approvalStatus) {
          nextHistory.push(`Status: ${patch.approvalStatus} (by ${actorName})`);
        }
        if (patch.settlementStatus === 'paid' && b.settlementStatus !== 'paid') {
          nextHistory.push(`Marked Paid${patch.utr ? ` (UTR: ${patch.utr})` : ''} (by ${actorName})`);
        }
        if (patch.editedNote) {
          nextHistory.push(`${patch.editedNote} — by ${actorName}`);
        }
        const { editedNote, ...cleanPatch } = patch;
        const updated = { ...b, ...cleanPatch, history: nextHistory, changes: nextChanges };
        if (inspectBill?.id === id) setInspectBill(updated);
        return updated;
      })
    );
  };

  const handleAddMoney = ({ contributor, amount, bankId, paymentMode, note }) => {
    setInvestments((prev) => [
      {
        id: 'inv-' + Date.now(),
        contributor,
        amount,
        bankId,
        paymentMode: paymentMode || 'Cash',
        note: note || '',
        date: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
    if (bankId && !['CASH', 'BANK_TRANSFER', 'UPI', 'CHEQUE', '__OTHER__'].includes(bankId)) {
      setBanks((prev) => prev.map((b) => (b.id === bankId ? { ...b, balance: b.balance + amount } : b)));
    }
    setShowAddMoneyModal(false);
    showToast(`${t.addMoneyBtn} ✓`);
  };

  const handleAddBank = (bank) => {
    setBanks((prev) => [...prev, { id: 'bank-' + Date.now(), ...bank }]);
    setShowAddBankModal(false);
  };

  const handleAddPartner = ({ name }) => {
    setPartners((prev) => [
      ...prev,
      { id: 'partner-' + Date.now(), name, canViewInvestments: false, canViewExpenses: true, linkActive: true },
    ]);
    setShowAddPartnerModal(false);
  };

  const handleAddEmployee = ({ name, role }) => {
    const cleanRole = (role || 'Staff').trim();
    if (cleanRole && !employeeRoles.includes(cleanRole)) {
      const nextRoles = [...employeeRoles, cleanRole];
      setEmployeeRoles(nextRoles);
      try {
        localStorage.setItem('ccb_employee_roles', JSON.stringify(nextRoles));
      } catch {}
    }
    setEmployees((prev) => [
      ...prev,
      {
        id: 'emp-' + Date.now(),
        name,
        role: cleanRole,
        linkActive: true,
        permissions: {
          canViewAllInvoices: cleanRole === 'Manager' || cleanRole === 'Accountant',
          canEditInvoices: false,
          canApproveBills: cleanRole === 'Manager',
          canMarkPaid: cleanRole === 'Manager' || cleanRole === 'Accountant',
          canViewInvestments: false,
        },
      },
    ]);
    setShowAddEmployeeModal(false);
  };

  const handleAddEmployeeRole = (e) => {
    e.preventDefault();
    const clean = newRoleName.trim();
    if (!clean || employeeRoles.includes(clean)) {
      setNewRoleName('');
      return;
    }
    const nextRoles = [...employeeRoles, clean];
    setEmployeeRoles(nextRoles);
    try {
      localStorage.setItem('ccb_employee_roles', JSON.stringify(nextRoles));
    } catch {}
    setNewRoleName('');
    showToast(`Added role: ${clean} ✓`);
  };

  const handleRemoveEmployeeRole = (roleToRemove) => {
    if (['Staff', 'Manager', 'Accountant'].includes(roleToRemove)) return;
    const nextRoles = employeeRoles.filter((r) => r !== roleToRemove);
    setEmployeeRoles(nextRoles);
    try {
      localStorage.setItem('ccb_employee_roles', JSON.stringify(nextRoles));
    } catch {}
    showToast(`Removed role: ${roleToRemove}`);
  };

  const handleToggleEmployeePerm = (empId, permKey) => {
    setEmployees((prev) =>
      prev.map((emp) => {
        if (emp.id !== empId) return emp;
        const currentPerms = emp.permissions || {};
        return {
          ...emp,
          permissions: {
            ...currentPerms,
            [permKey]: !currentPerms[permKey],
          },
        };
      })
    );
  };

  const handleAddVendor = (vendor) => {
    ensureCategorySaved(vendor.defaultCategory);
    setVendors((prev) => [...prev, { id: 'vendor-' + Date.now(), ...vendor, linkActive: true }]);
    setShowAddVendorModal(false);
  };

  const handleSaveEdit = (updated) => {
    if (!editTarget) return;
    if (editTarget.type === 'bank') {
      setBanks((prev) =>
        prev.map((b) =>
          b.id === editTarget.data.id
            ? {
                ...b,
                name: updated.name.trim(),
                nickname: updated.nickname.trim() || 'Account',
                last4: (updated.last4 || '').slice(-4) || '0000',
                balance: Number(updated.balance || 0),
              }
            : b
        )
      );
      showToast(`Updated Bank: ${updated.name.trim()}`);
    } else if (editTarget.type === 'category') {
      const oldCat = editTarget.data.name;
      const newCat = updated.name.trim();
      if (newCat && oldCat !== newCat) {
        setCategories((prev) => {
          const mapped = prev.map((c) => (c === oldCat ? newCat : c));
          return Array.from(new Set(mapped));
        });
        setBills((prev) => prev.map((b) => (b.category === oldCat ? { ...b, category: newCat } : b)));
        setVendors((prev) =>
          prev.map((v) => (v.defaultCategory === oldCat ? { ...v, defaultCategory: newCat } : v))
        );
        if (categoryFilter === oldCat) setCategoryFilter(newCat);
        showToast(`Updated Category: ${newCat}`);
      }
    } else if (editTarget.type === 'partner') {
      const oldName = editTarget.data.name;
      const newName = updated.name.trim();
      setPartners((prev) => prev.map((p) => (p.id === editTarget.data.id ? { ...p, name: newName } : p)));
      if (oldName && oldName !== newName) {
        setInvestments((prev) => prev.map((inv) => (inv.contributor === oldName ? { ...inv, contributor: newName } : inv)));
        setBills((prev) =>
          prev.map((b) => (b.submittedByRole === editTarget.data.id ? { ...b, submittedByName: newName } : b))
        );
      }
      showToast(`Updated Partner: ${newName}`);
    } else if (editTarget.type === 'employee') {
      const newName = updated.name.trim();
      const newRole = updated.role.trim() || 'Staff';
      setEmployees((prev) =>
        prev.map((e) => (e.id === editTarget.data.id ? { ...e, name: newName, role: newRole } : e))
      );
      setBills((prev) =>
        prev.map((b) => (b.submittedByRole === editTarget.data.id ? { ...b, submittedByName: newName } : b))
      );
      showToast(`Updated Employee: ${newName}`);
    } else if (editTarget.type === 'vendor') {
      const oldName = editTarget.data.name;
      const newName = updated.name.trim();
      const newPhone = updated.phone.trim();
      const newCat = updated.defaultCategory;
      ensureCategorySaved(newCat);
      setVendors((prev) =>
        prev.map((v) =>
          v.id === editTarget.data.id ? { ...v, name: newName, phone: newPhone, defaultCategory: newCat } : v
        )
      );
      if (oldName && oldName !== newName) {
        setBills((prev) =>
          prev.map((b) =>
            b.vendorName.trim().toLowerCase() === oldName.trim().toLowerCase()
              ? { ...b, vendorName: newName }
              : b
          )
        );
        if (selectedVendorName && selectedVendorName.trim().toLowerCase() === oldName.trim().toLowerCase()) {
          setSelectedVendorName(newName);
        }
      }
      showToast(`Updated Vendor: ${newName}`);
    }
    setEditTarget(null);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === 'bank') setBanks((prev) => prev.filter((x) => x.id !== deleteTarget.id));
    if (deleteTarget.type === 'category') {
      setCategories((prev) => prev.filter((x) => x !== deleteTarget.id));
      if (categoryFilter === deleteTarget.id) setCategoryFilter('ALL');
    }
    if (deleteTarget.type === 'partner') {
      const lockKey = `partner:${deleteTarget.id}`;
      const nextDeleted = { ...deletedLinks, [lockKey]: true };
      setDeletedLinks(nextDeleted);
      try { localStorage.setItem('ccb_deleted_links', JSON.stringify(nextDeleted)); } catch {}
      syncLinkStateToCloud(deactivatedLinks, nextDeleted, deviceLocks);
      setPartners((prev) => prev.filter((x) => x.id !== deleteTarget.id));
    }
    if (deleteTarget.type === 'employee') {
      const lockKey = `employee:${deleteTarget.id}`;
      const nextDeleted = { ...deletedLinks, [lockKey]: true };
      setDeletedLinks(nextDeleted);
      try { localStorage.setItem('ccb_deleted_links', JSON.stringify(nextDeleted)); } catch {}
      syncLinkStateToCloud(deactivatedLinks, nextDeleted, deviceLocks);
      setEmployees((prev) => prev.filter((x) => x.id !== deleteTarget.id));
    }
    if (deleteTarget.type === 'vendor') {
      const lockKey = `vendor:${deleteTarget.id}`;
      const nextDeleted = { ...deletedLinks, [lockKey]: true };
      setDeletedLinks(nextDeleted);
      try { localStorage.setItem('ccb_deleted_links', JSON.stringify(nextDeleted)); } catch {}
      syncLinkStateToCloud(deactivatedLinks, nextDeleted, deviceLocks);
      setVendors((prev) => prev.filter((x) => x.id !== deleteTarget.id));
    }
    setDeleteTarget(null);
  };

  const buildPortalLink = (role, id) => {
    const key = `${role}:${id}`;
    let token = portalTokens[key];
    if (!token) {
      token = generateSecretToken();
      const next = { ...portalTokens, [key]: token };
      setPortalTokens(next);
      try {
        localStorage.setItem('ccb_portal_tokens', JSON.stringify(next));
      } catch {
        // ignore
      }
    }
    if (sessionOwnerPin) {
      savePortalTokenRemote(sessionOwnerPin, token, role, id);
    } else {
      showToast('⚠️ Lock & unlock with your 6-digit PIN once so this link saves to the cloud.');
    }
    try {
      const url = new URL(window.location.href);
      url.search = '';
      url.searchParams.set('token', token);
      return url.toString();
    } catch {
      return `?token=${token}`;
    }
  };

  const handleCopyLink = async (id, url, label) => {
    const ok = await copyTextSafely(url);
    setShareModal({ label, url });
    if (ok) {
      setCopiedId(id);
      showToast(`${t.copiedLink}: ${label}`);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleToggleLinkActive = (lockKey, name) => {
    const next = { ...deactivatedLinks };
    const isNowDeactivated = !next[lockKey];
    if (isNowDeactivated) {
      next[lockKey] = true;
    } else {
      delete next[lockKey];
    }
    setDeactivatedLinks(next);
    try {
      localStorage.setItem('ccb_deactivated_links', JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    syncLinkStateToCloud(next, deletedLinks, deviceLocks);
    showToast(`${isNowDeactivated ? t.deactivateLink : t.reactivateLink}: ${name}`);
  };

  const handleResetDeviceLock = (lockKey, name) => {
    const next = { ...deviceLocks };
    delete next[lockKey];
    setDeviceLocks(next);
    try {
      localStorage.setItem('ccb_device_locks', JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    syncLinkStateToCloud(deactivatedLinks, deletedLinks, next);
    showToast(`${t.resetDeviceLock}: ${name}`);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-16">
      {/* Checking Secret Token Overlay */}
      {tokenChecking && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-3 shadow-2xl">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
              <ShieldCheck className="w-7 h-7 animate-pulse" />
            </div>
            <h2 className="text-lg font-black">Verifying Secure Link...</h2>
            <p className="text-xs text-slate-600">Checking your invite token with Google Cloud.</p>
          </div>
        </div>
      )}

      {/* Invalid / Tampered Secret Token Overlay */}
      {invalidTokenError && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-3 shadow-2xl">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center">
              <Ban className="w-7 h-7" />
            </div>
            <h2 className="text-lg font-black">Invalid or Expired Link</h2>
            <p className="text-xs text-slate-600">This link is not valid or has been revoked. Please ask the Owner for a fresh link.</p>
          </div>
        </div>
      )}

      {/* Owner 6-Digit PIN + Biometric Lock Screen */}
      {!isLockedPortalSession && !ownerUnlocked && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-2xl text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-lg">
              <Lock className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900">Owner Portal Locked</h2>
              <p className="text-xs text-slate-500 font-semibold mt-0.5">Enter your 6-digit Owner PIN to unlock</p>
            </div>
            <form onSubmit={handleUnlockWithPin} className="space-y-3">
              <input
                type="password"
                inputMode="numeric"
                maxLength={6}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="••••••"
                className="w-full text-center tracking-[0.5em] text-2xl font-black rounded-2xl border-2 border-slate-300 focus:border-indigo-600 outline-none py-3"
              />
              {pinError && <div className="text-xs font-bold text-rose-600">{pinError}</div>}
              <button
                type="submit"
                disabled={pinLoading}
                className="w-full py-3 rounded-2xl bg-indigo-600 text-white font-black text-sm hover:bg-indigo-700 transition"
              >
                {pinLoading ? 'Checking PIN...' : 'Unlock Owner Portal'}
              </button>
            </form>
            {bioRegistered && isBiometricAvailable() && (
              <button
                type="button"
                onClick={handleUnlockWithBiometric}
                className="w-full py-3 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200 font-black text-xs flex items-center justify-center gap-2 hover:bg-emerald-100 transition"
              >
                <Fingerprint className="w-5 h-5" />
                Unlock with Fingerprint / Face ID
              </button>
            )}
          </div>
        </div>
      )}

      {/* Deactivated Link Overlay */}
      {deactivatedLinkInfo && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-3 shadow-2xl">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center">
              <Ban className="w-7 h-7" />
            </div>
            <h2 className="text-lg font-black">{t.deactivatedTitle}</h2>
            <p className="text-xs text-slate-600">{t.deactivatedMsg}</p>
          </div>
        </div>
      )}

      {/* Blocked Forwarded Link Overlay */}
      {blockedLinkInfo && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-3 shadow-2xl">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center">
              <Lock className="w-7 h-7" />
            </div>
            <h2 className="text-lg font-black">{t.accessBlockedTitle}</h2>
            <p className="text-xs text-slate-600">{t.accessBlockedMsg}</p>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-2xl bg-slate-900 text-white text-xs font-extrabold shadow-xl">
          {toast}
        </div>
      )}

      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-black leading-tight">{t.appTitle}</h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Compact Language Icon Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowLangMenu((v) => !v)}
                className="p-2 rounded-xl bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200 transition"
                title="Language"
                aria-label="Language"
              >
                <Globe className="w-4 h-4" />
              </button>
              {showLangMenu && (
                <div className="absolute left-0 sm:left-auto sm:right-0 mt-2 w-32 bg-white border border-slate-200 rounded-2xl shadow-xl p-1.5 z-50 space-y-1">
                  {[
                    { code: 'en', label: 'English' },
                    { code: 'hi', label: 'हिंदी' },
                    { code: 'pa', label: 'ਪੰਜਾਬੀ' },
                  ].map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => {
                        setLang(l.code);
                        setShowLangMenu(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
                        lang === l.code
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Small Install App / Home Screen Icon Button */}
            <button
              type="button"
              onClick={() => {
                if (deferredInstallPrompt) {
                  handleOneTapInstall();
                } else {
                  setShowInstallModal(true);
                }
              }}
              className="p-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition"
              title={t.installTipTitle}
              aria-label={t.installTipTitle}
            >
              <Smartphone className="w-4 h-4" />
            </button>

            {/* Small Portal Tutorial (?) Button on every page */}
            <button
              type="button"
              onClick={() => setShowHelpModal(true)}
              className="p-2 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 transition"
              title={t.helpTitle}
              aria-label={t.helpTitle}
            >
              <HelpCircle className="w-4 h-4" />
            </button>

            {/* Owner Security Button (Fingerprint / Change PIN / Lock) */}
            {!isLockedPortalSession && (
              <button
                type="button"
                onClick={() => setShowSecurityModal(true)}
                className="p-2 rounded-xl bg-slate-900 text-white border border-slate-900 hover:bg-slate-800 transition"
                title="Owner Security (PIN & Biometrics)"
                aria-label="Owner Security"
              >
                <KeyRound className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Owner-Only Portal Preview Switcher (Hidden on shared links) */}
        {!isLockedPortalSession && ownerUnlocked && (
          <div className="max-w-7xl mx-auto px-4 pb-3 flex flex-wrap items-center gap-1.5">
            {[
              { id: 'admin', label: t.ownerRole },
              {
                id: partners[0]?.id || 'partner_portal',
                label: t.partnerPortal,
                isActive: activeRole === 'partner_portal' || Boolean(activePartner),
              },
              {
                id: employees[0]?.id || 'employee_portal',
                label: t.employeePortal,
                isActive: activeRole === 'employee_portal' || Boolean(activeEmployee),
              },
              { id: 'vendor', label: t.vendorPortal },
            ].map((item) => {
              const active = item.isActive ?? activeRole === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveRole(item.id)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-extrabold border transition ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-4 py-5 space-y-5">
        {/* ==================== ADMIN VIEW ==================== */}
        {!isLockedPortalSession && activeRole === 'admin' && (
          <div className="space-y-5">
            {/* Admin Tabs */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'home', label: t.homeTab, icon: Receipt },
                { id: 'banks', label: t.banksTab, icon: Building2 },
                { id: 'partners', label: t.partnersTab, icon: Users },
                { id: 'employees', label: t.employeesTab, icon: UserPlus },
                { id: 'vendors', label: t.vendorsTab, icon: Wallet },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setAdminTab(tab.id)}
                    className={`px-3.5 py-2 rounded-2xl text-xs font-extrabold flex items-center gap-1.5 transition ${
                      adminTab === tab.id
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {adminTab === 'home' && (
              <div className="space-y-5">
                {/* Summary KPIs */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="bg-white rounded-3xl border border-slate-200 p-4">
                    <div className="text-[11px] font-bold text-slate-500">{t.totalMoneyIn}</div>
                    <div className="text-xl font-black text-emerald-700 mt-1">{formatINR(totalMoneyIn)}</div>
                  </div>
                  <div className="bg-white rounded-3xl border border-slate-200 p-4">
                    <div className="text-[11px] font-bold text-slate-500">{t.totalSpent}</div>
                    <div className="text-xl font-black text-slate-900 mt-1">{formatINR(totalApprovedSpend)}</div>
                  </div>
                  <div className="bg-white rounded-3xl border border-slate-200 p-4">
                    <div className="text-[11px] font-bold text-slate-500">{t.moneyLeft}</div>
                    <div className="text-xl font-black text-indigo-700 mt-1">{formatINR(moneyLeft)}</div>
                  </div>
                  <div className="bg-white rounded-3xl border border-slate-200 p-4">
                    <div className="text-[11px] font-bold text-slate-500">{t.pendingBills}</div>
                    <div className="text-xl font-black text-amber-600 mt-1">{pendingCount}</div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddBillModal(true)}
                    className="px-4 py-2.5 rounded-2xl bg-indigo-600 text-white text-xs font-black flex items-center gap-1.5 shadow-sm"
                  >
                    <Plus className="w-4 h-4" />
                    {t.addNewBillBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddMoneyModal(true)}
                    className="px-4 py-2.5 rounded-2xl bg-emerald-600 text-white text-xs font-black flex items-center gap-1.5 shadow-sm"
                  >
                    <Plus className="w-4 h-4" />
                    {t.addMoneyBtn}
                  </button>
                </div>

                {/* Shared Categories */}
                <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-sm font-black flex items-center gap-1.5">
                      <Tag className="w-4 h-4 text-indigo-600" />
                      {t.sharedCategories}
                    </h3>
                    <form onSubmit={handleAddCategory} className="flex gap-2">
                      <input
                        type="text"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        placeholder={t.categoryPlaceholder}
                        className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-bold"
                      />
                      <button type="submit" className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-extrabold">
                        {t.addCategoryBtn}
                      </button>
                    </form>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {categories.map((c) => (
                      <div key={c} className="pl-2.5 pr-1 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold flex items-center gap-1">
                        <span>{c}</span>
                        <button
                          type="button"
                          onClick={() => setEditTarget({ type: 'category', data: { name: c } })}
                          className="p-0.5 rounded-full hover:bg-indigo-100 text-indigo-700"
                          title={`Edit ${c}`}
                        >
                          <Pencil className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget({ type: 'category', id: c, name: c })}
                          className="p-0.5 rounded-full hover:bg-rose-100 text-rose-600"
                          title={`Delete ${c}`}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Toggle Charts */}
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowCharts((v) => !v)}
                    className="px-3 py-1.5 rounded-xl bg-white border border-slate-300 text-xs font-extrabold flex items-center gap-1.5"
                  >
                    {showCharts ? <LayoutGrid className="w-4 h-4" /> : <PieChart className="w-4 h-4" />}
                    {showCharts ? t.hideCharts : t.showCharts}
                  </button>
                </div>

                {showCharts && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-2.5">
                      <h3 className="text-sm font-black">{t.spendingByCategory}</h3>
                      {spendingByCategory.map(([cat, amt]) => {
                        const pct = totalApprovedSpend ? Math.round((amt / totalApprovedSpend) * 100) : 0;
                        return (
                          <div key={cat} className="space-y-1">
                            <div className="flex justify-between text-xs font-bold">
                              <span>{cat}</span>
                              <span>{formatINR(amt)} ({pct}%)</span>
                            </div>
                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-2.5">
                      <h3 className="text-sm font-black">{t.bankBalances}</h3>
                      {banks.map((b) => (
                        <div key={b.id} className="flex justify-between items-center p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold">
                          <span>{b.name} (•••• {b.last4})</span>
                          <span className="text-emerald-700 font-black">{formatINR(b.balance)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Bills Ledger */}
                <div className="bg-white rounded-3xl border border-slate-200 p-5 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative flex-1 min-w-[200px]">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={t.searchPlaceholder}
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                      />
                    </div>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
                    >
                      <option value="ALL">{t.allStatus}</option>
                      <option value="pending">{t.pending}</option>
                      <option value="approved">{t.approved}</option>
                      <option value="rejected">{t.rejected}</option>
                      <option value="paid">{t.paid}</option>
                      <option value="unpaid">{t.unpaid}</option>
                    </select>
                    <select
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
                    >
                      <option value="ALL">{t.allCategories}</option>
                      {categories.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2.5">
                    {filteredBills.length === 0 && (
                      <div className="text-center text-xs text-slate-500 py-6 font-bold">{t.noBillsFound}</div>
                    )}
                    {filteredBills.map((bill) => (
                      <div key={bill.id} className="p-3.5 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50/60">
                        <div>
                          <div className="font-black text-sm">{bill.vendorName}</div>
                          <div className="text-[11px] text-slate-500 font-semibold">
                            {bill.invoiceNumber} • {bill.category} • {t.byLabel} {bill.submittedByName}
                          </div>
                          <div className="text-[10px] font-bold text-slate-600 mt-1 flex flex-wrap gap-2">
                            <span><FileText className="w-3 h-3 inline mr-0.5" />{t.billLabel}: {bill.invoiceFile || t.none}</span>
                            <span><CheckCircle2 className="w-3 h-3 inline mr-0.5 text-emerald-600" />{t.receiptLabel}: {bill.receiptFile || t.pending}</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-black mr-1">{formatINR(bill.totalAmount)}</span>
                          <StatusPill status={bill.approvalStatus} t={t} />
                          <StatusPill status={bill.settlementStatus} t={t} />
                          <button
                            type="button"
                            onClick={() => setInspectBill(bill)}
                            className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-extrabold flex items-center gap-1"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            {t.manage}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ==================== BANKS TAB ==================== */}
            {adminTab === 'banks' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-black">{t.bankAccountsTitle}</h2>
                  <button
                    type="button"
                    onClick={() => setShowAddBankModal(true)}
                    className="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-extrabold flex items-center gap-1"
                  >
                    <Plus className="w-4 h-4" />
                    {t.addBankBtn}
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {banks.map((b) => (
                    <div key={b.id} className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <div className="font-black text-sm">{b.name}</div>
                          <div className="text-xs text-slate-500 font-semibold">
                            {b.nickname} •••• {b.last4}
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditTarget({ type: 'bank', data: b })}
                            className="p-1.5 rounded-lg bg-indigo-50 text-indigo-700"
                            title="Edit Bank"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget({ type: 'bank', id: b.id, name: b.name })}
                            className="p-1.5 rounded-lg bg-rose-50 text-rose-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="text-xl font-black text-emerald-700">{formatINR(b.balance)}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== PARTNERS TAB ==================== */}
            {adminTab === 'partners' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-black">{t.partnersTitle}</h2>
                  <button
                    type="button"
                    onClick={() => setShowAddPartnerModal(true)}
                    className="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-extrabold flex items-center gap-1"
                  >
                    <UserPlus className="w-4 h-4" />
                    {t.addPartnerBtn}
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {partners.map((p) => {
                    const lockKey = `partner:${p.id}`;
                    const isDeactivated = !!deactivatedLinks[lockKey];
                    return (
                      <div key={p.id} className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
                        <div className="flex justify-between items-center gap-2">
                          <div>
                            <div className="font-black text-sm">{p.name}</div>
                            {isDeactivated && (
                              <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-black uppercase">
                                {t.linkDeactivated}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setEditTarget({ type: 'partner', data: p })}
                              className="p-1.5 rounded-lg bg-indigo-50 text-indigo-700"
                              title="Edit Partner"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget({ type: 'partner', id: p.id, name: p.name })}
                              className="p-1.5 rounded-lg bg-rose-50 text-rose-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setPartners((prev) => prev.map((x) => (x.id === p.id ? { ...x, canViewInvestments: !x.canViewInvestments } : x)))}
                          className={`w-full py-2 px-3 rounded-xl text-xs font-extrabold flex justify-between items-center ${p.canViewInvestments ? 'bg-emerald-100 text-emerald-900' : 'bg-slate-100 text-slate-600'}`}
                        >
                          <span>{t.viewInvestments}</span>
                          {p.canViewInvestments ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => setPartners((prev) => prev.map((x) => (x.id === p.id ? { ...x, canViewExpenses: !x.canViewExpenses } : x)))}
                          className={`w-full py-2 px-3 rounded-xl text-xs font-extrabold flex justify-between items-center ${p.canViewExpenses ? 'bg-emerald-100 text-emerald-900' : 'bg-slate-100 text-slate-600'}`}
                        >
                          <span>{t.viewExpenses}</span>
                          {p.canViewExpenses ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                        </button>
                        <button
                          type="button"
                          disabled={isDeactivated}
                          onClick={() => handleCopyLink(p.id, buildPortalLink('partner', p.id), p.name)}
                          className={`w-full py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1 ${isDeactivated ? 'bg-slate-200 text-slate-500 cursor-not-allowed' : 'bg-indigo-600 text-white'}`}
                        >
                          {copiedId === p.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          {copiedId === p.id ? t.copiedLink : t.copyPartnerLink}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleLinkActive(lockKey, p.name)}
                          className={`w-full py-1.5 rounded-xl text-[11px] font-extrabold border flex items-center justify-center gap-1 ${isDeactivated ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'}`}
                        >
                          {isDeactivated ? <RotateCcw className="w-3.5 h-3.5" /> : <Ban className="w-3.5 h-3.5" />}
                          {isDeactivated ? t.reactivateLink : t.deactivateLink}
                        </button>
                        {deviceLocks[lockKey] && (
                          <button
                            type="button"
                            onClick={() => handleResetDeviceLock(lockKey, p.name)}
                            className="w-full py-1.5 rounded-xl bg-amber-50 text-amber-800 text-[11px] font-extrabold border border-amber-200"
                          >
                            {t.resetDeviceLock}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ==================== EMPLOYEES TAB ==================== */}
            {adminTab === 'employees' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-black">{t.employeesTitle}</h2>
                  <button
                    type="button"
                    onClick={() => setShowAddEmployeeModal(true)}
                    className="px-3.5 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold flex items-center gap-1"
                  >
                    <UserPlus className="w-4 h-4" />
                    {t.addEmployeeBtn}
                  </button>
                </div>

                {/* Custom Employee Roles Manager */}
                <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xs font-black text-slate-900">Employee Roles</h3>
                    <form onSubmit={handleAddEmployeeRole} className="flex gap-2">
                      <input
                        type="text"
                        value={newRoleName}
                        onChange={(e) => setNewRoleName(e.target.value)}
                        placeholder="e.g. Supervisor, Cashier"
                        className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-bold"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold"
                      >
                        Add Role
                      </button>
                    </form>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {employeeRoles.map((r) => (
                      <div
                        key={r}
                        className="pl-2.5 pr-1.5 py-1 rounded-full bg-slate-100 text-slate-800 text-[11px] font-bold flex items-center gap-1"
                      >
                        <span>{r}</span>
                        {!['Staff', 'Manager', 'Accountant'].includes(r) && (
                          <button
                            type="button"
                            onClick={() => handleRemoveEmployeeRole(r)}
                            className="p-0.5 rounded-full hover:bg-rose-100 text-rose-600"
                            title={`Remove ${r}`}
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {employees.map((e) => {
                    const lockKey = `employee:${e.id}`;
                    const isDeactivated = !!deactivatedLinks[lockKey];
                    const perms = e.permissions || {};
                    const empBills = bills.filter((b) => b.submittedByRole === e.id);
                    const empTotalUploaded = empBills.reduce((s, b) => s + Number(b.totalAmount || 0), 0);
                    const empTotalPaid = empBills
                      .filter((b) => b.settlementStatus === 'paid')
                      .reduce((s, b) => s + Number(b.totalAmount || 0), 0);
                    return (
                      <div key={e.id} className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
                        <div className="flex justify-between items-center gap-2">
                          <div>
                            <div className="font-black text-sm">{e.name}</div>
                            <div className="text-xs text-slate-500 font-semibold">{e.role || 'Staff'}</div>
                            {isDeactivated && (
                              <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-black uppercase">
                                {t.linkDeactivated}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setEditTarget({ type: 'employee', data: e })}
                              className="p-1.5 rounded-lg bg-amber-50 text-amber-700"
                              title="Edit Employee"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget({ type: 'employee', id: e.id, name: e.name })}
                              className="p-1.5 rounded-lg bg-rose-50 text-rose-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5 text-center bg-slate-50 rounded-xl p-2 border border-slate-200">
                          <div>
                            <div className="text-[10px] font-bold text-slate-500">Bills</div>
                            <div className="text-xs font-black">{empBills.length}</div>
                          </div>
                          <div>
                            <div className="text-[10px] font-bold text-slate-500">Uploaded</div>
                            <div className="text-xs font-black text-slate-900">{formatINR(empTotalUploaded)}</div>
                          </div>
                          <div>
                            <div className="text-[10px] font-bold text-emerald-700">Paid</div>
                            <div className="text-xs font-black text-emerald-700">{formatINR(empTotalPaid)}</div>
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <select
                            value={e.role || 'Staff'}
                            onChange={(ev) => {
                              if (ev.target.value === '__ADD_ROLE__') {
                                const custom = window.prompt('Enter new role name (e.g. Supervisor):');
                                const clean = (custom || '').trim();
                                if (clean) {
                                  if (!employeeRoles.includes(clean)) {
                                    const nextRoles = [...employeeRoles, clean];
                                    setEmployeeRoles(nextRoles);
                                    try {
                                      localStorage.setItem('ccb_employee_roles', JSON.stringify(nextRoles));
                                    } catch {}
                                  }
                                  setEmployees((prev) =>
                                    prev.map((x) => (x.id === e.id ? { ...x, role: clean } : x))
                                  );
                                  showToast(`Role set to ${clean} ✓`);
                                }
                                return;
                              }
                              setEmployees((prev) =>
                                prev.map((x) => (x.id === e.id ? { ...x, role: ev.target.value } : x))
                              );
                            }}
                            className="w-full rounded-xl border border-slate-300 px-2.5 py-1.5 text-xs font-bold bg-white"
                          >
                            {employeeRoles.map((r) => (
                              <option key={r} value={r}>{r}</option>
                            ))}
                            {e.role && !employeeRoles.includes(e.role) && (
                              <option value={e.role}>{e.role}</option>
                            )}
                            <option value="__ADD_ROLE__">+ Add Custom Role...</option>
                          </select>
                          {[
                            { key: 'canViewAllInvoices', label: 'View All Invoices' },
                            { key: 'canEditInvoices', label: 'Edit Invoices' },
                            { key: 'canApproveBills', label: 'Approve / Reject Bills' },
                            { key: 'canMarkPaid', label: 'Mark Paid / Receipt' },
                            { key: 'canViewInvestments', label: 'View Investments' },
                          ].map((perm) => (
                            <button
                              key={perm.key}
                              type="button"
                              onClick={() => handleToggleEmployeePerm(e.id, perm.key)}
                              className={`w-full py-1.5 px-2.5 rounded-xl text-[11px] font-extrabold flex justify-between items-center ${
                                perms[perm.key]
                                  ? 'bg-emerald-100 text-emerald-900'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              <span>{perm.label}</span>
                              {perms[perm.key] ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          disabled={isDeactivated}
                          onClick={() => handleCopyLink(e.id, buildPortalLink('employee', e.id), e.name)}
                          className={`w-full py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1 ${isDeactivated ? 'bg-slate-200 text-slate-500 cursor-not-allowed' : 'bg-amber-500 text-slate-950'}`}
                        >
                          {copiedId === e.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          {copiedId === e.id ? t.copiedLink : t.copyEmployeeLink}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleLinkActive(lockKey, e.name)}
                          className={`w-full py-1.5 rounded-xl text-[11px] font-extrabold border flex items-center justify-center gap-1 ${isDeactivated ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'}`}
                        >
                          {isDeactivated ? <RotateCcw className="w-3.5 h-3.5" /> : <Ban className="w-3.5 h-3.5" />}
                          {isDeactivated ? t.reactivateLink : t.deactivateLink}
                        </button>
                        {deviceLocks[lockKey] && (
                          <button
                            type="button"
                            onClick={() => handleResetDeviceLock(lockKey, e.name)}
                            className="w-full py-1.5 rounded-xl bg-amber-50 text-amber-800 text-[11px] font-extrabold border border-amber-200"
                          >
                            {t.resetDeviceLock}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ==================== VENDORS TAB ==================== */}
            {adminTab === 'vendors' && (() => {
              const vendorMap = new Map();
              vendors.forEach((v) => {
                vendorMap.set(v.name.trim().toLowerCase(), {
                  ...v,
                  isRegistered: true,
                  vendorBills: [],
                });
              });
              bills.forEach((b) => {
                const key = (b.vendorName || '').trim().toLowerCase();
                if (!key) return;
                if (!vendorMap.has(key)) {
                  vendorMap.set(key, {
                    id: 'bill-vendor-' + key,
                    name: b.vendorName.trim(),
                    phone: '',
                    defaultCategory: b.category,
                    isRegistered: false,
                    vendorBills: [],
                  });
                }
                vendorMap.get(key).vendorBills.push(b);
              });
              const allVendorsList = Array.from(vendorMap.values());
              const activeVendorObj = selectedVendorName
                ? vendorMap.get(selectedVendorName.trim().toLowerCase()) || null
                : null;

              return (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h2 className="text-lg font-black">{t.vendorsTitle}</h2>
                    <button
                      type="button"
                      onClick={() => setShowAddVendorModal(true)}
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" />
                      {t.addVendorBtn}
                    </button>
                  </div>

                  {allVendorsList.length > 0 && (
                    <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-black text-slate-900">
                          All Vendors ({allVendorsList.length})
                        </h3>
                        <span className="text-[11px] font-bold text-slate-500">
                          Tap a vendor to view invoices
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                        {allVendorsList.map((v) => {
                          const totalBilled = v.vendorBills.reduce((s, b) => s + Number(b.totalAmount || 0), 0);
                          const isSelected =
                            activeVendorObj &&
                            activeVendorObj.name.trim().toLowerCase() === v.name.trim().toLowerCase();
                          return (
                            <button
                              key={v.id}
                              type="button"
                              onClick={() => setSelectedVendorName(isSelected ? null : v.name)}
                              className={`text-left p-3 rounded-2xl border transition ${
                                isSelected
                                  ? 'bg-emerald-50 border-emerald-500 shadow-sm'
                                  : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              <div className="flex justify-between items-start gap-2">
                                <div className="font-black text-sm text-slate-900">{v.name}</div>
                                <span className="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[10px] font-black text-slate-700">
                                  {v.vendorBills.length} {v.vendorBills.length === 1 ? 'bill' : 'bills'}
                                </span>
                              </div>
                              <div className="text-[11px] text-slate-500 font-semibold mt-0.5">
                                {v.defaultCategory} {v.phone ? `• ${v.phone}` : ''}
                              </div>
                              <div className="text-xs font-black text-emerald-700 mt-1">
                                Total: {formatINR(totalBilled)}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {activeVendorObj && (
                    <div className="bg-white rounded-3xl border border-emerald-300 p-4 space-y-3 shadow-sm">
                      <div className="flex justify-between items-center gap-2">
                        <div>
                          <div className="text-[11px] font-black uppercase text-emerald-700">
                            Vendor Invoices
                          </div>
                          <h3 className="text-base font-black text-slate-900">
                            {activeVendorObj.name} ({activeVendorObj.vendorBills.length})
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedVendorName(null)}
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      {activeVendorObj.vendorBills.length === 0 ? (
                        <div className="text-xs font-bold text-slate-500 py-4 text-center">
                          No invoices uploaded for this vendor yet.
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {activeVendorObj.vendorBills.map((bill) => (
                            <div
                              key={bill.id}
                              className="p-3 rounded-2xl border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2"
                            >
                              <div>
                                <div className="font-black text-xs text-slate-900">
                                  {bill.invoiceNumber} • {bill.date}
                                </div>
                                <div className="text-[11px] text-slate-500 font-semibold">
                                  {bill.category} • {t.byLabel} {bill.submittedByName}
                                </div>
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-xs font-black mr-1">{formatINR(bill.totalAmount)}</span>
                                <StatusPill status={bill.approvalStatus} t={t} />
                                <StatusPill status={bill.settlementStatus} t={t} />
                                <button
                                  type="button"
                                  onClick={() => setInspectBill(bill)}
                                  className="px-2.5 py-1 rounded-xl bg-slate-900 text-white text-[11px] font-extrabold flex items-center gap-1"
                                >
                                  <Eye className="w-3 h-3" />
                                  {t.manage}
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {vendors.map((v) => {
                      const lockKey = `vendor:${v.id}`;
                      const isDeactivated = !!deactivatedLinks[lockKey];
                      return (
                        <div key={v.id} className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
                          <div className="flex justify-between items-center">
                            <div>
                              <button
                                type="button"
                                onClick={() => setSelectedVendorName(v.name)}
                                className="font-black text-sm text-left hover:text-emerald-700 transition"
                              >
                                {v.name}
                              </button>
                              {isDeactivated && (
                                <span className="ml-2 px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-black uppercase">
                                  {t.linkDeactivated}
                                </span>
                              )}
                              <div className="text-xs text-slate-500">{v.phone || t.none} • {v.defaultCategory}</div>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setEditTarget({ type: 'vendor', data: v })}
                                className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700"
                                title="Edit Vendor"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteTarget({ type: 'vendor', id: v.id, name: v.name })}
                                className="p-1.5 rounded-lg bg-rose-50 text-rose-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={isDeactivated}
                            onClick={() => handleCopyLink(v.id, buildPortalLink('vendor', v.id), v.name)}
                            className={`w-full py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1 ${isDeactivated ? 'bg-slate-200 text-slate-500 cursor-not-allowed' : 'bg-emerald-600 text-white'}`}
                          >
                            {copiedId === v.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            {copiedId === v.id ? t.copiedLink : t.copyVendorLink}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleLinkActive(lockKey, v.name)}
                            className={`w-full py-1.5 rounded-xl text-[11px] font-extrabold border flex items-center justify-center gap-1 ${isDeactivated ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'}`}
                          >
                            {isDeactivated ? <RotateCcw className="w-3.5 h-3.5" /> : <Ban className="w-3.5 h-3.5" />}
                            {isDeactivated ? t.reactivateLink : t.deactivateLink}
                          </button>
                          {deviceLocks[lockKey] && (
                            <button
                              type="button"
                              onClick={() => handleResetDeviceLock(lockKey, v.name)}
                              className="w-full py-1.5 rounded-xl bg-amber-50 text-amber-800 text-[11px] font-extrabold border border-amber-200"
                            >
                              {t.resetDeviceLock}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ==================== PARTNER PORTAL (EMPTY STATE) ==================== */}
        {!isLockedPortalSession && activeRole === 'partner_portal' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 text-center space-y-3">
            <h2 className="text-lg font-black text-indigo-700">{t.partnerPortal}</h2>
            <p className="text-xs text-slate-600 max-w-md mx-auto">{t.noPartnersYet}</p>
            <button
              type="button"
              onClick={() => {
                setActiveRole('admin');
                setAdminTab('partners');
                setShowAddPartnerModal(true);
              }}
              className="px-4 py-2.5 rounded-2xl bg-indigo-600 text-white text-xs font-black inline-flex items-center gap-1.5"
            >
              <UserPlus className="w-4 h-4" />
              {t.addPartnerBtn}
            </button>
          </div>
        )}

        {/* ==================== PARTNER VIEW ==================== */}
        {activePartner && (() => {
          const partnerBills = bills.filter((b) => b.submittedByRole === activePartner.id);
          return (
            <div className="space-y-4">
              {!isLockedPortalSession && partners.length > 1 && (
                <div className="flex flex-wrap items-center gap-2">
                  {partners.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActiveRole(p.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition ${
                        activePartner.id === p.id
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-indigo-50'
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              )}
              <div className="bg-white rounded-3xl border border-slate-200 p-5 flex flex-wrap justify-between items-center gap-3">
                <div>
                  <div className="text-xs font-extrabold text-indigo-700 uppercase">{t.partnerView}</div>
                  <h2 className="text-xl font-black">{activePartner.name}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddBillModal(true)}
                  className="px-4 py-2.5 rounded-2xl bg-indigo-600 text-white text-sm font-black flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  {t.addNewBillBtn}
                </button>
              </div>
              <div className="bg-white rounded-3xl border border-slate-200 p-4 flex items-center justify-between text-xs font-bold">
                <span>{t.totalMoneyIn}</span>
                <span>{activePartner.canViewInvestments ? formatINR(totalMoneyIn) : t.lockedByOwner}</span>
              </div>
              <div className="bg-white rounded-3xl border border-slate-200 p-4 flex items-center justify-between text-xs font-bold">
                <span>{t.totalSpent}</span>
                <span>{activePartner.canViewExpenses ? formatINR(totalApprovedSpend) : t.lockedByOwner}</span>
              </div>
              <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-2.5">
                <h3 className="text-sm font-black">My Uploaded Invoices ({partnerBills.length})</h3>
                {partnerBills.length === 0 ? (
                  <div className="text-xs text-slate-500 font-bold py-3 text-center">No invoices uploaded yet.</div>
                ) : (
                  partnerBills.map((bill) => (
                    <div key={bill.id} className="p-3 rounded-2xl border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="font-black text-xs">{bill.vendorName} • {bill.invoiceNumber}</div>
                        <div className="text-[11px] text-slate-500 font-semibold">{bill.category} • {bill.date}</div>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-black mr-1">{formatINR(bill.totalAmount)}</span>
                        <StatusPill status={bill.approvalStatus} t={t} />
                        <StatusPill status={bill.settlementStatus} t={t} />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })()}

        {/* ==================== EMPLOYEE PORTAL (EMPTY STATE) ==================== */}
        {!isLockedPortalSession && activeRole === 'employee_portal' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 text-center space-y-3">
            <h2 className="text-lg font-black text-amber-700">{t.employeePortal}</h2>
            <p className="text-xs text-slate-600 max-w-md mx-auto">{t.noEmployeesYet}</p>
            <button
              type="button"
              onClick={() => {
                setActiveRole('admin');
                setAdminTab('employees');
                setShowAddEmployeeModal(true);
              }}
              className="px-4 py-2.5 rounded-2xl bg-amber-500 text-slate-950 text-xs font-black inline-flex items-center gap-1.5"
            >
              <UserPlus className="w-4 h-4" />
              {t.addEmployeeBtn}
            </button>
          </div>
        )}

        {/* ==================== EMPLOYEE VIEW ==================== */}
        {activeEmployee && (() => {
          const perms = activeEmployee.permissions || {};
          const visibleEmpBills = perms.canViewAllInvoices
            ? bills
            : bills.filter((b) => b.submittedByRole === activeEmployee.id);
          const totalUploadedAmt = visibleEmpBills.reduce((s, b) => s + Number(b.totalAmount || 0), 0);
          const totalPaidAmt = visibleEmpBills
            .filter((b) => b.settlementStatus === 'paid')
            .reduce((s, b) => s + Number(b.totalAmount || 0), 0);
          const canManageBill =
            Boolean(perms.canEditInvoices || perms.canApproveBills || perms.canMarkPaid);

          return (
            <div className="space-y-4">
              {!isLockedPortalSession && employees.length > 1 && (
                <div className="flex flex-wrap items-center gap-2">
                  {employees.map((e) => (
                    <button
                      key={e.id}
                      type="button"
                      onClick={() => setActiveRole(e.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition ${
                        activeEmployee.id === e.id
                          ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-amber-50'
                      }`}
                    >
                      {e.name}
                    </button>
                  ))}
                </div>
              )}
              <div className="bg-white rounded-3xl border border-slate-200 p-5 flex flex-wrap justify-between items-center gap-3">
                <div>
                  <div className="text-xs font-extrabold text-amber-700 uppercase">{t.employeePortal}</div>
                  <h2 className="text-xl font-black">{activeEmployee.name}</h2>
                  <p className="text-xs text-slate-500">{activeEmployee.role}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddBillModal(true)}
                  className="px-4 py-2.5 rounded-2xl bg-indigo-600 text-white text-sm font-black flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  {t.addNewBillBtn}
                </button>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white rounded-2xl border border-slate-200 p-3.5">
                  <div className="text-[11px] font-bold text-slate-500">Invoices</div>
                  <div className="text-lg font-black mt-0.5">{visibleEmpBills.length}</div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-3.5">
                  <div className="text-[11px] font-bold text-slate-500">Total Uploaded</div>
                  <div className="text-lg font-black mt-0.5">{formatINR(totalUploadedAmt)}</div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-3.5">
                  <div className="text-[11px] font-bold text-emerald-700">Total Paid</div>
                  <div className="text-lg font-black text-emerald-700 mt-0.5">{formatINR(totalPaidAmt)}</div>
                </div>
              </div>
              {perms.canViewInvestments && (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center justify-between text-xs font-bold">
                  <span>{t.totalMoneyIn}</span>
                  <span className="text-emerald-700 font-black">{formatINR(totalMoneyIn)}</span>
                </div>
              )}
              <div className="bg-white rounded-3xl border border-slate-200 p-4 space-y-2.5">
                <h3 className="text-sm font-black">
                  {perms.canViewAllInvoices ? 'All Invoices' : 'My Uploaded Invoices'} ({visibleEmpBills.length})
                </h3>
                {visibleEmpBills.length === 0 ? (
                  <div className="text-xs text-slate-500 font-bold py-3 text-center">No invoices uploaded yet.</div>
                ) : (
                  visibleEmpBills.map((bill) => (
                    <div key={bill.id} className="p-3 rounded-2xl border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="font-black text-xs">{bill.vendorName} • {bill.invoiceNumber}</div>
                        <div className="text-[11px] text-slate-500 font-semibold">
                          {bill.category} • {bill.date} {perms.canViewAllInvoices ? `• ${t.byLabel} ${bill.submittedByName}` : ''}
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-black mr-1">{formatINR(bill.totalAmount)}</span>
                        <StatusPill status={bill.approvalStatus} t={t} />
                        <StatusPill status={bill.settlementStatus} t={t} />
                        {canManageBill && (
                          <button
                            type="button"
                            onClick={() => setInspectBill(bill)}
                            className="px-2.5 py-1 rounded-xl bg-slate-900 text-white text-[11px] font-extrabold flex items-center gap-1"
                          >
                            <Eye className="w-3 h-3" />
                            {t.manage}
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })()}

        {/* ==================== VENDOR PORTAL ==================== */}
        {activeRole === 'vendor' && (
          <VendorSimplePortal
            t={t}
            vendors={vendors}
            categories={categories}
            bills={bills}
            activeVendor={activeVendor}
            onSubmit={handleAddBill}
            showToast={showToast}
          />
        )}
      </main>

      {/* Modals */}
      {showSecurityModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-black flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-indigo-600" />
                Owner Security
              </h3>
              <button type="button" onClick={() => setShowSecurityModal(false)} className="p-1.5 rounded-lg bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2">
              {isBiometricAvailable() && (
                <button
                  type="button"
                  onClick={handleEnableBiometric}
                  className="w-full py-2.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-black flex items-center justify-center gap-2"
                >
                  <Fingerprint className="w-4 h-4" />
                  {bioRegistered ? 'Re-register Fingerprint / Face ID' : 'Enable Fingerprint / Face ID'}
                </button>
              )}
              <button
                type="button"
                onClick={handleLockOwnerPortal}
                className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-black flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" />
                Lock Owner Portal Now
              </button>
            </div>
            <form onSubmit={handleChangeOwnerPin} className="pt-3 border-t border-slate-200 space-y-2.5">
              <div className="text-xs font-black text-slate-800">Change 6-Digit Owner PIN</div>
              <input
                type="password"
                inputMode="numeric"
                maxLength={6}
                required
                value={oldPinInput}
                onChange={(e) => setOldPinInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="Current 6-digit PIN"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold"
              />
              <input
                type="password"
                inputMode="numeric"
                maxLength={6}
                required
                value={newPinInput}
                onChange={(e) => setNewPinInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="New 6-digit PIN"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold"
              />
              {pinChangeMsg && <div className="text-[11px] font-bold text-indigo-700">{pinChangeMsg}</div>}
              <button type="submit" className="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-black">
                Update PIN
              </button>
            </form>
          </div>
        </div>
      )}

      {showInstallModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-start gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-black leading-tight text-indigo-950">{t.installTipTitle}</h3>
                  <p className="text-[11px] font-semibold text-indigo-800/80">{t.installTipSubtitle}</p>
                </div>
              </div>
              <button type="button" onClick={() => setShowInstallModal(false)} className="p-1.5 rounded-lg bg-slate-100">
                <X className="w-4 h-4" />
              </button>
            </div>
            {deferredInstallPrompt ? (
              <button
                type="button"
                onClick={handleOneTapInstall}
                className="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-black flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                {t.installBtn}
              </button>
            ) : (
              <div className="space-y-2 text-xs text-slate-700 font-semibold">
                <p>• {t.installAndroid}</p>
                <p>• {t.installIos}</p>
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                dismissInstallTip();
                setShowInstallModal(false);
              }}
              className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-extrabold"
            >
              {t.installGotIt}
            </button>
          </div>
        </div>
      )}

      {showHelpModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-start gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-black leading-tight text-slate-900">{t.helpTitle}</h3>
                  <p className="text-[11px] font-bold text-indigo-700">{currentHelpContent.title}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setShowHelpModal(false);
                }}
                className="p-1.5 rounded-lg bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <button
              type="button"
              onClick={handleToggleSpeakHelp}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-black flex items-center justify-center gap-2 transition ${
                isSpeaking
                  ? 'bg-rose-600 text-white'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              {isSpeaking ? <Square className="w-4 h-4 fill-current" /> : <Volume2 className="w-4 h-4" />}
              {isSpeaking ? t.stopVoice : t.listenGuide}
            </button>
            <ol className="space-y-2.5">
              {currentHelpContent.steps.map((step, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs font-semibold text-slate-700">
                  <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                setShowHelpModal(false);
              }}
              className="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-black"
            >
              {t.helpClose}
            </button>
          </div>
        </div>
      )}

      {shareModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-black">{t.shareLinkTitle}</h3>
              <button type="button" onClick={() => setShareModal(null)} className="p-1.5 rounded-lg bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-xs font-bold text-slate-600">{shareModal.label}</div>
            <input
              type="text"
              readOnly
              value={shareModal.url}
              onFocus={(e) => e.target.select()}
              className="w-full rounded-xl border border-indigo-300 bg-indigo-50/40 px-3 py-2.5 text-xs font-bold text-slate-900"
            />
            <p className="text-[11px] text-slate-500">{t.shareLinkHint}</p>
            <button
              type="button"
              onClick={async () => {
                if (navigator.share) {
                  try {
                    await navigator.share({
                      title: `${t.appTitle} — ${shareModal.label}`,
                      text: `Open your ${shareModal.label} portal link for ${t.appTitle}:`,
                      url: shareModal.url,
                    });
                  } catch {
                    // user cancelled share sheet
                  }
                } else {
                  const ok = await copyTextSafely(shareModal.url);
                  if (ok) showToast(`${t.copiedLink}: ${shareModal.label}`);
                }
              }}
              className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-black flex items-center justify-center gap-1.5"
            >
              <Share2 className="w-4 h-4" />
              {t.shareBtn}
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={async () => {
                  const ok = await copyTextSafely(shareModal.url);
                  if (ok) showToast(`${t.copiedLink}: ${shareModal.label}`);
                }}
                className="py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-black flex items-center justify-center gap-1"
              >
                <Copy className="w-3.5 h-3.5" />
                {t.copiedLink.replace('Copied', 'Copy')}
              </button>
              <button
                type="button"
                onClick={() => setShareModal(null)}
                className="py-2.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-extrabold"
              >
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddBillModal && (
        <EasyAddBillModal
          t={t}
          isAdmin={activeRole === 'admin' && !isLockedPortalSession}
          roleFolder={activeRole === 'admin' && !isLockedPortalSession ? 'Admin' : activePartner ? 'Partners' : 'Employees'}
          personName={activeRole === 'admin' && !isLockedPortalSession ? 'Owner' : activePartner?.name || activeEmployee?.name || 'General'}
          categories={categories}
          onClose={() => setShowAddBillModal(false)}
          onSave={handleAddBill}
          showToast={showToast}
        />
      )}
      {showAddMoneyModal && (
        <AddMoneyModal t={t} banks={banks} partners={partners} onClose={() => setShowAddMoneyModal(false)} onSave={handleAddMoney} />
      )}
      {showAddBankModal && <AddBankModal t={t} onClose={() => setShowAddBankModal(false)} onSave={handleAddBank} />}
      {showAddPartnerModal && (
        <AddPartnerModal t={t} onClose={() => setShowAddPartnerModal(false)} onSave={handleAddPartner} defaultNumber={partners.length + 1} />
      )}
      {showAddEmployeeModal && (
        <AddEmployeeModal t={t} onClose={() => setShowAddEmployeeModal(false)} onSave={handleAddEmployee} defaultNumber={employees.length + 1} />
      )}
      {showAddVendorModal && (
        <AddVendorModal t={t} categories={categories} onClose={() => setShowAddVendorModal(false)} onSave={handleAddVendor} />
      )}
      {editTarget && (
        <EditEntityModal
          t={t}
          target={editTarget}
          categories={categories}
          onClose={() => setEditTarget(null)}
          onSave={handleSaveEdit}
        />
      )}
      {inspectBill && (
        <EasyBillViewerModal
          t={t}
          bill={inspectBill}
          categories={categories}
          permissions={
            activeRole === 'admin' && !isLockedPortalSession
              ? { canEditInvoices: true, canApproveBills: true, canMarkPaid: true }
              : activeEmployee?.permissions || { canEditInvoices: false, canApproveBills: false, canMarkPaid: false }
          }
          roleFolder={
            inspectBill.submittedByRole === 'admin'
              ? 'Admin'
              : inspectBill.submittedByRole?.startsWith('partner-')
              ? 'Partners'
              : inspectBill.submittedByRole?.startsWith('emp-')
              ? 'Employees'
              : 'Vendors'
          }
          personName={inspectBill.submittedByName || 'General'}
          onClose={() => setInspectBill(null)}
          onUpdate={handleUpdateBill}
          showToast={showToast}
        />
      )}

      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-black">{t.confirmDelete}</h3>
            <p className="text-sm text-slate-600">
              {t.removeConfirm} <span className="font-black">{deleteTarget.name}</span>?
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setDeleteTarget(null)} className="py-2 rounded-xl bg-slate-100 text-xs font-extrabold">
                {t.cancel}
              </button>
              <button type="button" onClick={handleConfirmDelete} className="py-2 rounded-xl bg-rose-600 text-white text-xs font-black">
                {t.delete}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 5. SUB-COMPONENTS & MODALS
// ============================================================================
function VendorSimplePortal({ t, vendors, categories, bills, activeVendor, onSubmit, showToast }) {
  const [vendorName, setVendorName] = useState(activeVendor?.name || '');
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [category, setCategory] = useState(activeVendor?.defaultCategory || categories[0] || 'Materials');
  const [customCategory, setCustomCategory] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [invoiceFile, setInvoiceFile] = useState(null);
  const [invoiceFileObj, setInvoiceFileObj] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [lookupNo, setLookupNo] = useState('');

  useEffect(() => {
    if (activeVendor?.name && !vendorName) {
      setVendorName(activeVendor.name);
      if (activeVendor.defaultCategory) setCategory(activeVendor.defaultCategory);
    }
  }, [activeVendor, vendorName]);

  const foundBill = useMemo(() => {
    const q = lookupNo.trim().toLowerCase();
    if (!q) return null;
    return bills.find((b) => b.invoiceNumber.toLowerCase() === q) || null;
  }, [lookupNo, bills]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const finalCat = category === '__OTHER__' ? customCategory.trim() : category;
    if (!vendorName.trim() || !totalAmount || !finalCat) return;
    setUploading(true);
    if (invoiceFileObj) {
      await uploadToDualGoogleDrives(invoiceFileObj, {
        roleFolder: 'Vendors',
        personName: vendorName.trim(),
        vendorName: vendorName.trim(),
        invoiceNumber: invoiceNumber.trim() || 'BILL',
        docType: 'bill',
      });
      showToast(t.syncSuccess);
    }
    onSubmit({
      vendorName: vendorName.trim(),
      invoiceNumber: invoiceNumber.trim(),
      category: finalCat,
      totalAmount: Number(totalAmount),
      invoiceFile,
    });
    setVendorName(activeVendor?.name || '');
    setInvoiceNumber('');
    setCustomCategory('');
    setTotalAmount('');
    setInvoiceFile(null);
    setInvoiceFileObj(null);
    setUploading(false);
  };

  return (
    <div className="space-y-4">
      {activeVendor && (
        <div className="bg-white rounded-3xl border border-slate-200 p-5 flex flex-wrap justify-between items-center gap-3">
          <div>
            <div className="text-xs font-extrabold text-emerald-700 uppercase">{t.vendorPortal}</div>
            <h2 className="text-xl font-black">{activeVendor.name}</h2>
            {activeVendor.defaultCategory && (
              <p className="text-xs text-slate-500">{activeVendor.defaultCategory}</p>
            )}
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200 p-5 space-y-3">
          <h2 className="text-lg font-black">{t.vendorBillPortal}</h2>
          <select
            onChange={(e) => {
              const v = vendors.find((x) => x.id === e.target.value);
              if (v) {
                setVendorName(v.name);
                setCategory(v.defaultCategory || categories[0]);
              }
            }}
            className="w-full rounded-xl border border-indigo-200 bg-indigo-50/50 px-3 py-2 text-sm font-bold"
          >
            <option value="">{t.selectVendorOpt}</option>
            {vendors.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
          </select>
          <input type="text" required value={vendorName} onChange={(e) => setVendorName(e.target.value)} placeholder={t.shopNamePlaceholder} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold" />
          <div className="grid grid-cols-2 gap-2">
            <input type="text" required value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} placeholder={t.invoicePlaceholder} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold" />
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold bg-white">
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              <option value="__OTHER__">{t.otherCategoryOpt}</option>
            </select>
          </div>
          {category === '__OTHER__' && (
            <input type="text" required value={customCategory} onChange={(e) => setCustomCategory(e.target.value)} placeholder={t.writeCategoryPlaceholder} className="w-full rounded-xl border border-indigo-300 px-3 py-2.5 text-sm font-bold" />
          )}
          <input type="number" required min="1" value={totalAmount} onChange={(e) => setTotalAmount(e.target.value)} placeholder={t.totalAmountPlaceholder} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold" />
          <div className="grid grid-cols-2 gap-2">
            <label className="cursor-pointer py-2 px-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-extrabold flex items-center justify-center gap-1">
              <Camera className="w-4 h-4" />{t.takePhotoBtn}
              <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => { const f = e.target.files?.[0] || null; setInvoiceFileObj(f); setInvoiceFile(f?.name || null); }} />
            </label>
            <label className="cursor-pointer py-2 px-3 rounded-xl bg-slate-100 border border-slate-300 text-slate-800 text-xs font-extrabold flex items-center justify-center gap-1">
              <Upload className="w-4 h-4" />{t.uploadFileBtn}
              <input type="file" accept="image/*,application/pdf" className="hidden" onChange={(e) => { const f = e.target.files?.[0] || null; setInvoiceFileObj(f); setInvoiceFile(f?.name || null); }} />
            </label>
          </div>
          {invoiceFile && <div className="text-xs font-bold text-emerald-700">{t.attached}: {invoiceFile}</div>}
          <button type="submit" disabled={uploading} className="w-full py-3 rounded-2xl bg-indigo-600 text-white font-black text-sm">
            {uploading ? t.syncingDrive : t.submitBillBtn}
          </button>
        </form>

        <div className="bg-white rounded-3xl border border-slate-200 p-5 space-y-3">
          <h3 className="text-base font-black">{t.checkBillStatus}</h3>
          <input type="text" value={lookupNo} onChange={(e) => setLookupNo(e.target.value)} placeholder={t.enterInvoicePlaceholder} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold" />
          {foundBill && (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex justify-between font-black text-sm"><span>{foundBill.vendorName}</span><span>{formatINR(foundBill.totalAmount)}</span></div>
              <div className="flex gap-2"><StatusPill status={foundBill.approvalStatus} t={t} /><StatusPill status={foundBill.settlementStatus} t={t} /></div>
            </div>
          )}
          <div className="pt-3 border-t border-slate-200 space-y-2">
            <h4 className="text-xs font-black text-slate-800">My Uploaded Invoices ({bills.length})</h4>
            {bills.length === 0 ? (
              <div className="text-xs text-slate-500 font-semibold">No invoices uploaded yet.</div>
            ) : (
              bills.slice(0, 20).map((b) => (
                <div key={b.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap justify-between items-center gap-2 text-xs">
                  <div>
                    <div className="font-black">{b.invoiceNumber}</div>
                    <div className="text-[10px] text-slate-500">{b.date} • {b.category}</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-black">{formatINR(b.totalAmount)}</span>
                    <StatusPill status={b.approvalStatus} t={t} />
                    <StatusPill status={b.settlementStatus} t={t} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function EasyAddBillModal({ t, isAdmin, roleFolder, personName, categories, onClose, onSave, showToast }) {
  const [vendorName, setVendorName] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [category, setCategory] = useState(categories[0] || 'Materials');
  const [customCategory, setCustomCategory] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [paymentMode, setPaymentMode] = useState('UPI');
  const [invoiceFile, setInvoiceFile] = useState(null);
  const [invoiceFileObj, setInvoiceFileObj] = useState(null);
  const [receiptFile, setReceiptFile] = useState(null);
  const [receiptFileObj, setReceiptFileObj] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const finalCat = category === '__OTHER__' ? customCategory.trim() : category;
    if (!vendorName.trim() || !totalAmount || !finalCat) return;
    setUploading(true);
    const uploads = [];
    if (invoiceFileObj) {
      uploads.push(
        uploadToDualGoogleDrives(invoiceFileObj, {
          roleFolder,
          personName,
          vendorName: vendorName.trim(),
          invoiceNumber: invoiceNumber.trim() || 'BILL',
          docType: 'bill',
        })
      );
    }
    if (receiptFileObj) {
      uploads.push(
        uploadToDualGoogleDrives(receiptFileObj, {
          roleFolder,
          personName,
          vendorName: vendorName.trim(),
          invoiceNumber: invoiceNumber.trim() || 'BILL',
          docType: 'receipt',
        })
      );
    }
    if (uploads.length > 0) {
      await Promise.allSettled(uploads);
      showToast(t.syncSuccess);
    }
    onSave({
      vendorName: vendorName.trim(),
      invoiceNumber: invoiceNumber.trim(),
      category: finalCat,
      totalAmount: Number(totalAmount),
      paymentMode,
      invoiceFile,
      receiptFile,
    });
    setUploading(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4 overflow-y-auto">
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl max-w-md w-full p-6 space-y-3 shadow-2xl my-auto">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-black">{t.addNewBillBtn}</h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg bg-slate-100"><X className="w-5 h-5" /></button>
        </div>
        <input type="text" required value={vendorName} onChange={(e) => setVendorName(e.target.value)} placeholder={t.vendorNamePlaceholder} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold" />
        <div className="grid grid-cols-2 gap-2">
          <input type="text" value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} placeholder={t.billOptionalPlaceholder} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm" />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold bg-white">
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            <option value="__OTHER__">{t.otherCategoryOpt}</option>
          </select>
        </div>
        {category === '__OTHER__' && (
          <input type="text" required value={customCategory} onChange={(e) => setCustomCategory(e.target.value)} placeholder={t.writeCategoryPlaceholder} className="w-full rounded-xl border border-indigo-300 px-3 py-2.5 text-sm font-bold" />
        )}
        <input type="number" required min="1" value={totalAmount} onChange={(e) => setTotalAmount(e.target.value)} placeholder={t.totalAmountPlaceholder} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold" />
        <div className="flex flex-wrap gap-1.5">
          {PAYMENT_MODES.map((m) => (
            <button key={m} type="button" onClick={() => setPaymentMode(m)} className={`px-3 py-1 rounded-xl text-xs font-extrabold border ${paymentMode === m ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-700'}`}>{m}</button>
          ))}
        </div>

        <div className="p-3 rounded-2xl bg-indigo-50/60 border border-indigo-100 space-y-2">
          <div className="text-[11px] font-black text-indigo-900">1. Shop Invoice / Bill</div>
          <div className="grid grid-cols-2 gap-2">
            <label className="cursor-pointer py-2 px-3 rounded-xl bg-white border border-indigo-200 text-indigo-800 text-xs font-extrabold flex items-center justify-center gap-1">
              <Camera className="w-4 h-4" />{t.takePhotoBtn}
              <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => { const f = e.target.files?.[0] || null; setInvoiceFileObj(f); setInvoiceFile(f?.name || null); }} />
            </label>
            <label className="cursor-pointer py-2 px-3 rounded-xl bg-white border border-slate-300 text-slate-800 text-xs font-extrabold flex items-center justify-center gap-1">
              <Upload className="w-4 h-4" />{t.uploadFileBtn}
              <input type="file" accept="image/*,application/pdf" className="hidden" onChange={(e) => { const f = e.target.files?.[0] || null; setInvoiceFileObj(f); setInvoiceFile(f?.name || null); }} />
            </label>
          </div>
          {invoiceFile && <div className="text-[11px] font-bold text-emerald-700">{t.attached}: {invoiceFile}</div>}
        </div>

        <div className="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-100 space-y-2">
          <div className="text-[11px] font-black text-emerald-900">2. Payment / Card Slip (Optional)</div>
          <div className="grid grid-cols-2 gap-2">
            <label className="cursor-pointer py-2 px-3 rounded-xl bg-white border border-emerald-200 text-emerald-800 text-xs font-extrabold flex items-center justify-center gap-1">
              <Camera className="w-4 h-4" />{t.snapReceipt}
              <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => { const f = e.target.files?.[0] || null; setReceiptFileObj(f); setReceiptFile(f?.name || null); }} />
            </label>
            <label className="cursor-pointer py-2 px-3 rounded-xl bg-white border border-slate-300 text-slate-800 text-xs font-extrabold flex items-center justify-center gap-1">
              <Upload className="w-4 h-4" />{t.uploadFileBtn}
              <input type="file" accept="image/*,application/pdf" className="hidden" onChange={(e) => { const f = e.target.files?.[0] || null; setReceiptFileObj(f); setReceiptFile(f?.name || null); }} />
            </label>
          </div>
          {receiptFile && <div className="text-[11px] font-bold text-emerald-700">{t.attached}: {receiptFile}</div>}
        </div>

        <button type="submit" disabled={uploading} className="w-full py-3 rounded-2xl bg-indigo-600 text-white font-black text-sm">
          {uploading ? t.syncingDrive : isAdmin ? t.saveApprovedBill : t.saveBill}
        </button>
      </form>
    </div>
  );
}

function AddMoneyModal({ t, banks, partners, onClose, onSave }) {
  const [contributor, setContributor] = useState('Owner (Admin)');
  const [amount, setAmount] = useState('');
  const [bankId, setBankId] = useState(banks[0]?.id || 'CASH');
  const [customMode, setCustomMode] = useState('');
  const [note, setNote] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount) return;
    let paymentMode = 'Cash';
    if (bankId === 'CASH') paymentMode = 'Cash';
    else if (bankId === 'BANK_TRANSFER') paymentMode = 'Bank Transfer';
    else if (bankId === 'UPI') paymentMode = 'UPI';
    else if (bankId === 'CHEQUE') paymentMode = 'Cheque';
    else if (bankId === '__OTHER__') paymentMode = customMode.trim() || 'Other';
    else {
      const bank = banks.find((b) => b.id === bankId);
      paymentMode = bank ? `${bank.name} (•••• ${bank.last4})` : 'Bank Account';
    }
    onSave({
      contributor,
      amount: Number(amount),
      bankId,
      paymentMode,
      note: note.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl max-w-md w-full p-6 space-y-3 shadow-2xl">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-black">{t.addMoneyBtn}</h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>
        <select
          value={contributor}
          onChange={(e) => setContributor(e.target.value)}
          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold bg-white"
        >
          <option value="Owner (Admin)">{t.ownerRole}</option>
          {partners.map((p) => (
            <option key={p.id} value={p.name}>{p.name}</option>
          ))}
        </select>
        <input
          type="number"
          required
          min="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder={t.totalAmountPlaceholder}
          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold"
        />
        <select
          value={bankId}
          onChange={(e) => setBankId(e.target.value)}
          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold bg-white"
        >
          {banks.map((b) => (
            <option key={b.id} value={b.id}>{b.name} (•••• {b.last4})</option>
          ))}
          <option value="CASH">Cash</option>
          <option value="BANK_TRANSFER">Bank Transfer</option>
          <option value="UPI">UPI</option>
          <option value="CHEQUE">Cheque</option>
          <option value="__OTHER__">Other (Write your own)</option>
        </select>
        {bankId === '__OTHER__' && (
          <input
            type="text"
            required
            value={customMode}
            onChange={(e) => setCustomMode(e.target.value)}
            placeholder="Write payment method (e.g. RTGS, Gold, Loan)"
            className="w-full rounded-xl border border-indigo-300 px-3 py-2.5 text-sm font-bold"
          />
        )}
        <textarea
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Transaction details / Note (UTR #, Cheque #, sender info...)"
          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-semibold resize-none"
        />
        <button type="submit" className="w-full py-3 rounded-2xl bg-emerald-600 text-white font-black text-sm">
          {t.save}
        </button>
      </form>
    </div>
  );
}

function AddBankModal({ t, onClose, onSave }) {
  const [name, setName] = useState('');
  const [nickname, setNickname] = useState('');
  const [last4, setLast4] = useState('');
  const [balance, setBalance] = useState('');
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
      <form onSubmit={(e) => { e.preventDefault(); if (name.trim()) onSave({ name: name.trim(), nickname: nickname.trim() || 'Account', last4: last4.slice(-4) || '0000', balance: Number(balance || 0) }); }} className="bg-white rounded-3xl max-w-md w-full p-6 space-y-3 shadow-2xl">
        <div className="flex justify-between items-center"><h3 className="text-lg font-black">{t.addBankBtn}</h3><button type="button" onClick={onClose} className="p-1.5 rounded-lg bg-slate-100"><X className="w-5 h-5" /></button></div>
        <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder={t.bankNamePlaceholder} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold" />
        <input type="text" value={nickname} onChange={(e) => setNickname(e.target.value)} placeholder={t.nicknamePlaceholder} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm" />
        <div className="grid grid-cols-2 gap-2">
          <input type="text" maxLength={4} value={last4} onChange={(e) => setLast4(e.target.value)} placeholder={t.last4Placeholder} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm" />
          <input type="number" value={balance} onChange={(e) => setBalance(e.target.value)} placeholder={t.balancePlaceholder} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold" />
        </div>
        <button type="submit" className="w-full py-3 rounded-2xl bg-indigo-600 text-white font-black text-sm">{t.saveBank}</button>
      </form>
    </div>
  );
}

function AddPartnerModal({ t, onClose, onSave, defaultNumber }) {
  const [name, setName] = useState(`Partner ${defaultNumber}`);
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
      <form onSubmit={(e) => { e.preventDefault(); if (name.trim()) onSave({ name }); }} className="bg-white rounded-3xl max-w-md w-full p-6 space-y-3 shadow-2xl">
        <div className="flex justify-between items-center"><h3 className="text-lg font-black">{t.addPartnerTitle}</h3><button type="button" onClick={onClose} className="p-1.5 rounded-lg bg-slate-100"><X className="w-5 h-5" /></button></div>
        <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold" />
        <button type="submit" className="w-full py-3 rounded-2xl bg-indigo-600 text-white font-black text-sm">{t.savePartner}</button>
      </form>
    </div>
  );
}

function AddEmployeeModal({ t, onClose, onSave, defaultNumber }) {
  const [name, setName] = useState(`Employee ${defaultNumber}`);
  const [role, setRole] = useState('Staff');
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
      <form onSubmit={(e) => { e.preventDefault(); if (name.trim()) onSave({ name, role }); }} className="bg-white rounded-3xl max-w-md w-full p-6 space-y-3 shadow-2xl">
        <div className="flex justify-between items-center"><h3 className="text-lg font-black">{t.addEmployeeTitle}</h3><button type="button" onClick={onClose} className="p-1.5 rounded-lg bg-slate-100"><X className="w-5 h-5" /></button></div>
        <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold" />
        <input type="text" value={role} onChange={(e) => setRole(e.target.value)} placeholder={t.rolePlaceholder} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm" />
        <button type="submit" className="w-full py-3 rounded-2xl bg-amber-500 text-slate-950 font-black text-sm">{t.saveEmployee}</button>
      </form>
    </div>
  );
}

function AddVendorModal({ t, categories, onClose, onSave }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [defaultCategory, setDefaultCategory] = useState(categories?.[0] || 'Materials');
  const [customCategory, setCustomCategory] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalCat = defaultCategory === '__OTHER__' ? customCategory.trim() : defaultCategory;
    if (name.trim() && finalCat) {
      onSave({ name: name.trim(), phone: phone.trim(), defaultCategory: finalCat });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl max-w-md w-full p-6 space-y-3 shadow-2xl">
        <div className="flex justify-between items-center"><h3 className="text-lg font-black">{t.addVendorTitle}</h3><button type="button" onClick={onClose} className="p-1.5 rounded-lg bg-slate-100"><X className="w-5 h-5" /></button></div>
        <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder={t.vendorNamePlaceholder} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold" />
        <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t.phonePlaceholder} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm" />
        <select value={defaultCategory} onChange={(e) => setDefaultCategory(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold bg-white">
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          <option value="__OTHER__">{t.otherCategoryOpt}</option>
        </select>
        {defaultCategory === '__OTHER__' && (
          <input
            type="text"
            required
            value={customCategory}
            onChange={(e) => setCustomCategory(e.target.value)}
            placeholder={t.writeCategoryPlaceholder}
            className="w-full rounded-xl border border-indigo-300 px-3 py-2.5 text-sm font-bold"
          />
        )}
        <button type="submit" className="w-full py-3 rounded-2xl bg-emerald-600 text-white font-black text-sm">{t.saveVendor}</button>
      </form>
    </div>
  );
}

function EditEntityModal({ t, target, categories, onClose, onSave }) {
  const isBank = target.type === 'bank';
  const isCategory = target.type === 'category';
  const isPartner = target.type === 'partner';
  const isEmployee = target.type === 'employee';
  const isVendor = target.type === 'vendor';

  const [name, setName] = useState(target.data.name || '');
  const [nickname, setNickname] = useState(target.data.nickname || '');
  const [last4, setLast4] = useState(target.data.last4 || '');
  const [balance, setBalance] = useState(target.data.balance ?? '');
  const [role, setRole] = useState(target.data.role || 'Staff');
  const [phone, setPhone] = useState(target.data.phone || '');
  const [defaultCategory, setDefaultCategory] = useState(
    categories.includes(target.data.defaultCategory) ? target.data.defaultCategory : categories[0] || 'Materials'
  );
  const [customCategory, setCustomCategory] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (isBank) {
      onSave({ name, nickname, last4, balance });
    } else if (isCategory) {
      onSave({ name });
    } else if (isVendor) {
      const finalCat = defaultCategory === '__OTHER__' ? customCategory.trim() : defaultCategory;
      if (!finalCat) return;
      onSave({ name, phone, defaultCategory: finalCat });
    } else if (isEmployee) {
      onSave({ name, role });
    } else {
      onSave({ name });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl max-w-md w-full p-6 space-y-3 shadow-2xl">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-black">
            {isBank
              ? 'Edit Bank Account'
              : isCategory
              ? 'Edit Category'
              : isPartner
              ? 'Edit Partner'
              : isEmployee
              ? 'Edit Employee'
              : 'Edit Vendor'}
          </h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={isBank ? t.bankNamePlaceholder : isCategory ? 'Category Name' : 'Name'}
          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold"
        />
        {isBank && (
          <>
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder={t.nicknamePlaceholder}
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                maxLength={4}
                value={last4}
                onChange={(e) => setLast4(e.target.value)}
                placeholder={t.last4Placeholder}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
              />
              <input
                type="number"
                value={balance}
                onChange={(e) => setBalance(e.target.value)}
                placeholder={t.balancePlaceholder}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold"
              />
            </div>
          </>
        )}
        {isEmployee && (
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder={t.rolePlaceholder}
            className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
          />
        )}
        {isVendor && (
          <>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t.phonePlaceholder}
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
            />
            <select
              value={defaultCategory}
              onChange={(e) => setDefaultCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold bg-white"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
              <option value="__OTHER__">{t.otherCategoryOpt}</option>
            </select>
            {defaultCategory === '__OTHER__' && (
              <input
                type="text"
                required
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                placeholder={t.writeCategoryPlaceholder}
                className="w-full rounded-xl border border-indigo-300 px-3 py-2.5 text-sm font-bold"
              />
            )}
          </>
        )}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="py-2.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-extrabold"
          >
            {t.cancel}
          </button>
          <button
            type="submit"
            className="py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-black"
          >
            {t.save}
          </button>
        </div>
      </form>
    </div>
  );
}

function EasyBillViewerModal({ t, bill, categories, permissions, roleFolder, personName, onClose, onUpdate, showToast }) {
  const canEdit = permissions?.canEditInvoices !== false;
  const canApprove = permissions?.canApproveBills !== false;
  const canMarkPaid = permissions?.canMarkPaid !== false;

  const [utr, setUtr] = useState(bill.utr || '');
  const [receiptFile, setReceiptFile] = useState(bill.receiptFile || null);
  const [receiptFileObj, setReceiptFileObj] = useState(null);
  const [uploading, setUploading] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [editVendor, setEditVendor] = useState(bill.vendorName || '');
  const [editInvoice, setEditInvoice] = useState(bill.invoiceNumber || '');
  const [editCategory, setEditCategory] = useState(bill.category || categories[0] || 'Materials');
  const [editAmount, setEditAmount] = useState(String(bill.totalAmount || ''));
  const [editMode, setEditMode] = useState(bill.paymentMode || 'UPI');

  const handleSaveBillEdit = () => {
    if (!editVendor.trim() || !editAmount) return;
    onUpdate(bill.id, {
      vendorName: editVendor.trim(),
      invoiceNumber: editInvoice.trim() || bill.invoiceNumber,
      category: editCategory,
      totalAmount: Number(editAmount),
      paymentMode: editMode,
      editedNote: `Edited bill details (${editVendor.trim()}, ${formatINR(editAmount)})`,
    });
    setIsEditing(false);
    showToast('Bill updated ✓');
  };

  const handleMarkPaid = async () => {
    setUploading(true);
    if (receiptFileObj) {
      await uploadToDualGoogleDrives(receiptFileObj, {
        roleFolder,
        personName,
        date: bill.date,
        vendorName: bill.vendorName,
        invoiceNumber: bill.invoiceNumber,
        docType: 'receipt',
      });
      showToast(t.syncSuccess);
    }
    onUpdate(bill.id, { settlementStatus: 'paid', utr: utr.trim(), receiptFile });
    setUploading(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-3 shadow-2xl my-auto">
        <div className="flex justify-between items-start gap-2">
          <div>
            <h3 className="text-lg font-black">{bill.vendorName}</h3>
            <p className="text-xs text-slate-500 font-semibold">{bill.invoiceNumber} • {formatINR(bill.totalAmount)}</p>
          </div>
          <div className="flex items-center gap-1.5">
            {canEdit && (
              <button
                type="button"
                onClick={() => setIsEditing((v) => !v)}
                className="p-1.5 rounded-lg bg-indigo-50 text-indigo-700"
                title="Edit Bill"
              >
                <Pencil className="w-4 h-4" />
              </button>
            )}
            <button type="button" onClick={onClose} className="p-1.5 rounded-lg bg-slate-100"><X className="w-5 h-5" /></button>
          </div>
        </div>

        {isEditing ? (
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
            <div className="text-xs font-black text-slate-800">Edit Bill Details</div>
            <input
              type="text"
              value={editVendor}
              onChange={(e) => setEditVendor(e.target.value)}
              placeholder={t.vendorNamePlaceholder}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold bg-white"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={editInvoice}
                onChange={(e) => setEditInvoice(e.target.value)}
                placeholder={t.invoicePlaceholder}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold bg-white"
              />
              <select
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold bg-white"
              >
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={editAmount}
                onChange={(e) => setEditAmount(e.target.value)}
                placeholder={t.totalAmountPlaceholder}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold bg-white"
              />
              <select
                value={editMode}
                onChange={(e) => setEditMode(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold bg-white"
              >
                {PAYMENT_MODES.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="py-2 rounded-xl bg-slate-200 text-slate-800 text-xs font-extrabold"
              >
                {t.cancel}
              </button>
              <button
                type="button"
                onClick={handleSaveBillEdit}
                className="py-2 rounded-xl bg-indigo-600 text-white text-xs font-black"
              >
                {t.save}
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex gap-2">
              <StatusPill status={bill.approvalStatus} t={t} />
              <StatusPill status={bill.settlementStatus} t={t} />
            </div>
            {canApprove && (
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => onUpdate(bill.id, { approvalStatus: 'approved' })} className="py-2 rounded-xl bg-emerald-600 text-white text-xs font-black flex items-center justify-center gap-1"><CheckCircle2 className="w-4 h-4" />{t.approve}</button>
                <button type="button" onClick={() => onUpdate(bill.id, { approvalStatus: 'rejected' })} className="py-2 rounded-xl bg-rose-600 text-white text-xs font-black flex items-center justify-center gap-1"><XCircle className="w-4 h-4" />{t.reject}</button>
              </div>
            )}
            {canMarkPaid && (
              <>
                <input type="text" value={utr} onChange={(e) => setUtr(e.target.value)} placeholder={t.utrPlaceholder} className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold" />
                <div className="grid grid-cols-2 gap-2">
                  <label className="cursor-pointer py-2 px-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-extrabold flex items-center justify-center gap-1">
                    <Camera className="w-4 h-4" />{t.snapReceipt}
                    <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => { const f = e.target.files?.[0] || null; setReceiptFileObj(f); setReceiptFile(f?.name || null); }} />
                  </label>
                  <label className="cursor-pointer py-2 px-3 rounded-xl bg-slate-100 border border-slate-300 text-slate-800 text-xs font-extrabold flex items-center justify-center gap-1">
                    <Upload className="w-4 h-4" />{t.uploadFileBtn}
                    <input type="file" accept="image/*,application/pdf" className="hidden" onChange={(e) => { const f = e.target.files?.[0] || null; setReceiptFileObj(f); setReceiptFile(f?.name || null); }} />
                  </label>
                </div>
                {receiptFile && <div className="text-xs font-bold text-emerald-700">{t.receiptLabel}: {receiptFile}</div>}
                <button type="button" disabled={uploading} onClick={handleMarkPaid} className="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-black">
                  {uploading ? t.syncingReceipt : t.markPaidBtn}
                </button>
              </>
            )}
          </>
        )}

        {bill.changes?.length > 0 && (
          <div className="pt-2 border-t border-slate-200 space-y-1.5">
            <div className="text-[11px] font-black text-indigo-900">Change Log (Old → New)</div>
            {bill.changes.map((c, i) => (
              <div key={i} className="p-2 rounded-xl bg-indigo-50/60 border border-indigo-100 text-[11px] text-slate-700">
                <span className="font-black">{c.field}:</span>{' '}
                <span className="line-through text-rose-600">{c.oldValue}</span>{' '}
                <span>→</span>{' '}
                <span className="font-bold text-emerald-700">{c.newValue}</span>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  by {c.changedBy} • {c.timestamp}
                </div>
              </div>
            ))}
          </div>
        )}

        {bill.history?.length > 0 && (
          <div className="pt-2 border-t border-slate-200 space-y-1">
            <div className="text-[11px] font-black">{t.history}</div>
            {bill.history.map((h, i) => (
              <div key={i} className="text-[11px] text-slate-600">• {h}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export const FORM_TYPES = {
  MEMBER: "member_form",
  OFFICIAL: "official_record",
  REFUND: "refund_form",
};

export const FORM_META = {
  [FORM_TYPES.MEMBER]: {
    title: "সদস্য ফর্ম",
    shortTitle: "সদস্য",
    idLabel: "Member ID",
    href: "/forms/member/new",
    description: "রোগীর তথ্য, যার ওপর কাজ করা হচ্ছে, খরচ ও রোগের বিবরণ",
  },
  [FORM_TYPES.OFFICIAL]: {
    title: "অফিসিয়াল রেকর্ড ফর্ম",
    shortTitle: "অফিসিয়াল রেকর্ড",
    idLabel: "Patient ID",
    href: "/forms/official-record/new",
    description: "রোগীর পরিচয়, রেফারেন্স, কাজের ধরন ও অফিস অংশ",
  },
  [FORM_TYPES.REFUND]: {
    title: "টাকা ফেরত ফর্ম",
    shortTitle: "টাকা ফেরত",
    idLabel: "Refund ID",
    href: "/forms/refund/new",
    description: "রোগীর তথ্য, টাকা ফেরতের কারণ ও পরিশোধের তথ্য",
  },
};

export function getFormMeta(formType) {
  return FORM_META[formType] || {
    title: "রেকর্ড",
    shortTitle: "রেকর্ড",
    idLabel: "Record ID",
    href: "/dashboard",
    description: "",
  };
}

export const PROBLEM_TYPES = [
  "বশীকরণ",
  "বিচ্ছেদ",
  "বিবাহ",
  "জিন",
  "যাদু",
  "পারিবারিক সমস্যা",
];

export const PAYMENT_METHODS = [
  "MFS",
  "Hand Cash",
  "bKash",
  "Rocket",
  "Bank Transfer",
];

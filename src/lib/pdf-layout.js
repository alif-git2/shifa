export const PDF_LAYOUTS = {
  official_record: {
    canvas: { width: 1240, height: 1755 },
    pageMm: { width: 210, height: 297 },
    template: "/templates/shifa-record-template-source.pdf",
    editorTemplate: "/templates/shifa-record-template-editor-preview.png",
    dateMode: "dayMonth",
    fields: {
      patientId: { left: 102, top: 527, width: 226, height: 34, fontSize: 22, fontWeight: 700, color: "#064e3b", cover: true, align: "center" },
      formCreatedDate: { left: 387, top: 514, width: 150, height: 51, fontSize: 29, fontWeight: 500, align: "center" },
      workStartDate: { left: 646, top: 514, width: 150, height: 51, fontSize: 29, fontWeight: 500, align: "center" },
      patientName: { left: 239, top: 619, width: 370, height: 60, fontSize: 30, minFontSize: 24, maxChars: 31 },
      age: { left: 755, top: 624, width: 62, height: 55, fontSize: 29, fontWeight: 500, align: "center" },
      motherName: { left: 294, top: 674, width: 320, height: 55, fontSize: 29, minFontSize: 23, maxChars: 27 },
      guardianName: { left: 823, top: 674, width: 295, height: 55, fontSize: 29, minFontSize: 23, maxChars: 25 },
      mobile: { left: 285, top: 726, width: 470, height: 53, fontSize: 29, fontWeight: 500 },
      address: { left: 194, top: 771, width: 957, height: 77, fontSize: 27, minFontSize: 22, maxChars: 74, multiline: true, paddingTop: 7, lineHeight: 1.35 },
      referrerName: { left: 304, top: 970, width: 814, height: 62, fontSize: 30, minFontSize: 23, maxChars: 42 },
      targetName: { left: 160, top: 1085, width: 700, height: 56, fontSize: 29, minFontSize: 23, maxChars: 42 },
      targetGuardianName: { left: 278, top: 1131, width: 580, height: 56, fontSize: 29, minFontSize: 23, maxChars: 36 },
      targetMotherName: { left: 256, top: 1176, width: 603, height: 56, fontSize: 29, minFontSize: 23, maxChars: 38 },
      targetAddress: { left: 170, top: 1216, width: 980, height: 76, fontSize: 27, minFontSize: 22, maxChars: 76, multiline: true, paddingTop: 6, lineHeight: 1.35 },
      otherWorkType: { left: 203, top: 1419, width: 735, height: 48, fontSize: 26, minFontSize: 21, maxChars: 48 },
      officeEndDate: { left: 327, top: 1495, width: 158, height: 56, fontSize: 29, fontWeight: 500, align: "center" },
      parcelDate: { left: 912, top: 1495, width: 158, height: 56, fontSize: 29, fontWeight: 500, align: "center" },
    },
    checks: {
      patientModeOnline: { left: 906, top: 537 },
      patientModeOffline: { left: 1032, top: 537 },
      patientGenderMale: { left: 972, top: 652 },
      patientGenderFemale: { left: 1073, top: 652 },
      targetGenderMale: { left: 972, top: 1110 },
      targetGenderFemale: { left: 1073, top: 1110 },
      workTypeControl: { left: 90, top: 1374 },
      workTypeSeparation: { left: 277, top: 1374 },
      workTypeMarriage: { left: 471, top: 1374 },
      workTypeJinn: { left: 633, top: 1374 },
      workTypeMagic: { left: 780, top: 1374 },
      workTypeFamily: { left: 941, top: 1374 },
    },
    nid: { left: 243, top: 889, cellWidth: 36.3, cellHeight: 45, cells: 20, fontSize: 34 },
  },

member_form: {
  "canvas": {
    "width": 1240,
    "height": 1860
  },
  "pageMm": {
    "width": 210,
    "height": 315
  },
  "template": "/templates/shifa-member-template-source.pdf",
  "editorTemplate": "/templates/shifa-member-template-editor-preview.png",
  "dateMode": "full",
  "fields": {
    "memberId": {
      "left": 200,
      "top": 397,
      "width": 224,
      "height": 51,
      "fontSize": 22,
      "minFontSize": 18,
      "maxChars": 19,
      "fontWeight": 700,
      "color": "#064e3b",
      "cover": false,
      "align": "center"
    },
    "formCreatedDate": {
      "left": 621,
      "top": 414,
      "width": 188,
      "height": 38,
      "fontSize": 20,
      "fontWeight": 500,
      "cover": true,
      "align": "left",
      "lineHeight": 1
    },
    "patientName": {
      "left": 280,
      "top": 509,
      "width": 305,
      "height": 45,
      "fontSize": 25,
      "minFontSize": 19,
      "maxChars": 28,
      "fontWeight": 500
    },
    "guardianName": {
      "left": 277,
      "top": 553,
      "width": 305,
      "height": 45,
      "fontSize": 25,
      "minFontSize": 19,
      "maxChars": 28,
      "fontWeight": 500
    },
    "motherName": {
      "left": 278,
      "top": 595,
      "width": 305,
      "height": 45,
      "fontSize": 25,
      "minFontSize": 19,
      "maxChars": 28,
      "fontWeight": 500
    },
    "village": {
      "left": 279,
      "top": 648,
      "width": 305,
      "height": 45,
      "fontSize": 25,
      "minFontSize": 18,
      "maxChars": 30,
      "multiline": true,
      "cover": false,
      "fontWeight": 500
    },
    "postOffice": {
      "left": 277,
      "top": 681,
      "width": 305,
      "height": 45,
      "fontSize": 25,
      "minFontSize": 18,
      "maxChars": 30,
      "fontWeight": 500
    },
    "upazila": {
      "left": 277,
      "top": 724,
      "width": 305,
      "height": 45,
      "fontSize": 25,
      "minFontSize": 18,
      "maxChars": 30,
      "fontWeight": 500
    },
    "district": {
      "left": 278,
      "top": 767,
      "width": 305,
      "height": 45,
      "fontSize": 25,
      "minFontSize": 18,
      "maxChars": 30,
      "fontWeight": 500
    },
    "targetName": {
      "left": 822,
      "top": 525,
      "width": 328,
      "height": 48,
      "fontSize": 25,
      "minFontSize": 19,
      "maxChars": 29,
      "fontWeight": 500
    },
    "targetGuardianName": {
      "left": 821,
      "top": 579,
      "width": 328,
      "height": 48,
      "fontSize": 25,
      "minFontSize": 19,
      "maxChars": 29,
      "fontWeight": 500
    },
    "targetMotherName": {
      "left": 818,
      "top": 631,
      "width": 328,
      "height": 48,
      "fontSize": 25,
      "minFontSize": 19,
      "maxChars": 29,
      "fontWeight": 500
    },
    "targetAddressFirst": {
      "left": 819,
      "top": 689,
      "width": 328,
      "height": 48,
      "fontSize": 25,
      "minFontSize": 18,
      "maxChars": 27,
      "fontWeight": 500
    },
    "targetAddressRest": {
      "left": 649,
      "top": 754,
      "width": 498,
      "height": 105,
      "fontSize": 25,
      "minFontSize": 18,
      "maxChars": 70,
      "multiline": true,
      "lineHeight": 1.55,
      "paddingTop": 3,
      "fontWeight": 500
    },
    "expensePresent": {
      "left": 418,
      "top": 975,
      "width": 160,
      "height": 42,
      "fontSize": 23,
      "align": "right",
      "paddingRight": 8
    },
    "expenseControl": {
      "left": 422,
      "top": 1013,
      "width": 160,
      "height": 42,
      "fontSize": 23,
      "align": "right",
      "paddingRight": 8
    },
    "expenseSeparation": {
      "left": 422,
      "top": 1048,
      "width": 160,
      "height": 42,
      "fontSize": 23,
      "align": "right",
      "paddingRight": 8
    },
    "expenseJinnMagic": {
      "left": 422,
      "top": 1081,
      "width": 160,
      "height": 42,
      "fontSize": 23,
      "align": "right",
      "paddingRight": 8
    },
    "expenseOther": {
      "left": 423,
      "top": 1118,
      "width": 160,
      "height": 42,
      "fontSize": 23,
      "align": "right",
      "paddingRight": 8
    },
    "expenseTotal": {
      "left": 425,
      "top": 1162,
      "width": 160,
      "height": 42,
      "fontSize": 24,
      "fontWeight": 700,
      "align": "right",
      "paddingRight": 8
    },
    "expensePaid": {
      "left": 425,
      "top": 1200,
      "width": 160,
      "height": 42,
      "fontSize": 24,
      "fontWeight": 700,
      "align": "right",
      "paddingRight": 8
    },
    "expenseDue": {
      "left": 424,
      "top": 1237,
      "width": 160,
      "height": 42,
      "fontSize": 24,
      "fontWeight": 700,
      "align": "right",
      "paddingRight": 8
    },
    "patientSignature": {
      "left": 200,
      "top": 1645,
      "width": 304,
      "height": 43,
      "fontSize": 20,
      "minFontSize": 18,
      "maxChars": 28,
      "align": "center"
    },
    "patientSignatureDate": {
      "left": 279,
      "top": 1691,
      "width": 197,
      "height": 36,
      "fontSize": 20,
      "fontWeight": 500,
      "cover": true,
      "align": "center"
    },
    "practitionerSignature": {
      "left": 830,
      "top": 1644,
      "width": 306,
      "height": 43,
      "fontSize": 20,
      "minFontSize": 18,
      "maxChars": 28,
      "align": "center"
    },
    "practitionerSignatureDate": {
      "left": 876,
      "top": 1690,
      "width": 208,
      "height": 40,
      "fontSize": 20,
      "fontWeight": 500,
      "cover": true,
      "align": "center"
    }
  },
  "checks": {
    "patientModeOnline": {
      "left": 930,
      "top": 425,
      "width": 31,
      "height": 31,
      "strokeWidth": 3.5
    },
    "patientModeOffline": {
      "left": 1050,
      "top": 425,
      "width": 31,
      "height": 31,
      "strokeWidth": 3.5
    },
    "problemControl": {
      "left": 632,
      "top": 947,
      "strokeWidth": 3.5,
      "width": 31,
      "height": 31
    },
    "problemSeparation": {
      "left": 813,
      "top": 947,
      "width": 31,
      "height": 31,
      "strokeWidth": 3.5
    },
    "problemMarriage": {
      "left": 992,
      "top": 947,
      "width": 31,
      "height": 31,
      "strokeWidth": 3.5
    },
    "problemJinn": {
      "left": 632,
      "top": 997,
      "width": 31,
      "height": 31,
      "strokeWidth": 3.5
    },
    "problemMagic": {
      "left": 813,
      "top": 997,
      "width": 31,
      "height": 31,
      "strokeWidth": 3.5
    },
    "problemFamily": {
      "left": 990,
      "top": 994,
      "width": 31,
      "height": 31,
      "strokeWidth": 3.5
    }
  },
  "nid": {
    "left": 265,
    "top": 817,
    "cellWidth": 30.9,
    "cellHeight": 42,
    "cells": 10,
    "fontSize": 25
  }
},

  refund_form: {
    canvas: { width: 1240, height: 1860 },
    pageMm: { width: 210, height: 315 },
    template: "/templates/shifa-refund-template-source.pdf",
    editorTemplate: "/templates/shifa-refund-template-editor-preview.png",
    dateMode: "dayMonth",
    fields: {
      refundId: { left: 88, top: 502, width: 246, height: 52, fontSize: 25, minFontSize: 20, maxChars: 19, fontWeight: 700, color: "#064e3b", cover: true, align: "center" },
      formCreatedDate: { left: 392, top: 502, width: 164, height: 52, fontSize: 25, fontWeight: 500, align: "center" },
      refundDate: { left: 657, top: 502, width: 168, height: 52, fontSize: 25, fontWeight: 500, align: "center" },
      patientName: { left: 252, top: 629, width: 388, height: 52, fontSize: 27, minFontSize: 21, maxChars: 32 },
      age: { left: 724, top: 637, width: 126, height: 52, fontSize: 27, fontWeight: 500, align: "center" },
      guardianName: { left: 258, top: 684, width: 382, height: 52, fontSize: 27, minFontSize: 21, maxChars: 31 },
      motherName: { left: 210, top: 739, width: 430, height: 52, fontSize: 27, minFontSize: 21, maxChars: 35 },
      mobile: { left: 232, top: 794, width: 408, height: 52, fontSize: 27, fontWeight: 500 },
      address: { left: 190, top: 832, width: 948, height: 110, fontSize: 25, minFontSize: 20, maxChars: 82, multiline: true, lineHeight: 1.55, paddingTop: 8 },
      treatmentStartDate: { left: 525, top: 1082, width: 165, height: 48, fontSize: 24, fontWeight: 500, cover: true, align: "center" },
      treatmentEndDate: { left: 816, top: 1082, width: 165, height: 48, fontSize: 24, fontWeight: 500, cover: true, align: "center" },
      contractRefundAmount: { left: 758, top: 1226, width: 190, height: 48, fontSize: 25, fontWeight: 600, cover: true, align: "center" },
      refundAmount: { left: 653, top: 1325, width: 260, height: 54, fontSize: 28, fontWeight: 700, cover: true, align: "center" },
      refundPaymentDate: { left: 308, top: 1445, width: 174, height: 52, fontSize: 25, fontWeight: 500, align: "center" },
      refundPaymentAmount: { left: 850, top: 1445, width: 278, height: 52, fontSize: 26, fontWeight: 600, align: "center" },
      comments: { left: 150, top: 1598, width: 990, height: 50, fontSize: 24, minFontSize: 19, maxChars: 74 },
      patientSignature: { left: 250, top: 1710, width: 266, height: 44, fontSize: 24, minFontSize: 18, maxChars: 25, align: "center" },
      practitionerSignature: { left: 865, top: 1710, width: 266, height: 44, fontSize: 24, minFontSize: 18, maxChars: 25, align: "center" },
    },
    checks: {
      patientModeOnline: { left: 898, top: 521 },
      patientModeOffline: { left: 1028, top: 521 },
      patientGenderMale: { left: 974, top: 647 },
      patientGenderFemale: { left: 1078, top: 647 },
      paymentMfs: { left: 294, top: 1550 },
      paymentCash: { left: 433, top: 1550 },
      paymentBkash: { left: 615, top: 1550 },
      paymentRocket: { left: 790, top: 1550 },
      paymentBank: { left: 966, top: 1550 },
    },
    nid: { left: 232, top: 956, cellWidth: 37.25, cellHeight: 43, cells: 20, fontSize: 30 },
  },
};

export function getPdfLayout(formType) {
  return PDF_LAYOUTS[formType] || PDF_LAYOUTS.official_record;
}

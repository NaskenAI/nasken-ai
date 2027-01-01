// State recording laws, for /resources/ai-scribe-patient-consent-by-state.
//
// Each row was written from the statute it links to, checked on January 1, 2027.
// Recheck the statute before changing a row. Alabama, Arkansas, California,
// Georgia, New Mexico and Tennessee link to republished copies because the
// official pages would not open. Mississippi was read only in a 2004 copy.

export type RecordingLaw = {
  state: string;
  inPerson?: string;
  remote?: string;
  note?: string;
  law: string;
  href: string;
};

// Everyone in the conversation must agree, know or be told.
export const everyoneStates: RecordingLaw[] = [
  {
    state: "California",
    inPerson: "Everyone must agree",
    remote: "Everyone must agree",
    note: "Covers confidential conversations, which a visit is likely to be. Calls on a cell or cordless phone need everyone’s agreement even if they aren’t confidential.",
    law: "Penal Code § 632",
    href: "https://www.legalfix.com/statutes/state-codes/california/code-pen/part-1/title-15/chapter-1-5/section-632",
  },
  {
    state: "Florida",
    inPerson: "Everyone must agree",
    remote: "Everyone must agree",
    law: "Fla. Stat. § 934.03",
    href: "http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0900-0999/0934/Sections/0934.03.html",
  },
  {
    state: "Illinois",
    inPerson: "Everyone must agree to any secret recording",
    remote: "Everyone must agree to any secret recording",
    note: "The law targets recording by stealth or deception, so telling everyone openly is the key step.",
    law: "720 ILCS 5/14-2",
    href: "https://www.ilga.gov/documents/legislation/ilcs/documents/072000050K14-2.htm",
  },
  {
    state: "Maryland",
    inPerson: "Everyone must agree",
    remote: "Everyone must agree",
    law: "Cts. & Jud. Proc. § 10-402",
    href: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gcj&section=10-402&enactments=false",
  },
  {
    state: "Massachusetts",
    inPerson: "Everyone must know",
    remote: "Everyone must know",
    note: "Agreement isn’t required, but asking is the safest way to show they knew.",
    law: "G.L. c. 272, § 99",
    href: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter272/Section99",
  },
  {
    state: "Montana",
    inPerson: "Everyone must know",
    remote: "Everyone must know",
    note: "The law is about hidden devices. Warning everyone first is enough.",
    law: "MCA § 45-8-213",
    href: "https://archive.legmt.gov/bills/mca/title_0450/chapter_0080/part_0020/section_0130/0450-0080-0020-0130.html",
  },
  {
    state: "New Hampshire",
    inPerson: "Everyone must agree",
    remote: "Everyone must agree",
    law: "RSA 570-A:2",
    href: "https://gc.nh.gov/rsa/html/LVIII/570-A/570-A-2.htm",
  },
  {
    state: "Oregon",
    inPerson: "Everyone must be told",
    remote: "Video: everyone must be told. Phone: one person’s agreement is enough",
    note: "The law asks for clear notice, not agreement.",
    law: "ORS 165.540",
    href: "https://www.oregonlegislature.gov/bills_laws/ors/ors165.html",
  },
  {
    state: "Pennsylvania",
    inPerson: "Everyone must agree",
    remote: "Everyone must agree",
    law: "18 Pa.C.S. § 5704",
    href: "https://www.palegis.us/statutes/consolidated/view-statute?txtType=HTM&ttl=18&div=0&chpt=57&iFrame=true",
  },
  {
    state: "Washington",
    inPerson: "Everyone must agree",
    remote: "Everyone must agree",
    note: "Announcing the recording to everyone counts as agreement, if the announcement is recorded too.",
    law: "RCW 9.73.030",
    href: "https://app.leg.wa.gov/rcw/default.aspx?cite=9.73.030",
  },
];

// The answer depends on the type of visit, or the state's laws conflict.
export const mixedStates: RecordingLaw[] = [
  {
    state: "Connecticut",
    inPerson: "One person’s agreement is enough",
    remote: "Phone: everyone agrees, or hears a recorded notice at the start, or hears a repeating beep",
    note: "The phone rule lets the other person sue. It doesn’t mention video visits, so treat them the same way.",
    law: "C.G.S. § 52-570d",
    href: "https://www.cga.ct.gov/current/pub/chap_925.htm",
  },
  {
    state: "Delaware",
    inPerson: "Unclear",
    remote: "Unclear",
    note: "One state law lets a person in the conversation record it. Another requires everyone’s agreement.",
    law: "11 Del. C. § 1335",
    href: "https://delcode.delaware.gov/title11/c005/sc07/index.html",
  },
  {
    state: "Hawaii",
    inPerson: "Unclear",
    remote: "One person’s agreement is enough",
    note: "A separate law limits recording devices in private places, which could include an exam room.",
    law: "HRS § 803-42",
    href: "https://data.capitol.hawaii.gov/hrscurrent/Vol14_Ch0701-0853/HRS0803/HRS_0803-0042.htm",
  },
  {
    state: "Maine",
    inPerson: "Unclear",
    remote: "One person’s agreement is enough",
    note: "A separate law limits recording devices in private places, which could include an exam room.",
    law: "15 M.R.S. § 709",
    href: "https://legislature.maine.gov/statutes/15/title15sec709.html",
  },
  {
    state: "Michigan",
    inPerson: "Unclear",
    remote: "One person’s agreement is probably enough",
    note: "The law reads as if everyone must agree. A state appeals court has said it doesn’t apply to someone in the conversation. A separate law limits recording devices in private places.",
    law: "MCL 750.539c",
    href: "https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-750-539c",
  },
  {
    state: "Missouri",
    inPerson: "Unclear",
    remote: "One person’s agreement is enough",
    note: "The exception for people in the conversation mentions only calls.",
    law: "RSMo § 542.402",
    href: "https://revisor.mo.gov/main/OneSection.aspx?section=542.402",
  },
  {
    state: "Nevada",
    inPerson: "One person’s agreement is enough",
    remote: "Phone: everyone must agree",
    note: "The phone rule comes from Nevada Supreme Court decisions. We found none about video visits, so treat them like calls.",
    law: "NRS 200.620, 200.650",
    href: "https://www.leg.state.nv.us/nrs/nrs-200.html",
  },
];

// One person in the conversation can agree, and the clinician counts.
export const onePersonStates: RecordingLaw[] = [
  {
    state: "Alabama",
    law: "Ala. Code § 13A-11-30",
    href: "https://www.legalfix.com/statutes/state-codes/alabama/title-13a/chapter-11/article-2/section-13a-11-30",
  },
  {
    state: "Alaska",
    law: "Alaska Stat. § 42.20.310",
    href: "https://www.akleg.gov/basis/statutes.asp?media=print&secStart=42.20.300&secEnd=42.20.310",
  },
  {
    state: "Arizona",
    note: "Stricter rules apply to behavioral health. See above.",
    law: "A.R.S. § 13-3005",
    href: "https://www.azleg.gov/ars/13/03005.htm",
  },
  {
    state: "Arkansas",
    law: "Ark. Code § 5-60-120",
    href: "https://www.legalfix.com/statutes/state-codes/arkansas/title-5/subtitle-6/chapter-60/subchapter-1/section-5-60-120",
  },
  {
    state: "Colorado",
    note: "Psychotherapy needs written consent. See above.",
    law: "C.R.S. §§ 18-9-303, 18-9-304",
    href: "https://content.leg.colorado.gov/sites/default/files/images/olls/crs2024-title-18.pdf",
  },
  {
    state: "District of Columbia",
    law: "D.C. Code § 23-542",
    href: "https://code.dccouncil.gov/us/dc/council/code/sections/23-542",
  },
  {
    state: "Georgia",
    note: "Sound only. Saving video of a patient in a private place needs the agreement of everyone shown. For calls with a child, get a parent’s agreement.",
    law: "O.C.G.A. § 16-11-66",
    href: "https://law.onecle.com/georgia/title-16/16-11-66.html",
  },
  {
    state: "Idaho",
    law: "Idaho Code § 18-6702",
    href: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH67/SECT18-6702/",
  },
  {
    state: "Indiana",
    note: "The law covers calls and video. It sets no rule for in-person talk.",
    law: "Ind. Code § 35-31.5-2-176",
    href: "https://iga.in.gov/ic/2026/Title_35.pdf",
  },
  {
    state: "Iowa",
    law: "Iowa Code § 808B.2",
    href: "https://www.legis.iowa.gov/docs/code/808B.2.pdf",
  },
  {
    state: "Kansas",
    note: "For in-person talk, this rests on how the state’s highest court has read the law.",
    law: "K.S.A. § 21-6101",
    href: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_061_0001.html",
  },
  {
    state: "Kentucky",
    law: "KRS 526.010",
    href: "https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=19948",
  },
  {
    state: "Louisiana",
    note: "You must still tell the patient out loud. See above.",
    law: "La. R.S. 15:1303",
    href: "https://legis.la.gov/legis/Law.aspx?d=78938",
  },
  {
    state: "Minnesota",
    law: "Minn. Stat. § 626A.02",
    href: "https://www.revisor.mn.gov/statutes/cite/626A.02",
  },
  {
    state: "Mississippi",
    note: "Not confirmed as current: the newest official text we could open was from 2004.",
    law: "Miss. Code § 41-29-531 (2004 text)",
    href: "https://billstatus.ls.state.ms.us/documents/2004/html/HB/0300-0399/HB0399PS.htm",
  },
  {
    state: "Nebraska",
    law: "Neb. Rev. Stat. § 86-290",
    href: "https://nebraskalegislature.gov/laws/statutes.php?statute=86-290",
  },
  {
    state: "New Jersey",
    note: "A bill introduced in 2026, S1508, would require everyone’s agreement.",
    law: "N.J.S.A. 2A:156A-4",
    href: "https://pub.njleg.gov/bills/9899/PL99/151_.HTM",
  },
  {
    state: "New Mexico",
    note: "The law covers phone calls. It sets no rule for in-person talk.",
    law: "NMSA § 30-12-1",
    href: "https://www.legalfix.com/statutes/state-codes/new-mexico/chapter-30/article-12/section-30-12-1",
  },
  {
    state: "New York",
    law: "Penal Law § 250.00",
    href: "https://www.nysenate.gov/legislation/laws/PEN/250.00",
  },
  {
    state: "North Carolina",
    law: "N.C.G.S. § 15A-287",
    href: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_15A/GS_15A-287.html",
  },
  {
    state: "North Dakota",
    law: "N.D.C.C. § 12.1-15-02",
    href: "https://ndlegis.gov/cencode/t12-1c15.pdf",
  },
  {
    state: "Ohio",
    law: "O.R.C. § 2933.52",
    href: "https://codes.ohio.gov/ohio-revised-code/section-2933.52",
  },
  {
    state: "Oklahoma",
    law: "13 O.S. § 176.4",
    href: "https://www.oklegislature.gov/OK_Statutes/CompleteTitles/os13.pdf",
  },
  {
    state: "Rhode Island",
    note: "You must still tell patients. See above.",
    law: "R.I.G.L. § 11-35-21",
    href: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-35/11-35-21.htm",
  },
  {
    state: "South Carolina",
    law: "S.C. Code § 17-30-30",
    href: "https://www.scstatehouse.gov/code/t17c030.php",
  },
  {
    state: "South Dakota",
    note: "A separate law limits installing recording devices in private places.",
    law: "SDCL § 23A-35A-20",
    href: "https://sdlegislature.gov/api/Statutes/23A-35A-20.html?all=true",
  },
  {
    state: "Tennessee",
    law: "T.C.A. § 39-13-601",
    href: "https://www.casemine.com/act/us/6436743108ba52586c8490d6",
  },
  {
    state: "Texas",
    note: "A separate AI disclosure rule may apply. See above.",
    law: "Penal Code § 16.02",
    href: "https://tcss.legis.texas.gov/resources/PE/htm/PE.16.htm",
  },
  {
    state: "Utah",
    note: "A separate law limits installing recording devices in private places.",
    law: "Utah Code § 77-23a-4",
    href: "https://le.utah.gov/xcode/Title77/Chapter23A/C77-23a-S4_1800010118000101.html",
  },
  {
    state: "Vermont",
    note: "We found no state law on this, so the federal rule applies.",
    law: "Title 13 (no law found)",
    href: "https://legislature.vermont.gov/statutes/title/13",
  },
  {
    state: "Virginia",
    note: "A recorded call usually can’t be used in a civil case unless everyone knew.",
    law: "Va. Code § 19.2-62",
    href: "https://law.lis.virginia.gov/vacode/title19.2/chapter6/section19.2-62/",
  },
  {
    state: "West Virginia",
    law: "W. Va. Code § 62-1D-3",
    href: "https://code.wvlegislature.gov/62-1D-3/",
  },
  {
    state: "Wisconsin",
    note: "A recorded call usually can’t be used in a civil case unless the person was told.",
    law: "Wis. Stat. § 968.31",
    href: "https://docs.legis.wisconsin.gov/statutes/statutes/968/31",
  },
  {
    state: "Wyoming",
    law: "Wyo. Stat. § 7-3-702",
    href: "https://wyoleg.gov/statutes/compress/title07.pdf",
  },
];

// 한국어 ↔ 영어 전환. 한국어 원문은 HTML에 있고, 영어는 아래 사전에서 가져온다.
const EN = {
  nav_about: "About", nav_career: "Career", nav_history: "Background", nav_work: "Work", nav_contact: "Contact",
  hero_eyebrow: "Marketing · Video · Planning · Social",
  hero_title: "I turn ideas into<br>content that gets results.",
  hero_lead: "I'm Seoyun Kim, a creator who plans brand stories and delivers them through video and social media.",
  hero_cta1: "View work", hero_cta2: "Get in touch",
  about_title: "About",
  about_body: "From planning and shooting to editing and channel management, I design the whole flow. I like measuring results with numbers and crafting stories that move people.",
  f1_t: "Campaign planning", f1_d: "Strategy that starts from goals and target audiences",
  f2_t: "Video production", f2_d: "Planning and editing, from short-form to brand films",
  f3_t: "Social media", f3_d: "Data-driven content calendars and growth management",
  career_title: "Career", now: "Present",
  nav_global: "Global",
  c1_t: "Marketing Planning Manager · Lumiere Studio", c1_d: "Led government-funded projects and client marketing from planning to production and execution, and won new business through proposals.",
  c4_t: "Local Marketing Manager · Vietnam (Hanoi)", c4_d: "Worked on-site in Vietnam, running marketing and planning and hosting Korea–Vietnam business seminars.",
  global_title: "Global Experience",
  global_body: "I haven't only worked in Korea. Working on the ground in Vietnam, I handled cross-border marketing and event operations. My strength is designing messages that work across cultures and languages.",
  g1_t: "Employed in Vietnam · 3 years", g1_d: "Ran the full marketing process with local teams",
  g2_t: "Seminar hosting & organizing", g2_d: "From planning and speaker booking to on-site operations and lead follow-up",
  g3_t: "Korea–Vietnam partnerships", g3_d: "Networking and collaboration connecting companies and institutions in both countries",
  tag_ko: "Korean", tag_vi: "Vietnamese (basic)", tag_en: "English",
  b_gov: "Government project", b_client: "Client · Won business", b_vn: "Vietnam · Global", b_video: "Video", b_sns: "Social", b_camp: "Campaign",
  w4_t: "Government-funded project delivery", w4_d: "Ran a public outreach project from planning through project management and settlement. Hit target KPIs and earned an excellent performance rating.",
  w5_t: "Client marketing: plan, produce, execute", w5_d: "Won new business with a proposal pitch, then delivered planning, content production and media execution end to end.",
  w6_t: "Hosting seminars in Vietnam", w6_d: "Planned and hosted seminars for local companies. Led recruiting attendees, booking speakers and on-site operations.",
  c2_t: "Video Content PD · Motionwave", c2_d: "Planned and edited 40 brand shorts and YouTube series episodes.",
  c3_t: "Content Planner · Bridge Media", c3_d: "Designed social content calendars and ran influencer collaborations.",
  history_title: "Background",
  edu_t: "Education", edu1: "B.A. in Media & Communication, Hanbit University",
  cert_t: "Certifications & Awards",
  cert1: "GA4 Certification (Google Analytics)", cert2: "Search Ads Marketer Level 1", cert3: "2024 Digital Content Awards – Excellence Prize",
  work_title: "Work & Results",
  w1_t: "Brand short-form series", w1_d: "20 episodes, 3.5M total views, 62% average completion rate",
  w2_t: "Social channel rebrand", w2_d: "2.8x followers in 6 months, engagement up from 4.1% to 7.6%",
  w3_t: "Seasonal launch campaign", w3_d: "Integrated campaign planning, 38% more new customers",
  sample_note: "※ All names and figures are samples.",
  contact_title: "Contact", contact_body: "Feel free to reach out about collaborations or projects.",
  f_name: "Name", f_email: "Email", f_msg: "Message", f_send: "Send"
};

const MSG = {
  ko: { ok: "문의가 접수된 것처럼 표시됩니다. (샘플 화면이라 실제로 전송되지는 않습니다.)", err: "모든 항목을 올바르게 입력해 주세요." },
  en: { ok: "Thanks! (This is a sample page, so nothing was actually sent.)", err: "Please fill in all fields correctly." }
};

const nodes = document.querySelectorAll("[data-i18n]");
nodes.forEach(n => { n.dataset.ko = n.innerHTML; });

let lang = "ko";
try { lang = localStorage.getItem("lang") || "ko"; } catch (e) {}

const btn = document.getElementById("lang");
function apply(l) {
  lang = l;
  nodes.forEach(n => { n.innerHTML = l === "en" ? (EN[n.dataset.i18n] ?? n.dataset.ko) : n.dataset.ko; });
  document.documentElement.lang = l;
  document.title = l === "en"
    ? "Seoyun Kim | Marketing · Video · Planning Portfolio"
    : "김서윤 | 마케팅 · 영상 · 기획 포트폴리오";
  btn.textContent = l === "en" ? "KO" : "EN";
  try { localStorage.setItem("lang", l); } catch (e) {}
}
btn.addEventListener("click", () => apply(lang === "ko" ? "en" : "ko"));
apply(lang);

// 문의 폼: 화면용 유효성 검사만 하고 실제 전송은 하지 않는다.
const form = document.getElementById("form");
const out = document.getElementById("form-msg");
form.addEventListener("submit", e => {
  e.preventDefault();
  const ok = form.checkValidity();
  out.textContent = ok ? MSG[lang].ok : MSG[lang].err;
  out.classList.toggle("error", !ok);
  if (ok) form.reset();
});

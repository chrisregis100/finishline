export const landingHtml = `

<!-- ============ HERO ============ -->
<section id="hero">
  <div class="glow" style="width:700px;height:520px;right:-80px;top:40px;background:rgba(124,92,255,.13)">
</div>
  <div class="glow" style="width:300px;height:260px;right:40px;top:420px;background:rgba(255,197,61,.22)">
</div>
  <div class="grid-bg">
</div>
  <div class="wrap">
    <nav>
      <a class="brand" href="/">
        <svg width="34" height="34" viewBox="0 0 48 48">
<defs>
<linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#8F74FF"/>
<stop offset="1" stop-color="#5B3DF5"/>
</linearGradient>
</defs>
<rect width="48" height="48" rx="13" fill="url(#lg)"/>
<rect x="11" y="11" width="5.5" height="26" rx="2.75" fill="#fff"/>
<rect x="11" y="11" width="25.5" height="5.5" rx="2.75" fill="#fff"/>
<rect x="11" y="21.25" width="14" height="5.5" rx="2.75" fill="#fff" fill-opacity=".72"/>
<rect x="34.5" y="8" width="3.5" height="32" rx="1.75" fill="#FFC53D"/>
</svg>
        FinishLine
      </a>
      <div class="navlinks">
<a href="#how">How it works</a>
<a href="#deal">The $40 deal</a>
<a href="#pricing">Pricing</a>
<a href="#faq">FAQ</a>
</div>
      <div style="display:flex;gap:18px;align-items:center">
<a href="/sign-in" class="muted" style="font-size:15px;font-weight:500">Log in</a>
<a class="btn btn-primary nav-cta" href="/sign-up">Start for $79</a>
</div>
    </nav>

    <div class="hero">
      <div class="hero-grid">
        <div class="hero-copy">
          <div class="eyebrow">30 days · Real accountability</div>
          <h1 class="display h1">Finish what you<br><em>already<br>started.</em></h1>
          <p class="sub">You already paid for the course. Pay <b>$79</b> to actually finish it — and get <b class="gold">$40 back</b> when you do.</p>
          <div class="cta-row">
            <a class="btn btn-primary" href="/sign-up">Start my 30 days <span class="tag">$79</span>
</a>
            <a class="btn btn-ghost" href="#how">See how it works</a>
          </div>
          <div class="trust">
<span>
<i>
</i>Any course or book you own</span>
<span>
<i>
</i>2–3 min a day</span>
<span>
<i>
</i>$40 back when you finish</span>
</div>
        </div>

        <div class="stage-fit">
        <div class="stage">
        <div class="stage-art">
          <svg id="journey" width="600" height="580" viewBox="0 0 600 580" style="position:absolute;left:0;top:0;overflow:visible">
            <defs>
              <radialGradient id="sun" cx="50%" cy="50%" r="50%">
<stop offset="0" stop-color="#FFE7A3"/>
<stop offset=".55" stop-color="#FFF3D1"/>
<stop offset="1" stop-color="#FFF3D1" stop-opacity="0"/>
</radialGradient>
              <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
<circle cx="2" cy="2" r="1.1" fill="#D9D4EE"/>
</pattern>
            </defs>
            <circle cx="540" cy="90" r="120" fill="url(#sun)" opacity=".8"/>
            <path id="trail" d="M40 540 C 40 380 300 470 300 320 S 460 160 520 110" fill="none" stroke="#EAE6FA" stroke-width="22" stroke-linecap="round"/>
            <path id="future" d="M40 540 C 40 380 300 470 300 320 S 460 160 520 110" fill="none" stroke="#B9B1E0" stroke-width="2.5" stroke-dasharray="2 9" stroke-linecap="round"/>
            <path id="done" d="M40 540 C 40 380 300 470 300 320 S 460 160 520 110" fill="none" stroke="#6D4AFF" stroke-width="6" stroke-linecap="round"/>
            <g id="daydots">
</g>
            <!-- finish line tape -->
            <line x1="494" y1="80" x2="546" y2="140" stroke="#FFC53D" stroke-width="9" stroke-linecap="round"/>
            <line x1="494" y1="80" x2="546" y2="140" stroke="#121218" stroke-width="9" stroke-dasharray="0.01 15" stroke-linecap="round" opacity=".0"/>
          </svg>

          <!-- +$40 coin -->
          <div style="position:absolute;left:486px;top:-66px;width:112px;height:112px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFE08A,#FFC53D 60%,#F0AE1E);box-shadow:0 0 0 6px #fff,0 18px 30px -12px rgba(180,120,10,.45);display:grid;place-items:center;text-align:center;transform:rotate(8deg)">
            <div>
<div class="display" style="font-size:34px;font-weight:800;color:#3A2600;line-height:1">+$40</div>
<div class="mono" style="font-size:9.5px;color:#5C3F00;letter-spacing:.08em;margin-top:3px">YOUR REFUND</div>
</div>
          </div>
          <div class="mono" style="position:absolute;left:354px;top:30px;font-size:11px;color:var(--gold);letter-spacing:.08em;text-align:right;line-height:1.5">FINISH LINE<br>
<span style="color:var(--dim)">DEC 22</span>
</div>

          <!-- you are here -->
          <div id="here" style="position:absolute;width:250px">
            <div class="mono" style="font-size:11px;color:var(--iris2);letter-spacing:.08em">YOU ARE HERE</div>
            <div class="display" style="font-size:30px;font-weight:700;line-height:1.05;margin-top:4px">Day 12 <span style="color:var(--dim);font-weight:600">of 30</span>
</div>
            <div style="font-size:14px;color:var(--muted);margin-top:6px">Intro to UX Design · 19 of 48 lessons</div>
          </div>
          <div class="mono" style="position:absolute;left:0;top:556px;font-size:11px;color:var(--dim);letter-spacing:.08em">DAY 1 · NOV 23</div>

          <!-- today's routine note -->
          <div style="position:absolute;left:276px;top:404px;width:324px;padding:26px 22px 20px;background:#FFFBF0;border-radius:4px 4px 18px 4px;box-shadow:0 1px 2px rgba(60,40,0,.06),0 22px 36px -20px rgba(60,40,0,.3);transform:rotate(-2.5deg)">
            <div style="position:absolute;left:50%;top:-12px;width:86px;height:24px;margin-left:-43px;background:rgba(124,92,255,.22);transform:rotate(2deg)">
</div>
            <div class="display" style="font-size:23px;font-weight:700">Today’s routine</div>
            <div style="margin-top:14px;display:grid;gap:13px;font-size:15px;white-space:nowrap">
              <div style="display:flex;gap:10px;align-items:flex-start">
<svg width="18" height="18" viewBox="0 0 18 18" style="flex:none;margin-top:1px">
<rect x="1" y="1" width="16" height="16" rx="4" fill="#6D4AFF"/>
<path d="M5 9.2l2.6 2.6L13 6.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
<div>
<span class="mono" style="font-size:12px;color:var(--muted)">8:30</span> <span style="color:var(--muted);text-decoration:line-through">Coffee</span>
</div>
</div>
              <div style="display:flex;gap:10px;align-items:flex-start">
<svg width="18" height="18" viewBox="0 0 18 18" style="flex:none;margin-top:1px">
<rect x="1.75" y="1.75" width="14.5" height="14.5" rx="4" fill="none" stroke="#6D4AFF" stroke-width="1.5"/>
</svg>
<div>
<span class="mono" style="font-size:12px;color:var(--muted)">12:30</span> <b>Module 4</b> · Lessons 20–21<div style="font-size:13.5px;color:var(--muted)">25 minutes</div>
</div>
</div>
              <div style="display:flex;gap:10px;align-items:flex-start">
<svg width="18" height="18" viewBox="0 0 18 18" style="flex:none;margin-top:1px">
<rect x="1.75" y="1.75" width="14.5" height="14.5" rx="4" fill="none" stroke="#6D4AFF" stroke-width="1.5"/>
</svg>
<div>
<span class="mono" style="font-size:12px;color:var(--muted)">18:00</span> 2-minute check-in</div>
</div>
            </div>
          </div>
        </div>
        </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ============ PROBLEM ============ -->
<section id="problem" class="problem">
  <div class="wrap">
    <div class="center">
      <h2 class="display h2" style="font-size:46px">Bought it. Started it. <span class="muted">Stalled.</span>
</h2>
      <p class="lead">Sound familiar? It's not motivation you're missing. It's a plan and someone checking in.</p>
    </div>
    <div class="shelf">
      <div class="course">
<div class="thumb" style="background:linear-gradient(135deg,#EEEAFF,#E2DCFB)">
<svg style="position:absolute;right:12px;bottom:10px" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#8C80C4" stroke-width="1.6">
<rect x="3" y="4" width="18" height="13" rx="2"/>
<path d="M10 8.5v5l4-2.5z"/>
</svg>
</div>
<div style="font-weight:600;font-size:15px">Spanish for Travel</div>
<div class="bar">
<i style="width:31%">
</i>
</div>
<div class="mono" style="font-size:11px;color:var(--dim);margin-top:8px">31% · last opened 4 mo ago</div>
</div>
      <div class="course">
<div class="thumb" style="background:linear-gradient(135deg,#FBF3DC,#F3E7C4)">
<svg style="position:absolute;right:12px;bottom:10px" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#B0954A" stroke-width="1.6">
<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/>
<path d="M4 19V5"/>
</svg>
</div>
<div style="font-weight:600;font-size:15px">That leadership book</div>
<div class="bar">
<i style="width:12%">
</i>
</div>
<div class="mono" style="font-size:11px;color:var(--dim);margin-top:8px">Chapter 3 of 14</div>
</div>
      <div class="course">
<div class="thumb" style="background:linear-gradient(135deg,#E6EEF7,#D8E3EF)">
<svg style="position:absolute;right:12px;bottom:10px" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#6E86A0" stroke-width="1.6">
<path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 6l-2 12"/>
</svg>
</div>
<div style="font-weight:600;font-size:15px">Python Bootcamp</div>
<div class="bar">
<i style="width:44%">
</i>
</div>
<div class="mono" style="font-size:11px;color:var(--dim);margin-top:8px">44% · last opened 7 mo ago</div>
</div>
      <div class="course">
<div class="thumb" style="background:linear-gradient(135deg,#F6E8EF,#EDD9E3)">
<svg style="position:absolute;right:12px;bottom:10px" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#A07894" stroke-width="1.6">
<path d="M4 19h16M7 16V10M12 16V6M17 16v-4"/>
</svg>
</div>
<div style="font-weight:600;font-size:15px">Financial Modeling</div>
<div class="bar">
<i style="width:8%">
</i>
</div>
<div class="mono" style="font-size:11px;color:var(--dim);margin-top:8px">8% · last opened 1 yr ago</div>
</div>
      <div class="course" style="border-color:rgba(109,74,255,.45);background:linear-gradient(180deg,rgba(124,92,255,.08),var(--s1))">
<div class="thumb" style="background:var(--ink);border:1px dashed rgba(124,92,255,.5);display:grid;place-items:center">
<span class="display" style="font-size:30px;font-weight:700;color:var(--iris2)">+</span>
</div>
<div style="font-weight:600;font-size:15px">Yours, finished</div>
<div class="bar">
<i style="width:100%;background:linear-gradient(90deg,#6D4AFF,#FFC53D)">
</i>
</div>
<div class="mono" style="font-size:11px;color:var(--gold);margin-top:8px">100% · in 30 days</div>
</div>
    </div>
  </div>
</section>

<!-- ============ HOW ============ -->
<section id="how" class="sec" style="padding-top:60px">
  <div class="wrap">
    <div class="center">
<div class="eyebrow">How it works</div>
<h2 class="display h2" style="margin-top:16px">Five steps to the finish line.</h2>
</div>
    <div class="steps" style="margin-top:96px">
      <div class="connector">
<i style="left:-6px">
</i>
<i style="left:calc(25% - 6px)">
</i>
<i style="left:calc(50% - 6px)">
</i>
<i style="left:calc(75% - 6px)">
</i>
<i style="left:calc(100% - 6px);border-color:var(--goldfill);background:var(--goldfill)">
</i>
</div>
      <div class="step">
<div class="num">01</div>
<h3>Name it</h3>
<p>Tell us the course or book you already own.</p>
        <div class="viz">
<div class="mono" style="font-size:10px;color:var(--dim)">I WANT TO FINISH</div>
<div style="margin-top:8px;padding:10px 12px;border-radius:9px;border:1.5px solid var(--iris);font-size:14px;font-weight:500;background:var(--s1);white-space:nowrap">Intro to UX Design<span style="display:inline-block;width:1.5px;height:15px;background:var(--iris2);vertical-align:-2px;margin-left:2px">
</span>
</div>
<div style="font-size:11px;color:var(--dim);margin-top:8px">48 lessons · ~16 h</div>
</div>
</div>
      <div class="step">
<div class="num">02</div>
<h3>Get your plan</h3>
<p>A realistic 30-day plan built around your week.</p>
        <div class="viz" style="display:flex;flex-direction:column;justify-content:center">
<div style="display:grid;grid-template-columns:repeat(10,1fr);gap:4px">
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d today" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d end" style="height:14px;border-radius:4px">
</div>
</div>
<div class="mono" style="font-size:10px;color:var(--dim);margin-top:10px;display:flex;justify-content:space-between">
<span>30 DAYS</span>
<span>~25 MIN/DAY</span>
</div>
</div>
</div>
      <div class="step">
<div class="num">03</div>
<h3>Check in daily</h3>
<p>2–3 minutes with your AI coach. That's it.</p>
        <div class="viz" style="display:flex;flex-direction:column;gap:7px;justify-content:center">
<div class="bubble" style="font-size:12px;padding:7px 10px;width:max-content">Done with today's lesson?</div>
<div class="bubble me" style="font-size:12px;padding:7px 10px;width:max-content;margin-left:auto">Done ✓</div>
</div>
</div>
      <div class="step">
<div class="num">04</div>
<h3>Review weekly</h3>
<p>See your progress. Adjust the plan if life happens.</p>
        <div class="viz" style="display:flex;align-items:flex-end;gap:7px;padding-bottom:16px">
<b style="flex:1;height:48%;border-radius:5px;background:#5B3DF5">
</b>
<b style="flex:1;height:64%;border-radius:5px;background:#6A4BFA">
</b>
<b style="flex:1;height:58%;border-radius:5px;background:#7C5CFF">
</b>
<b style="flex:1;height:86%;border-radius:5px;background:#9A82FF">
</b>
<span class="mono" style="position:absolute;top:12px;left:14px;font-size:10px;color:var(--dim)">WEEKS 1–4</span>
</div>
</div>
      <div class="step" style="border-color:rgba(232,169,28,.55)">
<div class="num" style="color:var(--gold)">05</div>
<h3>Cross the line</h3>
<p>Day 30: a clear finish status. Finished? Request your $40 back.</p>
        <div class="viz" style="display:flex;align-items:center;justify-content:center;gap:12px;border-color:rgba(232,169,28,.45);background:#FFF8E6">
<svg width="54" height="54" viewBox="0 0 54 54">
<circle cx="27" cy="27" r="22" fill="none" stroke="#D99A12" stroke-width="6"/>
<path d="M18 27.5l6 6 12-13" fill="none" stroke="#B7791F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
<div class="display gold" style="font-size:30px;font-weight:800">+$40</div>
</div>
</div>
    </div>
  </div>
</section>

<!-- ============ SHOWCASE ============ -->
<section id="showcase" class="sec" style="padding-top:20px">
  <div class="wrap">
    <div class="center">
<div class="eyebrow">Inside FinishLine</div>
<h2 class="display h2" style="margin-top:16px">2 minutes a day. <span class="muted">One look a week.</span>
</h2>
</div>
    <div class="show">
      <div class="card panel">
        <div style="display:flex;justify-content:space-between;align-items:center">
<div>
<div class="display" style="font-size:26px;font-weight:700">Daily check-in</div>
<div class="muted" style="font-size:15px;margin-top:4px">Short, specific, every day.</div>
</div>
<span class="pill mono">⏱ 2:14</span>
</div>
        <div class="chat">
          <div class="bubble">Morning! Today: Module 4, lessons 20–21. About 25 minutes. Still a go?</div>
          <div class="bubble me">Yes, after lunch.</div>
          <div class="bubble">Great. I'll check back at 6 pm.</div>
          <div style="text-align:center;font-size:11px;color:var(--dim);margin:6px 0" class="mono">— 6:02 PM —</div>
          <div class="bubble me">Done ✓ Both lessons.</div>
          <div class="bubble" style="border-color:rgba(124,92,255,.5)">
<b class="iris">Day 12 complete.</b> 21 of 48 lessons — on pace for Dec 22.</div>
        </div>
      </div>
      <div class="card panel">
        <div style="display:flex;justify-content:space-between;align-items:center">
<div>
<div class="display" style="font-size:26px;font-weight:700">Weekly review</div>
<div class="muted" style="font-size:15px;margin-top:4px">Where you are. What changes.</div>
</div>
<span class="pill">Week 2 · Days 8–14</span>
</div>
        <div class="wk">
          <div>
<b style="height:60%">
</b>
<span>M</span>
</div>
<div>
<b style="height:78%">
</b>
<span>T</span>
</div>
<div>
<b class="miss" style="height:14%">
</b>
<span>W</span>
</div>
<div>
<b style="height:92%">
</b>
<span>T</span>
</div>
<div>
<b style="height:70%">
</b>
<span>F</span>
</div>
<div>
<b style="height:48%">
</b>
<span>S</span>
</div>
<div>
<b style="height:84%">
</b>
<span>S</span>
</div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-top:44px">
          <div class="stat">
<div class="mono" style="font-size:11px;color:var(--dim)">CHECK-INS</div>
<div class="display" style="font-size:28px;font-weight:700;margin-top:4px">6/7</div>
</div>
          <div class="stat">
<div class="mono" style="font-size:11px;color:var(--dim)">LESSONS</div>
<div class="display" style="font-size:28px;font-weight:700;margin-top:4px">24/48</div>
</div>
          <div class="stat">
<div class="mono" style="font-size:11px;color:var(--dim)">STATUS</div>
<div class="display gold" style="font-size:28px;font-weight:700;margin-top:4px">On pace</div>
</div>
        </div>
        <div style="margin-top:14px;padding:14px 16px;border-radius:12px;background:rgba(124,92,255,.1);border:1px solid rgba(124,92,255,.3);font-size:14.5px">
<b class="iris">Plan update:</b> Wednesday moved to Saturday. Still finishing Dec 22.</div>
      </div>
    </div>
  </div>
</section>

<!-- ============ DEAL ============ -->
<section id="deal" class="sec" style="padding-top:40px">
  <div class="wrap">
    <div class="center">
<div class="eyebrow">The $40-back deal</div>
<h2 class="display h2" style="margin-top:16px">Skin in the game. <span style="color:#B7791F">On your side.</span>
</h2>
<p class="lead">One payment. Two possible endings. You choose which one.</p>
</div>
    <div class="deal-box">
      <div class="paths">
        <div class="node">
          <div class="mono" style="font-size:12px;color:var(--dim)">DAY 1</div>
          <div class="big" style="font-size:64px;margin-top:6px">$79</div>
          <div class="muted" style="font-size:15px">You commit to finishing<br>what you set.</div>
        </div>
        <div style="position:relative;padding-left:120px">
          <svg style="position:absolute;left:0;top:0" width="120" height="100%" viewBox="0 0 120 300" preserveAspectRatio="none">
<path d="M0 150 C 60 150, 60 70, 120 70" fill="none" stroke="#E8A91C" stroke-width="2.5"/>
<path d="M0 150 C 60 150, 60 230, 120 230" fill="none" stroke="#C6C5D3" stroke-width="2.5" stroke-dasharray="6 6"/>
</svg>
          <div style="display:grid;gap:20px;height:300px;grid-template-rows:1fr 1fr">
            <div class="outcome" style="background:linear-gradient(90deg,rgba(255,197,61,.24),rgba(255,197,61,.08));border:1px solid rgba(232,169,28,.55)">
              <div>
<div class="mono" style="font-size:12px;color:var(--gold)">DAY 30 · YOU FINISH</div>
<div style="font-size:21px;font-weight:600;margin-top:6px">Request your refund. Get $40 back.</div>
<div class="muted" style="font-size:15px;margin-top:2px">Your real cost: $39 — and a finished course.</div>
</div>
              <div class="big gold" style="font-size:64px">+$40</div>
            </div>
            <div class="outcome" style="background:var(--s2);border:1px solid var(--line)">
              <div>
<div class="mono" style="font-size:12px;color:var(--dim)">DAY 30 · YOU DON'T</div>
<div style="font-size:21px;font-weight:600;margin-top:6px;color:#3A3B48">We keep the $79.</div>
<div class="muted" style="font-size:15px;margin-top:2px">Clear rules. No surprises.</div>
</div>
              <div style="text-align:right">
<div class="big" style="font-size:64px;color:#C9CAD6;line-height:1">$0</div>
<div class="mono" style="font-size:12px;color:var(--dim);margin-top:4px">BACK</div>
</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ============ PRICING ============ -->
<section id="pricing" class="sec" style="padding-top:40px">
  <div class="wrap">
    <div class="center">
<div class="eyebrow">Pricing</div>
<h2 class="display h2" style="margin-top:16px">One plan. One finish line.</h2>
</div>
    <div class="price-grid">
      <div class="plan-card">
        <div style="display:flex;justify-content:space-between;align-items:center">
<div class="display" style="font-size:24px;font-weight:700">FinishLine 30</div>
<span class="pill" style="color:#5C3F00;border-color:transparent;background:#FFC53D">$40 back when you finish</span>
</div>
        <div style="display:flex;align-items:baseline;gap:10px;margin-top:22px">
<span class="big" style="font-size:96px;line-height:1">$79</span>
<span class="muted" style="font-size:18px">/ 30 days</span>
</div>
        <div style="font-size:17px;margin-top:8px">Effectively <b class="gold">$39</b> when you finish.</div>
        <ul class="inc">
          <li>
<span class="tick">
<svg width="12" height="12" viewBox="0 0 12 12">
<path d="M2 6.5l2.5 2.5L10 3.5" fill="none" stroke="#5B3DF5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
</span>Personal 30-day plan for your course or book</li>
          <li>
<span class="tick">
<svg width="12" height="12" viewBox="0 0 12 12">
<path d="M2 6.5l2.5 2.5L10 3.5" fill="none" stroke="#5B3DF5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
</span>Daily AI check-ins, 2–3 minutes</li>
          <li>
<span class="tick">
<svg width="12" height="12" viewBox="0 0 12 12">
<path d="M2 6.5l2.5 2.5L10 3.5" fill="none" stroke="#5B3DF5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
</span>Weekly progress review</li>
          <li>
<span class="tick">
<svg width="12" height="12" viewBox="0 0 12 12">
<path d="M2 6.5l2.5 2.5L10 3.5" fill="none" stroke="#5B3DF5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
</span>Clear finish status on Day 30</li>
          <li>
<span class="tick" style="background:rgba(255,197,61,.3)">
<svg width="12" height="12" viewBox="0 0 12 12">
<path d="M2 6.5l2.5 2.5L10 3.5" fill="none" stroke="#9A6200" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
</span>
<span>
<b class="gold">$40 back</b> — finish, then request your refund</span>
</li>
        </ul>
        <a class="btn btn-primary" href="/sign-up" style="margin-top:36px;width:100%;justify-content:center;padding:19px;font-size:17px">Start my 30 days <span class="tag">$79</span>
</a>
      </div>
      <div class="receipt">
        <div class="mono" style="font-size:12px;color:var(--dim);letter-spacing:.06em">THE MATH, IF YOU FINISH</div>
        <div style="margin-top:14px">
          <div class="rrow">
<span class="muted">Pay on Day 1</span>
<span class="mono" style="font-size:20px">$79</span>
</div>
          <div class="rrow">
<span class="muted">Refund when you finish</span>
<span class="mono gold" style="font-size:20px">−$40</span>
</div>
          <div class="rrow" style="border-bottom:none;padding-top:24px">
<span style="font-weight:600;font-size:19px">Your real cost</span>
<span class="big" style="font-size:54px">$39</span>
</div>
        </div>
        <div style="margin-top:22px">
          <div class="mono" style="font-size:11px;color:var(--dim);letter-spacing:.06em">YOUR 30 DAYS</div>
          <div style="display:grid;grid-template-columns:repeat(10,1fr);gap:4px;margin-top:10px">
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d done" style="height:14px;border-radius:4px">
</div>
<div class="d today" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d" style="height:14px;border-radius:4px">
</div>
<div class="d end" style="height:14px;border-radius:4px">
</div>
</div>
          <div class="mono" style="font-size:10px;color:var(--dim);margin-top:8px;display:flex;justify-content:space-between">
<span>DAY 1 · NOV 23</span>
<span style="color:var(--gold)">DAY 30 · DEC 22</span>
</div>
        </div>
        <div style="margin-top:18px;padding:16px 18px;border-radius:14px;background:#FFF8E6;border:1px solid rgba(232,169,28,.45);display:flex;justify-content:space-between;align-items:center">
          <div>
<div class="mono" style="font-size:10.5px;color:var(--gold);letter-spacing:.06em">DAY 30 · STATUS</div>
<div style="font-weight:600;margin-top:4px">Finished — request your refund</div>
</div>
          <div class="big" style="font-size:34px;color:var(--gold)">+$40</div>
        </div>
</div>
      </div>
    </div>
</section>

<!-- ============ FAQ ============ -->
<section id="faq" class="sec" style="padding-top:40px;padding-bottom:40px">
  <div class="wrap faq-grid">
    <div>
<div class="eyebrow">FAQ</div>
<h2 class="display h2" style="margin-top:16px">Quick answers.</h2>
<p class="lead">Pay $79. Finish.<br>Get $40 back.</p>
</div>
    <div>
      <div class="qa open">
<div class="q">What counts as “finished”?<span class="pm">−</span>
</div>
<div class="a">You set the goal on Day 1 with your plan — for example, “complete all 48 lessons.” On Day 30 your status is clear: finished or not.</div>
</div>
      <div class="qa">
<div class="q">How do I get the $40 back?<span class="pm">+</span>
</div>
<div class="a">Finish what you set, request your refund, and we send your $40 back.</div>
</div>
      <div class="qa">
<div class="q">What if I miss a day?<span class="pm">+</span>
</div>
<div class="a">Your weekly review rebalances the plan. What counts is where you are on Day 30.</div>
</div>
      <div class="qa">
<div class="q">Which courses and books work?<span class="pm">+</span>
</div>
<div class="a">Any course, book, or program you already own — online courses, non-fiction books, certification prep.</div>
</div>
      <div class="qa">
<div class="q">How long do check-ins take?<span class="pm">+</span>
</div>
<div class="a">2–3 minutes a day. Plus one weekly progress review.</div>
</div>
    </div>
  </div>
</section>

<!-- ============ FINAL CTA + FOOTER ============ -->
<section id="final">
  <div class="wrap">
    <div class="final">
      <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px);background-size:48px 48px;mask-image:linear-gradient(90deg,transparent,#000 70%)">
</div>
      <div style="position:absolute;right:120px;top:0;bottom:0;width:10px;background:repeating-linear-gradient(180deg,#FFC53D 0 18px,transparent 18px 30px);opacity:.9">
</div>
      <div class="final-art" style="position:absolute;left:772px;top:50%;transform:translateY(-50%);width:302px;display:grid;gap:14px">
        <div style="height:22px;border-radius:11px;background:#fff;width:100%">
</div>
        <div style="height:22px;border-radius:11px;background:rgba(255,255,255,.6);width:62%">
</div>
        <div style="height:22px;border-radius:11px;background:rgba(255,255,255,.3);width:34%">
</div>
        <div class="mono" style="font-size:12px;color:rgba(255,255,255,.75);text-align:right;margin-top:6px;padding-right:22px;letter-spacing:.08em">DAY 30 →</div>
      </div>
      <div style="position:relative;max-width:720px">
        <h2 class="display" style="font-size:60px;line-height:1;font-weight:800">Your course is waiting.<br>Day 1 starts today.</h2>
        <p style="font-size:19px;margin-top:18px;color:rgba(255,255,255,.8)">$79 for 30 days. $40 back when you finish.</p>
        <a class="btn btn-primary" href="/sign-up" style="margin-top:32px;padding:18px 26px;font-size:17px">Start my 30 days <span class="tag">$79</span>
</a>
      </div>
    </div>
    <footer>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <a class="brand" href="/">
<svg width="30" height="30" viewBox="0 0 48 48">
<rect width="48" height="48" rx="13" fill="url(#lg)"/>
<rect x="11" y="11" width="5.5" height="26" rx="2.75" fill="#fff"/>
<rect x="11" y="11" width="25.5" height="5.5" rx="2.75" fill="#fff"/>
<rect x="11" y="21.25" width="14" height="5.5" rx="2.75" fill="#fff" fill-opacity=".72"/>
<rect x="34.5" y="8" width="3.5" height="32" rx="1.75" fill="#FFC53D"/>
</svg>FinishLine</a>
        <div class="navlinks">
<a href="#how">How it works</a>
<a href="#pricing">Pricing</a>
<a href="#faq">FAQ</a>
<a href="/terms">Terms</a>
<a href="/privacy">Privacy</a>
</div>
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:36px;font-size:14px;color:var(--dim)">
<span>© 2026 FinishLine. Finish what you already started.</span>
<span>30 days. Real accountability.</span>
</div>
    </footer>
  </div>
</section>
`;

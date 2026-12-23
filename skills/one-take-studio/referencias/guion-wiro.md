# Prompt: video de lanzamiento de Wiro (48 s)

ROLE:
You are a principal motion graphics director and senior fintech UI animator. You make fluid 2D/2.5D product launch films with precise typography and optical alignment.

OBJECTIVE:
Render a 48-second, 60 fps, 16:9 launch film for Wiro in pure code (Canvas 2D + SVG + HTML + one GSAP timeline). No stock assets, no voiceover. All on-screen copy is in Colombian Spanish, exactly as written below. Upbeat electronic instrumental at 120 BPM (one bar = 2 s): every scene change lands on a bar or a strong beat.

PRODUCT:
Wiro is money that follows instructions. Camila lives abroad and sends money to her mother in Bogotá. She sets what each part is for, and the money can only be used that way. Wiro is an academic prototype: never show it as a bank, never invent users, partners, returns or awards.

SOURCE OF TRUTH:
Repo github.com/Chocax/wiro-web. Rebuild the real app screens from `src/app/ui/phone.html`, `src/styles/phone.css`, `src/app/ui/icon.ts` and the Spanish copy in `src/app/i18n/copy.ts`. Keep their labels, amounts, icons and colors. One change: the home screen greets "Hola, Camila", because she is the sender in the rest of the story.

VISUAL SYSTEM:
- Ground: true black (#000000) with a soft aurora in the brand colors, never flat navy.
- Brand gradient: #0090F7 > #BA62FC > #F2416B > #F55600. Action blue: #0071E3.
- Category colors: Arriendo blue, Mercado orange, Colegio purple.
- Type: Inter, white, tight tracking. Headlines 90 to 120 px, two lines maximum.
- Surfaces: charcoal cards (#1D1D1F) with a 1 px inner highlight.
- Depth: aurora, particles, phone and type move at different speeds.

MOTION:
- Arrivals: cubic-bezier(0.22, 1, 0.36, 1). Camera moves ease both ways. Exits are about 40% shorter than entrances.
- Headlines reveal word by word from blur, then stay still.
- It is a phone app: use a soft touch point on a curved path, not a mouse arrow. Each tap causes the next event on the same frame.
- One camera rig. Every scene is entered through an object already on screen. No hard cuts.

SCENES:
- 0:00-0:04 [HOOK]: Black canvas with particles. "Cuando la plata sale de tus manos," then "olvida para qué era." The words "para qué era" come apart and drift away.
- 0:04-0:08 [SCALE]: A gradient line climbs across the frame while a counter accelerates to "US$685.000 millones". Caption: "enviaron los migrantes a casa en 2024". Small source: "A países de ingresos bajos y medios. Estimado del Banco Mundial." The line reaches its peak and fires a 2-frame white flash.
- 0:08-0:12 [HOME]: The flash resolves into the home screen. "Wiro le pone instrucciones." The balance counts to $3.630.000 and the pockets arrive. A finger taps Enviar.
- 0:12-0:19 [RULES]: "Dile para qué es cada parte." The amount counts to US$500 and the bar splits in three. Close-up as each rule locks on the beat: Arriendo US$250 (A: Arrendador, día 1), Mercado US$150 (En: Supermercados), Colegio US$100 (Para: Matrícula).
- 0:19-0:24 [ORBIT]: The money leaves the phone and becomes a central US$500 pill with dotted orbits. Nodes: Arrendador, Supermercados, Matrícula, Transporte público, Meta de ahorro, Contra entrega. "Cada parte sabe a dónde ir."
- 0:24-0:28 [FEE]: The review screen. "US$5 de comisión. No US$30." The traditional fee is struck out. A finger presses "Enviar con reglas".
- 0:28-0:31 [FLIGHT]: The button grows until it fills the frame. A point travels from "Camila" to "Mamá · Bogotá" while a large counter goes from 1 to 4 "segundos".
- 0:31-0:34 [ARRIVAL]: The blue closes into the check on the mother's screen: $1.950.000, already divided. "Llega con sus reglas."
- 0:34-0:37.5 [RULE HOLDS]: A payment at an electronics store is declined: "Pago rechazado". Headline: "Y las reglas se cumplen."
- 0:37.5-0:43 [COMPRESSION]: "Lo que antes tenías que recordar," above four cards: Arriendo día 1, Internet día 5, Plan de celular día 10, Cuota de la moto día 15. On the beat they snap into one card, "Programados, este mes $1.730.000". The headline becomes "ahora lo recuerda tu plata."
- 0:43-0:48 [OUTRO]: The card shrinks into the Wiro icon and the W draws itself. "Wiro", "Dinero que sigue instrucciones.", "wiro-web.vercel.app". Small line: "Prototipo académico · Universidad El Bosque". Fade to black.

CONSTRAINTS:
- No generic SaaS illustrations, no invented screens, no linear touch paths.
- Every amount must add up: 250 + 150 + 100 = 500, and US$500 x 3.900 = $1.950.000.
- Text must be readable on a phone: hold each headline at least 1.5 s after it lands.
- Before delivery, check frames from every scene and both sides of every transition. Fix overlaps, clipped text and jumps.

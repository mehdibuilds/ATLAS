# Atlas Harvest — High-Fidelity Mobile Prototype

An interactive, high-fidelity prototype of **Atlas Harvest**, a marketplace that connects Moroccan farmers and buyers using yield and price predictions.

**39 screens** across four flows, covering FRx1–FRx25 and the key non-functional requirements:

| Flow | Screens |
| --- | --- |
| Guest & sign-up | Welcome (العربية / Français / English), market prices without an account, crop price detail, prediction accuracy, role choice, phone verification, farmer setup |
| Farmer | Home dashboard, yield prediction, crops & land, add crop, products for sale, list a product, buyer requests, request detail, buyer profile, make an offer, offer summary, pre-orders this week, deals, confirm delivery & payment, rate buyer |
| Buyer | Explore, search, crop detail & predicted availability, farms list with filters, side-by-side comparison, farm profile, reserve, multi-farm cart with delivery slot, checkout summary, order confirmed, my requests, post a request, offers (accept / decline), orders & reservations, change / cancel reservation, rate farm |
| Shared | Account & settings (language, privacy, transparent ranking, role switch) |

## Using it

- **Desktop:** a phone frame in the middle, every screen listed on the left, and on the right a panel showing which requirements and user needs the current screen covers. Switch to **All screens** to see every screen in a grid. Use ← / → to step through screens.
- **Phone:** open the URL and the prototype runs fullscreen like a native app. *Account → All screens* jumps to any screen.
- Every button works: tap through the flows, swipe from the left edge to go back, and drag sheets down to close them.

Motion follows Apple's fluid-interface principles: critically damped springs, interruptible push/pop transitions, velocity handoff with momentum projection on swipe-back and sheets, rubber-banding, feedback on press, translucent bars, and support for reduced motion and reduced transparency.

## Deploy to Vercel

It's a static site with no build step and no dependencies.

1. Import this repository in Vercel.
2. Framework preset: **Other**. Leave the build command empty. Output directory: the repository root.
3. Deploy.

Or use the CLI from the project folder:

```bash
npx vercel --prod
```

## Run locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Structure

```
index.html          presentation shell (sidebar, phone frame, inspector)
assets/styles.css   design tokens, components, screen styles
assets/kit.js       icons, sample data, charts, UI helpers
assets/screens.js   all 39 screens + bottom sheets
assets/app.js       navigation engine, springs, gestures, actions
vercel.json         static hosting config
```

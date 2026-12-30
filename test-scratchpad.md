# SkillKwiz Live Browser Test Scratchpad

Target: `http://localhost:3000` (local `npm run dev` — visible browser via Antigravity's built-in browser agent).
Status key: `Pending` | `Pass` | `Fail` | `Fixed` | `Blocked`

| # | Page | Action | Expected | Actual | Pass/Fail | Fix made |
|---|---|---|---|---|---|---|
| 1 | `/` | Load Home page & check header logo (icon + "SkillKwiz" + "How much do you know?") | Header visible on light background, logo readable, no overlap with banner | — | Pending | — |
| 2 | `/` | Check Home banner Slide 1 text, font (`Abril Fatface`, `#823030`) & uncropped art | Headline & seal/books fully visible | — | Pending | — |
| 3 | `/` | Click banner Next arrow -> Slide 2 | Advances to Slide 2 ("Assessments in Secure Centers"), uncropped | — | Pending | — |
| 4 | `/` | Click banner Next arrow -> Slide 3 | Advances to Slide 3 ("Candidate Authentication Eliminating Fraud"), uncropped | — | Pending | — |
| 5 | `/` | Click banner Next arrow -> Slide 4 | Advances to Slide 4 ("Say Goodbye to Technical Interviews!"), uncropped | — | Pending | — |
| 6 | `/` | Click banner Previous arrow & dot indicators | Navigates accurately to target slide | — | Pending | — |
| 7 | `/` | Observe banner autoplay | Auto-advances slides automatically | — | Pending | — |
| 8 | `/` | Scroll to "Authenticate Skills, Simplify Hiring" | All 4 images visible, smooth animation, no clipping/hiding | — | Pending | — |
| 9 | `/` | Scroll to "Why Choose SkillKwiz ?" value cards | Skill Library, Secure Testing, Flexible Pricing readable in full | — | Pending | — |
| 10 | `/` | Scroll to "What Our Clients Say" testimonials & click Next/Prev/dots | Rotates testimonials smoothly | — | Pending | — |
| 11 | `/` | Check Home Sign In card image (`/images/signin.jpg`) & icons (Google/Apple, `Forgot Password?`) | Crisp photo, proper icons, exact wording | — | Pending | — |
| 12 | `/` | Home Sign In: submit empty form | Inline required errors for Email & Password | — | Pending | — |
| 13 | `/` | Home Sign In: submit invalid email | Valid email error shown | — | Pending | — |
| 14 | `/` | Home Sign In: click `Forgot Password?` | Shows reset notice | — | Pending | — |
| 15 | `/` | Home Sign In: submit valid dummy credentials | Shows signed-in demo message | — | Pending | — |
| 16 | `/` | Home Sign In: click Google & Apple buttons | Shows honest demo/not-configured notice | — | Pending | — |
| 17 | `/` | Switch to Sign Up tab & check image panel ratio matches Sign In | Image does not shift or resize | — | Pending | — |
| 18 | `/` | Home Sign Up: submit empty form | Inline errors for Name, Email, Password, Confirm Password; tabs stay visible | — | Pending | — |
| 19 | `/` | Home Sign Up: short password + mismatched confirm password | Min-8-char and mismatch errors shown | — | Pending | — |
| 20 | `/` | Home Sign Up: submit valid dummy data | Account created confirmation message shown | — | Pending | — |
| 21 | `/` | Check all Home images loaded & console errors | 0 broken images, 0 console errors | — | Pending | — |
| 22 | Nav | Click `About Us` nav link | Navigates to `/about` | — | Pending | — |
| 23 | `/about` | Check hero video, Vision/Mission/Purpose cards, "Who We Are ?" spacing & CEO photo | Clean spacing, images visible, no clipping | — | Pending | — |
| 24 | `/about` | Check overview video poster & click Play | Shows real video frame poster, plays smoothly | — | Pending | — |
| 25 | `/about` | Check all images & console errors on `/about` | 0 broken images, 0 console errors | — | Pending | — |
| 26 | Nav | Click `Blog` nav link | Navigates to `/blog` | — | Pending | — |
| 27 | `/blog` | Click `Why Upskilling Matters in 2025` blue link | Downloads `why-upskilling-matters-2025.pdf` | — | Pending | — |
| 28 | `/blog` | Click `The Psychology Behind Gamification` blue link | Downloads `psychology-behind-gamification.pdf` | — | Pending | — |
| 29 | `/blog` | Click `The Difference Between Soft and Hard Skills` blue link | Downloads `soft-skills-vs-hard-skills.pdf` | — | Pending | — |
| 30 | `/blog` | Check all images & console errors on `/blog` | 0 broken images, 0 console errors | — | Pending | — |
| 31 | Nav | Click `Services` nav link | Navigates to `/services` login screen | — | Pending | — |
| 32 | `/services` | Portal login: submit empty form | Blocked by required field validation | — | Pending | — |
| 33 | `/services` | Portal login: submit invalid email | Blocked by email validation | — | Pending | — |
| 34 | `/services` | Portal login: click `Forgot Password?` & `Sign Up` links | Working target or flow | — | Pending | — |
| 35 | `/services` | Login as **Employee** with valid dummy data | Opens Employee Registration screen | — | Pending | — |
| 36 | `/services` | Check **Logout** button in Employee view | Can log out back to login screen | — | Pending | — |
| 37 | `/services` | Employee Registration: click Email & Phone `Get OTP`, enter dummy name, click `Reset` | OTP inputs toggle and `Reset` clears fields & OTP state | — | Pending | — |
| 38 | `/services` | Employee Registration: click `Submit` -> `Continue to Assessment` | Shows success panel, then Schedule Assessment screen | — | Pending | — |
| 39 | `/services` | Schedule Assessment: inspect employer buttons & dropdown labels | Unique employer buttons & field labels | — | Pending | — |
| 40 | `/services` | Schedule Assessment: click `Submit` -> inspect Thank-You popup -> click `Close` | Visible heading & message, closes cleanly | — | Pending | — |
| 41 | `/services` | Login as **Employer** with valid dummy data | Opens Employer Registration screen | — | Pending | — |
| 42 | `/services` | Employer Registration: toggle Authorized Yes/No, enter name, click `Reset` | Clears fields & hides Authorization Details input | — | Pending | — |
| 43 | `/services` | Employer Registration: click `Submit` -> `Continue to Profile` | Shows success panel, then Employer Profile tab | — | Pending | — |
| 44 | `/services` | Employer Profile: verify Robert Jane's photo (`/images/dp.jpg`) | Real portrait visible inside circular frame, no distortion | — | Pending | — |
| 45 | `/services` | Employer Profile: click `Edit` icon button | Opens profile edit or feedback | — | Pending | — |
| 46 | `/services` | Check **Logout** button in Employer view | Can log out back to login screen | — | Pending | — |
| 47 | `/services` | Click `Assessment Request` tab & scroll to bottom | `Submit` button visible at bottom of form | — | Pending | — |
| 48 | `/services` | Assessment Request: click `Submit` with empty fields | Inline errors for First Name, Last Name, Email, Phone, Resume | — | Pending | — |
| 49 | `/services` | Assessment Request: fill dummy data (with valid/invalid email + resume) & click `Submit` | Shows Thank-You popup mentioning candidate, resets form, `Close` dismisses | — | Pending | — |
| 50 | `/services` | Click `Candidate List` tab & verify `"SkillKwiz"` brand spelling | All 4 cards read `SkillKwiz` (single `z`) | — | Pending | — |
| 51 | `/services` | Candidate List: click `View Report` on all 4 cards | Downloads dummy PDF report for each candidate | — | Pending | — |
| 52 | `/services` | Candidate List: test Search, Clear, Gender & Skills filter checkboxes | Filters candidate list | — | Pending | — |
| 53 | Footer | Click `Contact`, `Sales`, `Resources`, `Investors` links | Valid pages load (not 404) | — | Pending | — |
| 54 | All | Check responsive layout at `360px` wide | No overlap, clipping, or horizontal scroll | — | Pending | — |
| 55 | All | Check responsive layout at `768px` wide | No overlap, clipping, or horizontal scroll | — | Pending | — |
| 56 | All | Check responsive layout at `1366px` wide | No overlap, clipping, or horizontal scroll | — | Pending | — |
| 57 | All | Check responsive layout at `1920px` wide | No overlap, clipping, or horizontal scroll | — | Pending | — |
| 58 | All | Final browser console errors check | 0 errors | — | Pending | — |

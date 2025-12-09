# Project Management: Benji and the Wheels of Creativity - Digital Jeepney Designer

## Project Overview

**Project Name:** Benji and the Wheels of Creativity - Digital Jeepney Designer  
**Type:** Educational Web Application (MVP → Phase 3 Release)  
**Target Users:** 4th-6th grade students (ages 9-12)  
**Platform:** Web browser (React + Next.js, deployed on Vercel)  
**Start Date:** December 2025  
**Timeline:** 12-16 weeks (Phase 1-3)

### Project Goals

1. Create an engaging, interactive 3D jeepney customization tool for children
2. Celebrate Filipino American cultural heritage through creative expression
3. Support social-emotional learning and maker education themes
4. Build foundation for book integration and future feature expansion
5. Enable student gallery for sharing and community building

---

## Phase Structure & Timeline

### Phase 1: MVP (Weeks 1-4) - Core Design Experience

**Objective:** Launch functional jeepney designer with essential customization tools

**Deliverables:**
- [ ] Interactive 3D jeepney model (loaded from GLB)
- [ ] Color customization tool (color picker for multiple jeepney parts)
- [ ] Basic design tools (patterns, decals, brush strokes)
- [ ] Save/Export functionality (PNG download)
- [ ] Responsive UI (mobile, tablet, desktop)
- [ ] Deployed to Vercel with zero-config

**Success Metrics:**
- App loads in <3 seconds on 4G
- Color picker responsive to touch on tablets
- At least 5 customizable jeepney sections
- PNG export quality acceptable for printing
- Mobile usability score >80

**Acceptance Criteria:**
- ✅ Jeepney loads without errors
- ✅ Users can change colors and see changes in real-time
- ✅ Export creates high-quality image
- ✅ Works on iPad/Android tablets
- ✅ Accessible color contrast ratios

---

### Phase 2: Community & Sharing (Weeks 5-8)

**Objective:** Enable peer learning and creative sharing

**Deliverables:**
- [ ] Student Gallery (browse community designs)
- [ ] Share functionality (link generation, social sharing)
- [ ] Design commenting/reactions (simple emoji feedback)
- [ ] User accounts (optional email-based, no password complexity)
- [ ] Featured designs rotation
- [ ] Backend API (Node.js/Next.js serverless)

**Technical Requirements:**
- Image upload service (Cloudinary or Firebase Storage)
- Database (Supabase or Firebase Realtime)
- Rate limiting to prevent abuse
- Content moderation framework (flagging inappropriate designs)

**Success Metrics:**
- <500ms upload time
- Gallery loads 20 designs in <2 seconds
- 70%+ of Phase 1 users share at least 1 design
- Zero inappropriate content in first month

**Acceptance Criteria:**
- ✅ Upload, store, and retrieve designs
- ✅ Gallery displays with fast pagination
- ✅ Share links work across devices
- ✅ Simple moderation dashboard

---

### Phase 3: Enhanced Experience (Weeks 9-16)

**Objective:** Add immersive storytelling and character interaction

**Deliverables:**
- [ ] Benji character introduction (animated 2D/3D character)
- [ ] Voice narration using 11 Labs (character guidance and encouragement)
- [ ] Interactive chatbot (context-aware design suggestions)
- [ ] HeyGen video character (Benji explains jeepney history/importance)
- [ ] Achievement badges (creative milestones)
- [ ] Leaderboard (optional, community engagement)
- [ ] Themed design challenges (monthly prompts)

**Integration Points:**
- 11 Labs API for character voice synthesis
- HeyGen for video generation
- OpenAI/Claude for chatbot intelligence
- Gamification logic (point system, badges)

**Success Metrics:**
- Character voice reduces bounce rate by 20%
- 80%+ of users complete first challenge
- Chatbot provides useful suggestions (measured by usage rate)
- Video character completion rate >60%

**Acceptance Criteria:**
- ✅ Voice audio plays without lag
- ✅ Chatbot responds contextually
- ✅ Achievements unlock appropriately
- ✅ Video loads within acceptable bandwidth

---

## Resource Allocation

### Team Structure

**Required Roles:**
1. **Frontend Developer (Lead)** - React/Three.js expertise
2. **Backend Developer** - Node.js/Next.js API, database design
3. **UI/UX Designer** - Kid-friendly interface, accessibility focus
4. **QA/Testing** - Cross-device testing, accessibility compliance
5. **PM/Scrum Master** - Timeline management, stakeholder updates

**Part-Time Contributors:**
- 3D Artist (model optimization, texture refinement)
- Content Writer (Benji character dialogue, achievement descriptions)
- Voice Actor/Audio Engineer (character voice direction with 11 Labs)

### Budget Estimate (Rough)

| Phase | Item | Cost | Notes |
|-------|------|------|-------|
| 1-3 | Vercel Hosting | $20/mo | Pro plan for serverless functions |
| 1-3 | Cloudinary (Image Storage) | $50/mo | 50GB bandwidth, image optimization |
| 2 | Supabase (Database) | $25/mo | PostgreSQL, real-time features |
| 3 | 11 Labs API | $500-1000/mo | Depends on character interactions |
| 3 | HeyGen Credits | $200-500 | Video character generation |
| 3 | OpenAI API (Chatbot) | $100-300/mo | Depends on usage |
| **Total Monthly** | | **~$1000-2500** | Scales with user growth |

---

## Risk Management

### Identified Risks

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|-----------|
| 3D model optimization delays | Medium | High | Pre-test GLB loading times; have fallback 2D design |
| Mobile performance issues | High | High | Early tablet testing; implement lazy loading |
| User account friction | Medium | Medium | Optional signup; allow anonymous designs |
| Content moderation complexity | Medium | Medium | Start with flagging system; scale team as needed |
| API rate limits (11 Labs, HeyGen) | Low | Medium | Budget planning; implement queuing system |
| Student data privacy concerns | Low | High | COPPA compliance; no personal data collection |

### Mitigation Strategies

1. **Performance:** Load testing with WebPageTest and Lighthouse before each phase release
2. **Accessibility:** WCAG 2.1 AA compliance from Phase 1; regular audits
3. **Privacy:** COPPA-compliant design; parental consent workflow; data minimization
4. **Moderation:** Human review for first 100 designs; automated flagging thereafter
5. **Scalability:** Serverless architecture on Vercel; CDN for asset delivery

---

## Success Criteria & KPIs

### Phase 1 Success
- ✅ 100+ beta testers; 80%+ finish a design
- ✅ App rating >4.5/5 from educators
- ✅ Load time <3 seconds (90th percentile)
- ✅ Zero critical bugs reported

### Phase 2 Success
- ✅ 50%+ of users upload to gallery
- ✅ 200+ designs in gallery by end of phase
- ✅ Average session time increases to 15+ minutes
- ✅ Share rate >30% (sharing designs to social/email)

### Phase 3 Success
- ✅ 70%+ engagement with Benji character
- ✅ Challenge completion rate >60%
- ✅ Chatbot NPS score >7/10
- ✅ Monthly active users grow 25%+ week-over-week

---

## Communication Plan

### Stakeholder Updates
- **Weekly:** Team standup (15 min, async Slack updates)
- **Bi-weekly:** Milestone review with author/book team
- **Monthly:** Educator focus group feedback session
- **End of Phase:** Public release announcements

### Documentation Requirements
- Architecture decision records (ADRs)
- API documentation (OpenAPI/Swagger)
- User guide for educators/parents
- Content moderation guidelines
- Performance monitoring dashboard

---

## Release Strategy

### Phase 1 Release (Week 4)
- Beta launch to 100 selected educators/parents
- Feedback collection via Google Forms
- Bug fix sprint (1 week)
- Public launch on school/book website

### Phase 2 Release (Week 8)
- Feature rollout with A/B testing
- Gallery moderation team onboarding
- Community guidelines publication
- Press release (local education media)

### Phase 3 Release (Week 16)
- Phased character introduction (reduce server load)
- Challenge leaderboard soft launch
- Integration with "Benji and the Wheels of Creativity" book launch
- Full PR campaign (education tech blogs, newsletters)

---

## Post-Launch Roadmap

### Future Enhancements (Q2 2026+)
- **Mobile App** (React Native for iOS/Android app stores)
- **Offline Mode** (progressive web app caching)
- **Multiplayer Design** (real-time collaborative customization)
- **AR Preview** (view jeepney in augmented reality)
- **Book Integration** (QR codes linking book chapters to app challenges)
- **Teacher Dashboard** (track student progress, assign design prompts)
- **NFT Integration** (optional; allow students to mint designs as NFTs)
- **Merchandise** (print student designs on stickers, t-shirts)

### Community Building
- Monthly design contests
- Featured designer spotlight
- Student testimonial videos
- Parent/educator testimonial case studies
- Annual virtual showcase event

---

## Appendix

### Glossary
- **GLB:** Binary glTF format; optimized 3D model file
- **Three.js:** JavaScript 3D graphics library
- **Vercel:** Serverless hosting platform (optimized for Next.js)
- **COPPA:** Children's Online Privacy Protection Act (US federal law)
- **WCAG:** Web Content Accessibility Guidelines

### Key Documents
- Technical Architecture: `architech.md`
- API Specifications: `api.md` (to be created)
- Design System: `design-system.md` (to be created)
- Content Guidelines: `content-guidelines.md` (to be created)

### Contact & Escalation
- **PM Lead:** [Your name/contact]
- **Tech Lead:** [Frontend developer contact]
- **Design Lead:** [UX designer contact]
- **Escalation:** Weekly check-in for blockers; 24-hour response SLA

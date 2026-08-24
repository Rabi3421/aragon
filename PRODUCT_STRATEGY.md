# Onboarding product strategy

## Brief

Improve Aragon's onboarding experience and increase conversion. The supplied
recording is treated as evidence of the current experience, not as a UI spec to
copy. Onbo Hub is used as a pattern library, not as proof that a particular
pattern will work for Aragon's audience.

## What the current flow does

The 97-second reference recording follows this journey:

1. Welcome and social proof.
2. Four generic feature demonstrations: makeup, outfits, art styles, and the
   editing-tool library.
3. Account creation and email verification.
4. Age and legal consent.
5. Subscription choice.
6. Daily-streak reward.
7. Product dashboard.

The flow explains breadth well, but the user watches other people transform.
The first personally meaningful result appears only after authentication and
payment decisions. This creates a value gap at the highest-friction point.

## Product hypothesis

If a new user can make a few lightweight choices and see a credible,
identity-consistent preview before signup, more users will understand the
product's value and start account creation.

This prototype optimizes for **preview-to-signup intent**, not for maximizing
the number of onboarding screens viewed.

## Comparable pattern scan

The pattern scan supports the direction without treating competitor behavior as
causal evidence:

- [GlowUp](https://onbo-hub.com/apps/glowup) lets users upload a photo during
  onboarding and see makeup on their own face.
- [Jungle](https://onbo-hub.com/apps/jungle) creates an initial success moment
  from user-provided content before presenting payment at the next point of
  intent.
- [Lovelee](https://onbo-hub.com/apps/lovelee) keeps onboarding brief while
  letting users try the core feature along the way.

The shared principle is experiential value: the user does something meaningful
instead of only reading feature claims. The proposed Aragon flow applies that
principle to identity-preserving photo generation.

## Proposed journey

| Stage                       | User question                         | Product purpose                                         |
| --------------------------- | ------------------------------------- | ------------------------------------------------------- |
| Welcome                     | “Is this credible?”                   | Communicate breadth and social proof quickly.           |
| One selfie                  | “What do you need from me?”           | Ask for the minimum input and set quality expectations. |
| Interactive makeup demo     | “Can I control the result?”           | Show immediate, tactile editing value.                  |
| Interactive background demo | “Does it preserve who I am?”          | Demonstrate identity-preserving transformation.         |
| Editing-tool preview        | “What else can I create?”             | Establish breadth without another interaction cost.     |
| Goal                        | “What will this help me achieve?”     | Personalize copy and establish intent.                  |
| First look                  | “What style feels right?”             | Give agency without presenting an overwhelming catalog. |
| Generation                  | “What is happening to my photo?”      | Set expectations and reinforce privacy.                 |
| Preview                     | “Is the result worth continuing for?” | Deliver the promised value before signup.               |
| Signup                      | “Why create an account now?”          | Save the preview and unlock the full pack.              |
| Dashboard                   | “What can I do next?”                 | Preserve momentum with a clear next action.             |

## Key decisions and trade-offs

### Personalize, then demonstrate

After the welcome establishes credibility, the selfie is the first required
action. Both interactive tutorials then use that identity, so the user learns
the product by watching their own photo change instead of evaluating unrelated
models. A final, passive tool-library preview communicates breadth without
adding another interaction cost. The divider runs continuously while options
remain manually selectable, so each demo works both as a guided animation and
as a small product sandbox.

### One photo first

The prototype asks for one clear selfie, explains what makes it usable, and does
not allow the identity-dependent tutorial to begin without it. This introduces
one early commitment, but it makes every following demonstration personally
meaningful. Production may require more inputs for quality, but requesting them
incrementally reduces perceived setup cost. Additional photos can be requested
after the first preview, when the benefit is understood.

### Authentication after value

Signup is delayed until a preview exists. The call to action is consequently
specific—save the preview and unlock the full pack—rather than a generic request
to create an account.

### Honest prototype behavior

Generation, photo picking, verification, and billing are simulated. The UI does
not claim that a backend operation succeeded. Production integration points are
kept at screen boundaries.

### Identity consistency

All personalized examples use one coherent local subject. Comparison pairs have
the same 4:5 geometry, crop, and subject alignment, preventing the divider from
appearing to zoom or swap people. Bundled assets keep the critical path reliable
on a slow or offline connection.

## Measurement plan

The app exposes a typed, vendor-neutral analytics boundary for:

- onboarding started;
- each screen viewed;
- goal selected;
- photo added;
- look selected;
- preview unlock started;
- signup completed by method.

Primary metric: `preview_unlock_started / onboarding_started`.

Secondary metrics:

- preview reach rate;
- signup completion after preview;
- time to preview;
- abandonment by screen;
- manual interaction rate on tutorials;
- first-session pack creation after signup.

Guardrails: photo-upload permission denial, verification failure, crash-free
sessions, and support/privacy complaints.

## Experiment plan

Run an A/B test against the current onboarding for at least one complete weekly
usage cycle. Randomize at first launch and retain assignment. Compare intent-to-
treat cohorts, segmenting only after the primary readout by acquisition source,
platform, and declared goal.

The first experiment should test the complete value-first sequence. Follow-up
tests can isolate the number of tutorial screens, one versus multiple initial
photos, and preview placement. This avoids over-interpreting small copy or color
changes before validating the larger funnel hypothesis.

## Engineering approach

- A typed reducer owns cross-screen state; transient animation and input state
  remain local to their screens.
- Reusable controls centralize interaction, disabled, pressed, loading, and
  accessibility behavior.
- The comparison tutorial uses a generic two-buffer controller shared by local
  and remote media.
- Product data, theme tokens, validation, analytics contracts, and screens have
  separate responsibilities.
- Reducer, validation, interaction, and analytics behavior are covered by tests.

## Production follow-ups

1. Connect a real photo picker with permission education and retry states.
2. Upload media through signed URLs and persist resumable generation jobs.
3. Replace timers with job progress, cancellation, retry, and background resume.
4. Integrate authentication, legal consent, billing, and server-side entitlement.
5. Add event delivery, experiment assignment, and funnel dashboards.
6. Add screen-reader, reduced-motion, small-device, RTL, and flaky-network tests.

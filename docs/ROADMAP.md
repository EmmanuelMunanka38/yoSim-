# Roadmap

## Stage 0 — Make the foundation reproducible

The pnpm lockfile is committed, and mobile type checking, lint, and Jest run locally. GitHub Actions is paused until the team is ready for shared CI. Launch the app on iOS and Android, run backend tests, apply the migration, and verify Docker Compose health checks. Review the mock UI on small devices and against the final supplied reference image. The Home screen still needs its planned design pass.

## Stage 1 — Validate product and platform capabilities

Agree the first mobile user journey and data model. Validate the offline requirement using separate no-internet and no-carrier-signal tests. Test Android telephony and default SMS handler feasibility on representative physical devices. Document iOS carrier messaging eligibility for the primary market. Select candidate airtime providers and confirm their transaction channels. Decide whether a custom Expo native module and development build are justified.

## Stage 2 — Build a first useful mobile flow

Replace fictional demo behavior with real onboarding and settings only after the product requirements are settled. Design secure local storage for permitted production data and drafts, with stale and pending states. Add a system SMS compose handoff where supported. Build an Android inbox only after the default SMS role and policy gate passes. Add a typed API client when the first networked flow exists. Add authentication and consent before account or device synchronization. Add integration tests around new behavior.

## Stage 3 — Prepare for public release

Complete privacy, retention, deletion, abuse, identity, backups, and operational reviews. Define airtime confirmation, cancellation, refund, and duplicate prevention with the selected provider. Configure mobile signing and release builds. Explore operator partnerships only against verified technical and regulatory constraints.

## stage 4 - Document the testing for the version 1 mobile and website application phase that we have built 


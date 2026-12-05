# Product requirements

## Product direction

yoSIM — Your SIM, Your Style — is a mobile first concept for helping people in Africa organize the mobile numbers and subscriptions they use. The product is at concept and technical validation stage. One Expo app should target iOS and Android, while acknowledging differences in each platform's device access.

The intended product should keep locally available information usable without internet after an eSIM has been activated. Users want to buy airtime and send, receive, and organize SMS in one place. These are product goals with platform and carrier conditions, not claims that the current app performs them. A provisioned eSIM behaves through the carrier network; it cannot receive SMS without carrier service, and an airtime purchase needs provider confirmation. See [Offline use, eSIM, airtime, and SMS](OFFLINE_MESSAGING.md) for the platform-specific scope.

The current delivery is a project foundation: a navigable prototype shell and a backend that already accepts waitlist, partner, and contact enquiries. It is not an MVP release and has no website.

## Proposed MVP questions

Before building SIM features, answer these questions with user research and device testing:

1. Which user problem matters most: remembering numbers, organizing subscriptions, choosing a number before a supported action, or another workflow?
2. Which flows can work on both iOS and Android, and which need a platform specific alternative?
3. What data needs to leave the device, why, and with what user consent?
4. Which device and network capabilities are actually supported in target markets?
5. Which carriers provide a usable airtime purchase channel, and can that channel work without internet data?
6. Is full Android default SMS app functionality worth the permissions, policy, privacy, and maintenance cost?

Success criteria for the next product milestone should be written after these answers. Do not promise inactive SIM reachability, call/SMS interception, carrier activation, or cross platform access to private telephony data without verified support.

## Current user experience

The current interactive prototype opens to a Home overview with fictional network profiles. Users can search and filter eSIMs, open a unique profile, rename it, change demo preferences, simulate activation, view a demo plan, and remove it. A five-step flow selects a network, fictional package, mock payment label, simulated installation, and result. Notifications, activity, payment methods, profile pages, settings, and a developer-only scenario selector are present. Local changes are written to Expo SQLite. No form submits to a carrier, no payment is collected, and no device SIM or SMS data is read.

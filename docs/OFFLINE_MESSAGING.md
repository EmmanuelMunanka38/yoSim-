# Offline use, eSIM, airtime, and SMS

## Product goal

After a carrier provisions and activates an eSIM, yoSIM should remain useful when the phone has no internet connection. Users should be able to view locally available SIM information and message history, prepare messages, and reach supported carrier services. The desired experience includes buying airtime and managing SMS from the mobile app wherever the operating system and carrier permit it.

This is a **target requirement**, not functionality in the current Expo scaffold. Adding an eSIM does not itself grant yoSIM access to carrier messages, enable service without signal, or turn a phone into a carrier network.

## What “offline” means

| Condition | Expected behavior |
| --- | --- |
| No Wi-Fi or mobile data, but active eSIM and carrier signal | The app can show local data. Ordinary carrier SMS may still work through the phone's cellular service; app access depends on platform permissions and role. A carrier-supported USSD or SMS airtime channel might work, subject to platform support. |
| No carrier signal, airplane mode, or inactive/unprovisioned eSIM | The app can show local data and save a draft. It cannot receive or deliver carrier SMS or complete a carrier airtime transaction. |
| Internet available | A future provider integration could submit and verify an airtime order, subject to authentication, payment, and a commercial agreement. |

An airtime purchase is never complete merely because the app recorded an offline request. It requires a reachable operator or payment provider, and the app must display **pending** until the provider confirms it. Do not automatically retry a payment or USSD action after reconnecting without safeguards against duplicate charges.

## Platform capability and proposed experience

| Capability | Android | iOS in the primary African market |
| --- | --- | --- |
| Open the system SMS composer | Feasible; user reviews and sends | Feasible; user reviews and sends |
| Show all device SMS conversations in yoSIM | Requires a real SMS app, user selection as default SMS handler, appropriate permissions, a native development build, and store policy compliance | Not a generally available capability for third-party apps in this market; use the system Messages app |
| Receive carrier SMS inside yoSIM | Requires default SMS handler implementation and user consent | Not a generally available capability for third-party apps in this market |
| Send carrier SMS from yoSIM's own inbox | Requires default SMS handler implementation and carrier service | Use the system composer; it does not give yoSIM an inbox or guaranteed delivery |
| Buy airtime without internet | Possible only if a specific carrier exposes a supported cellular channel and the platform permits the flow; must be validated per carrier | Carrier and platform support must be validated; no generic offline purchase API is assumed |

On Android, Google requires apps seeking SMS permissions for Play distribution to qualify as the user's [default SMS handler](https://developer.android.com/guide/topics/permissions/default-handlers) except for narrow exceptions. The app must actually perform the SMS role and ask to become the default handler before requesting related permissions. Expo Go cannot host an arbitrary native SMS handler; a development build and native integration would be required. A simple compose action can use the system's interface through [Expo SMS](https://docs.expo.dev/versions/v56.0.0/sdk/sms/), but that does not read or manage the inbox.

On iOS, [MessageUI](https://developer.apple.com/documentation/MessageUI/MFMessageComposeViewController) lets a user compose a message for the system to send; it does not make yoSIM the inbox. Apple's newer [TelephonyMessagingKit](https://developer.apple.com/documentation/TelephonyMessagingKit) can support a default carrier messaging app, but Apple's published eligibility currently requires an EU-registered account **and** a device located in the EU. It is therefore not a basis for an African iOS SMS inbox. Revisit this only if Apple changes availability.

## Requirements for a later implementation

1. **Local first data:** store only information the app is entitled to read, with clear retention and deletion controls. Show cached data and drafts without internet. Label stale balances and unconfirmed transactions.
2. **Capability states:** distinguish eSIM installed, active service, carrier signal, internet, app permission, default messaging role, and unsupported platform. Never infer one from another.
3. **SMS on Android:** validate default SMS app feasibility and Play policy before requesting SMS permissions. Test incoming, outgoing, dual SIM/eSIM attribution, permission denial, role removal, no signal, and device restart on physical phones.
4. **SMS on iOS:** offer a system compose handoff where available. Keep conversations in the system Messages app in the primary market; do not show a false unified inbox.
5. **Airtime:** choose specific carriers and transaction channels. Define confirmation, failure, cancellation, refund, duplicate prevention, and support flows before accepting payment. Do not store payment credentials in the app.
6. **Privacy:** treat message contents and contact data as sensitive. Do not sync SMS to the backend by default; require an explicit purpose and consent for any future transfer.

## Acceptance criteria for the first offline milestone

- With no internet, the app opens and shows previously saved **permitted** local data and unsent drafts.
- With no carrier service, the app never claims an SMS was delivered or airtime was purchased.
- A pending purchase is visibly distinct from a provider-confirmed purchase.
- Android inbox features appear only after a supported build, default role, permissions, and device tests; otherwise the app offers a system SMS handoff.
- On iOS in the primary market, the app does not claim to receive or display the device's SMS inbox.

The interactive prototype now persists **fictional** profiles, notifications, transactions, payment labels, and settings locally. Real message drafts, carrier SMS, eSIM installation, airtime purchase, and provider confirmation are still unimplemented. See [Telephony](TELEPHONY.md), [Mobile](MOBILE.md), and the [backlog](../TODO.md).

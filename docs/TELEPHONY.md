# Telephony capability boundary

The current Expo app does not read SIMs, request phone permissions, handle calls, intercept SMS, activate SIMs, or route communications. The SIM screen is a prototype label, not a hardware result.

Android exposes active subscription information through SubscriptionManager under applicable permissions and restrictions; see the [Android API reference](https://developer.android.com/reference/android/telephony/SubscriptionManager). That Android API is not available directly to JavaScript in Expo Go. A future Android implementation would need a validated native bridge and a development build, plus permission denial, unsupported device, no SIM, dual SIM, and eSIM handling. Do not request privileged carrier permissions for an ordinary app.

iOS must be investigated separately before any SIM discovery promise. Do not assume Android behavior has an iOS equivalent. The shared UI should distinguish unsupported capability, denied permission, no available subscription, and a real subscription result only when a tested implementation exists.

An inactive SIM cannot be assumed to receive calls or SMS. Any future communication feature requires device, OS, operator, and regulatory validation. No sensitive SIM identifiers, authentication keys, SMS contents, or call recordings should be collected by default.

An active eSIM may carry ordinary SMS through the operator's cellular network even when internet data is unavailable, provided the phone has service and the plan supports SMS. The app itself does not gain access to those messages just because the eSIM is installed. Buying airtime also requires a reachable carrier or payment channel and confirmation; a locally saved order is not a completed purchase.

For a unified Android inbox, yoSIM would need to qualify as the user's [default SMS handler](https://developer.android.com/guide/topics/permissions/default-handlers), implement that role in a native development build, and obtain the user's consent before requesting SMS permissions. On iOS in the primary African market, use the system composer for sending. Apple's [TelephonyMessagingKit](https://developer.apple.com/documentation/TelephonyMessagingKit) currently limits default carrier messaging use to EU-registered accounts on devices located in the EU, so a yoSIM-managed iOS carrier inbox cannot be promised for this market. The detailed behavior and acceptance criteria are in [Offline use, eSIM, airtime, and SMS](OFFLINE_MESSAGING.md).

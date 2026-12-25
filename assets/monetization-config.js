/* Wishora Monetization & AdSense Config
 * Plug in your live keys below and push to activate Razorpay UPI payments & Google AdSense:
 *   1. razorpayKeyId  -> Razorpay Live Key ID (e.g. "rzp_live_xxxxxxxxxxxx")
 *   2. adsenseClientId -> Google AdSense Publisher ID (e.g. "ca-pub-xxxxxxxxxxxxxxxx")
 */
(function (global) {
  "use strict";
  global.WISHORA_MONETIZATION = {
    razorpayKeyId: "rzp_live_UFrtuufZX4r3Wy",
    adsenseClientId: "ca-pub-6916825655958115",
    adsenseSlotId: "",
    workerBase: "https://wishora-share.muthurajjeyabal.workers.dev",
    proPriceInr: 29,
    proDurationDays: 30,
    defaultPlanId: "festival_99",
    plans: [
      {
        id: "single_29",
        priceInr: 29,
        credits: 1,
        unlimited: false,
        durationDays: 30,
        badgeKey: "",
        titleKey: "proPlanSingleTitle",
        titleDef: "Single Pro Card",
        descKey: "proPlanSingleDesc",
        descDef: "1 HD/GIF Pro Unlock · Zero Watermark"
      },
      {
        id: "festival_99",
        priceInr: 99,
        credits: 10,
        unlimited: false,
        durationDays: 90,
        badgeKey: "proPlanPopularBadge",
        badgeDef: "MOST POPULAR · SAVE 66%",
        titleKey: "proPlanFestivalTitle",
        titleDef: "Festival Pack (10 Cards)",
        descKey: "proPlanFestivalDesc",
        descDef: "10 Pro Unlocks across all Festivals & Wishes"
      },
      {
        id: "wedding_149",
        priceInr: 149,
        credits: 999,
        unlimited: true,
        durationDays: 365,
        badgeKey: "proPlanBestBadge",
        badgeDef: "BEST VALUE · UNLIMITED",
        titleKey: "proPlanWeddingTitle",
        titleDef: "Wedding & Event Full Suite",
        descKey: "proPlanWeddingDesc",
        descDef: "Unlimited Pro Invitations · All 3D Luxury Themes · Envelope Music · Priority 4K/HD"
      }
    ]
  };
})(window);

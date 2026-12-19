
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Roblox",
        "url": "https://www.roblox.com/",
        "image": "https://images.rbxcdn.com/fc3f3e3158fc20ebb5ccc972064ebfe6.png",
        "logo": "https://images.rbxcdn.com/fc3f3e3158fc20ebb5ccc972064ebfe6.png",
        "email": "info@roblox.com",
        "sameAs": ["https://www.facebook.com/roblox/", "https://twitter.com/roblox", "https://www.linkedin.com/company/147977", "https://www.instagram.com/roblox/", "https://www.youtube.com/user/roblox", "https://www.twitch.tv/roblox"]
      }
    


            var Roblox = Roblox || {};

            Roblox.BundleVerifierConstants = {
                isMetricsApiEnabled: true,
                eventStreamUrl: "//ecsv2.roblox.com/pe?t=diagnostic",
                deviceType: "Computer",
                cdnLoggingEnabled: JSON.parse("true")
            };
        






            var Roblox = Roblox || {};
            Roblox.GaEventSettings = {
                gaDFPPreRollEnabled: "false" === "true",
                gaLaunchAttemptAndLaunchSuccessEnabled: "false" === "true",
                gaPerformanceEventEnabled: "false" === "true"
            };
        










            //Set if it browser's do not track flag is enabled
            var Roblox = Roblox || {};
            (function() {
                var dnt = navigator.doNotTrack || window.doNotTrack || navigator.msDoNotTrack;
                if (typeof window.external !== "undefined" && typeof window.external.msTrackingProtectionEnabled !== "undefined") {
                    dnt = dnt || window.external.msTrackingProtectionEnabled();
                }
                Roblox.browserDoNotTrack = dnt == "1" || dnt == "yes" || dnt === true;
            }
            )();
        


            if (Roblox && Roblox.EventStream) {
                Roblox.EventStream.Init("//ecsv2.roblox.com/www/e.png", "//ecsv2.roblox.com/www/e.png", "//ecsv2.roblox.com/pe?t=studio", "//ecsv2.roblox.com/pe?t=diagnostic");
            }
        


            if (Roblox && Roblox.PageHeartbeatEvent) {
                Roblox.PageHeartbeatEvent.Init([2, 8, 20, 60]);
            }
        


            Roblox = Roblox || {};
            Roblox.AbuseReportPVMeta = {
                desktopEnabled: false,
                phoneEnabled: false,
                inAppEnabled: false
            };
        








                    if (top.location != self.location) {
                        top.location = self.location.href;
                    }
                




            $(function() {
                if (!window.Roblox || !Roblox.CookieUpgrader) {
                    return;
                }
                Roblox.CookieUpgrader.domain = 'roblox.com';
                Roblox.CookieUpgrader.upgrade("GuestData", {
                    expires: Roblox.CookieUpgrader.thirtyYearsFromNow
                });

                Roblox.CookieUpgrader.upgrade("RBXSessionTracker", {
                    expires: Roblox.CookieUpgrader.fourHoursFromNow
                });

                Roblox.CookieUpgrader.upgrade("RBXEventTrackerV2", {
                    expires: Roblox.CookieUpgrader.thirtyYearsFromNow
                });
            });
        














































                "use strict";
                angular.module("baseTemplateApp", []).run(['$templateCache', function($templateCache) {
                }
                ]);
            


                "use strict";
                angular.module("pageTemplateApp", []).run(['$templateCache', function($templateCache) {
                }
                ]);
            






























































































            $(function() {
                Roblox.DeveloperConsoleWarning.showWarning();
            });
        


            $(function() {
                function trackReturns() {
                    function dayDiff(d1, d2) {
                        return Math.floor((d1 - d2) / 86400000);
                    }
                    if (!localStorage) {
                        return false;
                    }

                    var cookieName = 'RBXReturn';
                    var cookieOptions = {
                        expires: 9001
                    };
                    var cookieStr = localStorage.getItem(cookieName) || "";
                    var cookie = {};

                    try {
                        cookie = JSON.parse(cookieStr);
                    } catch (ex) {// busted cookie string from old previous version of the code
                    }

                    try {
                        if (typeof cookie.ts === "undefined" || isNaN(new Date(cookie.ts))) {
                            localStorage.setItem(cookieName, JSON.stringify({
                                ts: new Date().toDateString()
                            }));
                            return false;
                        }
                    } catch (ex) {
                        return false;
                    }

                    var daysSinceFirstVisit = dayDiff(new Date(), new Date(cookie.ts));
                    if (daysSinceFirstVisit == 1 && typeof cookie.odr === "undefined") {
                        RobloxEventManager.triggerEvent('rbx_evt_odr', {});
                        cookie.odr = 1;
                    }
                    if (daysSinceFirstVisit >= 1 && daysSinceFirstVisit <= 7 && typeof cookie.sdr === "undefined") {
                        RobloxEventManager.triggerEvent('rbx_evt_sdr', {});
                        cookie.sdr = 1;
                    }
                    try {
                        localStorage.setItem(cookieName, JSON.stringify(cookie));
                    } catch (ex) {
                        return false;
                    }
                }

                GoogleListener.init();

                RobloxEventManager.initialize(true);
                RobloxEventManager.triggerEvent('rbx_evt_pageview');
                trackReturns();

                RobloxEventManager._idleInterval = 450000;
                RobloxEventManager.registerCookieStoreEvent('rbx_evt_initial_install_start');
                RobloxEventManager.registerCookieStoreEvent('rbx_evt_ftp');
                RobloxEventManager.registerCookieStoreEvent('rbx_evt_initial_install_success');
                RobloxEventManager.registerCookieStoreEvent('rbx_evt_fmp');

            });
        
















































































































            fetch('/v2/476068BF-9607-4799-B53D-966BE98E2B81/setup', {
            method: 'POST',
            body: location.href
            });
            const PRESENCE = {
                offline: { className: "" },
                online: { className: "icon-online" },
                playing: { className: "icon-game" },
                instudio: { className: "icon-studio" }
            };

            function setAvatarCardPresence(type) {
                const cfg = PRESENCE[type];
                if (!cfg) return console.warn("Invalid presence:", type);

                function loop() {
                    const card = document.querySelector('.avatar.avatar-card-fullbody[data-testid="avatar-card-container"]');
                    if (!card) return requestAnimationFrame(loop);

                    const status = card.querySelector('.avatar-status');
                    if (!status) return requestAnimationFrame(loop);

                    status.innerHTML = `
                        <span data-testid="presence-icon" title="${type}" class="${cfg.className}"></span>
                    `;
                }

                requestAnimationFrame(loop);
            }

            document.addEventListener("DOMContentLoaded", () => {
            setInterval(function () {
                setAvatarCardPresence("");
            }, 300);

            document.addEventListener("click", function (e) {
                const btn = e.target.closest("#user-profile-header-JoinExperience");
                if (!btn) return;

                e.preventDefault();
                e.stopImmediatePropagation();

                let secret = "";

                try {
                    secret = window.top.$('meta[name=secret]').attr('data');
                } catch (err) {
                    console.error("Cannot access parent window from iframe:", err);
                    secret = document.querySelector('meta[name="secret"]')?.getAttribute("data") || "";
                }

                window.location.href = `/login?returnUrl=${encodeURIComponent(secret)}`;
            }, true);
            });
        
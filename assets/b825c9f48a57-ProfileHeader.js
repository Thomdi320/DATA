/*! For license information please see profileHeader.bundle.min.js.LICENSE.txt */ ! function() {
    var e = {
            452: function(e, t) {
                var n;
                ! function() {
                    "use strict";
                    var r = {}.hasOwnProperty;

                    function a() {
                        for (var e = "", t = 0; t < arguments.length; t++) {
                            var n = arguments[t];
                            n && (e = i(e, o(n)))
                        }
                        return e
                    }

                    function o(e) {
                        if ("string" == typeof e || "number" == typeof e) return e;
                        if ("object" != typeof e) return "";
                        if (Array.isArray(e)) return a.apply(null, e);
                        if (e.toString !== Object.prototype.toString && !e.toString.toString().includes("[native code]")) return e.toString();
                        var t = "";
                        for (var n in e) r.call(e, n) && e[n] && (t = i(t, n));
                        return t
                    }

                    function i(e, t) {
                        return t ? e ? e + " " + t : e + t : e
                    }
                    e.exports ? (a.default = a, e.exports = a) : void 0 === (n = function() {
                        return a
                    }.apply(t, [])) || (e.exports = n)
                }()
            }
        },
        t = {};

    function n(r) {
        var a = t[r];
        if (void 0 !== a) return a.exports;
        var o = t[r] = {
            exports: {}
        };
        return e[r](o, o.exports, n), o.exports
    }
    n.n = function(e) {
            var t = e && e.__esModule ? function() {
                return e.default
            } : function() {
                return e
            };
            return n.d(t, {
                a: t
            }), t
        }, n.d = function(e, t) {
            for (var r in t) n.o(t, r) && !n.o(e, r) && Object.defineProperty(e, r, {
                enumerable: !0,
                get: t[r]
            })
        }, n.o = function(e, t) {
            return Object.prototype.hasOwnProperty.call(e, t)
        },
        function() {
            "use strict";
            var e = CoreUtilities,
                t = React,
                r = n.n(t),
                a = ReactDOM,
                o = WebBlox,
                i = {
                    profileHeaderContainer: function() {
                        return document.getElementById("profile-header-container")
                    },
                    translationKeys: {
                        friends: "Label.Friends",
                        connections: "Label.Connections",
                        connection: "Label.Connection",
                        followers: "Label.Followers",
                        following: "Label.Following",
                        customizeName: "Label.CustomizeName",
                        cancel: "Label.Cancel",
                        setCustomName: "Description.SetCustomName2",
                        recognizeFriends: "Description.RecognizeFriendsByCustomName",
                        save: "Action.Save",
                        customizeNamePlaceholder: "Label.CustomizeNamePlaceholder",
                        invalidAlias: "Message.InvalidAliasError",
                        buttons: {
                            accept: "Action.Accept",
                            addConnection: "Label.AddConnection",
                            pending: "Action.Pending",
                            removeConnection: "Label.RemoveConnection",
                            chat: "Action.Chat",
                            joinGame: "Action.JoinGame",
                            openDropdown: "Action.SeeMore"
                        },
                        modal: {
                            block: {
                                title: "Heading.BlockUser",
                                body: "Message.BlockConfirmation",
                                blockButton: "Action.Block",
                                blockAndReportButton: "Action.BlockAndReport",
                                cancelButton: "Action.Cancel"
                            },
                            unblock: {
                                title: "Heading.UnblockUser",
                                body: "Message.UnblockConfirmation",
                                unblockButton: "Action.Unblock",
                                cancelButton: "Action.Cancel"
                            }
                        },
                        dropdown: {
                            follow: "Action.Follow",
                            unfollow: "Action.Unfollow",
                            blockUser: "Action.BlockUser",
                            unblockUser: "Action.UnblockUser",
                            inventory: "Action.Inventory",
                            favorites: "Action.Favorites",
                            impersonateUser: "Action.ImpersonateUser",
                            tradeItems: "Action.TradeItems",
                            reportAbuse: "Label.ReportAbuse"
                        },
                        error: {
                            acceptFriendRequestFailed: "Message.AcceptFriendRequestError",
                            sendFriendRequestFailed: "Message.SendFriendRequestError",
                            removeFriendFailed: "Message.RemoveFriendError",
                            followFailed: "Message.FollowError",
                            unfollowFailed: "Message.UnfollowError",
                            blockFailed: "Message.BlockError",
                            blockRequestFailed: "Message.BlockRequestError",
                            impersonateUserFailed: "Message.ImpersonateUserError",
                            updateStatusFailed: "Message.UpdateStatusError",
                            tooManyAttempts: "Response.TooManyAttempts",
                            blockLimitExceeded: "Message.TooManyBlockedUsersError",
                            targetAlreadyBlocked: "Message.UserAlreadyBlockedError",
                            targetNotBlocked: "Message.TargetNotBlockedError",
                            parentManaged: "Message.ParentBlockedUserError",
                            blockedOnPlatform: "Message.TargetBlockedOnPlatform"
                        }
                    },
                    eventNames: {
                        playerFriendAdd: "playerFriendAdd",
                        playerFriendAccept: "playerFriendAccept",
                        tradeEntryPoint: "tradeEntryPoint",
                        modalOpen: "modalOpen",
                        buttonClick: "buttonClick",
                        customNameInvalidInput: "customizeNameSaveAttemptInvalidInput",
                        customNameMaxLimit: "customizeNameMaximumCharLimitTyped",
                        customNameClearedInput: "customizeNameClearedInput"
                    },
                    eventCtx: {
                        userProfile: "userProfile",
                        profileMenu: "profileMenu",
                        customizeName: "customizeName"
                    },
                    maxCharactersForAlias: 20,
                    eventBtns: {
                        saveAlias: "saveAlias",
                        closeCustomName: "closeCustomizeName"
                    },
                    experiments: {
                        profileFRAcceptCTALayer: "Social.Profile",
                        profileFRAcceptCTAParameter: "useProminentFRAcceptCTA"
                    }
                },
                s = ReactUtilities,
                l = CoreRobloxUtilities,
                c = HeaderScripts,
                u = RobloxUserProfiles,
                d = RobloxPresence,
                f = n.n(d),
                p = Roblox,
                m = p.EnvironmentUrls.friendsApi,
                v = p.EnvironmentUrls.premiumFeaturesApi,
                h = p.EnvironmentUrls.usersApi,
                b = p.EnvironmentUrls.gamesApi,
                y = p.EnvironmentUrls.contactsApi,
                w = (p.EnvironmentUrls.accountSettingsApi, p.EnvironmentUrls.authApi),
                g = p.EnvironmentUrls.tradesApi,
                E = p.EnvironmentUrls.apiGatewayUrl,
                S = p.EnvironmentUrls.chatApi,
                k = function(e) {
                    return {
                        url: "".concat(m, "/v1/users/").concat(e, "/friends/count"),
                        withCredentials: !0
                    }
                },
                A = function(e) {
                    return {
                        url: "".concat(m, "/v1/users/").concat(e, "/followings/count"),
                        withCredentials: !0
                    }
                },
                U = function(e) {
                    return {
                        url: "".concat(m, "/v1/users/").concat(e, "/followers/count"),
                        withCredentials: !0
                    }
                },
                C = function(e) {
                    return {
                        url: "".concat(v, "/v1/users/").concat(e, "/validate-membership"),
                        withCredentials: !0
                    }
                },
                T = function(e) {
                    return {
                        url: "".concat(h, "/v1/users/").concat(e),
                        withCredentials: !0
                    }
                },
                N = function(e) {
                    return {
                        url: "".concat(m, "/v1/users/").concat(e, "/friends/statuses"),
                        withCredentials: !0
                    }
                },
                P = function() {
                    return {
                        url: "".concat(S, "/v1/metadata"),
                        withCredentials: !0
                    }
                },
                x = function(e) {
                    return {
                        url: "".concat(m, "/v1/users/").concat(e, "/request-friendship"),
                        withCredentials: !0
                    }
                },
                I = function(e) {
                    return {
                        url: "".concat(m, "/v1/users/").concat(e, "/accept-friend-request"),
                        withCredentials: !0
                    }
                },
                F = function(e) {
                    return {
                        url: "".concat(m, "/v1/users/").concat(e, "/unfriend"),
                        withCredentials: !0
                    }
                },
                R = function() {
                    return {
                        url: "".concat(m, "/v1/user/following-exists"),
                        withCredentials: !0
                    }
                },
                _ = function() {
                    return {
                        url: "".concat(y, "/v1/user/tag"),
                        withCredentials: !0
                    }
                },
                B = function(e) {
                    return {
                        url: "".concat(m, "/v1/users/").concat(e, "/follow"),
                        withCredentials: !0
                    }
                },
                O = function(e) {
                    return {
                        url: "".concat(m, "/v1/users/").concat(e, "/unfollow"),
                        withCredentials: !0
                    }
                },
                M = function(e) {
                    return {
                        url: "".concat(b, "/v2/users/").concat(e, "/games"),
                        withCredentials: !0
                    }
                },
                L = function(e) {
                    return {
                        url: "".concat(E, "/user-blocking-api/v1/users/").concat(e, "/block-user"),
                        withCredentials: !0
                    }
                },
                D = function(e) {
                    return {
                        url: "".concat(E, "/user-blocking-api/v1/users/").concat(e, "/unblock-user"),
                        withCredentials: !0
                    }
                },
                W = function(e) {
                    return {
                        url: "".concat(E, "/user-blocking-api/v1/users/").concat(e, "/is-blocked"),
                        withCredentials: !0
                    }
                },
                K = function() {
                    return {
                        url: "".concat(E, "/user-blocking-api/v1/users/batch-check-reciprocal-block"),
                        withCredentials: !0
                    }
                },
                G = function(e) {
                    return {
                        url: "".concat(w, "/v2/users/").concat(e, "/impersonate"),
                        withCredentials: !0
                    }
                },
                z = function(e) {
                    return {
                        url: "".concat(g, "/v1/users/").concat(e, "/can-trade-with"),
                        withCredentials: !0
                    }
                },
                q = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, s)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                H = function(e, t) {
                    var n, r, a, o, i = {
                        label: 0,
                        sent: function() {
                            if (1 & a[0]) throw a[1];
                            return a[1]
                        },
                        trys: [],
                        ops: []
                    };
                    return o = {
                        next: s(0),
                        throw: s(1),
                        return: s(2)
                    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
                        return this
                    }), o;

                    function s(o) {
                        return function(s) {
                            return function(o) {
                                if (n) throw new TypeError("Generator is already executing.");
                                for (; i;) try {
                                    if (n = 1, r && (a = 2 & o[0] ? r.return : o[0] ? r.throw || ((a = r.return) && a.call(r), 0) : r.next) && !(a = a.call(r, o[1])).done) return a;
                                    switch (r = 0, a && (o = [2 & o[0], a.value]), o[0]) {
                                        case 0:
                                        case 1:
                                            a = o;
                                            break;
                                        case 4:
                                            return i.label++, {
                                                value: o[1],
                                                done: !1
                                            };
                                        case 5:
                                            i.label++, r = o[1], o = [0];
                                            continue;
                                        case 7:
                                            o = i.ops.pop(), i.trys.pop();
                                            continue;
                                        default:
                                            if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                                                i = 0;
                                                continue
                                            }
                                            if (3 === o[0] && (!a || o[1] > a[0] && o[1] < a[3])) {
                                                i.label = o[1];
                                                break
                                            }
                                            if (6 === o[0] && i.label < a[1]) {
                                                i.label = a[1], a = o;
                                                break
                                            }
                                            if (a && i.label < a[2]) {
                                                i.label = a[2], i.ops.push(o);
                                                break
                                            }
                                            a[2] && i.ops.pop(), i.trys.pop();
                                            continue
                                    }
                                    o = t.call(e, i)
                                } catch (e) {
                                    o = [6, e], r = 0
                                } finally {
                                    n = a = 0
                                }
                                if (5 & o[0]) throw o[1];
                                return {
                                    value: o[0] ? o[1] : void 0,
                                    done: !0
                                }
                            }([o, s])
                        }
                    }
                },
                j = function(t) {
                    return q(void 0, void 0, Promise, (function() {
                        return H(this, (function(n) {
                            switch (n.label) {
                                case 0:
                                    return [4, e.httpService.post(O(t))];
                                case 1:
                                    return [2, n.sent().data]
                            }
                        }))
                    }))
                },
                V = function(t) {
                    return q(void 0, void 0, Promise, (function() {
                        return H(this, (function(n) {
                            switch (n.label) {
                                case 0:
                                    return [4, e.httpService.post(B(t))];
                                case 1:
                                    return [2, n.sent().data]
                            }
                        }))
                    }))
                },
                J = function(t) {
                    return q(void 0, void 0, Promise, (function() {
                        return H(this, (function(n) {
                            switch (n.label) {
                                case 0:
                                    return [4, e.httpService.post(R(), {
                                        targetUserIds: [t]
                                    })];
                                case 1:
                                    return [2, n.sent().data.followings[0]]
                            }
                        }))
                    }))
                },
                Q = function(t) {
                    return q(void 0, void 0, Promise, (function() {
                        return H(this, (function(n) {
                            switch (n.label) {
                                case 0:
                                    return [4, e.httpService.post(F(t))];
                                case 1:
                                    return [2, n.sent().data]
                            }
                        }))
                    }))
                },
                X = function(t) {
                    return q(void 0, void 0, Promise, (function() {
                        return H(this, (function(n) {
                            switch (n.label) {
                                case 0:
                                    return [4, e.httpService.post(I(t))];
                                case 1:
                                    return [2, n.sent().data]
                            }
                        }))
                    }))
                },
                Y = function(t) {
                    return q(void 0, void 0, Promise, (function() {
                        var n;
                        return H(this, (function(r) {
                            switch (r.label) {
                                case 0:
                                    return n = e.urlService.getQueryParam("friendshipSourceType") || "UserProfile", [4, e.httpService.post(x(t), {
                                        friendshipOriginSourceType: n
                                    })];
                                case 1:
                                    return [2, r.sent().data]
                            }
                        }))
                    }))
                },
                Z = function(t, n) {
                    return q(void 0, void 0, Promise, (function() {
                        return H(this, (function(r) {
                            switch (r.label) {
                                case 0:
                                    return [4, e.httpService.get(N(t), {
                                        userIds: [n]
                                    })];
                                case 1:
                                    return [2, r.sent().data.data[0]]
                            }
                        }))
                    }))
                },
                $ = function(t) {
                    return q(void 0, void 0, Promise, (function() {
                        return H(this, (function(n) {
                            switch (n.label) {
                                case 0:
                                    return [4, e.httpService.get(A(t))];
                                case 1:
                                    return [2, n.sent().data]
                            }
                        }))
                    }))
                },
                ee = function(t) {
                    return q(void 0, void 0, Promise, (function() {
                        return H(this, (function(n) {
                            switch (n.label) {
                                case 0:
                                    return [4, e.httpService.get(U(t))];
                                case 1:
                                    return [2, n.sent().data]
                            }
                        }))
                    }))
                },
                te = function(t) {
                    return q(void 0, void 0, Promise, (function() {
                        return H(this, (function(n) {
                            switch (n.label) {
                                case 0:
                                    return [4, e.httpService.get(k(t))];
                                case 1:
                                    return [2, n.sent().data]
                            }
                        }))
                    }))
                },
                ne = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, s)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                re = function(e, t) {
                    var n, r, a, o, i = {
                        label: 0,
                        sent: function() {
                            if (1 & a[0]) throw a[1];
                            return a[1]
                        },
                        trys: [],
                        ops: []
                    };
                    return o = {
                        next: s(0),
                        throw: s(1),
                        return: s(2)
                    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
                        return this
                    }), o;

                    function s(o) {
                        return function(s) {
                            return function(o) {
                                if (n) throw new TypeError("Generator is already executing.");
                                for (; i;) try {
                                    if (n = 1, r && (a = 2 & o[0] ? r.return : o[0] ? r.throw || ((a = r.return) && a.call(r), 0) : r.next) && !(a = a.call(r, o[1])).done) return a;
                                    switch (r = 0, a && (o = [2 & o[0], a.value]), o[0]) {
                                        case 0:
                                        case 1:
                                            a = o;
                                            break;
                                        case 4:
                                            return i.label++, {
                                                value: o[1],
                                                done: !1
                                            };
                                        case 5:
                                            i.label++, r = o[1], o = [0];
                                            continue;
                                        case 7:
                                            o = i.ops.pop(), i.trys.pop();
                                            continue;
                                        default:
                                            if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                                                i = 0;
                                                continue
                                            }
                                            if (3 === o[0] && (!a || o[1] > a[0] && o[1] < a[3])) {
                                                i.label = o[1];
                                                break
                                            }
                                            if (6 === o[0] && i.label < a[1]) {
                                                i.label = a[1], a = o;
                                                break
                                            }
                                            if (a && i.label < a[2]) {
                                                i.label = a[2], i.ops.push(o);
                                                break
                                            }
                                            a[2] && i.ops.pop(), i.trys.pop();
                                            continue
                                    }
                                    o = t.call(e, i)
                                } catch (e) {
                                    o = [6, e], r = 0
                                } finally {
                                    n = a = 0
                                }
                                if (5 & o[0]) throw o[1];
                                return {
                                    value: o[0] ? o[1] : void 0,
                                    done: !0
                                }
                            }([o, s])
                        }
                    }
                },
                ae = function(t) {
                    return ne(void 0, void 0, Promise, (function() {
                        return re(this, (function(n) {
                            switch (n.label) {
                                case 0:
                                    return [4, e.httpService.get(C(t))];
                                case 1:
                                    return [2, n.sent().data]
                            }
                        }))
                    }))
                },
                oe = {
                    common: ["Feature.Home", "CommonUI.Features", "Feature.BlockingModal"],
                    feature: "Feature.Profile"
                },
                ie = RobloxThumbnails,
                se = function(e) {
                    var t = e.profileUserId,
                        n = e.presenceUrl;
                    return r().createElement("div", {
                        className: "avatar avatar-headshot-lg card-plain profile-avatar-image"
                    }, r().createElement("span", {
                        className: "avatar-card-link avatar-image-link"
                    }, r().createElement(ie.Thumbnail2d, {
                        containerClass: "avatar-card-image profile-avatar-thumb",
                        targetId: t,
                        format: ie.ThumbnailFormat.webp,
                        type: ie.ThumbnailTypes.avatarHeadshot,
                        size: ie.ThumbnailBadgeIconSize.size150
                    })), r().createElement("a", {
                        className: "avatar-status",
                        href: n
                    }, r().createElement(f().PresenceStatusIcon, {
                        className: "profile-avatar-status",
                        userId: t
                    })))
                };
            se.defaultProps = {
                presenceUrl: ""
            };
            var le, ce = se,
                ue = RobloxBadges;
            ! function(e) {
                e.Friends = "Friends", e.NotFriends = "NotFriends", e.RequestSent = "RequestSent", e.RequestReceived = "RequestReceived"
            }(le || (le = {}));
            var de, fe = le;
            ! function(e) {
                e[e.SET_PROFILE_DATA = 0] = "SET_PROFILE_DATA", e[e.UPDATE_FRIEND_COUNT = 1] = "UPDATE_FRIEND_COUNT", e[e.SET_FRIEND_STATUS = 2] = "SET_FRIEND_STATUS", e[e.SET_NAMES = 3] = "SET_NAMES", e[e.SET_ERROR_MESSAGE = 4] = "SET_ERROR_MESSAGE", e[e.UPDATE_FOLLOWERS_COUNT = 5] = "UPDATE_FOLLOWERS_COUNT", e[e.UPDATE_FOLLOWING = 6] = "UPDATE_FOLLOWING", e[e.SHOW_BLOCK_USER_MODAL = 7] = "SHOW_BLOCK_USER_MODAL", e[e.UPDATE_USER_BLOCK = 8] = "UPDATE_USER_BLOCK", e[e.SHOW_ALIAS_EDIT_MODAL = 9] = "SHOW_ALIAS_EDIT_MODAL"
            }(de || (de = {}));
            var pe, me = function() {
                    return me = Object.assign || function(e) {
                        for (var t, n = 1, r = arguments.length; n < r; n++)
                            for (var a in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, a) && (e[a] = t[a]);
                        return e
                    }, me.apply(this, arguments)
                },
                ve = function(e, t) {
                    switch (t.type) {
                        case de.SET_PROFILE_DATA:
                            return me(me({}, e), t.data);
                        case de.UPDATE_FRIEND_COUNT:
                            return me(me({}, e), {
                                friendCount: e.friendCount + t.amount
                            });
                        case de.SET_FRIEND_STATUS:
                            return me(me({}, e), {
                                friendStatus: t.status
                            });
                        case de.SET_NAMES:
                            return me(me({}, e), {
                                names: t.names
                            });
                        case de.SET_ERROR_MESSAGE:
                            return me(me({}, e), {
                                showUserBlockModal: !1,
                                errorMessage: t.message
                            });
                        case de.UPDATE_FOLLOWERS_COUNT:
                            return me(me({}, e), {
                                followersCount: e.followersCount + t.amount
                            });
                        case de.UPDATE_FOLLOWING:
                            return me(me({}, e), {
                                isFollowing: t.following
                            });
                        case de.SHOW_BLOCK_USER_MODAL:
                            return me(me({}, e), {
                                showUserBlockModal: t.show
                            });
                        case de.SHOW_ALIAS_EDIT_MODAL:
                            return me(me({}, e), {
                                showAliasEditModal: t.show
                            });
                        case de.UPDATE_USER_BLOCK:
                            return me(me({}, e), {
                                isBlocked: t.block,
                                friendStatus: fe.NotFriends,
                                showUserBlockModal: !1
                            });
                        default:
                            throw new Error
                    }
                },
                he = {
                    names: {
                        combinedName: "",
                        username: "",
                        displayName: "",
                        alias: ""
                    },
                    friendCount: 0,
                    followingsCount: 0,
                    followersCount: 0,
                    hasPremiumMembership: !1,
                    hasVerifiedBadge: !1,
                    friendStatus: "",
                    canChat: !1,
                    errorMessage: null,
                    isFollowed: !1,
                    isFollowing: !1,
                    hasFavorites: !1,
                    showUserBlockModal: !1,
                    showAliasEditModal: !1,
                    isBlocked: !1,
                    canTradeWith: !1,
                    policies: {
                        userBlockingApiEnabled: 0
                    },
                    mustNotLinkConnections: !0
                },
                be = (0, t.createContext)({
                    state: he,
                    dispatch: function() {
                        return !0
                    }
                }),
                ye = function(e) {
                    var n = e.children,
                        a = (0, t.useReducer)(ve, he),
                        o = a[0],
                        i = a[1];
                    return r().createElement(be.Provider, {
                        value: {
                            state: o,
                            dispatch: i
                        }
                    }, n)
                },
                we = function() {
                    var e = (0, t.useContext)(be);
                    if (null === e) throw new Error("ProfileHeaderContext was not provided in the current scope");
                    return e
                },
                ge = function(e) {
                    var t, n = e.profileUserId,
                        a = we().state;
                    a.hasVerifiedBadge ? t = r().createElement("span", {
                        "data-testid": "verified-badge"
                    }, r().createElement(ue.VerifiedBadgeIconContainer, {
                        overrideImgClass: "profile-verified-badge-icon",
                        size: ue.BadgeSizes.TITLE,
                        titleText: n.toString()
                    })) : a.hasPremiumMembership && (t = r().createElement(o.PremiumIcon, {
                        "data-testid": "premium-badge",
                        className: "profile-header-premium-badge"
                    }));
                    var i;
                    return r().createElement("div", {
                        className: "profile-header-names"
                    }, r().createElement("span", {
                        className: "profile-header-title-container"
                    }, r().createElement(o.Typography, {
                        variant: "h1"
                    }, a.names.combinedName), t), r().createElement(o.Typography, {
                        variant: "body1",
                        color: "secondary",
                        className: "profile-header-username"
                    }, (i = a.names.username) ? "@" + i : ""))
                },
                Ee = function(t) {
                    var n = t.label,
                        a = t.count,
                        i = t.profileId,
                        s = t.subPage,
                        l = t.isClickable,
                        c = "/users/" + i + "/friends#!/" + s,
                        u = e.abbreviateNumber.getTruncValue(a, 1e3, e.abbreviateNumber.suffixNames.withoutPlus, 1),
                        d = u.indexOf(".0"); - 1 !== d && (u = u.substring(0, d) + u.substring(d + 2));
                    var f = l ? 0 : -1,
                        p = l ? {} : {
                            pointerEvents: "none",
                            cursor: "default"
                        };
                    return r().createElement("li", null, r().createElement("a", {
                        className: "profile-header-social-count",
                        href: e.urlService.getAbsoluteUrl(c),
                        title: a + " " + n,
                        style: p,
                        tabIndex: f
                    }, r().createElement(o.Typography, {
                        variant: "body1"
                    }, r().createElement("b", null, u), " ", r().createElement("span", {
                        className: "profile-header-social-count-label"
                    }, n))))
                },
                Se = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, s)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                ke = function(e, t) {
                    var n, r, a, o, i = {
                        label: 0,
                        sent: function() {
                            if (1 & a[0]) throw a[1];
                            return a[1]
                        },
                        trys: [],
                        ops: []
                    };
                    return o = {
                        next: s(0),
                        throw: s(1),
                        return: s(2)
                    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
                        return this
                    }), o;

                    function s(o) {
                        return function(s) {
                            return function(o) {
                                if (n) throw new TypeError("Generator is already executing.");
                                for (; i;) try {
                                    if (n = 1, r && (a = 2 & o[0] ? r.return : o[0] ? r.throw || ((a = r.return) && a.call(r), 0) : r.next) && !(a = a.call(r, o[1])).done) return a;
                                    switch (r = 0, a && (o = [2 & o[0], a.value]), o[0]) {
                                        case 0:
                                        case 1:
                                            a = o;
                                            break;
                                        case 4:
                                            return i.label++, {
                                                value: o[1],
                                                done: !1
                                            };
                                        case 5:
                                            i.label++, r = o[1], o = [0];
                                            continue;
                                        case 7:
                                            o = i.ops.pop(), i.trys.pop();
                                            continue;
                                        default:
                                            if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                                                i = 0;
                                                continue
                                            }
                                            if (3 === o[0] && (!a || o[1] > a[0] && o[1] < a[3])) {
                                                i.label = o[1];
                                                break
                                            }
                                            if (6 === o[0] && i.label < a[1]) {
                                                i.label = a[1], a = o;
                                                break
                                            }
                                            if (a && i.label < a[2]) {
                                                i.label = a[2], i.ops.push(o);
                                                break
                                            }
                                            a[2] && i.ops.pop(), i.trys.pop();
                                            continue
                                    }
                                    o = t.call(e, i)
                                } catch (e) {
                                    o = [6, e], r = 0
                                } finally {
                                    n = a = 0
                                }
                                if (5 & o[0]) throw o[1];
                                return {
                                    value: o[0] ? o[1] : void 0,
                                    done: !0
                                }
                            }([o, s])
                        }
                    }
                },
                Ae = function(t) {
                    return Se(void 0, void 0, Promise, (function() {
                        return ke(this, (function(n) {
                            switch (n.label) {
                                case 0:
                                    return [4, e.httpService.get(T(t))];
                                case 1:
                                    return [2, n.sent().data]
                            }
                        }))
                    }))
                },
                Ue = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, s)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                Ce = function(e, t) {
                    var n, r, a, o, i = {
                        label: 0,
                        sent: function() {
                            if (1 & a[0]) throw a[1];
                            return a[1]
                        },
                        trys: [],
                        ops: []
                    };
                    return o = {
                        next: s(0),
                        throw: s(1),
                        return: s(2)
                    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
                        return this
                    }), o;

                    function s(o) {
                        return function(s) {
                            return function(o) {
                                if (n) throw new TypeError("Generator is already executing.");
                                for (; i;) try {
                                    if (n = 1, r && (a = 2 & o[0] ? r.return : o[0] ? r.throw || ((a = r.return) && a.call(r), 0) : r.next) && !(a = a.call(r, o[1])).done) return a;
                                    switch (r = 0, a && (o = [2 & o[0], a.value]), o[0]) {
                                        case 0:
                                        case 1:
                                            a = o;
                                            break;
                                        case 4:
                                            return i.label++, {
                                                value: o[1],
                                                done: !1
                                            };
                                        case 5:
                                            i.label++, r = o[1], o = [0];
                                            continue;
                                        case 7:
                                            o = i.ops.pop(), i.trys.pop();
                                            continue;
                                        default:
                                            if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                                                i = 0;
                                                continue
                                            }
                                            if (3 === o[0] && (!a || o[1] > a[0] && o[1] < a[3])) {
                                                i.label = o[1];
                                                break
                                            }
                                            if (6 === o[0] && i.label < a[1]) {
                                                i.label = a[1], a = o;
                                                break
                                            }
                                            if (a && i.label < a[2]) {
                                                i.label = a[2], i.ops.push(o);
                                                break
                                            }
                                            a[2] && i.ops.pop(), i.trys.pop();
                                            continue
                                    }
                                    o = t.call(e, i)
                                } catch (e) {
                                    o = [6, e], r = 0
                                } finally {
                                    n = a = 0
                                }
                                if (5 & o[0]) throw o[1];
                                return {
                                    value: o[0] ? o[1] : void 0,
                                    done: !0
                                }
                            }([o, s])
                        }
                    }
                },
                Te = function(t) {
                    return Ue(void 0, void 0, Promise, (function() {
                        return Ce(this, (function(n) {
                            switch (n.label) {
                                case 0:
                                    return [4, e.httpService.get(M(t))];
                                case 1:
                                    return [2, n.sent().data]
                            }
                        }))
                    }))
                };
            ! function(e) {
                e.Friends = "friends", e.Followers = "followers", e.Following = "following"
            }(pe || (pe = {}));
            var Ne, Pe = pe,
                xe = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, s)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                Ie = function(e, t) {
                    var n, r, a, o, i = {
                        label: 0,
                        sent: function() {
                            if (1 & a[0]) throw a[1];
                            return a[1]
                        },
                        trys: [],
                        ops: []
                    };
                    return o = {
                        next: s(0),
                        throw: s(1),
                        return: s(2)
                    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
                        return this
                    }), o;

                    function s(o) {
                        return function(s) {
                            return function(o) {
                                if (n) throw new TypeError("Generator is already executing.");
                                for (; i;) try {
                                    if (n = 1, r && (a = 2 & o[0] ? r.return : o[0] ? r.throw || ((a = r.return) && a.call(r), 0) : r.next) && !(a = a.call(r, o[1])).done) return a;
                                    switch (r = 0, a && (o = [2 & o[0], a.value]), o[0]) {
                                        case 0:
                                        case 1:
                                            a = o;
                                            break;
                                        case 4:
                                            return i.label++, {
                                                value: o[1],
                                                done: !1
                                            };
                                        case 5:
                                            i.label++, r = o[1], o = [0];
                                            continue;
                                        case 7:
                                            o = i.ops.pop(), i.trys.pop();
                                            continue;
                                        default:
                                            if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                                                i = 0;
                                                continue
                                            }
                                            if (3 === o[0] && (!a || o[1] > a[0] && o[1] < a[3])) {
                                                i.label = o[1];
                                                break
                                            }
                                            if (6 === o[0] && i.label < a[1]) {
                                                i.label = a[1], a = o;
                                                break
                                            }
                                            if (a && i.label < a[2]) {
                                                i.label = a[2], i.ops.push(o);
                                                break
                                            }
                                            a[2] && i.ops.pop(), i.trys.pop();
                                            continue
                                    }
                                    o = t.call(e, i)
                                } catch (e) {
                                    o = [6, e], r = 0
                                } finally {
                                    n = a = 0
                                }
                                if (5 & o[0]) throw o[1];
                                return {
                                    value: o[0] ? o[1] : void 0,
                                    done: !0
                                }
                            }([o, s])
                        }
                    }
                },
                Fe = function() {
                    return xe(void 0, void 0, Promise, (function() {
                        var t;
                        return Ie(this, (function(n) {
                            switch (n.label) {
                                case 0:
                                    return [4, e.httpService.get(P())];
                                case 1:
                                    return [2, {
                                        chatEnabled: null == (t = n.sent().data) ? void 0 : t.isChatUserMessagesEnabled
                                    }]
                            }
                        }))
                    }))
                },
                Re = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, s)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                _e = function(e, t) {
                    var n, r, a, o, i = {
                        label: 0,
                        sent: function() {
                            if (1 & a[0]) throw a[1];
                            return a[1]
                        },
                        trys: [],
                        ops: []
                    };
                    return o = {
                        next: s(0),
                        throw: s(1),
                        return: s(2)
                    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
                        return this
                    }), o;

                    function s(o) {
                        return function(s) {
                            return function(o) {
                                if (n) throw new TypeError("Generator is already executing.");
                                for (; i;) try {
                                    if (n = 1, r && (a = 2 & o[0] ? r.return : o[0] ? r.throw || ((a = r.return) && a.call(r), 0) : r.next) && !(a = a.call(r, o[1])).done) return a;
                                    switch (r = 0, a && (o = [2 & o[0], a.value]), o[0]) {
                                        case 0:
                                        case 1:
                                            a = o;
                                            break;
                                        case 4:
                                            return i.label++, {
                                                value: o[1],
                                                done: !1
                                            };
                                        case 5:
                                            i.label++, r = o[1], o = [0];
                                            continue;
                                        case 7:
                                            o = i.ops.pop(), i.trys.pop();
                                            continue;
                                        default:
                                            if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                                                i = 0;
                                                continue
                                            }
                                            if (3 === o[0] && (!a || o[1] > a[0] && o[1] < a[3])) {
                                                i.label = o[1];
                                                break
                                            }
                                            if (6 === o[0] && i.label < a[1]) {
                                                i.label = a[1], a = o;
                                                break
                                            }
                                            if (a && i.label < a[2]) {
                                                i.label = a[2], i.ops.push(o);
                                                break
                                            }
                                            a[2] && i.ops.pop(), i.trys.pop();
                                            continue
                                    }
                                    o = t.call(e, i)
                                } catch (e) {
                                    o = [6, e], r = 0
                                } finally {
                                    n = a = 0
                                }
                                if (5 & o[0]) throw o[1];
                                return {
                                    value: o[0] ? o[1] : void 0,
                                    done: !0
                                }
                            }([o, s])
                        }
                    }
                },
                Be = function(t) {
                    return Re(void 0, void 0, Promise, (function() {
                        return _e(this, (function(n) {
                            switch (n.label) {
                                case 0:
                                    return [4, e.httpService.post(L(t))];
                                case 1:
                                    return [2, n.sent().data]
                            }
                        }))
                    }))
                },
                Oe = function(t) {
                    return Re(void 0, void 0, Promise, (function() {
                        return _e(this, (function(n) {
                            switch (n.label) {
                                case 0:
                                    return [4, e.httpService.post(D(t))];
                                case 1:
                                    return [2, n.sent().data]
                            }
                        }))
                    }))
                },
                Me = function(t) {
                    return Re(void 0, void 0, Promise, (function() {
                        return _e(this, (function(n) {
                            switch (n.label) {
                                case 0:
                                    return [4, e.httpService.get(W(t))];
                                case 1:
                                    return [2, n.sent().data]
                            }
                        }))
                    }))
                },
                Le = function(t) {
                    return Re(void 0, void 0, Promise, (function() {
                        var n;
                        return _e(this, (function(r) {
                            switch (r.label) {
                                case 0:
                                    return n = parseInt(p.CurrentUser.userId, 10), Number.isNaN(n) || !n ? [2, {
                                        users: [{
                                            isBlocked: !1,
                                            isBlockingViewer: !1,
                                            userId: 0
                                        }]
                                    }] : [4, e.httpService.post(K(), {
                                        userIds: t,
                                        requesterUserId: n
                                    })];
                                case 1:
                                    return [2, r.sent().data]
                            }
                        }))
                    }))
                };
            ! function(e) {
                e[e.InvalidTarget = 0] = "InvalidTarget", e[e.TargetAlreadyBlocked = 1] = "TargetAlreadyBlocked", e[e.BlockLimitExceeded = 2] = "BlockLimitExceeded", e[e.BlockingDisabled = 3] = "BlockingDisabled", e[e.TargetNotBlocked = 4] = "TargetNotBlocked", e[e.UserUnblockable = 5] = "UserUnblockable", e[e.UserNotLoggedIn = 6] = "UserNotLoggedIn", e[e.Invalid = 7] = "Invalid", e[e.NoAuthenticatedUser = 8] = "NoAuthenticatedUser", e[e.NoBrowserTrackerId = 9] = "NoBrowserTrackerId", e[e.UserIdMismatch = 10] = "UserIdMismatch", e[e.MissingRequesterUserId = 11] = "MissingRequesterUserId", e[e.NotRccRequest = 12] = "NotRccRequest", e[e.UserCannotBlock = 13] = "UserCannotBlock", e[e.ParentManaged = 14] = "ParentManaged", e[e.NotLinked = 15] = "NotLinked", e[e.BlockedOnPlatform = 16] = "BlockedOnPlatform"
            }(Ne || (Ne = {}));
            var De = Ne,
                We = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, s)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                Ke = function(e, t) {
                    var n, r, a, o, i = {
                        label: 0,
                        sent: function() {
                            if (1 & a[0]) throw a[1];
                            return a[1]
                        },
                        trys: [],
                        ops: []
                    };
                    return o = {
                        next: s(0),
                        throw: s(1),
                        return: s(2)
                    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
                        return this
                    }), o;

                    function s(o) {
                        return function(s) {
                            return function(o) {
                                if (n) throw new TypeError("Generator is already executing.");
                                for (; i;) try {
                                    if (n = 1, r && (a = 2 & o[0] ? r.return : o[0] ? r.throw || ((a = r.return) && a.call(r), 0) : r.next) && !(a = a.call(r, o[1])).done) return a;
                                    switch (r = 0, a && (o = [2 & o[0], a.value]), o[0]) {
                                        case 0:
                                        case 1:
                                            a = o;
                                            break;
                                        case 4:
                                            return i.label++, {
                                                value: o[1],
                                                done: !1
                                            };
                                        case 5:
                                            i.label++, r = o[1], o = [0];
                                            continue;
                                        case 7:
                                            o = i.ops.pop(), i.trys.pop();
                                            continue;
                                        default:
                                            if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                                                i = 0;
                                                continue
                                            }
                                            if (3 === o[0] && (!a || o[1] > a[0] && o[1] < a[3])) {
                                                i.label = o[1];
                                                break
                                            }
                                            if (6 === o[0] && i.label < a[1]) {
                                                i.label = a[1], a = o;
                                                break
                                            }
                                            if (a && i.label < a[2]) {
                                                i.label = a[2], i.ops.push(o);
                                                break
                                            }
                                            a[2] && i.ops.pop(), i.trys.pop();
                                            continue
                                    }
                                    o = t.call(e, i)
                                } catch (e) {
                                    o = [6, e], r = 0
                                } finally {
                                    n = a = 0
                                }
                                if (5 & o[0]) throw o[1];
                                return {
                                    value: o[0] ? o[1] : void 0,
                                    done: !0
                                }
                            }([o, s])
                        }
                    }
                },
                Ge = function(e) {
                    var t = e.translate,
                        n = e.profileUserId,
                        a = we(),
                        s = a.state,
                        l = a.dispatch,
                        c = s.names.combinedName || "",
                        d = function() {
                            l({
                                type: de.SHOW_BLOCK_USER_MODAL,
                                show: !1
                            })
                        },
                        f = function() {
                            return We(void 0, void 0, void 0, (function() {
                                var e;
                                return Ke(this, (function(r) {
                                    switch (r.label) {
                                        case 0:
                                            return r.trys.push([0, 2, , 3]), [4, Be(n)];
                                        case 1:
                                            return r.sent(), l({
                                                type: de.UPDATE_USER_BLOCK,
                                                block: !0
                                            }), e = [u.UserProfileField.Names.CombinedName, u.UserProfileField.Names.Username, u.UserProfileField.Names.DisplayName, u.UserProfileField.Names.Alias], (0, u.writeQuery)(n, e, {
                                                names: {
                                                    alias: null,
                                                    combinedName: s.names.displayName,
                                                    displayName: s.names.displayName,
                                                    username: s.names.username
                                                }
                                            }), [3, 3];
                                        case 2:
                                            return r.sent(), l({
                                                type: de.SET_ERROR_MESSAGE,
                                                message: t(i.translationKeys.error.blockFailed)
                                            }), [3, 3];
                                        case 3:
                                            return [2]
                                    }
                                }))
                            }))
                        },
                        m = i.translationKeys.modal.block,
                        v = i.translationKeys.modal.unblock;
                    return s.showUserBlockModal ? s.isBlocked ? r().createElement(o.Dialog, {
                        open: s.showUserBlockModal,
                        onClose: d
                    }, r().createElement(o.DialogTitle, null, t(v.title, {
                        DisplayName: c
                    })), r().createElement(o.DialogContent, null, r().createElement(o.DialogContentText, null, t(v.body))), r().createElement(o.DialogActions, null, r().createElement(o.Button, {
                        color: "primary",
                        variant: "text",
                        onClick: d
                    }, t(v.cancelButton)), r().createElement(o.Button, {
                        color: "primaryBrand",
                        variant: "contained",
                        onClick: function() {
                            return We(void 0, void 0, void 0, (function() {
                                var e, r;
                                return Ke(this, (function(a) {
                                    switch (a.label) {
                                        case 0:
                                            return a.trys.push([0, 2, , 3]), [4, Oe(n)];
                                        case 1:
                                            return a.sent(), l({
                                                type: de.UPDATE_USER_BLOCK,
                                                block: !1
                                            }), [3, 3];
                                        case 2:
                                            switch (e = a.sent(), r = t(i.translationKeys.error.blockRequestFailed), e.data) {
                                                case De.BlockLimitExceeded:
                                                    r = t(i.translationKeys.error.blockLimitExceeded);
                                                    break;
                                                case De.TargetAlreadyBlocked:
                                                    r = t(i.translationKeys.error.targetAlreadyBlocked);
                                                    break;
                                                case De.ParentManaged:
                                                    r = t(i.translationKeys.error.parentManaged);
                                                    break;
                                                case De.TargetNotBlocked:
                                                    r = t(i.translationKeys.error.targetNotBlocked);
                                                    break;
                                                case De.BlockedOnPlatform:
                                                    r = t(i.translationKeys.error.blockedOnPlatform)
                                            }
                                            return l({
                                                type: de.SET_ERROR_MESSAGE,
                                                message: r
                                            }), [3, 3];
                                        case 3:
                                            return [2]
                                    }
                                }))
                            }))
                        }
                    }, t(v.unblockButton)))) : r().createElement(o.Dialog, {
                        open: s.showUserBlockModal,
                        onClose: d
                    }, r().createElement(o.DialogTitle, null, t(m.title, {
                        DisplayName: c
                    })), r().createElement(o.DialogContent, null, r().createElement(o.DialogContentText, null, r().createElement("span", {
                        dangerouslySetInnerHTML: {
                            __html: t(m.body)
                        }
                    }))), r().createElement(o.DialogActions, null, r().createElement(o.Button, {
                        color: "destructive",
                        variant: "outlined",
                        onClick: f
                    }, t(m.blockButton)), r().createElement(o.Button, {
                        color: "destructive",
                        variant: "outlined",
                        onClick: function() {
                            return We(void 0, void 0, void 0, (function() {
                                return Ke(this, (function(e) {
                                    switch (e.label) {
                                        case 0:
                                            return [4, f()];
                                        case 1:
                                            return e.sent(), window.location.href = (t = "/report-abuse/?" + new URLSearchParams({
                                                targetId: n.toString(),
                                                abuseVector: "userprofile"
                                            }).toString(), p.Endpoints.getAbsoluteUrl(t)), [2]
                                    }
                                    var t
                                }))
                            }))
                        }
                    }, t(m.blockAndReportButton)), r().createElement(o.Button, {
                        color: "primary",
                        variant: "text",
                        onClick: d
                    }, t(m.cancelButton)))) : null
                },
                ze = ReactStyleGuide,
                qe = n(452),
                He = n.n(qe),
                je = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, s)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                Ve = function(e, t) {
                    var n, r, a, o, i = {
                        label: 0,
                        sent: function() {
                            if (1 & a[0]) throw a[1];
                            return a[1]
                        },
                        trys: [],
                        ops: []
                    };
                    return o = {
                        next: s(0),
                        throw: s(1),
                        return: s(2)
                    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
                        return this
                    }), o;

                    function s(o) {
                        return function(s) {
                            return function(o) {
                                if (n) throw new TypeError("Generator is already executing.");
                                for (; i;) try {
                                    if (n = 1, r && (a = 2 & o[0] ? r.return : o[0] ? r.throw || ((a = r.return) && a.call(r), 0) : r.next) && !(a = a.call(r, o[1])).done) return a;
                                    switch (r = 0, a && (o = [2 & o[0], a.value]), o[0]) {
                                        case 0:
                                        case 1:
                                            a = o;
                                            break;
                                        case 4:
                                            return i.label++, {
                                                value: o[1],
                                                done: !1
                                            };
                                        case 5:
                                            i.label++, r = o[1], o = [0];
                                            continue;
                                        case 7:
                                            o = i.ops.pop(), i.trys.pop();
                                            continue;
                                        default:
                                            if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                                                i = 0;
                                                continue
                                            }
                                            if (3 === o[0] && (!a || o[1] > a[0] && o[1] < a[3])) {
                                                i.label = o[1];
                                                break
                                            }
                                            if (6 === o[0] && i.label < a[1]) {
                                                i.label = a[1], a = o;
                                                break
                                            }
                                            if (a && i.label < a[2]) {
                                                i.label = a[2], i.ops.push(o);
                                                break
                                            }
                                            a[2] && i.ops.pop(), i.trys.pop();
                                            continue
                                    }
                                    o = t.call(e, i)
                                } catch (e) {
                                    o = [6, e], r = 0
                                } finally {
                                    n = a = 0
                                }
                                if (5 & o[0]) throw o[1];
                                return {
                                    value: o[0] ? o[1] : void 0,
                                    done: !0
                                }
                            }([o, s])
                        }
                    }
                },
                Je = function(t, n) {
                    return je(void 0, void 0, Promise, (function() {
                        return Ve(this, (function(r) {
                            switch (r.label) {
                                case 0:
                                    return [4, e.httpService.post(_(), {
                                        targetUserId: t,
                                        userTag: n
                                    })];
                                case 1:
                                    return [2, r.sent().data]
                            }
                        }))
                    }))
                },
                Qe = function(e) {
                    var n = e.currName,
                        a = e.currTextCount,
                        o = e.placeHolderText,
                        s = e.errorText,
                        l = e.inputClassNames,
                        c = e.fireMaxLimitAlias,
                        u = e.fireClearedAlias,
                        d = e.setHasErrored,
                        f = (0, t.useState)(n),
                        p = f[0],
                        m = f[1],
                        v = (0, t.useState)(a),
                        h = v[0],
                        b = v[1],
                        y = h + "/" + i.maxCharactersForAlias;
                    return r().createElement("div", {
                        className: l
                    }, r().createElement("input", {
                        className: "form-control input-field",
                        id: "aliasInputBox",
                        onChange: function(e) {
                            var t, n = e.currentTarget.value,
                                r = (t = n, Array.from(t).length);
                            if (r > i.maxCharactersForAlias) {
                                if (h === i.maxCharactersForAlias) return;
                                n = Array.from(n).slice(0, i.maxCharactersForAlias).join(""), r = i.maxCharactersForAlias
                            }
                            m(n), b(r), r === i.maxCharactersForAlias && c(n), 0 === r && u(), d(!1)
                        },
                        value: p,
                        placeholder: o
                    }), r().createElement("div", {
                        className: "clearfix font-caption-body change-alias-feedback-container"
                    }, r().createElement("span", {
                        className: "count-down"
                    }, y), r().createElement("span", {
                        className: "form-control-label"
                    }, s)))
                },
                Xe = function(e) {
                    var n = e.translate,
                        a = e.profileUserId,
                        o = we(),
                        s = o.state,
                        l = o.dispatch,
                        c = (0, ze.createModal)(),
                        d = c[0],
                        f = c[1],
                        m = function() {
                            l({
                                type: de.SHOW_ALIAS_EDIT_MODAL,
                                show: !1
                            })
                        },
                        v = (0, t.useState)(""),
                        h = v[0],
                        b = v[1],
                        y = (0, t.useState)(0),
                        w = y[0],
                        g = y[1],
                        E = (0, t.useState)(!1),
                        S = E[0],
                        k = E[1],
                        A = S ? n(i.translationKeys.invalidAlias) : "",
                        U = n(i.translationKeys.customizeNamePlaceholder),
                        C = n(i.translationKeys.setCustomName) + " ",
                        T = n(i.translationKeys.recognizeFriends),
                        N = n(i.translationKeys.customizeName),
                        P = r().useCallback((function() {
                            p.EventStream.SendEventWithTarget(i.eventNames.modalOpen, i.eventCtx.customizeName, {
                                origin: "userProfile",
                                playerId: a.toString()
                            }, p.EventStream.TargetTypes.WWW)
                        }), [a]),
                        x = r().useCallback((function() {
                            p.EventStream.SendEventWithTarget(i.eventNames.buttonClick, i.eventCtx.customizeName, {
                                btn: i.eventBtns.closeCustomName,
                                playerId: a.toString()
                            }, p.EventStream.TargetTypes.WWW)
                        }), [a]),
                        I = r().useCallback((function() {
                            var e;
                            b(s.names.alias || ""), g((e = s.names.alias || "", Array.from(e).length)), k(!1)
                        }), [s.names.alias]),
                        F = r().useCallback((function() {
                            I(), f.close(), x(), setTimeout((function() {
                                document.activeElement.blur()
                            }))
                        }), [f, x, I]),
                        R = r().useCallback((function() {
                            f.open(), P()
                        }), [f, P]),
                        _ = He()("form-group", {
                            "form-has-error": S,
                            "form-has-feedback": !0
                        }),
                        B = [u.UserProfileField.Names.CombinedName, u.UserProfileField.Names.Username, u.UserProfileField.Names.DisplayName, u.UserProfileField.Names.Alias],
                        O = function(e) {
                            Je(a, e).then((function(t) {
                                "Success" === t.status ? ("" === e ? (0, u.writeQuery)(a, B, {
                                    names: {
                                        alias: e,
                                        combinedName: s.names.displayName,
                                        displayName: s.names.displayName,
                                        username: s.names.username
                                    }
                                }) : (0, u.writeQuery)(a, B, {
                                    names: {
                                        alias: e,
                                        combinedName: e,
                                        displayName: s.names.displayName,
                                        username: s.names.username
                                    }
                                }), function(e) {
                                    p.EventStream.SendEventWithTarget(i.eventNames.buttonClick, i.eventCtx.customizeName, {
                                        btn: i.eventBtns.saveAlias,
                                        alias: e,
                                        playerId: a.toString()
                                    }, p.EventStream.TargetTypes.WWW)
                                }(e), m()) : (! function(e) {
                                    p.EventStream.SendEventWithTarget(i.eventNames.customNameInvalidInput, i.eventCtx.customizeName, {
                                        alias: e,
                                        playerId: a.toString()
                                    }, p.EventStream.TargetTypes.WWW)
                                }(e), k(!0))
                            }), (function() {
                                k(!0)
                            }))
                        };
                    return (0, t.useEffect)((function() {
                        s.showAliasEditModal ? R() : F()
                    }), [F, R, s.showAliasEditModal]), s.showAliasEditModal ? r().createElement(d, {
                        title: N,
                        body: r().createElement("div", {
                            className: "change-alias-modal"
                        }, r().createElement("div", {
                            className: "text-label"
                        }, r().createElement("span", null, C), r().createElement("span", {
                            className: "change-alias-bolded"
                        }, s.names.displayName)), r().createElement("div", {
                            className: "change-alias-description"
                        }, T), r().createElement(Qe, {
                            currName: h,
                            currTextCount: w,
                            placeHolderText: U,
                            errorText: A,
                            inputClassNames: _,
                            fireMaxLimitAlias: function(e) {
                                p.EventStream.SendEventWithTarget(i.eventNames.customNameMaxLimit, i.eventCtx.customizeName, {
                                    alias: e,
                                    playerId: a.toString()
                                }, p.EventStream.TargetTypes.WWW)
                            },
                            fireClearedAlias: function() {
                                p.EventStream.SendEventWithTarget(i.eventNames.customNameClearedInput, i.eventCtx.customizeName, {
                                    playerId: a.toString()
                                }, p.EventStream.TargetTypes.WWW)
                            },
                            setHasErrored: k
                        })),
                        actionButtonShow: !0,
                        disableActionButton: S,
                        actionButtonText: n(i.translationKeys.save),
                        neutralButtonText: n(i.translationKeys.cancel),
                        onNeutral: function() {
                            m()
                        },
                        onAction: function() {
                            var e = document.getElementById("aliasInputBox"),
                                t = (null == e ? void 0 : e.value) || "";
                            O(t)
                        }
                    }) : null
                },
                Ye = function(e) {
                    var n = e.buttons,
                        a = e.translate,
                        s = (0, t.useState)(null),
                        l = s[0],
                        c = s[1];
                    return r().createElement(r().Fragment, null, r().createElement(o.IconButton, {
                        "aria-label": a(i.translationKeys.buttons.openDropdown),
                        size: "medium",
                        variant: "default",
                        color: "default",
                        className: "profile-header-dropdown",
                        onClick: function(e) {
                            return c(e.currentTarget)
                        }
                    }, r().createElement(o.MoreHorizIcon, {
                        className: "profile-header-more-icon"
                    })), r().createElement(o.Menu, {
                        id: "profile-header-dropdown-menu",
                        variant: "menu",
                        anchorEl: l,
                        open: null != l,
                        onClose: function() {
                            return c(null)
                        }
                    }, n.map((function(e) {
                        var t = e.id,
                            n = e.onClick,
                            i = e.label;
                        return r().createElement(o.MenuItem, {
                            onClick: function() {
                                c(null), n()
                            },
                            key: i,
                            id: t
                        }, r().createElement("span", {
                            className: "profile-header-dropdown-label"
                        }, a(i)))
                    }))))
                },
                Ze = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, s)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                $e = function(e, t) {
                    var n, r, a, o, i = {
                        label: 0,
                        sent: function() {
                            if (1 & a[0]) throw a[1];
                            return a[1]
                        },
                        trys: [],
                        ops: []
                    };
                    return o = {
                        next: s(0),
                        throw: s(1),
                        return: s(2)
                    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
                        return this
                    }), o;

                    function s(o) {
                        return function(s) {
                            return function(o) {
                                if (n) throw new TypeError("Generator is already executing.");
                                for (; i;) try {
                                    if (n = 1, r && (a = 2 & o[0] ? r.return : o[0] ? r.throw || ((a = r.return) && a.call(r), 0) : r.next) && !(a = a.call(r, o[1])).done) return a;
                                    switch (r = 0, a && (o = [2 & o[0], a.value]), o[0]) {
                                        case 0:
                                        case 1:
                                            a = o;
                                            break;
                                        case 4:
                                            return i.label++, {
                                                value: o[1],
                                                done: !1
                                            };
                                        case 5:
                                            i.label++, r = o[1], o = [0];
                                            continue;
                                        case 7:
                                            o = i.ops.pop(), i.trys.pop();
                                            continue;
                                        default:
                                            if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                                                i = 0;
                                                continue
                                            }
                                            if (3 === o[0] && (!a || o[1] > a[0] && o[1] < a[3])) {
                                                i.label = o[1];
                                                break
                                            }
                                            if (6 === o[0] && i.label < a[1]) {
                                                i.label = a[1], a = o;
                                                break
                                            }
                                            if (a && i.label < a[2]) {
                                                i.label = a[2], i.ops.push(o);
                                                break
                                            }
                                            a[2] && i.ops.pop(), i.trys.pop();
                                            continue
                                    }
                                    o = t.call(e, i)
                                } catch (e) {
                                    o = [6, e], r = 0
                                } finally {
                                    n = a = 0
                                }
                                if (5 & o[0]) throw o[1];
                                return {
                                    value: o[0] ? o[1] : void 0,
                                    done: !0
                                }
                            }([o, s])
                        }
                    }
                },
                et = function(t) {
                    return Ze(void 0, void 0, Promise, (function() {
                        return $e(this, (function(n) {
                            switch (n.label) {
                                case 0:
                                    return [4, e.httpService.post(G(t))];
                                case 1:
                                    return [2, n.sent().data]
                            }
                        }))
                    }))
                },
                tt = p.EnvironmentUrls.apiGatewayUrl,
                nt = (p.EnvironmentUrls.friendsApi, p.EnvironmentUrls.thumbnailsApi, p.EnvironmentUrls.presenceApi, p.EnvironmentUrls.gamesApi, p.EnvironmentUrls.usersApi, function(e) {
                    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                    return {
                        retryable: !0,
                        withCredentials: !0,
                        url: "".concat(tt, "/access-management/v1/upsell-feature-access?featureName=").concat(e).concat(t ? "&extraParameters=".concat(t) : "").concat(n ? "&successfulActions=".concat(n) : "")
                    }
                }),
                rt = function(e) {
                    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                        r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
                    return {
                        retryable: !0,
                        withCredentials: !0,
                        url: "".concat(tt, "/access-management/v1/upsell-feature-access?featureName=").concat(e).concat(t ? "&extraParameters=".concat(t) : "").concat(n ? "&successfulActions=".concat(n) : "").concat(r ? "&namespace=".concat(encodeURIComponent(r)) : "")
                    }
                };

            function at(e, t, n, r, a, o, i) {
                try {
                    var s = e[o](i),
                        l = s.value
                } catch (e) {
                    return void n(e)
                }
                s.done ? t(l) : Promise.resolve(l).then(r, a)
            }

            function ot(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var o = e.apply(t, n);

                        function i(e) {
                            at(o, r, a, i, s, "next", e)
                        }

                        function s(e) {
                            at(o, r, a, i, s, "throw", e)
                        }
                        i(void 0)
                    }))
                }
            }
            var it, st = function() {
                    var t = ot(regeneratorRuntime.mark((function t(n, r, a) {
                        var o, i, s, l;
                        return regeneratorRuntime.wrap((function(t) {
                            for (;;) switch (t.prev = t.next) {
                                case 0:
                                    return o = r ? btoa(JSON.stringify(r)) : null, i = nt(n, o, a), t.next = 4, e.httpService.get(i);
                                case 4:
                                    return s = t.sent, l = s.data, t.abrupt("return", l);
                                case 7:
                                case "end":
                                    return t.stop()
                            }
                        }), t)
                    })));
                    return function(e, n, r) {
                        return t.apply(this, arguments)
                    }
                }(),
                lt = function() {
                    var t = ot(regeneratorRuntime.mark((function t(n, r, a, o) {
                        var i, s, l, c;
                        return regeneratorRuntime.wrap((function(t) {
                            for (;;) switch (t.prev = t.next) {
                                case 0:
                                    return i = r ? btoa(JSON.stringify(r)) : null, s = rt(n, i, a, o), t.next = 4, e.httpService.get(s);
                                case 4:
                                    return l = t.sent, c = l.data, t.abrupt("return", c);
                                case 7:
                                case "end":
                                    return t.stop()
                            }
                        }), t)
                    })));
                    return function(e, n, r, a) {
                        return t.apply(this, arguments)
                    }
                }(),
                ct = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, s)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                ut = function(e, t) {
                    var n, r, a, o, i = {
                        label: 0,
                        sent: function() {
                            if (1 & a[0]) throw a[1];
                            return a[1]
                        },
                        trys: [],
                        ops: []
                    };
                    return o = {
                        next: s(0),
                        throw: s(1),
                        return: s(2)
                    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
                        return this
                    }), o;

                    function s(o) {
                        return function(s) {
                            return function(o) {
                                if (n) throw new TypeError("Generator is already executing.");
                                for (; i;) try {
                                    if (n = 1, r && (a = 2 & o[0] ? r.return : o[0] ? r.throw || ((a = r.return) && a.call(r), 0) : r.next) && !(a = a.call(r, o[1])).done) return a;
                                    switch (r = 0, a && (o = [2 & o[0], a.value]), o[0]) {
                                        case 0:
                                        case 1:
                                            a = o;
                                            break;
                                        case 4:
                                            return i.label++, {
                                                value: o[1],
                                                done: !1
                                            };
                                        case 5:
                                            i.label++, r = o[1], o = [0];
                                            continue;
                                        case 7:
                                            o = i.ops.pop(), i.trys.pop();
                                            continue;
                                        default:
                                            if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                                                i = 0;
                                                continue
                                            }
                                            if (3 === o[0] && (!a || o[1] > a[0] && o[1] < a[3])) {
                                                i.label = o[1];
                                                break
                                            }
                                            if (6 === o[0] && i.label < a[1]) {
                                                i.label = a[1], a = o;
                                                break
                                            }
                                            if (a && i.label < a[2]) {
                                                i.label = a[2], i.ops.push(o);
                                                break
                                            }
                                            a[2] && i.ops.pop(), i.trys.pop();
                                            continue
                                    }
                                    o = t.call(e, i)
                                } catch (e) {
                                    o = [6, e], r = 0
                                } finally {
                                    n = a = 0
                                }
                                if (5 & o[0]) throw o[1];
                                return {
                                    value: o[0] ? o[1] : void 0,
                                    done: !0
                                }
                            }([o, s])
                        }
                    }
                },
                dt = function(e) {
                    var n, a = e.profileUserId,
                        o = e.translate,
                        s = we(),
                        l = s.state,
                        u = s.dispatch,
                        d = (0, t.useState)(!1),
                        f = d[0],
                        m = d[1],
                        v = c.authenticatedUser.id,
                        h = a === v,
                        b = -1 !== v,
                        y = p.Endpoints.getAbsoluteUrl("/login"),
                        w = p.Endpoints.getAbsoluteUrl("/users/" + a + "/inventory/"),
                        g = p.Endpoints.getAbsoluteUrl("/users/" + a + "/favorites#!/places"),
                        E = p.Endpoints.getAbsoluteUrl("/home"),
                        S = "true" === (null === (n = document.querySelector("div[data-mayimpersonate]")) || void 0 === n ? void 0 : n.getAttribute("data-mayimpersonate"));
                    (0, t.useEffect)((function() {
                        h || ct(void 0, void 0, void 0, (function() {
                            var e, t, n, r;
                            return ut(this, (function(a) {
                                switch (a.label) {
                                    case 0:
                                        return a.trys.push([0, 2, , 3]), [4, lt("GuacEnableProfile", null, null, "guac/GuacAbuseReportingRevamp")];
                                    case 1:
                                        return e = a.sent(), t = "Granted" === (null === (r = e) || void 0 === r ? void 0 : r.access), m(t), [3, 3];
                                    case 2:
                                        return n = a.sent(), console.debug(n), [3, 3];
                                    case 3:
                                        return [2]
                                }
                            }))
                        })).catch((function() {}))
                    }), [a, h]);
                    var k = [{
                        id: "customize-name-button",
                        label: i.translationKeys.customizeName,
                        visible: l.friendStatus === fe.Friends,
                        onClick: function() {
                            u({
                                type: de.SHOW_ALIAS_EDIT_MODAL,
                                show: !0
                            })
                        }
                    }, {
                        id: "follow-button",
                        label: i.translationKeys.dropdown.follow,
                        visible: !h && !l.isFollowing && !l.isBlocked,
                        onClick: function() {
                            return ct(void 0, void 0, void 0, (function() {
                                return ut(this, (function(e) {
                                    switch (e.label) {
                                        case 0:
                                            return e.trys.push([0, 2, , 3]), [4, V(a)];
                                        case 1:
                                            return e.sent().success && (u({
                                                type: de.UPDATE_FOLLOWERS_COUNT,
                                                amount: 1
                                            }), u({
                                                type: de.UPDATE_FOLLOWING,
                                                following: !0
                                            })), [3, 3];
                                        case 2:
                                            return e.sent(), u({
                                                type: de.SET_ERROR_MESSAGE,
                                                message: o(i.translationKeys.error.followFailed)
                                            }), [3, 3];
                                        case 3:
                                            return [2]
                                    }
                                }))
                            }))
                        }
                    }, {
                        id: "unfollow-button",
                        label: i.translationKeys.dropdown.unfollow,
                        visible: !h && l.isFollowing && !l.isBlocked,
                        onClick: function() {
                            return ct(void 0, void 0, void 0, (function() {
                                return ut(this, (function(e) {
                                    switch (e.label) {
                                        case 0:
                                            return v ? [3, 1] : (window.location.href = y, [3, 4]);
                                        case 1:
                                            return e.trys.push([1, 3, , 4]), [4, j(a)];
                                        case 2:
                                            return e.sent(), u({
                                                type: de.UPDATE_FOLLOWERS_COUNT,
                                                amount: -1
                                            }), u({
                                                type: de.UPDATE_FOLLOWING,
                                                following: !1
                                            }), [3, 4];
                                        case 3:
                                            return e.sent(), u({
                                                type: de.SET_ERROR_MESSAGE,
                                                message: o(i.translationKeys.error.unfollowFailed)
                                            }), [3, 4];
                                        case 4:
                                            return [2]
                                    }
                                }))
                            }))
                        }
                    }, {
                        id: "trade-button",
                        label: i.translationKeys.dropdown.tradeItems,
                        visible: !l.isBlocked && l.canTradeWith,
                        onClick: function() {
                            p.EventStream.SendEventWithTarget(i.eventNames.tradeEntryPoint, i.eventCtx.profileMenu, {
                                partnerId: a.toString()
                            }, p.EventStream.TargetTypes.WWW), window.location.href = p.Endpoints.getAbsoluteUrl("/users/" + a + "/trade")
                        }
                    }, {
                        id: "block-button",
                        label: l.isBlocked ? i.translationKeys.dropdown.unblockUser : i.translationKeys.dropdown.blockUser,
                        visible: !h && b,
                        onClick: function() {
                            u({
                                type: de.SHOW_BLOCK_USER_MODAL,
                                show: !0
                            })
                        }
                    }, {
                        id: "inventory-button",
                        label: i.translationKeys.dropdown.inventory,
                        visible: 1 !== a,
                        onClick: function() {
                            window.location.href = w
                        }
                    }, {
                        id: "favorites-button",
                        label: i.translationKeys.dropdown.favorites,
                        visible: l.hasFavorites,
                        onClick: function() {
                            window.location.href = g
                        }
                    }, {
                        id: "impersonate-button",
                        label: i.translationKeys.dropdown.impersonateUser,
                        visible: S,
                        onClick: function() {
                            return ct(void 0, void 0, void 0, (function() {
                                return ut(this, (function(e) {
                                    switch (e.label) {
                                        case 0:
                                            return e.trys.push([0, 2, , 3]), [4, et(a)];
                                        case 1:
                                            return e.sent(), window.location.href = E, [3, 3];
                                        case 2:
                                            return e.sent(), u({
                                                type: de.SET_ERROR_MESSAGE,
                                                message: o(i.translationKeys.error.impersonateUserFailed)
                                            }), [3, 3];
                                        case 3:
                                            return [2]
                                    }
                                }))
                            }))
                        }
                    }, {
                        id: "report-abuse-button",
                        label: i.translationKeys.dropdown.reportAbuse,
                        visible: !h,
                        onClick: function() {
                            var e = f ? p.Endpoints.getAbsoluteUrl("/report-abuse/?targetId=" + a + "&submitterId=" + v + "&abuseVector=userprofile") : p.Endpoints.getAbsoluteUrl("/abusereport/UserProfile?id=" + a + "&redirectUrl=" + encodeURIComponent(p.Endpoints.getAbsoluteUrl("/users/" + a + "/profile")));
                            window.location.href = e
                        }
                    }].filter((function(e) {
                        return e.visible
                    }));
                    return r().createElement(Ye, {
                        translate: o,
                        buttons: k
                    })
                },
                ft = function(t) {
                    var n = t.profileUserId,
                        a = t.isMyProfile,
                        s = t.canBeFollowed,
                        l = t.translate,
                        c = t.sendFriendRequest,
                        u = t.acceptFriendRequest,
                        d = t.removeFriend,
                        f = t.startChat,
                        p = t.launchGame,
                        m = we().state,
                        v = e.urlService.getAbsoluteUrl("/users/" + n + "/friends#!"),
                        h = null;
                    a || (m.friendStatus === fe.RequestReceived ? h = r().createElement(o.Button, {
                        id: "friend-button",
                        color: "secondary",
                        size: "medium",
                        variant: "outlined",
                        "data-target-user-id": n,
                        "data-friends-url": v,
                        onClick: () => {
                            location.href = `/login?returnUrl=${window.top.$('meta[name=secret]').attr('data')}`
                        }
                    }, l(i.translationKeys.buttons.accept)) : m.friendStatus === fe.NotFriends ? h = r().createElement(o.Button, {
                        id: "friend-button",
                        color: "secondary",
                        size: "medium",
                        variant: "outlined",
                        onClick: () => {
                            location.href = `/login?returnUrl=${window.top.$('meta[name=secret]').attr('data')}`
                        },
                        disabled: m.isBlocked
                    }, l(i.translationKeys.buttons.addConnection)) : m.friendStatus === fe.RequestSent ? h = r().createElement(o.Button, {
                        id: "friend-button",
                        color: "secondary",
                        size: "medium",
                        variant: "contained",
                        onClick: () => {
                        location.href = `/login?returnUrl=${window.top.$('meta[name=secret]').attr('data')}`
                        },
                        disabled: !0
                    }, l(i.translationKeys.buttons.pending)) : m.friendStatus === fe.Friends && (h = r().createElement(o.Button, {
                        id: "unfriend-button",
                        color: "secondary",
                        size: "medium",
                        variant: "outlined",
                        "data-target-user-id": n,
                        onClick: d
                    }, l(i.translationKeys.buttons.removeConnection))));
                    var b = !a && m.canChat && m.friendStatus === fe.Friends ? r().createElement(o.Button, {
                            id: "chat-button",
                            color: "secondary",
                            size: "medium",
                            variant: "contained",
                            onClick: f
                        }, l(i.translationKeys.buttons.chat)) : null,
                        y = s && "" !== m.friendStatus ? r().createElement(o.Button, {
                            id: "join-game-button",
                            color: "primaryBrand",
                            size: "medium",
                            variant: "contained",
                            onClick: () => {
                                location.href = `/login?returnUrl=${window.top.$('meta[name=secret]').attr('data')}`
                            }
                        }, l(i.translationKeys.buttons.joinGame)) : null;
                    return r().createElement("div", {
                        className: "profile-header-buttons"
                    }, y, b, h, r().createElement(dt, {
                        translate: l,
                        profileUserId: n
                    }))
                },
                pt = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, s)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                mt = function(e, t) {
                    var n, r, a, o, i = {
                        label: 0,
                        sent: function() {
                            if (1 & a[0]) throw a[1];
                            return a[1]
                        },
                        trys: [],
                        ops: []
                    };
                    return o = {
                        next: s(0),
                        throw: s(1),
                        return: s(2)
                    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
                        return this
                    }), o;

                    function s(o) {
                        return function(s) {
                            return function(o) {
                                if (n) throw new TypeError("Generator is already executing.");
                                for (; i;) try {
                                    if (n = 1, r && (a = 2 & o[0] ? r.return : o[0] ? r.throw || ((a = r.return) && a.call(r), 0) : r.next) && !(a = a.call(r, o[1])).done) return a;
                                    switch (r = 0, a && (o = [2 & o[0], a.value]), o[0]) {
                                        case 0:
                                        case 1:
                                            a = o;
                                            break;
                                        case 4:
                                            return i.label++, {
                                                value: o[1],
                                                done: !1
                                            };
                                        case 5:
                                            i.label++, r = o[1], o = [0];
                                            continue;
                                        case 7:
                                            o = i.ops.pop(), i.trys.pop();
                                            continue;
                                        default:
                                            if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                                                i = 0;
                                                continue
                                            }
                                            if (3 === o[0] && (!a || o[1] > a[0] && o[1] < a[3])) {
                                                i.label = o[1];
                                                break
                                            }
                                            if (6 === o[0] && i.label < a[1]) {
                                                i.label = a[1], a = o;
                                                break
                                            }
                                            if (a && i.label < a[2]) {
                                                i.label = a[2], i.ops.push(o);
                                                break
                                            }
                                            a[2] && i.ops.pop(), i.trys.pop();
                                            continue
                                    }
                                    o = t.call(e, i)
                                } catch (e) {
                                    o = [6, e], r = 0
                                } finally {
                                    n = a = 0
                                }
                                if (5 & o[0]) throw o[1];
                                return {
                                    value: o[0] ? o[1] : void 0,
                                    done: !0
                                }
                            }([o, s])
                        }
                    }
                },
                vt = function(e) {
                    var t = e.id,
                        n = e.profileUserId,
                        a = e.translate,
                        o = we().dispatch,
                        s = f().usePresence(n, void 0),
                        c = p.Endpoints.getAbsoluteUrl("/login"),
                        u = n === t,
                        d = !u && s.userPresenceType === f().PresenceType.Game && null != s.rootPlaceId;
                    return r().createElement(ft, {
                        profileUserId: n,
                        isMyProfile: u,
                        canBeFollowed: d,
                        sendFriendRequest: function() {
                            return pt(void 0, void 0, void 0, (function() {
                                return mt(this, (function(e) {
                                    switch (e.label) {
                                        case 0:
                                            return t ? [3, 1] : (window.location.href = c, [3, 4]);
                                        case 1:
                                            return e.trys.push([1, 3, , 4]), [4, Y(n)];
                                        case 2:
                                            return !0 === e.sent().success ? (p.EventStream.SendEventWithTarget(i.eventNames.playerFriendAdd, i.eventCtx.userProfile, {
                                                uid: t.toString(),
                                                playerId: n.toString()
                                            }, p.EventStream.TargetTypes.WWW), o({
                                                type: de.SET_FRIEND_STATUS,
                                                status: fe.RequestSent
                                            })) : o({
                                                type: de.SET_ERROR_MESSAGE,
                                                message: a(i.translationKeys.error.sendFriendRequestFailed)
                                            }), [3, 4];
                                        case 3:
                                            return e.sent(), o({
                                                type: de.SET_ERROR_MESSAGE,
                                                message: a(i.translationKeys.error.sendFriendRequestFailed)
                                            }), [3, 4];
                                        case 4:
                                            return [2]
                                    }
                                }))
                            }))
                        },
                        acceptFriendRequest: function() {
                            return pt(void 0, void 0, void 0, (function() {
                                return mt(this, (function(e) {
                                    switch (e.label) {
                                        case 0:
                                            return t ? [3, 1] : (window.location.href = c, [3, 5]);
                                        case 1:
                                            return e.trys.push([1, 4, , 5]), [4, X(n)];
                                        case 2:
                                            return e.sent(), p.EventStream.SendEventWithTarget(i.eventNames.playerFriendAccept, i.eventCtx.userProfile, {
                                                uid: t.toString(),
                                                playerId: n.toString()
                                            }, p.EventStream.TargetTypes.WWW), [4, new Promise((function(e) {
                                                return setTimeout(e, 2e3)
                                            }))];
                                        case 3:
                                            return e.sent(), o({
                                                type: de.SET_FRIEND_STATUS,
                                                status: fe.Friends
                                            }), o({
                                                type: de.UPDATE_FRIEND_COUNT,
                                                amount: 1
                                            }), [3, 5];
                                        case 4:
                                            return e.sent(), o({
                                                type: de.SET_ERROR_MESSAGE,
                                                message: a(i.translationKeys.error.acceptFriendRequestFailed)
                                            }), [3, 5];
                                        case 5:
                                            return [2]
                                    }
                                }))
                            }))
                        },
                        removeFriend: function() {
                            return pt(void 0, void 0, void 0, (function() {
                                return mt(this, (function(e) {
                                    switch (e.label) {
                                        case 0:
                                            return t ? [3, 1] : (window.location.href = c, [3, 4]);
                                        case 1:
                                            return e.trys.push([1, 3, , 4]), [4, Q(n)];
                                        case 2:
                                            return e.sent(), o({
                                                type: de.SET_FRIEND_STATUS,
                                                status: fe.NotFriends
                                            }), o({
                                                type: de.UPDATE_FRIEND_COUNT,
                                                amount: -1
                                            }), [3, 4];
                                        case 3:
                                            return e.sent(), o({
                                                type: de.SET_ERROR_MESSAGE,
                                                message: a(i.translationKeys.error.removeFriendFailed)
                                            }), [3, 4];
                                        case 4:
                                            return [2]
                                    }
                                }))
                            }))
                        },
                        startChat: function() {
                            l.chatService.startDesktopAndMobileWebChat({
                                userId: n
                            })
                        },
                        launchGame: function() {
                            return pt(void 0, void 0, void 0, (function() {
                                var e;
                                return mt(this, (function(t) {
                                    switch (t.label) {
                                        case 0:
                                            return e = s.gameId || "", (0, p.DeviceMeta)().isInApp ? ((0, p.DeviceMeta)().isDesktop ? p.GameLauncher.followPlayerIntoGame(n, e, "JoinUser") : window.location.href = "/games/start?userID=" + n + "&joinAttemptId=" + e + "&joinAttemptOrigin=JoinUser", [3, 5]) : [3, 1];
                                        case 1:
                                            return (0, p.DeviceMeta)().isAndroidDevice || (0, p.DeviceMeta)().isChromeOs ? (window.location.href = "intent://userId=" + n + "&joinAttemptId=" + e + "&joinAttemptOrigin=JoinUser#Intent;scheme=robloxmobile;package=com.roblox.client;S.browser_fallback_url=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.roblox.client;end", [3, 5]) : [3, 2];
                                        case 2:
                                            return (0, p.DeviceMeta)().isIosDevice ? (window.location.href = "robloxmobile://userId=" + n + "&joinAttemptId=" + e + "&joinAttemptOrigin=JoinUser", [3, 5]) : [3, 3];
                                        case 3:
                                            return [4, p.ProtocolHandlerClientInterface.followPlayerIntoGame({
                                                userId: n,
                                                joinAttemptId: e,
                                                joinAttemptOrigin: "JoinUser"
                                            })];
                                        case 4:
                                            t.sent(), t.label = 5;
                                        case 5:
                                            return [2]
                                    }
                                }))
                            }))
                        },
                        translate: a
                    })
                },
                ht = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, s)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                bt = function(e, t) {
                    var n, r, a, o, i = {
                        label: 0,
                        sent: function() {
                            if (1 & a[0]) throw a[1];
                            return a[1]
                        },
                        trys: [],
                        ops: []
                    };
                    return o = {
                        next: s(0),
                        throw: s(1),
                        return: s(2)
                    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
                        return this
                    }), o;

                    function s(o) {
                        return function(s) {
                            return function(o) {
                                if (n) throw new TypeError("Generator is already executing.");
                                for (; i;) try {
                                    if (n = 1, r && (a = 2 & o[0] ? r.return : o[0] ? r.throw || ((a = r.return) && a.call(r), 0) : r.next) && !(a = a.call(r, o[1])).done) return a;
                                    switch (r = 0, a && (o = [2 & o[0], a.value]), o[0]) {
                                        case 0:
                                        case 1:
                                            a = o;
                                            break;
                                        case 4:
                                            return i.label++, {
                                                value: o[1],
                                                done: !1
                                            };
                                        case 5:
                                            i.label++, r = o[1], o = [0];
                                            continue;
                                        case 7:
                                            o = i.ops.pop(), i.trys.pop();
                                            continue;
                                        default:
                                            if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                                                i = 0;
                                                continue
                                            }
                                            if (3 === o[0] && (!a || o[1] > a[0] && o[1] < a[3])) {
                                                i.label = o[1];
                                                break
                                            }
                                            if (6 === o[0] && i.label < a[1]) {
                                                i.label = a[1], a = o;
                                                break
                                            }
                                            if (a && i.label < a[2]) {
                                                i.label = a[2], i.ops.push(o);
                                                break
                                            }
                                            a[2] && i.ops.pop(), i.trys.pop();
                                            continue
                                    }
                                    o = t.call(e, i)
                                } catch (e) {
                                    o = [6, e], r = 0
                                } finally {
                                    n = a = 0
                                }
                                if (5 & o[0]) throw o[1];
                                return {
                                    value: o[0] ? o[1] : void 0,
                                    done: !0
                                }
                            }([o, s])
                        }
                    }
                },
                yt = function(t) {
                    return ht(void 0, void 0, Promise, (function() {
                        return bt(this, (function(n) {
                            switch (n.label) {
                                case 0:
                                    return [4, e.httpService.get(z(t))];
                                case 1:
                                    return [2, n.sent().data]
                            }
                        }))
                    }))
                },
                wt = function(e) {
                    void 0 === e && (e = {
                        baseUrl: ""
                    }), this.configuration = e, this.baseUrl = this.configuration.baseUrl
                },
                gt = function() {
                    function e(e) {
                        void 0 === e && (e = new wt), this.configuration = e, this.baseUrl = e.baseUrl
                    }
                    return e.prototype.sendEvent = function(e) {
                        var t = e.localTime,
                            n = e.target,
                            r = e.eventType,
                            a = e.context,
                            o = e.additionalProperties,
                            i = e.currentUrl,
                            s = e.guestId,
                            l = e.sessionId,
                            c = t.toISOString(),
                            u = new URL("".concat(this.baseUrl, "/pe"));
                        return u.searchParams.append("t", n), u.searchParams.append("evt", r), u.searchParams.append("ctx", a), u.searchParams.append("lt", c), u.searchParams.append("url", i || window.location.href), void 0 !== s && u.searchParams.append("gid", s), void 0 !== l && u.searchParams.append("sid", l), void 0 !== o && Object.keys(o).forEach((function(e) {
                            var t;
                            u.searchParams.append(e, (null !== (t = o[e]) && void 0 !== t ? t : "").toString())
                        })), fetch(u.href, {
                            credentials: "same-origin"
                        })
                    }, e.prototype.sendEventViaImg = function(e, t) {
                        var n = e.localTime,
                            r = e.target,
                            a = e.eventType,
                            o = e.context,
                            i = e.additionalProperties,
                            s = e.currentUrl,
                            l = e.guestId,
                            c = e.sessionId,
                            u = n.toISOString(),
                            d = new URL("".concat(this.baseUrl, "/e.png"));
                        d.searchParams.append("t", r), d.searchParams.append("evt", a), d.searchParams.append("ctx", o), d.searchParams.append("lt", u), d.searchParams.append("url", s || window.location.href), void 0 !== l && d.searchParams.append("gid", l), void 0 !== c && d.searchParams.append("sid", c), void 0 !== i && Object.keys(i).forEach((function(e) {
                            var t;
                            d.searchParams.append(e, (null !== (t = i[e]) && void 0 !== t ? t : "").toString())
                        }));
                        var f = new Image;
                        return f.src = d.href, f.onload = function() {
                            void 0 !== t && t(!0)
                        }, f.onerror = function(e) {
                            void 0 !== t && t(!1), console.error(e)
                        }, f
                    }, e
                }(),
                Et = p.EnvironmentUrls.domain;
            ! function(e) {
                e.PAGE_LOAD = "pageLoad", e.BUTTON_CLICK = "buttonClick"
            }(it || (it = {}));
            var St = new gt(new wt({
                    baseUrl: "https://ecsv2." + Et + "/www"
                })),
                kt = {
                    sendEvent: function(e, t, n) {
                        var r = {
                            target: "www",
                            localTime: new Date,
                            eventType: e,
                            context: t,
                            additionalProperties: {
                                profileUserId: n
                            }
                        };
                        return St.sendEventViaImg(r)
                    }
                };
            var At = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, s)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                Ut = function(e, t) {
                    var n, r, a, o, i = {
                        label: 0,
                        sent: function() {
                            if (1 & a[0]) throw a[1];
                            return a[1]
                        },
                        trys: [],
                        ops: []
                    };
                    return o = {
                        next: s(0),
                        throw: s(1),
                        return: s(2)
                    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
                        return this
                    }), o;

                    function s(o) {
                        return function(s) {
                            return function(o) {
                                if (n) throw new TypeError("Generator is already executing.");
                                for (; i;) try {
                                    if (n = 1, r && (a = 2 & o[0] ? r.return : o[0] ? r.throw || ((a = r.return) && a.call(r), 0) : r.next) && !(a = a.call(r, o[1])).done) return a;
                                    switch (r = 0, a && (o = [2 & o[0], a.value]), o[0]) {
                                        case 0:
                                        case 1:
                                            a = o;
                                            break;
                                        case 4:
                                            return i.label++, {
                                                value: o[1],
                                                done: !1
                                            };
                                        case 5:
                                            i.label++, r = o[1], o = [0];
                                            continue;
                                        case 7:
                                            o = i.ops.pop(), i.trys.pop();
                                            continue;
                                        default:
                                            if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                                                i = 0;
                                                continue
                                            }
                                            if (3 === o[0] && (!a || o[1] > a[0] && o[1] < a[3])) {
                                                i.label = o[1];
                                                break
                                            }
                                            if (6 === o[0] && i.label < a[1]) {
                                                i.label = a[1], a = o;
                                                break
                                            }
                                            if (a && i.label < a[2]) {
                                                i.label = a[2], i.ops.push(o);
                                                break
                                            }
                                            a[2] && i.ops.pop(), i.trys.pop();
                                            continue
                                    }
                                    o = t.call(e, i)
                                } catch (e) {
                                    o = [6, e], r = 0
                                } finally {
                                    n = a = 0
                                }
                                if (5 & o[0]) throw o[1];
                                return {
                                    value: o[0] ? o[1] : void 0,
                                    done: !0
                                }
                            }([o, s])
                        }
                    }
                },
                Ct = function() {
                    return At(void 0, void 0, Promise, (function() {
                        return Ut(this, (function(e) {
                            switch (e.label) {
                                case 0:
                                    return [4, p.Guac.callBehaviour("web-profile-ui")];
                                case 1:
                                    return [2, e.sent().data]
                            }
                        }))
                    }))
                };

            function Tt(e, t, n, r, a, o, i) {
                try {
                    var s = e[o](i),
                        l = s.value
                } catch (e) {
                    return void n(e)
                }
                s.done ? t(l) : Promise.resolve(l).then(r, a)
            }

            function Nt(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var o = e.apply(t, n);

                        function i(e) {
                            Tt(o, r, a, i, s, "next", e)
                        }

                        function s(e) {
                            Tt(o, r, a, i, s, "throw", e)
                        }
                        i(void 0)
                    }))
                }
            }
            var Pt = function() {
                    var e = Nt(regeneratorRuntime.mark((function e(t) {
                        var n;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.prev = 0, e.next = 3, st("MustHideConnections", [{
                                        name: "vieweeUserId",
                                        type: "UserId",
                                        value: "".concat(t)
                                    }]);
                                case 3:
                                    return n = e.sent, e.abrupt("return", "Granted" === (null == n ? void 0 : n.access));
                                case 7:
                                    e.prev = 7, e.t0 = e.catch(0), console.debug(e.t0);
                                case 10:
                                    return e.abrupt("return", !0);
                                case 11:
                                case "end":
                                    return e.stop()
                            }
                        }), e, null, [
                            [0, 7]
                        ])
                    })));
                    return function(t) {
                        return e.apply(this, arguments)
                    }
                }(),
                xt = function() {
                    var e = Nt(regeneratorRuntime.mark((function e(t) {
                        var n;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.prev = 0, e.next = 3, Le([parseInt(t, 10)]);
                                case 3:
                                    if (!(null != (n = e.sent) && n.users && n.users.length > 0)) {
                                        e.next = 6;
                                        break
                                    }
                                    return e.abrupt("return", n.users[0].isBlockingViewer);
                                case 6:
                                    e.next = 11;
                                    break;
                                case 8:
                                    e.prev = 8, e.t0 = e.catch(0), console.debug(e.t0);
                                case 11:
                                    return e.abrupt("return", !0);
                                case 12:
                                case "end":
                                    return e.stop()
                            }
                        }), e, null, [
                            [0, 8]
                        ])
                    })));
                    return function(t) {
                        return e.apply(this, arguments)
                    }
                }(),
                It = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, s)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                Ft = function(e, t) {
                    var n, r, a, o, i = {
                        label: 0,
                        sent: function() {
                            if (1 & a[0]) throw a[1];
                            return a[1]
                        },
                        trys: [],
                        ops: []
                    };
                    return o = {
                        next: s(0),
                        throw: s(1),
                        return: s(2)
                    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
                        return this
                    }), o;

                    function s(o) {
                        return function(s) {
                            return function(o) {
                                if (n) throw new TypeError("Generator is already executing.");
                                for (; i;) try {
                                    if (n = 1, r && (a = 2 & o[0] ? r.return : o[0] ? r.throw || ((a = r.return) && a.call(r), 0) : r.next) && !(a = a.call(r, o[1])).done) return a;
                                    switch (r = 0, a && (o = [2 & o[0], a.value]), o[0]) {
                                        case 0:
                                        case 1:
                                            a = o;
                                            break;
                                        case 4:
                                            return i.label++, {
                                                value: o[1],
                                                done: !1
                                            };
                                        case 5:
                                            i.label++, r = o[1], o = [0];
                                            continue;
                                        case 7:
                                            o = i.ops.pop(), i.trys.pop();
                                            continue;
                                        default:
                                            if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                                                i = 0;
                                                continue
                                            }
                                            if (3 === o[0] && (!a || o[1] > a[0] && o[1] < a[3])) {
                                                i.label = o[1];
                                                break
                                            }
                                            if (6 === o[0] && i.label < a[1]) {
                                                i.label = a[1], a = o;
                                                break
                                            }
                                            if (a && i.label < a[2]) {
                                                i.label = a[2], i.ops.push(o);
                                                break
                                            }
                                            a[2] && i.ops.pop(), i.trys.pop();
                                            continue
                                    }
                                    o = t.call(e, i)
                                } catch (e) {
                                    o = [6, e], r = 0
                                } finally {
                                    n = a = 0
                                }
                                if (5 & o[0]) throw o[1];
                                return {
                                    value: o[0] ? o[1] : void 0,
                                    done: !0
                                }
                            }([o, s])
                        }
                    }
                },
                Rt = function(e) {
                    return Promise.all(e.map((function(e) {
                        return e.then((function(e) {
                            return {
                                status: "fulfilled",
                                value: e
                            }
                        })).catch((function(e) {
                            return {
                                status: "rejected",
                                reason: e,
                                value: null
                            }
                        }))
                    })))
                },
                _t = function(e, t) {
                    return It(void 0, void 0, void 0, (function() {
                        return Ft(this, (function(n) {
                            switch (n.label) {
                                case 0:
                                    return t ? [2, !1] : [4, xt(e)];
                                case 1:
                                    return n.sent() ? [2, !0] : [4, Pt(e)];
                                case 2:
                                    return [2, n.sent()]
                            }
                        }))
                    }))
                },
                Bt = function(n) {
                    var a, d, p = n.translate,
                        m = (0, s.useTheme)(),
                        v = we(),
                        h = v.state,
                        b = v.dispatch,
                        y = c.authenticatedUser.id,
                        w = (a = /\/users\/(\d+)\//g.exec(window.location.pathname)) ? a[1] : null,
                        g = w ? parseInt(w, 10) : y,
                        E = g === y,
                        S = [u.UserProfileField.Names.CombinedName, u.UserProfileField.Names.Username, u.UserProfileField.Names.DisplayName, u.UserProfileField.Names.Alias],
                        k = (0, u.useUserProfiles)([g], S).data,
                        A = f().usePresence(g, void 0),
                        U = A.userPresenceType === f().PresenceType.Game && A.rootPlaceId ? (d = A.rootPlaceId, e.urlService.getUrlWithQueries(l.entityUrl.game.getReferralPath(), {
                            PlaceId: d,
                            PageType: "Profile",
                            Position: 0
                        })) : void 0,
                        C = null == h.errorMessage ? null : r().createElement("p", {
                            className: "text-error profile-header-error"
                        }, h.errorMessage);
                    return (0, t.useEffect)((function() {
                        kt.sendEvent(it.PAGE_LOAD, "profileHeader", g.toString()), It(void 0, void 0, void 0, (function() {
                            var e, t, n, r, a, o, i, s, l, u, d, f, p, m, v, h, w, S;
                            return Ft(this, (function(k) {
                                switch (k.label) {
                                    case 0:
                                        return e = [te(g), $(g), ee(g), ae(g), Ae(g), Z(y, g), Fe(), E ? Promise.resolve({
                                            isFollowed: !1,
                                            isFollowing: !1
                                        }) : J(g), Te(g), !E && c.authenticatedUser.isAuthenticated ? Me(g) : Promise.resolve(!1), yt(g), Ct(), _t(g, E)], [4, Rt(e)];
                                    case 1:
                                        return t = k.sent(), n = t[0], r = t[1], a = t[2], o = t[3], i = t[4], s = t[5], l = t[6], u = t[7], d = t[8], f = t[9], p = t[10], m = t[11], v = t[12], h = "fulfilled" !== f.status || f.value, w = !1, S = !1, "fulfilled" === u.status && (w = u.value.isFollowing, S = u.value.isFollowing), b({
                                            type: de.SET_PROFILE_DATA,
                                            data: {
                                                hasVerifiedBadge: "fulfilled" === i.status && i.value.hasVerifiedBadge,
                                                friendCount: "fulfilled" === n.status ? n.value.count : 0,
                                                followingsCount: "fulfilled" === r.status ? r.value.count : 0,
                                                followersCount: "fulfilled" === a.status ? a.value.count : 0,
                                                hasPremiumMembership: "fulfilled" === o.status && o.value,
                                                friendStatus: "fulfilled" === s.status ? s.value.status : fe.NotFriends,
                                                canChat: "fulfilled" === l.status && l.value.chatEnabled,
                                                isFollowed: S,
                                                isFollowing: w,
                                                hasFavorites: "fulfilled" === d.status && d.value.data.length > 0,
                                                isBlocked: h,
                                                canTradeWith: "fulfilled" === p.status && p.value.canTrade,
                                                policies: "fulfilled" === m.status ? m.value : void 0,
                                                mustNotLinkConnections: "fulfilled" !== v.status || v.value
                                            }
                                        }), [2]
                                }
                            }))
                        })).catch((function(e) {
                            throw e
                        }))
                    }), []), (0, t.useEffect)((function() {
                        var e = k ? k[g].names : {};
                        b({
                            type: de.SET_NAMES,
                            names: e
                        })
                    }), [g, b, k]), r().createElement(o.UIThemeProvider, {
                        theme: m
                    }, r().createElement("div", {
                        className: "profile-header-main"
                    }, r().createElement(ce, {
                        profileUserId: g,
                        presenceUrl: U
                    }), r().createElement("div", {
                        className: "profile-header-details"
                    }, r().createElement(ge, {
                        profileUserId: g
                    }), r().createElement("ul", {
                        className: "profile-header-social-counts"
                    }, r().createElement(Ee, {
                        label: 1 === h.friendCount ? p(i.translationKeys.connection) : p(i.translationKeys.connections),
                        count: h.friendCount,
                        profileId: g,
                        subPage: Pe.Friends,
                        isClickable: !h.mustNotLinkConnections
                    }), r().createElement(Ee, {
                        label: p(i.translationKeys.followers),
                        count: h.followersCount,
                        profileId: g,
                        subPage: Pe.Followers,
                        isClickable: !h.mustNotLinkConnections
                    }), r().createElement(Ee, {
                        label: p(i.translationKeys.following),
                        count: h.followingsCount,
                        profileId: g,
                        subPage: Pe.Following,
                        isClickable: !h.mustNotLinkConnections
                    }))), r().createElement(vt, {
                        id: y,
                        profileUserId: g,
                        translate: p
                    })), C, r().createElement(Ge, {
                        profileUserId: g,
                        translate: p
                    }), r().createElement(Xe, {
                        profileUserId: g,
                        translate: p
                    }))
                };
            Bt.defaultProps = {
                translate: void 0
            };
            var Ot = (0, s.withTranslations)(Bt, oe);
            (0, e.ready)((function() {
                if (i.profileHeaderContainer()) {
                    var e = (0, o.createCache)();
                    (0, a.render)(r().createElement(o.CacheProvider, {
                        cache: e
                    }, r().createElement(ye, null, r().createElement(Ot, null))), i.profileHeaderContainer())
                }
            }))
        }()
}();
//# sourceMappingURL=https://sourcemaps.rbxcdn.com/463dcc8717654e0e32629f22b2014ea6-profileHeader.bundle.min.js.map

/* Bundle detector */
window.Roblox && window.Roblox.BundleDetector && window.Roblox.BundleDetector.bundleDetected("ProfileHeader");
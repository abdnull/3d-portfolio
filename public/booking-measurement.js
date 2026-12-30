// Review-only: optional ad measurement and embedded Calendly booking.
"use strict";
const bmKey = "ad-measurement-consent-v1";
let bmChoice = null;
try { bmChoice = localStorage.getItem(bmKey); } catch (_) {}
let bmConsent = bmChoice === "allow";
if (bmConsent && typeof window.bmLoadPixel === "function") { window.bmLoadPixel(); if (typeof window.oaiq === "function") window.oaiq("consent", true); }
const bmStyle = document.createElement("style");
bmStyle.textContent = '.bm-panel[hidden]{display:none!important}.bm-settings,.bm-panel{position:fixed;left:16px;bottom:16px;z-index:2147483000;font:14px/1.5 system-ui,sans-serif}.bm-settings,.bm-panel button,.bm-dialog button{cursor:pointer;padding:9px 14px;border:1px solid #333;border-radius:6px}.bm-panel{max-width:360px;background:#fff;color:#111;padding:18px;border:1px solid #333;border-radius:10px;box-shadow:0 4px 20px #0004}.bm-panel button{margin:4px}.bm-dialog{width:min(900px,94vw);height:min(800px,92vh);max-width:none;max-height:none;padding:16px;border:0;border-radius:10px;color:#111;background:#fff}.bm-dialog::backdrop{background:#0009}.bm-dialog iframe{display:block;width:100%;height:calc(100% - 95px);border:0}.bm-dialog h2{font:600 20px system-ui;margin:0 0 8px}.bm-dialog a{margin-left:12px;color:#1253a4}';
document.head.append(bmStyle);
const bmRoot = document.createElement("div");
bmRoot.innerHTML = '<button class="bm-settings" type="button">Ad measurement settings</button><section class="bm-panel" aria-label="Ad measurement choice"><strong>Optional ad measurement</strong><p>Allow the OpenAI measurement pixel to measure site visits and completed bookings for advertising? This sends measurement data to OpenAI. You can change your choice anytime.</p><button type="button" data-choice="allow">Allow</button><button type="button" data-choice="deny">Decline</button></section><dialog class="bm-dialog" aria-labelledby="bm-title"><h2 id="bm-title">Book a call</h2><button type="button" data-close>Close</button><a href="https://calendly.com/abdullah-brandmanager/new-meeting" target="_blank" rel="noopener noreferrer">Open Calendly in a new tab</a><iframe title="Schedule a call with Abdullah"></iframe></dialog>';
document.body.append(bmRoot);
const bmPanel = bmRoot.querySelector(".bm-panel");
const bmSettings = bmRoot.querySelector(".bm-settings");
const bmDialog = bmRoot.querySelector(".bm-dialog");
const bmFrame = bmDialog.querySelector("iframe");
bmPanel.hidden = bmChoice === "allow" || bmChoice === "deny";
bmSettings.addEventListener("click", () => { bmPanel.hidden = false; bmPanel.querySelector('[data-choice="allow"]').focus(); });
function bmSetConsent(allowed) { bmConsent = allowed; try { localStorage.setItem(bmKey, allowed ? "allow" : "deny"); } catch (_) {} if (allowed && typeof window.bmLoadPixel === "function") window.bmLoadPixel(); if (typeof window.oaiq === "function") window.oaiq("consent", allowed); bmPanel.hidden = true; bmSettings.focus(); }
bmPanel.querySelector('[data-choice="allow"]').addEventListener("click", () => bmSetConsent(true));
bmPanel.querySelector('[data-choice="deny"]').addEventListener("click", () => bmSetConsent(false));
let bmConfirmed = false;
bmDialog.querySelector("[data-close]").addEventListener("click", () => bmDialog.close());
bmDialog.addEventListener("close", () => { bmFrame.src = "about:blank"; });
document.addEventListener("click", (e) => { if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !(e.target instanceof Element)) return; const a = e.target.closest("a[href]"); if (!a) return; let u; try { u = new URL(a.href); } catch (_) { return; } if (u.protocol !== "https:" || u.hostname !== "calendly.com" || !["/abdullah-brandmanager/30min", "/abdullah-brandmanager/new-meeting"].includes(u.pathname.replace(/\/+$/, "")) || typeof bmDialog.showModal !== "function" || bmDialog.open) return; try { bmDialog.showModal(); } catch (_) { return; } bmConfirmed = false; bmFrame.src = "https://calendly.com/abdullah-brandmanager/new-meeting?embed_domain=" + encodeURIComponent(location.hostname) + "&embed_type=Inline"; e.preventDefault(); }, true);
window.addEventListener("message", (e) => { if (!e.isTrusted || e.origin !== "https://calendly.com" || e.source !== bmFrame.contentWindow || !bmDialog.open || !e.data || e.data.event !== "calendly.event_scheduled" || bmConfirmed) return; bmConfirmed = true; if (bmConsent && typeof window.oaiq === "function") window.oaiq("measure", "appointment_scheduled", { type: "customer_action" }); });

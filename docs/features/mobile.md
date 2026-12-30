# One React shop on your phone

## 2. See it on your phone

1. Connect your laptop and phone to the same trusted Wi-Fi.
2. Run `npm run dev -- --host` in the shop folder and leave it running.
3. On your phone, open the **Network** address Vite prints, including the port.
   This is your laptop's local network (LAN) address.
   On a phone, `localhost` means the phone itself.
4. Tap a card, read the price and go back.
   Repeat each later milestone's checks on a real phone too.

If Wi-Fi blocks devices from reaching each other, use Cloudflare Tunnel.
With `cloudflared` available, run `cloudflared tunnel --url http://localhost:5173` in another terminal.
Match the port to Vite and open the temporary HTTPS link on your phone.
If Vite blocks it, allow only that exact hostname in `server.allowedHosts`.
The link is public, so use test data and stop the tunnel with Ctrl+C when done.

## 9. Install it like an app (PWA)

A progressive web app (PWA) can launch from an icon and show saved pages offline.
It cannot fetch fresh stock or verify payments offline.
Device features vary by browser, and installation does not publish the shop to an app store.

1. With approval, add `vite-plugin-pwa` to Vite.
   Set the web app manifest's name, 192px and 512px square icons, theme colour, start URL and standalone display.
2. Register the plugin's service worker, a script that saves files for offline use.
   Save the app files and last public catalogue, including its images.
   Never cache accounts, orders or payments.
3. Label saved prices as offline, disable checkout and refresh products when back online.
4. Redeploy and open the [live HTTPS site](../DEPLOY.md) on your phone.
   On Android, open Chrome's menu and choose **Add to Home Screen** or **Install app**.
   On iPhone, use Safari's **Share** menu, then **Add to Home Screen** and **Add**.

## 10. Real app store app with Capacitor (optional)

Capacitor wraps the same React build in a native app and needs extra tools.
Set `webDir` to `dist`, add your platform and sync after each web build.
Open Android in Android Studio or iOS in Xcode (Mac only).
Make Android Back close an open cart first, then return to the previous screen.
Respect safe areas around cutouts and the home indicator, and keep the status bar readable.
Store release also needs signing and review.
Flutter is a separate later course.

## Acceptance checklist

- [ ] Each screen works at 360px and on desktop, with no hidden controls.
- [ ] On a real phone, the last card stays above the bottom navigation.
- [ ] At step 9, open the installed shop online, disconnect and reopen the catalogue offline.
- [ ] If wrapping the app, test navigation and screen edges on the target phone.

## Prompt to give the AI

> Read AGENTS.md and guide me through just my current mobile milestone.
> Show me what to tap and what I should see on my phone.

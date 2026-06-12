# Girls vs Boys V7 TikTok LIVE Overlay

This is a clean portrait TikTok LIVE Studio overlay for a cute Girls vs Boys balance push contest.

The characters push across an invisible centre platform while standing on a magical cloud island. Viewers see a simple balance indicator, team names, and win scores.

TikFinity can trigger the game using `Trigger WebHook` actions. Browser Source JavaScript execution is not required.

## Files

- `public/index.html` is the browser source overlay viewers see.
- `public/controller.html` is the local testing/admin page. Keep this file.
- `public/console-test.html` shows how to call each game function manually from the browser console.
- `public/webhook-test.html` lets you manually trigger the Netlify webhook endpoints.
- `public/style.css` controls the portrait layout, cloud island, balance indicator, and chibi/anime visual style.
- `public/game.js` contains the existing game logic plus Netlify webhook polling.
- `public/` contains the static files Netlify publishes.
- `functions/action.js` receives TikFinity webhook calls.
- `functions/state.js` synchronizes commands and game state with the overlay.
- `functions/shared.js` contains shared function helpers.
- `netlify.toml` configures the Netlify deploy.
- `package.json` adds the Netlify Blob storage dependency.

## How The Game Works

- Girls are on the left with a pink theme.
- Boys are on the right with a blue theme.
- The characters stand on a floating cloud island.
- The centre balance indicator moves as each side pushes.
- Viewers see large `GIRLS` and `BOYS` score numbers.
- First team to `3` hidden round win points wins that round.
- The winner gets `+1` visible win.
- The hidden round progress resets automatically.
- Total wins keep going until you reset all scores.

## Hidden Point Values

Girls:

- Rose gift: `0.0667` progress, so 15 Roses equals 1 hidden round win point.
- Rosa gift: `0.67` progress.
- Comment `g`: `0.02` progress.

Boys:

- TikTok gift: `0.0667` progress, so 15 TikToks equals 1 hidden round win point.
- Friendship Necklace gift: `0.67` progress.
- Comment `b`: `0.02` progress.

## Netlify Webhook Endpoints

Replace `https://YOUR-SITE.netlify.app` with your real Netlify site URL.

Girls:

```text
https://YOUR-SITE.netlify.app/.netlify/functions/action?team=girls&type=standard
https://YOUR-SITE.netlify.app/.netlify/functions/action?team=girls&type=super
https://YOUR-SITE.netlify.app/.netlify/functions/action?team=girls&type=comment
```

Boys:

```text
https://YOUR-SITE.netlify.app/.netlify/functions/action?team=boys&type=standard
https://YOUR-SITE.netlify.app/.netlify/functions/action?team=boys&type=super
https://YOUR-SITE.netlify.app/.netlify/functions/action?team=boys&type=comment
```

## TikFinity Webhook Mapping

| TikFinity trigger | Condition | Webhook URL path |
| --- | --- | --- |
| Gift received | Gift name is `Rose` | `/.netlify/functions/action?team=girls&type=standard` |
| Gift received | Gift name is `Rosa` | `/.netlify/functions/action?team=girls&type=super` |
| Chat/comment received | Comment text is exactly `g` | `/.netlify/functions/action?team=girls&type=comment` |
| Gift received | Gift name is `TikTok` | `/.netlify/functions/action?team=boys&type=standard` |
| Gift received | Gift name is `Friendship Necklace` | `/.netlify/functions/action?team=boys&type=super` |
| Chat/comment received | Comment text is exactly `b` | `/.netlify/functions/action?team=boys&type=comment` |

## Exact TikFinity Setup

1. Deploy this project to Netlify.
2. Copy your Netlify site URL, for example `https://YOUR-SITE.netlify.app`.
3. In TikTok LIVE Studio, add a Browser Source.
4. Use this overlay URL: `https://YOUR-SITE.netlify.app/index.html`.
5. Set the browser source size to `1080 x 1920`.
6. Open TikFinity.
7. Connect TikFinity to your TikTok LIVE account.
8. Go to the TikFinity area where you create actions/events.
9. Create a new action for the gift or comment.
10. Choose the matching trigger, such as gift received or chat/comment received.
11. Add a `Trigger WebHook` action.
12. Set the method to `GET` if TikFinity gives you a method option.
13. Paste the matching full webhook URL from the table below.
14. Save the action.
15. Repeat for each gift/comment mapping.

Full webhook URLs to paste into TikFinity:

| TikFinity action | Full URL |
| --- | --- |
| Rose gift | `https://YOUR-SITE.netlify.app/.netlify/functions/action?team=girls&type=standard` |
| Rosa gift | `https://YOUR-SITE.netlify.app/.netlify/functions/action?team=girls&type=super` |
| Comment `g` | `https://YOUR-SITE.netlify.app/.netlify/functions/action?team=girls&type=comment` |
| TikTok gift | `https://YOUR-SITE.netlify.app/.netlify/functions/action?team=boys&type=standard` |
| Friendship Necklace gift | `https://YOUR-SITE.netlify.app/.netlify/functions/action?team=boys&type=super` |
| Comment `b` | `https://YOUR-SITE.netlify.app/.netlify/functions/action?team=boys&type=comment` |

## How Synchronization Works

1. TikFinity calls `/.netlify/functions/action`.
2. The Netlify Function stores a command.
3. `index.html` polls `/.netlify/functions/state` once per second while the overlay is running.
4. The overlay receives new commands and runs the same existing game action as the controller button.
5. The overlay posts the updated hidden progress and visible win counters back to Netlify.

Webhook values map to existing game actions like this:

| Webhook values | Existing game action |
| --- | --- |
| `team=girls&type=standard` | Girls small push |
| `team=girls&type=super` | Girls big push |
| `team=girls&type=comment` | Girls comment push |
| `team=boys&type=standard` | Boys small push |
| `team=boys&type=super` | Boys big push |
| `team=boys&type=comment` | Boys comment push |

## Deploying To Netlify

Use a Netlify deploy method that builds functions. A plain static drag-and-drop upload can deploy the HTML files but leave `/.netlify/functions/action` unavailable, which causes Netlify to return an HTML page instead of JSON.

Recommended Git deploy:

1. Put this project in a GitHub/GitLab/Bitbucket repo.
2. In Netlify, choose `Add new site` then `Import an existing project`.
3. Select the repo.
4. Leave the build command blank.
5. Set the publish directory to `public` if Netlify asks.
6. Netlify will read `netlify.toml`.
7. The functions directory must show as `functions`.
8. Deploy the site.
9. After deploy, open `https://YOUR-SITE.netlify.app/index.html`.

Recommended CLI deploy:

1. Install and log in to the Netlify CLI.
2. From this project folder, run `netlify deploy --prod`.
3. Use `public` as the publish directory if prompted.
4. Netlify will include the functions from `functions`.

Function routing check:

```text
https://YOUR-SITE.netlify.app/.netlify/functions/action?team=girls&type=standard
```

Expected JSON:

```json
{
  "success": true
}
```

## Testing Webhooks On Netlify

1. Open `https://YOUR-SITE.netlify.app/index.html` in one tab.
2. Open `https://YOUR-SITE.netlify.app/webhook-test.html` in another tab.
3. Click one of the webhook test buttons.
4. The overlay should react within about one second.

You can also paste a webhook URL directly into your browser address bar. Example:

```text
https://YOUR-SITE.netlify.app/.netlify/functions/action?team=girls&type=standard
```

The function should return JSON with `"ok": true`.

## Testing With The Controller

1. Open `index.html` in one browser tab or add it as your browser source.
2. Open `controller.html` in another browser tab.
3. Press the buttons on the controller to test Girls small push, Girls big push, Boys small push, Boys big push, comment pushes, and reset game.

The controller uses `BroadcastChannel` and `localStorage`, so it still works without Netlify for local testing.

## Testing From The Browser Console

Open `console-test.html`, then open your browser's DevTools Console.

Run each function manually:

```js
girlsSmallPush()
girlsBigPush()
girlsCommentPush()
boysSmallPush()
boysBigPush()
boysCommentPush()
resetRound()
resetAllScores()
```

The page shows the expected result for each command and updates the debug values live.

## TikTok LIVE Studio Setup

1. Deploy the project to Netlify.
2. Add `https://YOUR-SITE.netlify.app/index.html` as a browser source in TikTok LIVE Studio.
3. Set the browser source size to `1080 x 1920` for TikTok LIVE portrait mode.
4. Create TikFinity `Trigger WebHook` actions using the URLs above.
5. Keep `controller.html` private for testing/admin use.

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Console Function Test</title>
  <link rel="stylesheet" href="style.css">
</head>
<body class="controller-page console-test-page">
  <main class="controller-shell">
    <header class="controller-header">
      <h1>Browser Console Test</h1>
      <p>Open DevTools, use the Console tab, and type the function calls below one at a time.</p>
    </header>

    <section class="debug-panel" aria-label="Current test state">
      <h2>Current State</h2>
      <dl>
        <div>
          <dt>Girls hidden round progress</dt>
          <dd id="debugGirlsProgress">0.00 / 3.00</dd>
        </div>
        <div>
          <dt>Boys hidden round progress</dt>
          <dd id="debugBoysProgress">0.00 / 3.00</dd>
        </div>
        <div>
          <dt>Girls total wins</dt>
          <dd id="debugGirlsWins">0</dd>
        </div>
        <div>
          <dt>Boys total wins</dt>
          <dd id="debugBoysWins">0</dd>
        </div>
        <div>
          <dt>Current round status</dt>
          <dd id="debugStatus">Ready</dd>
        </div>
      </dl>
    </section>

    <section class="console-guide" aria-label="Console commands">
      <h2>Manual Console Calls</h2>
      <p>Start with this reset so your numbers match the expected results:</p>
      <pre><code>resetAllScores()</code></pre>

      <table>
        <thead>
          <tr>
            <th>Type in the browser console</th>
            <th>Expected result</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>girlsSmallPush()</code></td>
            <td>Girls hidden progress increases by about <code>0.07</code>. Status becomes <code>Girls pushed!</code>.</td>
          </tr>
          <tr>
            <td><code>girlsBigPush()</code></td>
            <td>Girls hidden progress increases by <code>0.67</code>. Status becomes <code>Girls pushed!</code>.</td>
          </tr>
          <tr>
            <td><code>girlsCommentPush()</code></td>
            <td>Girls hidden progress increases by <code>0.02</code>. Status becomes <code>Girls pushed!</code>.</td>
          </tr>
          <tr>
            <td><code>boysSmallPush()</code></td>
            <td>Boys hidden progress increases by about <code>0.07</code>. Status becomes <code>Boys pushed!</code>.</td>
          </tr>
          <tr>
            <td><code>boysBigPush()</code></td>
            <td>Boys hidden progress increases by <code>0.67</code>. Status becomes <code>Boys pushed!</code>.</td>
          </tr>
          <tr>
            <td><code>boysCommentPush()</code></td>
            <td>Boys hidden progress increases by <code>0.02</code>. Status becomes <code>Boys pushed!</code>.</td>
          </tr>
          <tr>
            <td><code>resetRound()</code></td>
            <td>Girls and Boys hidden progress return to <code>0.00 / 3.00</code>. Total wins stay unchanged.</td>
          </tr>
          <tr>
            <td><code>resetAllScores()</code></td>
            <td>Hidden progress and total wins all return to <code>0</code>.</td>
          </tr>
        </tbody>
      </table>

      <h2>Round Win Tests</h2>
      <p>After <code>resetAllScores()</code>, run either block below in the console.</p>
      <pre><code>for (let i = 0; i &lt; 45; i += 1) girlsSmallPush()</code></pre>
      <p>Expected result: Girls Wins becomes <code>1</code>. Hidden round progress resets automatically.</p>

      <pre><code>for (let i = 0; i &lt; 45; i += 1) boysSmallPush()</code></pre>
      <p>Expected result: Boys Wins becomes <code>1</code>. Hidden round progress resets automatically.</p>
    </section>
  </main>

  <script src="game.js"></script>
</body>
</html>

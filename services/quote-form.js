/* Quote form: checks a message before it is sent, then posts it to the form service.
   Set ACCESS_KEY to the Web3Forms access key. While it is empty, a request that passes the checks opens the visitor's email app instead. */
(function () {
  var ACCESS_KEY = 'f6abbc0a-fadd-4079-abfd-66e54c02b9c5';                                  // Web3Forms access key (not secret: it only lets this form email you)
  var ENDPOINT = 'https://api.web3forms.com/submit', TO = 'hello@estadosdedadecounty.com';
  var form = document.getElementById('quote-form'); if (!form) return;
  var err = document.getElementById('q-err'), done = document.getElementById('q-done'), count = document.getElementById('q-count');
  var started = Date.now();
  // Cursing and slurs: whole words, plus common letter swaps (@ for a, 1 for i, 0 for o, $ for s, * fillers).
  var BAD = ['fuck','fucking','fucker','motherfucker','shit','bullshit','bitch','bastard','asshole','dick','cock','pussy','cunt','whore','slut','fag','faggot','retard','nigger','nigga','twat','wanker','prick','douche','puta','puto','mierda','pendejo','pendeja','cabron','cabrón','coño','joder','maricon','maricón','chinga','chingada','verga','culero'];
  function norm(s) {
    return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[@4]/g, 'a').replace(/[1!|]/g, 'i').replace(/0/g, 'o').replace(/[$5]/g, 's').replace(/3/g, 'e').replace(/7/g, 't')
      .replace(/(\w)[*.\-_]+(?=\w)/g, '$1');
  }
  function hasCursing(s) {
    var words = norm(s).split(/[^a-zñ]+/);
    var bad = BAD.map(function (w) { return w.normalize('NFD').replace(/[̀-ͯ]/g, ''); });
    return words.some(function (w) { return w && bad.some(function (b) { return w === b || (b.length > 4 && w.indexOf(b) === 0); }); });
  }
  // A real question or quote: a question mark, or words about a project, files, price or timing (English or Spanish).
  var REAL = /\?|\b(quote|price|pricing|cost|budget|estimate|how much|need|looking for|want|would like|project|plan|plans|floor|drawing|drawings|as-?built|render|rendering|model|revit|cad|sketchup|layout|permit|house|home|apartment|office|room|kitchen|bath|remodel|addition|renovation|listing|property|sq ?ft|square|deadline|timeline|when|can you|could you|do you|necesito|cotizaci[oó]n|precio|cu[aá]nto|plano|planos|casa|proyecto|dise[nñ]o)\b/i;
  function check(d) {
    if (d.company_site) return 'spam';                                       // hidden field filled: a bot
    if (Date.now() - started < 4000) return 'Please take a moment to fill in the form.';
    if (!d.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) return 'Please add your name and a valid email.';
    if (!d.service) return 'Please choose what you need.';
    var all = [d.name, d.location, d.deadline, d.message].join(' ');
    if (hasCursing(all)) return 'Please remove the language that isn’t appropriate and try again.';
    var m = d.message.trim();
    if (m.length < 30) return 'Please tell me a bit more: at least 30 characters.';
    if ((m.match(/https?:\/\/|www\./gi) || []).length > 2) return 'Please include no more than two links.';
    if (/(.)\1{7,}/.test(m) || !/[aeiouáéíóú]/i.test(m)) return 'That message doesn’t look like a question or a project. Please describe what you need.';
    if (!REAL.test(m) && d.service.indexOf('S-') !== 0) return 'Please ask a question or describe the project you need a quote for.';
    if (!REAL.test(m)) return 'Please describe the project or ask a question, for example what you need drawn and by when.';
    return '';
  }
  function data() {
    var f = new FormData(form), d = {};
    ['name','email','service','location','deadline','message','company_site','subject'].forEach(function (k) { d[k] = (f.get(k) || '').toString(); });
    d.have = f.getAll('have').join(', ');
    return d;
  }
  var msg = form.elements.message;
  msg.addEventListener('input', function () { var n = msg.value.trim().length; count.textContent = n < 30 ? (30 - n) + ' more characters needed.' : n + ' / 3000'; });
  form.addEventListener('submit', function (e) {
    e.preventDefault(); err.hidden = true;
    var d = data(), why = check(d);
    if (why === 'spam') { form.querySelector('.q-sheet').hidden = true; done.hidden = false; return; }  // quietly drop bots
    if (why) { err.textContent = why; err.hidden = false; return; }
    var btn = form.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'Sending…';
    if (!ACCESS_KEY) {                                       // no form key yet: hand the checked request to the visitor's email app
      var text = 'Name: ' + d.name + '\nEmail: ' + d.email + '\nService: ' + d.service + '\nLocation: ' + d.location +
        '\nDeadline: ' + d.deadline + '\nWhat I have: ' + d.have + '\n\n' + d.message;
      location.href = 'mailto:' + TO + '?subject=' + encodeURIComponent('Quote request: ' + d.service) + '&body=' + encodeURIComponent(text);
      btn.disabled = false; btn.textContent = 'Send request';
      err.textContent = 'Your email app should open with the request filled in. Press Send there.'; err.hidden = false;
      return;
    }
    var body = { access_key: ACCESS_KEY, subject: 'Quote request: ' + d.service, from_name: 'ArchiWatts website', name: d.name, email: d.email,
      replyto: d.email, service: d.service, location: d.location, deadline: d.deadline, what_they_have: d.have, message: d.message, botcheck: '' };
    fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j.success) throw new Error(j.message || 'failed');
        form.querySelector('.q-sheet').hidden = true; done.hidden = false; })
      .catch(function () { btn.disabled = false; btn.textContent = 'Send request';
        err.textContent = 'Sending failed. Please try again, or order on Fiverr.'; err.hidden = false; });
  });
})();

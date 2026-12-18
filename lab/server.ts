import express from 'express';

const app = express();
app.use(express.json());

const PORT = Number(process.env.LAB_PORT || 4173);

interface SandboxBook {
  id: string;
  title: string;
  author: string;
}

const books: SandboxBook[] = [
  { id: 'b-1', title: 'Introduction to E2E Testing', author: 'Mark QA' },
];

const tasks = [
  { id: 't-1', title: 'Write tests for the registration form', status: 'In progress' },
  { id: 't-2', title: 'Check login in Chrome and Firefox', status: 'Done' },
];

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', app: 'Playwright Junior Prep — Sandbox App' });
});

app.get('/', (_req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Sandbox App | Playwright Junior Prep</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #0f172a; color: #f8fafc; max-width: 960px; margin: 40px auto; padding: 0 20px; line-height: 1.6; }
    h1 { color: #34d399; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; margin-top: 24px; }
    .card { background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 16px; }
    a { color: #38bdf8; font-weight: 600; text-decoration: none; }
    a:hover { text-decoration: underline; }
    code { background: #020617; padding: 2px 6px; border-radius: 4px; color: #a7f3d0; font-size: 0.85em; }
  </style>
</head>
<body>
  <main>
    <h1>Sandbox App (Playwright Junior Prep)</h1>
    <p>A local test environment with 9 dedicated pages and API endpoints for the Junior tasks.</p>
    <div class="grid">
      <div class="card"><h3>1. Junior Store (Day 2)</h3><a href="/shop-jr">/shop-jr</a><p>Resilient locators and a cart.</p></div>
      <div class="card"><h3>2. Registration (Day 3)</h3><a href="/register-form">/register-form</a><p>Inputs, a select and a checkbox.</p></div>
      <div class="card"><h3>3. User list (Day 3)</h3><a href="/users-list">/users-list</a><p>A search box and a table with rows.</p></div>
      <div class="card"><h3>4. Async report (Day 4)</h3><a href="/async-banner">/async-banner</a><p>Web-first assertions vs isVisible().</p></div>
      <div class="card"><h3>5. Task board (Day 6)</h3><a href="/tasks-board">/tasks-board</a><p>Mocking an empty list with page.route.</p></div>
      <div class="card"><h3>6. Book catalog (Day 7)</h3><a href="/books">/books</a> · <code>POST /api/books</code><p>REST API tests and UI verification.</p></div>
      <div class="card"><h3>7. Login &amp; Session (Day 8)</h3><a href="/jr-login">/jr-login</a> · <a href="/jr-dashboard">/jr-dashboard</a><p>Saving the session with storageState.</p></div>
      <div class="card"><h3>8. Contact Form (Day 9)</h3><a href="/contact-page">/contact-page</a><p>Refactoring to a Page Object Model.</p></div>
      <div class="card"><h3>9. Documentation Portal (Day 10)</h3><a href="/docs-portal">/docs-portal</a><p>Handling a new popup window with Promise.all.</p></div>
    </div>
  </main>
</body>
</html>`);
});

// 1. /shop-jr
app.get('/shop-jr', (_req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Computer Store — Sandbox</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 720px; margin: 40px auto; padding: 0 16px; background: #f8fafc; color: #0f172a; }
    header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #cbd5e1; padding-bottom: 12px; margin-bottom: 24px; }
    article { background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 16px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; }
    button { background: #059669; color: #ffffff; border: 0; border-radius: 6px; padding: 8px 14px; font-weight: 600; cursor: pointer; }
  </style>
</head>
<body>
  <header>
    <h1>Computer Store</h1>
    <div>Cart: <span data-testid="cart-count" id="cart-count">0</span></div>
  </header>
  <main>
    <article class="product-card">
      <div><h2>Wireless Mouse</h2><p>$49</p></div>
      <button type="button" data-product="mouse">Add to cart</button>
    </article>
    <article class="product-card">
      <div><h2>Mechanical Keyboard</h2><p>$99</p></div>
      <button type="button" data-product="keyboard">Add to cart</button>
    </article>
  </main>
  <script>
    let count = 0;
    document.querySelectorAll('button[data-product]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setTimeout(() => {
          count += 1;
          document.getElementById('cart-count').textContent = String(count);
        }, 120);
      });
    });
  </script>
</body>
</html>`);
});

// 2. /register-form
app.get('/register-form', (_req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><title>Candidate Registration — Sandbox</title></head>
<body style="font-family: system-ui, sans-serif; max-width: 520px; margin: 40px auto; padding: 0 16px;">
  <main>
    <h1>Candidate Registration</h1>
    <form id="register-form" style="display:flex; flex-direction:column; gap:12px;">
      <div>
        <label for="candidate-name">Full name</label><br/>
        <input id="candidate-name" type="text" required style="width:100%; padding:8px;" />
      </div>
      <div>
        <label for="candidate-email">Email</label><br/>
        <input id="candidate-email" type="email" required style="width:100%; padding:8px;" />
      </div>
      <div>
        <label for="candidate-level">Level</label><br/>
        <select id="candidate-level" style="width:100%; padding:8px;">
          <option value="Junior">Junior</option>
          <option value="Mid">Mid</option>
        </select>
      </div>
      <label style="display:flex; align-items:center; gap:8px;">
        <input id="accept-terms" type="checkbox" required />
        <span>I accept the terms</span>
      </label>
      <button type="submit" style="padding:10px; background:#059669; color:#fff; border:0; border-radius:6px; cursor:pointer;">Create account</button>
    </form>
    <div data-testid="form-success" id="form-success" hidden style="margin-top:16px; padding:12px; background:#d1fae5; color:#065f46; border-radius:8px;"></div>
  </main>
  <script>
    document.getElementById('register-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('candidate-name').value;
      const level = document.getElementById('candidate-level').value;
      const box = document.getElementById('form-success');
      box.hidden = false;
      box.textContent = 'Registration completed for: ' + name + ' (' + level + ')';
    });
  </script>
</body>
</html>`);
});

// 3. /users-list
app.get('/users-list', (_req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>User List — Sandbox</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 780px; margin: 40px auto; padding: 0 16px; }
    table { width: 100%; border-collapse: collapse; margin-top: 16px; }
    th, td { border: 1px solid #cbd5e1; padding: 10px; text-align: left; }
    th { background: #e2e8f0; }
  </style>
</head>
<body>
  <main>
    <h1>User List</h1>
    <input id="search-users" type="text" placeholder="Search by last name..." style="padding:8px; width:280px;" />
    <table>
      <thead><tr><th>Full name</th><th>Status</th><th>Action</th></tr></thead>
      <tbody id="users-tbody">
        <tr><td>Tom Wilson</td><td>Inactive</td><td><button type="button" data-user="Tom Wilson">Edit</button></td></tr>
        <tr><td>Kate Smith</td><td>Active</td><td><button type="button" data-user="Kate Smith">Edit</button></td></tr>
        <tr><td>Peter Green</td><td>Active</td><td><button type="button" data-user="Peter Green">Edit</button></td></tr>
      </tbody>
    </table>
    <p role="status" id="selection-status" style="margin-top:16px; font-weight:600;"></p>
  </main>
  <script>
    const searchInput = document.getElementById('search-users');
    const rows = Array.from(document.querySelectorAll('#users-tbody tr'));
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.toLowerCase();
      rows.forEach((tr) => {
        tr.hidden = !tr.textContent.toLowerCase().includes(q);
      });
    });
    document.querySelectorAll('button[data-user]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('selection-status').textContent = 'Selected: ' + btn.dataset.user;
      });
    });
  </script>
</body>
</html>`);
});

// 4. /async-banner
app.get('/async-banner', (_req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><title>Async Report — Sandbox</title></head>
<body style="font-family: system-ui, sans-serif; max-width: 600px; margin: 40px auto; padding: 0 16px;">
  <main>
    <h1>Report Generator</h1>
    <button type="button" id="load-report">Load report</button>
    <button type="button" id="download-pdf" disabled style="margin-left:8px;">Download PDF</button>
    <p data-testid="report-status" id="report-status" style="margin-top:16px;">Waiting to start</p>
  </main>
  <script>
    document.getElementById('load-report').addEventListener('click', () => {
      document.getElementById('report-status').textContent = 'Generating...';
      setTimeout(() => {
        document.getElementById('report-status').textContent = 'Report ready';
        document.getElementById('download-pdf').disabled = false;
      }, 260);
    });
  </script>
</body>
</html>`);
});

// 5. /tasks-board + /api/tasks
app.get('/api/tasks', (_req, res) => {
  res.json(tasks);
});

app.get('/tasks-board', (_req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><title>Task Board — Sandbox</title></head>
<body style="font-family: system-ui, sans-serif; max-width: 640px; margin: 40px auto; padding: 0 16px;">
  <main>
    <h1>Team Task Board</h1>
    <div id="tasks-root">Loading...</div>
  </main>
  <script>
    (async () => {
      const root = document.getElementById('tasks-root');
      const res = await fetch('/api/tasks');
      const list = await res.json();
      if (!Array.isArray(list) || list.length === 0) {
        root.innerHTML = '<p>No tasks to display</p>';
        return;
      }
      root.innerHTML = '<ul>' + list.map((t) => '<li>' + t.title + ' — ' + t.status + '</li>').join('') + '</ul>';
    })();
  </script>
</body>
</html>`);
});

// 6. /api/books + /books
app.get('/api/books', (_req, res) => {
  res.json(books);
});

app.post('/api/books', (req, res) => {
  const { title, author } = req.body || {};
  const newBook: SandboxBook = {
    id: `b-${books.length + 1}`,
    title: String(title || 'New book'),
    author: String(author || 'Anonymous'),
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

app.get('/books', (_req, res) => {
  const items = books.map((b) => `<li><strong>${b.title}</strong> — ${b.author}</li>`).join('');
  res.type('html').send(`<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><title>Book Catalog — Sandbox</title></head>
<body style="font-family: system-ui, sans-serif; max-width: 640px; margin: 40px auto; padding: 0 16px;">
  <main>
    <h1>QA Book Catalog</h1>
    <ul>${items}</ul>
  </main>
</body>
</html>`);
});

// 7. /jr-login + /api/jr-login + /jr-dashboard
app.post('/api/jr-login', (req, res) => {
  const { email, password } = req.body || {};
  if (email === 'tester@qa.pl' && password === 'Playwright123') {
    res.setHeader('Set-Cookie', 'jr_session=tester-ok; Path=/; SameSite=Lax');
    return res.json({ ok: true });
  }
  return res.status(401).json({ ok: false });
});

app.get('/jr-login', (_req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><title>Tester Login — Sandbox</title></head>
<body style="font-family: system-ui, sans-serif; max-width: 420px; margin: 60px auto; padding: 0 16px;">
  <main>
    <h1>Login</h1>
    <form id="jr-login-form" style="display:flex; flex-direction:column; gap:12px;">
      <div><label for="jr-email">Email</label><br/><input id="jr-email" type="email" required style="width:100%; padding:8px;" /></div>
      <div><label for="jr-password">Password</label><br/><input id="jr-password" type="password" required style="width:100%; padding:8px;" /></div>
      <button type="submit" style="padding:10px; background:#059669; color:#fff; border:0; border-radius:6px; cursor:pointer;">Log in</button>
    </form>
  </main>
  <script>
    document.getElementById('jr-login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('jr-email').value;
      const password = document.getElementById('jr-password').value;
      const res = await fetch('/api/jr-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (res.ok) {
        localStorage.setItem('qaUser', email);
        window.location.href = '/jr-dashboard';
      }
    });
  </script>
</body>
</html>`);
});

app.get('/jr-dashboard', (req, res) => {
  const hasCookie = (req.headers.cookie || '').includes('jr_session=tester-ok');
  if (!hasCookie) {
    return res.status(401).type('html').send(`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8" /><title>Login required</title></head>
<body><main><h1>Access denied</h1><p>Log in at /jr-login.</p></main></body></html>`);
  }
  return res.type('html').send(`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8" /><title>Tester Dashboard</title></head>
<body style="font-family: system-ui, sans-serif; max-width: 600px; margin: 60px auto; padding: 0 16px;">
  <main><h1>Welcome to the tester dashboard</h1><p>Your session is active.</p></main>
</body></html>`);
});

// 8. /contact-page
app.get('/contact-page', (_req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><title>Contact — Sandbox</title></head>
<body style="font-family: system-ui, sans-serif; max-width: 520px; margin: 40px auto; padding: 0 16px;">
  <main>
    <h1>Contact Form</h1>
    <form id="contact-form" style="display:flex; flex-direction:column; gap:12px;">
      <div><label for="contact-name">Your name</label><br/><input id="contact-name" type="text" required style="width:100%; padding:8px;" /></div>
      <div><label for="contact-msg">Message</label><br/><textarea id="contact-msg" rows="4" required style="width:100%; padding:8px;"></textarea></div>
      <button type="submit" style="padding:10px; background:#0284c7; color:#fff; border:0; border-radius:6px; cursor:pointer;">Send message</button>
    </form>
    <div id="contact-alert" role="alert" hidden style="margin-top:16px; padding:12px; background:#d1fae5; color:#065f46; border-radius:8px;"></div>
  </main>
  <script>
    document.getElementById('contact-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value;
      const alertBox = document.getElementById('contact-alert');
      alertBox.hidden = false;
      alertBox.textContent = 'Message sent by: ' + name;
    });
  </script>
</body>
</html>`);
});

// 9. /docs-portal + /terms-popup
app.get('/docs-portal', (_req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><title>Documentation Portal — Sandbox</title></head>
<body style="font-family: system-ui, sans-serif; max-width: 600px; margin: 40px auto; padding: 0 16px;">
  <main>
    <h1>Documentation Portal</h1>
    <button type="button" id="open-terms" style="padding:10px 16px; background:#059669; color:#fff; border:0; border-radius:6px; cursor:pointer;">Open terms</button>
  </main>
  <script>
    document.getElementById('open-terms').addEventListener('click', () => {
      window.open('/terms-popup', '_blank', 'width=500,height=400');
    });
  </script>
</body>
</html>`);
});

app.get('/terms-popup', (_req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><title>Course Terms</title></head>
<body style="font-family: system-ui, sans-serif; padding: 24px;">
  <main>
    <h1>Course Terms</h1>
    <p>Rules for using the local Playwright test sandbox.</p>
  </main>
</body>
</html>`);
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Sandbox App (Playwright Junior Prep) is running at http://127.0.0.1:${PORT}`);
});

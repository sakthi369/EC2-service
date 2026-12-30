# SSH Clients Visual

**Built by Sakthi S · #BuildWithSakthi · github.com/sakthi369**

A premium, interactive, beginner-friendly website that visually explains how four SSH clients — **Windows CMD, Git Bash, MobaXterm and PuTTY** — connect to an **AWS EC2** instance.

## Project introduction
Sakthi, an AWS Cloud Developer, manages an EC2 Linux server from home. A rented-shop analogy makes SSH easy: home = local computer, rented shop = EC2, secure entrance = SSH, staff entrance = port 22, shop key = private key (.pem), shop manager = `ec2-user`, shop address = Public IPv4, security guard = Security Group, key conversion = PEM to PPK.

## Objectives
- Understand EC2, key pairs, Security Groups and port 22 visually.
- Connect with four different SSH clients confidently.
- Diagnose the five most common SSH errors.

## Features
8 guided steps · animated inline SVG (`viewBox="0 0 1100 620"`, `animateMotion` + `mpath`) · autoplay (5s/step) with play/pause/reset/prev/next · interactive legend · SVG tooltips · copy-command buttons with “Copied!” · connection simulator for all four clients · keyboard shortcuts · light/dark theme saved in LocalStorage · knowledge-check quizzes with instant feedback · responsive + accessible (ARIA, focus states, `prefers-reduced-motion`).

## Technologies
HTML5, CSS3, Vanilla JavaScript, Inline SVG, LocalStorage. No frameworks, backend or database. GitHub Pages compatible.

## Screenshots
Add your screenshots here after deployment, e.g. `![Home](docs/home.png)` and `![PuTTY step](docs/putty.png)`.

## AWS SSH explanation
SSH (Secure Shell) creates an encrypted connection to a Linux server. The Security Group first filters by source IP on TCP port 22. Then EC2 verifies your private key against the public key stored on the instance — the private key itself is never sent. On Amazon Linux you log in as `ec2-user`.

## The eight learning steps
1. **EC2 & Key Pair** — launch Amazon Linux, download `key.pem`, note Public IPv4.
2. **Windows CMD** — `cd Downloads`, SSH command, first-time fingerprint `yes`.
3. **Git Bash** — same command, `chmod 400` key permissions.
4. **MobaXterm** — Session → SSH → host, `ec2-user`, Use private key, `.pem`.
5. **PuTTY** — PuTTYgen converts PEM → PPK; PuTTY Auth selects `.ppk`, port 22.
6. **Security Group** — inbound SSH/TCP/22/My IP; allowed vs blocked scenarios.
7. **Common Errors** — five troubleshooting cards.
8. **Complete Workflow** — Home → Client → Internet → Security Group → Port 22 → EC2 → Amazon Linux.

## SSH commands
```bash
cd Downloads
chmod 400 key.pem
ssh -i "key.pem" ec2-user@PUBLIC-IP
```

## Animation legend
🔑 Key = authentication · ✉️ Envelope = SSH request · ✅ Check = success · ❌ Cross = blocked · 🔒 Lock = security filtering · 🔍 Glass = troubleshooting. Click a legend item to highlight it.

## Common errors and fixes
| Error | Reason | Fix |
|---|---|---|
| Permission denied (publickey) | Wrong key/username | Exact `.pem` for this instance + `ec2-user` |
| Connection timed out | Security Group/IP blocked | Inbound SSH TCP 22 from My IP; instance running |
| Unprotected private key file | Key permissions too open | `chmod 400 key.pem` |
| Wrong username | Not the OS default user | Amazon Linux: `ec2-user` |
| Wrong private key | Key from another pair | Use launch key pair; lost `.pem` cannot be re-downloaded |

## Local installation & run
```bash
git clone https://github.com/YOUR-USERNAME/ssh-clients-visual.git
cd ssh-clients-visual
```
Open `index.html` in a browser, or serve it:
```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## GitHub Pages deployment
1. Create a GitHub repository named `ssh-clients-visual` and upload all project files.
2. Navigate to Settings → Pages → Deploy from a branch → `main` → `/(root)`.
3. Save and open the generated GitHub Pages URL.

## Project structure
```
ssh-clients-visual/
├── index.html
├── css/style.css
├── js/app.js
├── .nojekyll
├── LICENSE
└── README.md
```

## Customization
Colors live in CSS variables at the top of `css/style.css`. Lesson text, commands and quizzes live in the `steps` array in `js/app.js`. Replace `PUBLIC-IP` in examples with a real address only in your own terminal — never publish a private key.

## License
MIT — see [LICENSE](LICENSE). #BuildWithSakthi

# Security notes

## Read this before making the repository public

The git history contains `.env`, `backend/.env`, and `frontend/.env` from earlier commits. Those files included a MongoDB URI, a Cloudinary API key and secret, a JWT secret, an admin password, and a Razorpay key ID.

The repository is private today, so this is not a public leak. The current `backend/.env` still uses the same JWT secret, Cloudinary API key, and Cloudinary API secret that appear in history. Do not make the repository public until the credentials are rotated and the history is cleaned.

## 1. Rotate the credentials

Rotate each value in the provider dashboard, then update the deployment environment (Render) and your local `backend/.env`:

- JWT secret: generate a new random value.
- Cloudinary API key and secret: rotate or create a new key pair.
- Razorpay key ID, key secret, and webhook secret: rotate them.
- MongoDB database user password: rotate it and update `MONGO_URI`.
- Admin password: change it and update `ADMIN_PASSWORD`.
- Demo shopper password: change it and update `DEMO_PASSWORD`.
- Any Gmail app password used by `EMAIL_PASS`: revoke it and create a new one.

A quick JWT secret generator:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

## 2. Purge the environment files from history

Install `git-filter-repo`, then run this from the repository root:

```bash
git filter-repo --path .env --path backend/.env --path frontend/.env --path env.txt --invert-paths
```

If the repository has already been pushed, force-push the cleaned history:

```bash
git push origin --force --all
git push origin --force --tags
```

The BFG Repo-Cleaner is an alternative:

```bash
bfg --delete-files .env
bfg --delete-files env.txt
git reflog expire --expire=now --all
git gc --prune=now --aggressive
git push origin --force --all
```

## 3. Verify the cleanup

```bash
git log --all --oneline -- .env backend/.env frontend/.env env.txt
git ls-files | grep -E '(^|/)\.env$'
```

Both commands should return nothing. The `.gitignore` now contains:

```gitignore
.env
.env.*
!.env.example
```

Confirm that `backend/.env`, `frontend/.env`, and `admin/.env` are ignored and that only `.env.example` files are tracked.

## 4. After the repository is public

- Enable GitHub secret scanning and push protection.
- Enable Dependabot alerts.
- Keep `.env` out of every future commit.
- Treat the demo credentials as public. They are intentionally shared and should never be reused for a real service.
- Keep the test suite on `mongodb-memory-server`; it must never point at the Atlas database.

## Reporting a problem

If a credential was exposed publicly, rotate it immediately. Removing the commit is not enough; assume the value is compromised.

# Security policy

## Supported versions

| Version | Supported |
| --- | --- |
| 1.1.x | ✅ |
| Below 1.1 | ❌ |

## Reporting a vulnerability

Please don't open a public issue for security problems.

Report privately through GitHub instead: go to the **Security** tab of this repo and choose **Report a vulnerability**. Include what you found, the steps to reproduce it and the version you tested.

You'll get a reply within 7 days. If the report is confirmed, a fix will be released as soon as practical and you'll be credited, unless you'd rather not be.

## Scope

Terminal Time is an offline desktop app. The page runs with `contextIsolation` on and Node integration off, it loads no remote content, and the only action it can ask the app to take is quitting. Reports about the Electron shell, the installers or anything that breaks those boundaries are the most useful.

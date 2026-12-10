# Security maintenance

Dependencies and lockfiles were refreshed on 2026-12-10. Installed dependency folders and IDE caches are excluded from Git. Dependabot security updates are enabled.

The dependency audit reported 7 vulnerable packages after this pass. Remaining findings affect: express-handlebars, glob, nodemon, semver, sequelize, simple-update-notifier, uuid. These require migration of unsupported dependencies or a framework upgrade; this application must not be deployed publicly without resolving them and reviewing authentication and authorization.

Configure DATABASE_URL in the server environment. A hardcoded local database password was removed; rotate it if it was reused anywhere. Database integration was not tested.

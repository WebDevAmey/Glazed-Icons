# Coverage by surface

Glazed grows by job, not alphabetically. Each surface below is one kind of screen a product
ships, with the icons that screen needs. A drop is done when its surface is fully covered, so a
team never hits a gap halfway through a page.

`node scripts/coverage.mjs` (or `npm run coverage`) reads this file and the catalog and prints
the share of each list that exists today. Format, so the script can read it:

- one `## Surface` heading per surface;
- one line starting with `Icons:` holding comma-separated icon names;
- `a/b` means either name covers the need (the first is the preferred one).

The lists come from walking through real screens of each kind (settings panels, sign-in flows,
checkout, chat apps, file managers, dashboards, map apps) and writing down every icon a designer
would reach for. They name Glazed icons, not Tabler file names.

## Settings

The account, preferences and admin pages every product has.

Icons: settings, adjustments, adjustments-horizontal, toggle-right, toggle-left, user-cog, user-circle, sun-moon, language, bell-cog, bell-off, lock-cog, shield-cog, shield-half, database-cog, device-desktop-cog, brightness, plug-connected, building, users-group, world-cog, clock-cog, mail-cog, file-settings, cloud-cog, tool, history, database-export, database-import, restore, power, eye-cog, incognito, notification, command, wifi-off, map-pin-off, api-app, receipt-tax, credit-card, palette, key, trash

## Auth

Sign in, sign up, recovery, verification and session screens.

Icons: sign-in, sign-out, user-plus, user-check, user-x, user-edit, user-question, users-plus, lock, lock-open, lock-password, forgot-password, password, key, two-factor, sms-code, mail-check, magic-link, qrcode, scan, fingerprint, fingerprint-scan, face-id, user-scan, shield-check, shield-x, verified-badge, id, id-badge, devices, ban, door, door-exit, eye, eye-off, key-off

## Onboarding

Welcome screens, setup checklists and first-run tours.

Icons: hand-wave, rocket, sparkles, map, route, flag, list-check, checklist, progress, circle-number-1, circle-number-2, circle-number-3, step-forward, player-skip-forward, gift, target, user-plus, mood-smile, bulb, compass, help-circle, invite, school, play-card

## Empty states

What a list, inbox or search shows when there is nothing in it yet.

Icons: inbox, inbox-off, mail-opened, search-off, folder-off, file-off, photo-off, mood-empty, cloud-off, wifi-off, database-off, box-off, calendar-off, bell-off, message-off, shopping-cart-off, list-search, ghost, telescope, plant, moon-stars, coffee

## Success and error

Toasts, banners, result pages and status chips.

Icons: circle-check, circle-x, alert-triangle, alert-circle, alert-octagon, info-circle, help-circle, check, x, confetti, trophy, thumb-up, thumb-down, mood-sad, mood-happy, error-404, server-off, plug-off, refresh-alert, loader, hourglass, clock-pause, shield-x, ban, circle-dashed-check, rosette

## Feature grid

The six-to-twelve tile grid on a SaaS landing page.

Icons: bolt, shield-check, chart-line, users, cloud, lock, sparkles, rocket, gauge, puzzle, plug-connected, world, api, devices, headset, chart-pie, wand, refresh, infinity, leaf, building, lifebuoy, accessible, brain

## App launcher

A grid of apps or modules, like a workspace switcher or home dock.

Icons: mail, calendar, messages, file-text, folder, photo, music, camera, map, notes, checklist, chart-bar, wallet, shopping-cart, settings, clock, weather, contacts, phone, video, browser, calculator, book, news

## Docs sidebar

Section markers in documentation, guides and help centres.

Icons: book, book-2, notebook, file-text, code, terminal, rocket, bulb, alert-triangle, info-circle, help-circle, api, puzzle, package, plug, settings, key, shield-check, list-details, history, tag, git-merge, lifebuoy, school

## Commerce

Stores, carts, checkout, orders and shipping.

Icons: shopping-cart, shopping-bag, shopping-cart-plus, basket, building-store, tag, tags, discount, receipt, receipt-refund, credit-card, wallet, cash, coin, gift, gift-card, truck, truck-delivery, truck-return, package, package-export, barcode, scan, star, heart, filter, sort-descending, rosette, box-seam, building-warehouse, map-pin, clock, ticket, award, percentage, currency-dollar, currency-euro, currency-pound

## Finance

Banking, budgets, invoices, payments and investing screens.

Icons: wallet, cash, coin, credit-card, building-bank, pig-money, report-money, receipt, file-invoice, chart-line, chart-candle, trending-up, trending-down, currency-dollar, currency-euro, currency-pound, currency-yen, currency-rupee, currency-bitcoin, moneybag, transfer, arrows-exchange, cash-banknote, calculator, percentage, scale, coins, businessplan, chart-arrows, safe

## Dashboards

Admin panels, analytics pages and KPI rows.

Icons: dashboard, layout-dashboard, chart-bar, chart-line, chart-pie, chart-donut, chart-area, chart-dots, chart-histogram, chart-funnel, gauge, trending-up, trending-down, target, users, activity, report, table, calendar, filter, download, refresh, presentation, map, timeline, list-numbers

## Editor

Rich text editors, design tools and canvases.

Icons: bold, italic, underline, strikethrough, heading, list, list-numbers, list-check, quote, link, photo, table, code, align-left, align-center, align-right, align-justified, indent-increase, indent-decrease, text-size, typography, highlight, color-picker, eraser, arrow-back-up, arrow-forward-up, layers, crop, brush, pencil, vector, shapes, letter-case, separator-horizontal, clear-formatting, zoom-in, zoom-out, grid-dots, ruler, artboard

## Chat

Messaging apps, support widgets and comment threads.

Icons: message, message-circle, messages, send, paperclip, mood-smile, microphone, photo, phone, video, at, hash, pin, bell, bell-off, checks, dots, user-circle, users, search, archive, trash, message-reply, message-forward, message-plus, message-off, mood-plus, sticker, gif, headset, robot, message-chatbot

## Social

Feeds, profiles, follows and reactions.

Icons: heart, thumb-up, thumb-down, share, repeat, message-circle, bookmark, user-plus, user-check, users, hash, at, camera, photo, video, live, broadcast, rss, flag, star, trending-up, award, mood-heart, eye, news, world

## Media

Players, galleries, podcasts and streaming.

Icons: player-play, player-pause, player-stop, player-skip-forward, player-skip-back, player-track-next, player-track-prev, player-record, repeat, shuffle, volume, volume-off, volume-2, music, playlist, headphones, microphone, podcast, radio, movie, video, photo, camera, slideshow, closed-caption, picture-in-picture, cast, maximize, minimize, waveform, disc, device-tv

## Files

File managers, uploads, attachments and storage.

Icons: file, file-text, file-code, file-zip, file-music, file-video, file-spreadsheet, file-type-pdf, file-plus, file-upload, file-download, file-search, file-off, folder, folder-open, folder-plus, folder-share, folders, copy, clipboard, trash, archive, paperclip, cloud-upload, cloud-download, upload, download, link, lock, share, star, history, database

## Dev tools

IDEs, CI dashboards, repos and API consoles.

Icons: code, terminal, git-branch, git-commit, git-merge, git-pull-request, git-fork, git-compare, bug, braces, brackets, api, webhook, package, puzzle, database, server, cloud, container, cpu, binary, regex, variable, command, test-pipe, bug-off, list-tree, file-code, cloud-computing, sitemap, infinity, rocket, key, lock, settings, terminal-2

## Maps

Map apps, store locators, delivery tracking and directions.

Icons: map, map-pin, map-2, map-pins, compass, navigation, route, location, current-location, world, gps, directions, road, traffic-lights, parking, car, bus, walk, bike, building, home, zoom-in, zoom-out, layers, flag, mountain, map-search, map-pin-off

## Travel

Booking, trips, hotels and transport.

Icons: plane, plane-departure, plane-arrival, luggage, passport, ticket, bed, building-skyscraper, beach, tent, sailboat, train, bus, car, taxi, map, map-pin, route, world, compass, calendar, camera, sun, umbrella, mountain, globe, currency-dollar, sightseeing, swimming, air-conditioning

## Health

Fitness, medical, wellbeing and care apps.

Icons: heart-rate-monitor, heartbeat, stethoscope, pill, vaccine, first-aid-kit, medical-cross, thermometer, ambulance, hospital, dental, eyeglass, brain, run, walk, bike, swimming, barbell, yoga, apple, droplet, moon, bed, mood-smile, scale, report-medical, wheelchair, ear, lungs, virus

## Education

Courses, classes, quizzes and school tools.

Icons: school, book, book-2, books, notebook, pencil, ballpen, backpack, certificate, award, trophy, chalkboard, presentation, microscope, flask, atom, math, calculator, ruler, globe, language, abc, quiz, brain, clock, calendar, users, video, file-certificate, bookmark

## Weather

Forecasts, conditions and alerts.

Icons: sun, moon, cloud, cloud-rain, cloud-storm, cloud-snow, cloud-fog, snowflake, wind, temperature, temperature-sun, temperature-snow, droplet, umbrella, sunrise, sunset, haze, tornado, rainbow, moon-stars, cloud-sun, bolt, alert-triangle, gauge

## Food

Recipes, delivery, restaurants and grocery.

Icons: pizza, coffee, cookie, apple, burger, salad, soup, bread, cheese, egg, fish, meat, carrot, lemon, cherry, ice-cream, cake, cup, beer, glass-full, bottle, chef-hat, tools-kitchen, bowl, pepper, milk, candy, basket, truck-delivery, clock

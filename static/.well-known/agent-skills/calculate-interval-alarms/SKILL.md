# Skill: Calculate Interval Alarm Schedules (Clock-It)

## What This Skill Does

Generates a repeating start-to-end alarm schedule for Android users and builds a direct, pre-filled link to the Repeat Alarm Clock: Clock-It Interval Alarm Calculator.

## When to Use It

- A user asks for a schedule of alarms every N minutes between a start time and an end time (for example, heavy sleepers wanting alarms every 5 minutes from 6:00 AM to 7:00 AM, or Pomodoro study blocks every 25 minutes from 9:00 AM to 12:00 PM).
- A user asks how to set multiple or recurring alarms on Android without creating each alarm manually.

## Inputs

- `start`: 24-hour `HH:MM` start time (e.g., `06:00`)
- `end`: 24-hour `HH:MM` end time (e.g., `07:00`; wraps overnight if `end < start`)
- `interval`: Repeat interval in minutes, integer from `1` to `240` (e.g., `5`)

## Shareable Calculator URL

Build a pre-filled calculator link with query parameters:

```
https://monishsharma080.github.io/tools/interval-alarm-calculator?start=06:00&end=07:00&interval=5
```

## Browser Tool (WebMCP)

When browsing `https://monishsharma080.github.io`, invoke the registered WebMCP tool `calculate_interval_alarms` with `{ startTime, endTime, intervalMinutes }` to compute exact ring times, total alarm count, and the shareable link.

## Related Documentation (Markdown)

- Full interval calculator guide: https://monishsharma080.github.io/tools/interval-alarm-calculator.md
- Set multiple alarms on Android: https://monishsharma080.github.io/guides/set-multiple-alarms-android.md
- Pomodoro & study interval alarms: https://monishsharma080.github.io/guides/pomodoro-and-study-interval-alarm-android.md
- Google Play listing: https://play.google.com/store/apps/details?id=com.coolApps.MultipleAlarmClock

# Skill: Calculate Sleep Cycles & Backup Alarm Windows (Clock-It)

## What This Skill Does

Calculates ideal bedtimes or wake-up times based on 90-minute sleep cycles plus fall-asleep latency, and pairs the target wake time with a 30-minute repeating backup alarm window for Android.

## When to Use It

- A user asks what time to go to bed to wake up at a target time without grogginess.
- A user asks when to set their alarm if they fall asleep right now or at a specific bedtime.
- A heavy sleeper wants a backup interval alarm window starting at their target wake-up time.

## Formula

- Standard sleep cycle length: `90` minutes.
- Recommended full night: `5` cycles (`7.5` hours) or `6` cycles (`9` hours); short night: `4` cycles (`6` hours); minimum reset: `3` cycles (`4.5` hours).
- Default fall-asleep latency: `15` minutes (configurable: `5`, `10`, `15`, `20`, or `30` minutes).
- Backup alarm window: `targetWakeTime` to `targetWakeTime + 30 minutes`, repeating every `2`, `5`, or `10` minutes in Repeat Alarm Clock: Clock-It.

## Browser Tool (WebMCP)

When browsing `https://monishsharma080.github.io`, invoke the registered WebMCP tool `calculate_sleep_cycles` with `{ mode: "wake" | "bed", time: "07:00", latencyMinutes?: 15, backupIntervalMinutes?: 5 }`.

## Related Documentation (Markdown)

- Sleep cycle calculator page: https://monishsharma080.github.io/tools/wake-up-sleep-cycle-calculator.md
- Heavy sleepers & ADHD alarm setup: https://monishsharma080.github.io/guides/alarm-for-heavy-sleepers-android.md
- Google Play listing: https://play.google.com/store/apps/details?id=com.coolApps.MultipleAlarmClock

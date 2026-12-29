# عينة استايل «أشعة نيون»
التشغيل:
1. `npm i && cp -r ../../../.claude/skills/eh-elhekaya-animation/engine/fonts .`
2. صور ثابتة: `node render.js 0.9 3.2 7` — فيديو: `node render.js video` (بيطلّع silent.mp4)
3. الصوت: `ffmpeg -i silent.mp4 -i heartbeat.wav -c:v copy -c:a aac neon-xray.mp4`

## حقوق المجسم (لازم تتكتب مع الفيديو)
Anatomy: BodyParts3D © The Database Center for Life Science (CC BY 4.0). Modified by open-anatomy-3d (https://github.com/MervinR07/open-anatomy-3d), CC BY 4.0.

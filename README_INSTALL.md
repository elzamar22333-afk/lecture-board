# تثبيت عادي (EXE + APK) — Pure Lecture Board v6

هذه الحزمة مجهزة لبناء ملفات التثبيت الجاهزة تلقائيًا عبر **GitHub Actions** دون الحاجة لتثبيت أدوات بناء على جهازك:

1. أنشئ مستودعًا جديدًا على GitHub وارفع محتويات هذا المجلد إليه.
2. افتح تبويب **Actions** في المستودع.
3. شغّل Workflow باسم **Build Installers (Windows EXE & Android APK)**.
4. بعد انتهاء البناء، حمّل المخرجات (Artifacts):
   - `Pure-Lecture-Board-Windows-Setup` ← ملف تثبيت ويندوز (`.exe`).
   - `Pure-Lecture-Board-Android-APK` ← ملف تثبيت أندرويد (`.apk`).
5. ثبّت ملف الـ `.exe` على اللابتوب وملف الـ `.apk` على الهاتف بالطريقة العادية.

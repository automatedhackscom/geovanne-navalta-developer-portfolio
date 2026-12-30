export type Software = {
  id: string
  title: string
  version: string
  platform: string
  description: string
  stack: string[]
  validation: string
  limitations: string
  repository?: string
}

export const software: Software[] = [
  {id:'screen-capture',title:'Geo Instant Screen Capture',version:'1.5.4',platform:'Windows desktop',description:'Native recording utility with region selection, annotation, adaptive frame scheduling and local capture controls.',stack:['C++20','Win32','FFmpeg'],validation:'Seven portable core test programs passed.',limitations:'Windows UI, live GPU and face-engine behavior require device testing.',repository:'https://github.com/automatedhackscom/geovanne-navalta-screen-capture'},
  {id:'gesture',title:'Geo Hand Gesture Mouse Controller',version:'1.2.5',platform:'Windows desktop',description:'Camera-based gesture input with cursor mapping, gesture state and filtering; starts disarmed.',stack:['C++20','OpenCV','ONNX Runtime'],validation:'52 core assertions passed.',limitations:'Live camera, ONNX inference and Windows input integration require device testing.',repository:'https://github.com/automatedhackscom/geovanne-navalta-hand-gesture-mouse-controller'},
  {id:'media',title:'Geo Media Converter',version:'2.0.4',platform:'Windows desktop',description:'Local media conversion engine with codec selection, format conversion and hardware-encoding fallback.',stack:['C++20','Qt 6','FFmpeg'],validation:'35 engine and media fixture tests passed.',limitations:'Native Windows GUI and real GPU encoding were not tested in this review.',repository:'https://github.com/automatedhackscom/geovanne-navalta-media-converter'},
  {id:'scanner',title:'Geovanne Navalta Advanced Website Scanner',version:'1.1.0',platform:'Windows desktop',description:'Authorized website inventory, technical SEO and HTTP analysis with structured reports.',stack:['C++23','Win32','libcurl','SQLite'],validation:'Core, layout, branding and localhost integration checks passed.',limitations:'SQLite history checks were blocked by missing development headers; no external scans performed.',repository:'https://github.com/automatedhackscom/geovanne-navalta-advanced-website-scanner'},
  {id:'countdown',title:'Geo Countdown Pro',version:'2.1.0',platform:'Android',description:'Offline countdown sessions, floating timer controls, explicit capture permissions and local session history.',stack:['Java','Android SDK','SQLite'],validation:'Source verification and standalone timer logic tests passed.',limitations:'APK build and physical device runtime remain unverified.',repository:'https://github.com/automatedhackscom/geovanne-navalta-android-app-portfolio/tree/main/apps/countdown-pro'},
  {id:'drive-audit',title:'Google Drive Storage Audit',version:'Source revision',platform:'Google Workspace',description:'Batch-based storage reporting utility with persisted progress and continuation triggers.',stack:['Apps Script','JavaScript','Google Drive'],validation:'Syntax check and nine offline helper assertions passed.',limitations:'No live Drive access, triggers or user data were tested.',repository:'https://github.com/automatedhackscom/geovanne-navalta-google-drive-storage-audit'},
  {id:'portfolio',title:'Professional Developer Portfolio',version:'1.3.0',platform:'Web application',description:'Responsive, filterable technical portfolio with project case studies, theme persistence and static deployment.',stack:['React','TypeScript','Vite','Tailwind CSS'],validation:'Automated data tests and production build.',limitations:'Project case studies are self-documented; software validation scope varies.',repository:'https://github.com/automatedhackscom/geovanne-navalta-developer-portfolio'},
]

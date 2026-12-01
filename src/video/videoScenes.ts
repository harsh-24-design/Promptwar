export interface VideoSceneMeta {
  id: string;
  number: number;
  title: string;
  startFrame: number;
  durationFrames: number;
  audioSrc: string;
  voiceoverHinglish: string;
}

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const VIDEO_TOTAL_FRAMES = 3195; // 106.5 seconds @ 30fps
export const VOICEOVER_LEAD_FRAMES = 8;

export const VIDEO_SCENES: VideoSceneMeta[] = [
  {
    id: 'scene-1',
    number: 1,
    title: 'Problem Hook: Repeat Shikayatein',
    startFrame: 0,
    durationFrames: 435,
    audioSrc: '/audio/scene-1.mp3',
    voiceoverHinglish:
      'MP CM Helpline 181 par har hafte bijli, paani aur sadak ki wahi shikayatein baar-baar aati hain — kyunki abhi sirf ticket forward hota hai, असली जड़ (root cause) theek nahi hoti.',
  },
  {
    id: 'scene-2',
    number: 2,
    title: 'KPIs & 3 Live Analytics Charts',
    startFrame: 435,
    durationFrames: 510,
    audioSrc: '/audio/scene-2.mp3',
    voiceoverHinglish:
      'Isliye humne banaya ek Software-Only AI Layer — jo 721+ calls scan karke Department Repeat Volume, Asli Jad Breakdown, aur har mahine ₹19.1 Lakh ki cost saving dikhata hai.',
  },
  {
    id: 'scene-3',
    number: 3,
    title: 'MP Geo-Cluster Map & Step A Pattern',
    startFrame: 945,
    durationFrames: 435,
    audioSrc: '/audio/scene-3.mp3',
    voiceoverHinglish:
      'Step A hai Pattern Detection! Hamara interactive MP Geo-Cluster Map pulsing hotspots pakadta hai — jaise Kolar Road mein ek hi hafte mein 54 transformer-tripping calls ka cluster.',
  },
  {
    id: 'scene-4',
    number: 4,
    title: 'Step B Asli Jad & Step C Checklist',
    startFrame: 1380,
    durationFrames: 525,
    audioSrc: '/audio/scene-4.mp3',
    voiceoverHinglish:
      'Step B mein AI 94% confidence ke saath asli jad batata hai — purani 11kV cable aur 118% overload. Aur Step C officer ko Preventive Checklist aur +Add Task feature deta hai.',
  },
  {
    id: 'scene-5',
    number: 5,
    title: 'Work-Order & WhatsApp/SMS Alert',
    startFrame: 1905,
    durationFrames: 405,
    audioSrc: '/audio/scene-5.mp3',
    voiceoverHinglish:
      'Ek click mein Nodal Officer ke liye SLA deadline aur ready-made Hinglish WhatsApp ya SMS alert dispatch hota hai — jisse repeat complaints tezi se kam hoti hain.',
  },
  {
    id: 'scene-6',
    number: 6,
    title: 'Live 181 Simulator, Batch & CSV Export',
    startFrame: 2310,
    durationFrames: 510,
    audioSrc: '/audio/scene-6.mp3',
    voiceoverHinglish:
      'Live 181 AI Simulator mein aap koi bhi Hinglish call, 8-call batch, ya CSV upload live test kar sakte hain — aur Collectors ke liye ek click mein Export CSV report download kar sakte hain.',
  },
  {
    id: 'scene-7',
    number: 7,
    title: '4-Stage Architecture & Impact',
    startFrame: 2820,
    durationFrames: 375,
    audioSrc: '/audio/scene-7.mp3',
    voiceoverHinglish:
      '181 Data se AI Analytics aur Officer Dashboard tak — ab sirf ticket forwarding nahi, jad se samasya khatam. Repeat Complaints BAND!',
  },
];

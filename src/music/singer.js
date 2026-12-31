// 다른 갈래(Worker)에서 노래와 효과음을 만들어 보낸다. 장면이 바빠도 노래가 끊기지 않는다
// 숫자를 받으면 노래를 그만큼, 이름을 받으면 그 효과음을 만든다
import { player, brew } from './song.js';
const p = player();
onmessage = ({ data }) => { let d; if (typeof data === 'number') d = p.take(data); else { const b = brew(data); while (!(d = b.step())); } postMessage({ name: typeof data === 'string' ? data : '', d }, d.map(a => a.buffer)); };

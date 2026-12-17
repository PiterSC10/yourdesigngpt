import {createDecipheriv} from "node:crypto";
import c0 from "./mandala0.js";
import c1 from "./mandala1.js";
import c2 from "./mandala2.js";
import c3 from "./mandala3.js";
import c4 from "./mandala4.js";
import c5 from "./mandala5.js";
import c6 from "./mandala6.js";
import c7 from "./mandala7.js";
import c8 from "./mandala8.js";
import c9 from "./mandala9.js";
import c10 from "./mandala10.js";
const payload=[c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,c10].join("");
export function mandalaArt(secret){if(!/^[a-f0-9]{64}$/.test(secret||""))return [];try{const b=Buffer.from(payload,"base64"),d=createDecipheriv("aes-256-gcm",Buffer.from(secret,"hex"),b.subarray(0,12));d.setAuthTag(b.subarray(-16));const plates=JSON.parse(Buffer.concat([d.update(b.subarray(12,-16)),d.final()]));return plates.length===50?plates:[]}catch{return []}}
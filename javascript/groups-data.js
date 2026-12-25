export const WEEK_SPACING = 1024;
export const GROUP_ACCESS = {
A:["707AECFC"],
B:["707AECFC"],
C:["707AECFC"],
D:["707AECFC"],
E:["707AECFC"],
F:["707AECFC"],
};
const rng = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const MINIMAL_TEMPLATE = {sat: { transform:"translate(0,1024)", slots:[{x:1023,y:2453,w:1,h:1}] }};
export const GROUP_DATA = {
A: {
maps: [{ number: 1, image: 'image/A/01.webp', weeks: [1], template: MINIMAL_TEMPLATE }],
1: { sat: ["o"] }
},
B: {
maps: [{ number: 1, image: 'image/B/01.webp', weeks: [1], template: MINIMAL_TEMPLATE }],
1: { sat: ["o"] }
},
C: {
maps: [{ number: 1, image: 'image/C/01.webp', weeks: [1], template: MINIMAL_TEMPLATE }],
1: { sat: ["o"] }
},
D: {
maps: [{ number: 1, image: 'image/D/01.webp', weeks: rng(1, 2), template: MINIMAL_TEMPLATE }],
1:{ sat: ["o"] },
},
E: {
maps: [{ number: 1, image: 'image/E/01.webp', weeks: rng(1, 2), template: MINIMAL_TEMPLATE }],
1:{ sat: ["o"] },
},
F: {
maps: [{ number: 1, image: 'image/E/01.webp', weeks: rng(1, 2), template: MINIMAL_TEMPLATE }],
1:{ sat: ["o"] },
},
};
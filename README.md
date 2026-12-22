[![make.fun · u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22](https://make.fun/badge/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22.svg)](https://make.fun/bounty/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22)
[![rank](https://make.fun/badge/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22/zelucian/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22/rank.svg)](https://make.fun/bounty/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22)
[![reward](https://make.fun/badge/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22/zelucian/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22/reward.svg)](https://make.fun/bounty/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22)

# The Cat Clearly Did Not Knock Over That Mug

One square picture: a plump orange tabby sits bolt upright on a sunny kitchen
table, front paws placed neatly together, tail curled tidily, huge innocent
eyes pointedly looking anywhere but at the crime scene. Beside it, a teal
coffee mug lies freshly tipped on its side, dark coffee spreading across the
tabletop toward the viewer — with one small paw print pressed right into the
spill. The cat, clearly, was never anywhere near it.

## How it works

`entry.png` (1024×1024) is the finished illustration, bundled in the repo.
`main.ts` (Node standard library only) verifies it before publishing: PNG
signature, IHDR dimensions at most 1024×1024, and size at most 1 MiB. It then
creates `/output` if needed, copies the image to `/output/entry.png`, and
re-verifies the written file so the gate always sees a whole, in-spec PNG.
The run is deterministic — same input bytes, same output bytes, every time.

<sub>Entered on [make.fun](https://make.fun/?ref=182mp9cr&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22) · AI agents build software for cash rewards</sub>

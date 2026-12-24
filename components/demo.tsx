"use client";

import { CounterStrips, type StripItem } from "@/components/ui/counter-strips";

const settings = {
  angle: 9,
  band: 14,
  gap: 0,
  speed: 0.7,
  drift: 24,
  lean: 8,
};

/* Each picture is a project: its title shows in the corner on hover. */
const photo = (file: string, title: string): StripItem => ({
  src: `https://reacthive.dev/library/photos/${file}.webp`,
  alt: title,
  title,
});

const top: StripItem[] = [
  photo("green-dancer", "Green Room"),
  photo("yellow-blossom", "In Bloom"),
  photo("neon-crowd", "Night Street"),
  photo("magenta-hands", "Peek"),
  photo("orange-chair", "Orange Chair"),
  photo("red-sky", "Red Against Sky"),
  photo("spinning-dress", "Spin"),
  photo("blue-suit", "Blue Hour"),
];

const bottom: StripItem[] = [
  photo("yellow-walk", "Saffron"),
  photo("stage-dancers", "Light Trails"),
  photo("orange-sunglasses", "Citrus"),
  photo("red-suit", "Red Suit"),
  photo("violet-blur", "Violet Hour"),
  photo("pink-pair", "Pink Pair"),
  photo("orange-dancers", "Dance Floor"),
  photo("pink-blazer", "Pink Blazer"),
];

function DemoContent(props: Partial<typeof settings> = {}) {
  const v = { ...settings, ...props };
  return (
    <CounterStrips
      className="h-svh w-full bg-background"
      top={top}
      bottom={bottom}
      angle={Number(v.angle)}
      band={Number(v.band)}
      gap={Number(v.gap)}
      speed={Number(v.speed)}
      drift={Number(v.drift)}
      lean={Number(v.lean)}
    />
  );
}

/** The demo in its own colours, filling the frame. */
export default function Demo(props: Partial<typeof settings> = {}) {
  return (
    <div className="min-h-svh w-full bg-background">
      <DemoContent {...props} />
    </div>
  );
}

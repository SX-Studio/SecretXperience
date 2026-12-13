#!/bin/bash
# usage: voice.sh "<text>" <character> <out.wav>
# A character's own voice for a short iconic line: a matching Kokoro voice type + pitch/tempo + a delivery effect.
# Voice types are chosen to fit the character (age, energy, pitch); they are never copies of any actor's voice.
TXT=$1; WHO=$2; OUT=$3; H=/root/.npm/_npx/f8bff2a7a94cc3a6/node_modules/.bin/hyperframes; export HYPERFRAMES_PYTHON=/tmp/claude-0/-home-user-SecretXperience/d27a313c-2520-5c59-9c99-ff5820403b05/scratchpad/venv/bin/python
#           voice       speed  semitones  delivery
case $WHO in
  eren)     V=am_michael; S=1.0;  P=1.5;  FX=shout;;   # young, raw, intense
  erenCalm) V=am_michael; S=0.95; P=0.5;  FX=plain;;
  levi)     V=bm_george;  S=0.92; P=-1.5; FX=flat;;    # low, flat, clipped calm
  mikasa)   V=af_sky;     S=0.95; P=-1.0; FX=plain;;   # quiet, steady
  armin)    V=am_adam;    S=1.02; P=3.0;  FX=plain;;   # soft, young
  wasuke)   V=bm_george;  S=0.86; P=-3.0; FX=old;;     # elderly, gravelly, gruff, turned away
  megumi)   V=am_adam;    S=0.98; P=-1.5; FX=shadow;;  # low-mid, flat, cool; crisp command
  nobara)   V=af_nova;    S=1.05; P=0.5;  FX=fierce;;  # sharp, confident battle cry
  yaga)     V=bm_george;  S=0.9;  P=-4.0; FX=harsh;;   # deep, gruff, stern
  gojo)     V=am_michael; S=1.0;  P=-0.5; FX=plain;;   # smooth, playful
  yuji)     V=am_michael; S=1.02; P=2.0;  FX=shout;;   # light tenor, raw when shouting
  luffy)    V=am_michael; S=1.1;  P=3.5;  FX=bright;;  # bright, loud, boyish
  naruto)   V=am_adam;    S=1.1;  P=3.0;  FX=shout;;   # raspy, loud, young
  goku)     V=am_michael; S=1.0;  P=1.0;  FX=bright;;  # cheerful; FX=shout for transformations
  vegeta)   V=bm_george;  S=1.0;  P=-0.5; FX=harsh;;   # proud, sharp
  tanjiro)      V=am_adam;    S=1.0;  P=2.0;  FX=warm;;    # earnest, warm, boyish
  tanjiroShout) V=am_adam;    S=1.04; P=2.5;  FX=shout;;   # the same voice pushed to a battle cry
  giyu)         V=am_michael; S=0.92; P=-2.5; FX=flat;;    # calm, low, level, few words
  urokodaki)    V=bm_george;  S=0.86; P=-3.5; FX=mask;;    # old, gruff, a little muffled behind the mask
  hudson)       V=am_michael; S=0.9;  P=-3.5; FX=mask;;    # Overwatch: low, dry, noir detective through a speaker grille
  kyogai)       V=bm_george;  S=0.88; P=-5.5; FX=harsh;;   # deep, bitter growl
  rui)          V=am_adam;    S=0.9;  P=4.5;  FX=shadow;;  # soft, cold, childlike, with an eerie ring
  shinobu)      V=af_nicole;  S=0.92; P=1.0;  FX=plain;;   # soft, airy, gentle, unhurried
  rengoku)      V=am_michael; S=0.98; P=-1.0; FX=bright;;  # big, hearty, certain
  akaza)        V=am_adam;    S=1.0;  P=0.0;  FX=fierce;;  # eager, sharp, taunting
  zenitsu)      V=am_adam;    S=0.9;  P=1.0;  FX=shadow;;  # asleep: low, calm, level, with a slight ring (not his panicked waking voice)
  jigoro)       V=bm_george;  S=0.92; P=-2.0; FX=old;;     # old, loud, gruff teacher
  sabito)       V=am_michael; S=1.0;  P=1.0;  FX=plain;;   # young, firm
  kanao)        V=af_sky;     S=0.9;  P=1.5;  FX=plain;;   # quiet, soft, hesitant
  yuichiro)     V=am_adam;    S=0.88; P=3.0;  FX=plain;;   # a boy, weak and quiet, his last words
  mitsuri)      V=af_nova;    S=1.02; P=2.0;  FX=bright;;  # warm, bubbly, bright
  sanemi)       V=am_michael; S=1.02; P=-1.0; FX=harsh;;   # rough, loud, sneering
  rengokuLast)  V=am_michael; S=0.97; P=-1.0; FX=warm;;    # his last words: the same voice, quiet, steady, no shout
  ume)          V=af_sky;     S=0.98; P=3.5;  FX=plain;;   # a girl of thirteen, crying and stubborn
  daki)         V=af_nova;    S=1.04; P=1.0;  FX=fierce;;  # sharp, spoiled, shrill when she lashes out
  gyutaro)      V=am_adam;    S=0.9;  P=-2.0; FX=harsh;;   # nasal, drawling, bitter
  genya)        V=am_michael; S=1.0;  P=-2.0; FX=harsh;;   # rough, loud, short-tempered
  gyomei)       V=bm_george;  S=0.88; P=-3.0; FX=warm;;    # very deep, slow, gentle, grave
  uzui)         V=am_michael; S=1.04; P=-1.5; FX=fierce;;  # loud, flashy, snapping back mid-fight
  ruka)         V=af_nicole;  S=0.9;  P=-0.5; FX=plain;;   # a mother: calm, level, firm
  handDemon)    V=bm_george;  S=0.84; P=-8.0; FX=monster;; # huge, wet, mocking
  *)        V=af_heart;   S=1.0;  P=0;    FX=plain;;
esac
T=$(mktemp -d); $H tts "$TXT" -v $V -s $S -o $T/raw.wav >/dev/null 2>&1 || exit 1
R=$(python3 -c "print(2**($P/12))")
case $FX in
  shout)  AF="highpass=f=140,acompressor=threshold=-24dB:ratio=6:attack=3:release=80:makeup=6,asoftclip=type=tanh:threshold=0.6,equalizer=f=2500:t=q:w=1:g=5,aecho=0.8:0.5:60:0.18";;
  bright) AF="highpass=f=120,equalizer=f=3000:t=q:w=1:g=4,acompressor=threshold=-20dB:ratio=4:makeup=4";;
  flat)   AF="highpass=f=80,lowpass=f=7000,acompressor=threshold=-22dB:ratio=3:makeup=3";;
  harsh)  AF="highpass=f=120,acompressor=threshold=-22dB:ratio=5:makeup=5,asoftclip=type=tanh:threshold=0.7,equalizer=f=1800:t=q:w=1:g=4";;
  old)    AF="highpass=f=110,lowpass=f=6500,acompressor=threshold=-22dB:ratio=4:makeup=4,asoftclip=type=tanh:threshold=0.8,tremolo=f=6:d=0.12";;
  shadow) AF="highpass=f=90,acompressor=threshold=-20dB:ratio=4:makeup=4,aecho=0.8:0.6:90|160:0.25|0.15";;
  fierce) AF="highpass=f=150,acompressor=threshold=-24dB:ratio=6:attack=3:makeup=6,asoftclip=type=tanh:threshold=0.7,equalizer=f=3200:t=q:w=1:g=4,aecho=0.8:0.4:35:0.2";;
  warm)   AF="highpass=f=100,equalizer=f=250:t=q:w=1:g=2,equalizer=f=3200:t=q:w=1:g=2,acompressor=threshold=-20dB:ratio=3:makeup=3";;
  mask)   AF="highpass=f=120,lowpass=f=3800,equalizer=f=900:t=q:w=2:g=5,acompressor=threshold=-22dB:ratio=4:makeup=5,asoftclip=type=tanh:threshold=0.8";;
  monster) AF="highpass=f=60,acompressor=threshold=-24dB:ratio=6:makeup=6,asoftclip=type=tanh:threshold=0.5,chorus=0.6:0.8:38|52:0.5|0.4:0.3|0.5:2|1.4,equalizer=f=180:t=q:w=1:g=5";;
  *)      AF="highpass=f=90,acompressor=threshold=-20dB:ratio=3:makeup=3";;
esac
ffmpeg -v error -y -i $T/raw.wav -af "rubberband=pitch=$R,$AF,silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse" -ar 48000 -ac 1 "$OUT" && rm -rf $T && echo "voice $WHO -> $OUT"

/*

ZzFX - Zuper Zmall Zound Zynth v1.4.0 by Frank Force
https://github.com/KilledByAPixel/ZzFX

  ZzFX MIT License

  Copyright (c) 2019 - Frank Force

  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:

  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.

Adapted for Kulup Efsanesi (classic script + bus routing + lazy AudioContext).
*/
(function (global) {
  'use strict';

  const ZZFX = {
    volume: 0.3,
    sampleRate: 44100,
    audioContext: null,
    destinationNode: null,

    setContext: function (ctx, destinationNode) {
      this.audioContext = ctx || null;
      this.destinationNode = destinationNode || null;
      if (ctx && ctx.sampleRate) {
        this.sampleRate = ctx.sampleRate;
      }
    },

    ensureContext: function () {
      if (!this.audioContext) {
        const AudioClass = global.AudioContext || global.webkitAudioContext;
        if (AudioClass) {
          this.audioContext = new AudioClass();
          if (this.audioContext.sampleRate) this.sampleRate = this.audioContext.sampleRate;
        }
      }
      return this.audioContext;
    },

    play: function (...parameters) {
      return this.playSamples([this.buildSamples(...parameters)]);
    },

    playTo: function (busNode, options, ...parameters) {
      const opts = options || {};
      const samples = this.buildSamples(...parameters);
      return this.playSamples(
        [samples],
        opts.volumeScale !== undefined ? opts.volumeScale : 1,
        opts.rate !== undefined ? opts.rate : 1,
        opts.pan !== undefined ? opts.pan : 0,
        !!opts.loop,
        busNode
      );
    },

    playSamples: function (sampleChannels, volumeScale = 1, rate = 1, pan = 0, loop = false, destinationNode = null) {
      const ctx = this.ensureContext();
      if (!ctx) return null;

      const channelCount = sampleChannels.length;
      const sampleLength = sampleChannels[0] ? sampleChannels[0].length : 0;
      if (!channelCount || !sampleLength) return null;

      const buffer = ctx.createBuffer(channelCount, sampleLength, this.sampleRate);
      const source = ctx.createBufferSource();

      for (let i = 0; i < channelCount; i++) {
        buffer.getChannelData(i).set(sampleChannels[i]);
      }
      source.buffer = buffer;
      source.playbackRate.value = Math.max(0.25, Math.min(4, rate));
      source.loop = loop;

      const gainNode = ctx.createGain();
      gainNode.gain.value = Math.max(0, this.volume * volumeScale);

      const target = destinationNode || this.destinationNode || ctx.destination;
      gainNode.connect(target);
      source.gainNode = gainNode;

      let pannerNode = null;
      if (typeof global.StereoPannerNode === 'function') {
        pannerNode = new global.StereoPannerNode(ctx, { pan: Math.max(-1, Math.min(1, pan)) });
        source.connect(pannerNode).connect(gainNode);
      } else {
        source.connect(gainNode);
      }

      source.onended = function () {
        try { source.disconnect(); } catch (e) {}
        if (pannerNode) {
          try { pannerNode.disconnect(); } catch (e) {}
        }
        try { gainNode.disconnect(); } catch (e) {}
      };

      source.start();
      return source;
    },

    buildSamples: function (
      volume = 1,
      randomness = 0.05,
      frequency = 220,
      attack = 0,
      sustain = 0,
      release = 0.1,
      shape = 0,
      shapeCurve = 1,
      slide = 0,
      deltaSlide = 0,
      pitchJump = 0,
      pitchJumpTime = 0,
      repeatTime = 0,
      noise = 0,
      modulation = 0,
      bitCrush = 0,
      delay = 0,
      sustainVolume = 1,
      decay = 0,
      tremolo = 0,
      filter = 0
    ) {
      let sampleRate = this.sampleRate,
        PI2 = Math.PI * 2,
        abs = Math.abs,
        sign = v => (v < 0 ? -1 : 1),
        startSlide = (slide *= (500 * PI2) / sampleRate / sampleRate),
        startFrequency = (frequency *=
          ((1 + randomness * 2 * Math.random() - randomness) * PI2) / sampleRate),
        modOffset = 0,
        repeat = 0,
        crush = 0,
        jump = 1,
        length,
        b,
        t = 0,
        i = 0,
        s = 0,
        f,
        quality = 2,
        w = (PI2 * abs(filter) * 2) / sampleRate,
        cos = Math.cos(w),
        alpha = Math.sin(w) / 2 / quality,
        a0 = 1 + alpha,
        a1 = (-2 * cos) / a0,
        a2 = (1 - alpha) / a0,
        b0 = (1 + sign(filter) * cos) / 2 / a0,
        b1 = -(sign(filter) + cos) / a0,
        b2 = b0,
        x2 = 0,
        x1 = 0,
        y2 = 0,
        y1 = 0;

      const minAttack = 9;
      attack = attack * sampleRate || minAttack;
      decay *= sampleRate;
      sustain *= sampleRate;
      release *= sampleRate;
      delay *= sampleRate;
      deltaSlide *= (500 * PI2) / sampleRate ** 3;
      modulation *= PI2 / sampleRate;
      pitchJump *= PI2 / sampleRate;
      pitchJumpTime *= sampleRate;
      repeatTime = (repeatTime * sampleRate) | 0;

      length = (attack + decay + sustain + release + delay) | 0;
      b = new Float32Array(length > 0 ? length : 0);

      for (; i < length; b[i++] = s * volume) {
        if (!(++crush % ((bitCrush * 100) | 0))) {
          s = shape
            ? shape > 1
              ? shape > 2
                ? shape > 3
                  ? shape > 4
                    ? (t / PI2) % 1 < shapeCurve / 2
                      ? 1
                      : -1
                    : Math.sin(t ** 3)
                  : Math.max(Math.min(Math.tan(t), 1), -1)
                : 1 - (((2 * t) / PI2) % 2 + 2) % 2
              : 1 - 4 * abs(Math.round(t / PI2) - t / PI2)
            : Math.sin(t);

          s =
            (repeatTime ? 1 - tremolo + tremolo * Math.sin((PI2 * i) / repeatTime) : 1) *
            (shape > 4 ? s : sign(s) * abs(s) ** shapeCurve) *
            (i < attack
              ? i / attack
              : i < attack + decay
              ? 1 - ((i - attack) / decay) * (1 - sustainVolume)
              : i < attack + decay + sustain
              ? sustainVolume
              : i < length - delay
              ? ((length - i - delay) / release) * sustainVolume
              : 0);

          s = delay
            ? s / 2 +
              (delay > i
                ? 0
                : (i < length - delay ? 1 : (length - i) / delay) *
                  (b[(i - delay) | 0] / 2 / (volume || 1)))
            : s;

          if (filter) {
            s = y1 = b2 * x2 + b1 * (x2 = x1) + b0 * (x1 = s) - a2 * y2 - a1 * (y2 = y1);
          }
        }

        f = (frequency += slide += deltaSlide) * Math.cos(modulation * modOffset++);
        t += f + f * noise * ((i * i * PI2) % 2 - 1);

        if (jump && ++jump > pitchJumpTime) {
          frequency += pitchJump;
          startFrequency += pitchJump;
          jump = 0;
        }

        if (repeatTime && !(++repeat % repeatTime)) {
          frequency = startFrequency;
          slide = startSlide;
          jump ||= 1;
        }
      }

      return b;
    },

    getNote: function (semitoneOffset = 0, rootNoteFrequency = 440) {
      return rootNoteFrequency * 2 ** (semitoneOffset / 12);
    }
  };

  class ZZFXSound {
    constructor(zzfxSound = []) {
      const copy = zzfxSound.slice();
      this.randomness = copy[1] !== undefined ? copy[1] : 0.05;
      copy[1] = 0;
      this.zzfxSound = copy;
      this.samples = ZZFX.buildSamples(...copy);
    }

    play(volume = 1, pitch = 1, randomnessScale = 1, pan = 0, loop = false, destinationNode = null) {
      if (!this.samples) return null;
      const playbackRate = pitch + pitch * this.randomness * randomnessScale * (Math.random() * 2 - 1);
      this.source = ZZFX.playSamples([this.samples], volume, playbackRate, pan, loop, destinationNode);
      return this.source;
    }
  }

  global.ZZFX = ZZFX;
  global.ZZFXSound = ZZFXSound;
  global.zzfx = function (...parameters) {
    return ZZFX.play(...parameters);
  };
})(typeof window !== 'undefined' ? window : globalThis);

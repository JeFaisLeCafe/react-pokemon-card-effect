import { useCallback, useEffect, useRef } from 'react';
import type { UseHoloEffectOptions, UseHoloEffectReturn } from '../types';

type MotionPermission = { requestPermission?: () => Promise<'granted' | 'denied'> };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const REST = { x: 0.5, y: 0.5, on: 0 };

/**
 * Follows the pointer (or the phone) and writes the position as CSS variables on the element:
 * --holo-x and --holo-y (0 to 1), --holo-on (0 to 1), --holo-rx and --holo-ry (degrees).
 * Nothing goes through React state, so moving the pointer never re-renders the card.
 */
export function useHoloEffect<T extends HTMLElement = HTMLDivElement>({
  maxRotation = 14,
  enableGyroscope = false,
  gyroscopeSensitivity = 5,
  autoPlay = false,
}: UseHoloEffectOptions = {}): UseHoloEffectReturn<T> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const now = { ...REST };
    const target = { ...REST };
    const speed = { x: 0, y: 0, on: 0 };
    let frame = 0;
    let last = 0;
    let touched = false;
    let visible = true;
    let origin: { beta: number; gamma: number } | null = null;

    const write = () => {
      const tilt = calm.matches ? 0 : maxRotation * 2 * now.on;
      const set = (name: string, value: number, unit = '') =>
        element.style.setProperty(name, value.toFixed(4) + unit);
      set('--holo-x', now.x);
      set('--holo-y', now.y);
      set('--holo-on', clamp(now.on, 0, 1));
      set('--holo-rx', (0.5 - now.y) * tilt, 'deg');
      set('--holo-ry', (now.x - 0.5) * tilt, 'deg');
    };

    // A damped spring: quick to follow the pointer, soft when it lets go.
    const step = (time: number) => {
      const dt = Math.min(0.032, (time - last) / 1000 || 0.016);
      last = time;
      const playing = autoPlay && !touched && visible && !calm.matches;
      if (playing) {
        target.x = 0.5 + 0.36 * Math.sin(time / 1300);
        target.y = 0.5 + 0.3 * Math.cos(time / 1700);
        target.on = 1;
      }
      let moving = playing;
      for (const key of ['x', 'y', 'on'] as const) {
        const force = (target[key] - now[key]) * 170 - speed[key] * 22;
        speed[key] += force * dt;
        now[key] += speed[key] * dt;
        if (Math.abs(speed[key]) > 0.002 || Math.abs(target[key] - now[key]) > 0.001) moving = true;
        else now[key] = target[key];
      }
      write();
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };

    const follow = (event: PointerEvent) => {
      const box = element.getBoundingClientRect();
      touched = true;
      target.x = clamp((event.clientX - box.left) / box.width, 0, 1);
      target.y = clamp((event.clientY - box.top) / box.height, 0, 1);
      target.on = 1;
      wake();
    };
    const release = () => {
      touched = false;
      Object.assign(target, REST);
      wake();
    };
    const orient = (event: DeviceOrientationEvent) => {
      if (event.beta === null || event.gamma === null || touched || !visible) return;
      // The way the phone is held at the start counts as flat.
      origin ??= { beta: event.beta, gamma: event.gamma };
      const range = 60 / gyroscopeSensitivity;
      target.x = clamp(0.5 + (event.gamma - origin.gamma) / (range * 4), 0, 1);
      target.y = clamp(0.5 + (event.beta - origin.beta) / (range * 4), 0, 1);
      target.on = 1;
      wake();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && autoPlay) wake();
    });
    observer.observe(element);

    element.addEventListener('pointerenter', follow);
    element.addEventListener('pointermove', follow);
    element.addEventListener('pointerleave', release);
    element.addEventListener('pointercancel', release);
    if (enableGyroscope) window.addEventListener('deviceorientation', orient);
    write();
    if (autoPlay) wake();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      element.removeEventListener('pointerenter', follow);
      element.removeEventListener('pointermove', follow);
      element.removeEventListener('pointerleave', release);
      element.removeEventListener('pointercancel', release);
      window.removeEventListener('deviceorientation', orient);
    };
  }, [maxRotation, enableGyroscope, gyroscopeSensitivity, autoPlay]);

  const requestGyroscope = useCallback(async () => {
    if (typeof DeviceOrientationEvent === 'undefined') return false;
    const ask = (DeviceOrientationEvent as unknown as MotionPermission).requestPermission;
    if (!ask) return true;
    try {
      return (await ask()) === 'granted';
    } catch {
      return false;
    }
  }, []);

  return { ref, requestGyroscope };
}

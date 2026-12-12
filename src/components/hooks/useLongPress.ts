import React, { useCallback, useEffect, useRef } from 'react';

export const LONG_PRESS_MS = 400;
/**
 * A finger that drifts further than this (in px) is scrolling, not pressing.
 */
export const LONG_PRESS_MOVE_TOLERANCE = 10;

export interface LongPressHandlers {
    onTouchStart: (event: React.TouchEvent<HTMLElement>) => void;
    onTouchMove: (event: React.TouchEvent<HTMLElement>) => void;
    onTouchEnd: () => void;
    onTouchCancel: () => void;
}

/**
 * Fires `onLongPress` after the finger stays down for `delay` ms.
 *
 * Returns the touch handlers, `consumeLongPress` (true once after a long press
 * fired, so the click the browser sends when the finger lifts can be ignored)
 * and `isPressing` (true while a touch is held or just fired, so the native
 * long-press contextmenu event can be ignored).
 */
export const useLongPress = (
    onLongPress: () => void,
    delay: number = LONG_PRESS_MS
): [LongPressHandlers, () => boolean, () => boolean] => {
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const fired = useRef(false);
    const start = useRef<{ x: number; y: number } | null>(null);
    const callback = useRef(onLongPress);
    callback.current = onLongPress;

    const clear = useCallback(() => {
        if (timer.current !== null) {
            clearTimeout(timer.current);
            timer.current = null;
        }
        start.current = null;
    }, []);

    useEffect(() => clear, [clear]);

    const onTouchStart = (event: React.TouchEvent<HTMLElement>) => {
        clear();
        fired.current = false;
        const touch = event.touches[0];
        start.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
        timer.current = setTimeout(() => {
            timer.current = null;
            fired.current = true;
            if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
                navigator.vibrate(12);
            }
            callback.current();
        }, delay);
    };

    const onTouchMove = (event: React.TouchEvent<HTMLElement>) => {
        const touch = event.touches[0];
        if (!start.current || !touch) {
            return;
        }
        const dx = touch.clientX - start.current.x;
        const dy = touch.clientY - start.current.y;
        if (Math.hypot(dx, dy) > LONG_PRESS_MOVE_TOLERANCE) {
            clear();
        }
    };

    const consumeLongPress = () => {
        if (fired.current) {
            fired.current = false;
            return true;
        }
        return false;
    };

    /**
     * True while a press is being timed or right after it fired, without
     * consuming it. Used to ignore the native long-press contextmenu event.
     */
    const isPressing = () => timer.current !== null || fired.current;

    return [
        { onTouchStart, onTouchMove, onTouchEnd: clear, onTouchCancel: clear },
        consumeLongPress,
        isPressing,
    ];
};

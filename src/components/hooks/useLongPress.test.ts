import React from 'react';
import { act, renderHook } from '@testing-library/react';
import { useLongPress, LONG_PRESS_MS } from './useLongPress';

const touchAt = (x: number, y: number) =>
    ({ touches: [{ clientX: x, clientY: y }] } as unknown as React.TouchEvent<HTMLElement>);

describe('useLongPress hook', () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    it('fires after the delay while the finger stays down', () => {
        const onLongPress = jest.fn();
        const { result } = renderHook(() => useLongPress(onLongPress));
        const [handlers] = result.current;

        act(() => handlers.onTouchStart(touchAt(10, 10)));
        act(() => { jest.advanceTimersByTime(LONG_PRESS_MS - 1); });
        expect(onLongPress).not.toHaveBeenCalled();
        expect(result.current[2]()).toBe(true);

        act(() => { jest.advanceTimersByTime(1); });
        expect(onLongPress).toHaveBeenCalledTimes(1);
    });

    it('does not fire when the finger lifts early', () => {
        const onLongPress = jest.fn();
        const { result } = renderHook(() => useLongPress(onLongPress));
        const [handlers, consume, isPressing] = result.current;

        act(() => handlers.onTouchStart(touchAt(10, 10)));
        act(() => { jest.advanceTimersByTime(LONG_PRESS_MS / 2); });
        act(() => handlers.onTouchEnd());
        act(() => { jest.advanceTimersByTime(LONG_PRESS_MS); });

        expect(onLongPress).not.toHaveBeenCalled();
        expect(consume()).toBe(false);
        expect(isPressing()).toBe(false);
    });

    it('does not fire when the touch is cancelled', () => {
        const onLongPress = jest.fn();
        const { result } = renderHook(() => useLongPress(onLongPress));
        const [handlers] = result.current;

        act(() => handlers.onTouchStart(touchAt(10, 10)));
        act(() => handlers.onTouchCancel());
        act(() => { jest.advanceTimersByTime(LONG_PRESS_MS); });

        expect(onLongPress).not.toHaveBeenCalled();
    });

    it('cancels when the finger moves (scrolling), not on a small wobble', () => {
        const onLongPress = jest.fn();
        const { result } = renderHook(() => useLongPress(onLongPress));
        const [handlers] = result.current;

        act(() => handlers.onTouchStart(touchAt(10, 10)));
        act(() => handlers.onTouchMove(touchAt(14, 13)));
        act(() => { jest.advanceTimersByTime(LONG_PRESS_MS); });
        expect(onLongPress).toHaveBeenCalledTimes(1);

        act(() => handlers.onTouchStart(touchAt(10, 10)));
        act(() => handlers.onTouchMove(touchAt(10, 40)));
        act(() => { jest.advanceTimersByTime(LONG_PRESS_MS); });
        expect(onLongPress).toHaveBeenCalledTimes(1);
    });

    it('consumeLongPress returns true once after a long press', () => {
        const { result } = renderHook(() => useLongPress(jest.fn()));
        const [handlers, consume] = result.current;

        expect(consume()).toBe(false);
        act(() => handlers.onTouchStart(touchAt(0, 0)));
        act(() => { jest.advanceTimersByTime(LONG_PRESS_MS); });
        act(() => handlers.onTouchEnd());

        expect(consume()).toBe(true);
        expect(consume()).toBe(false);
    });

    it('vibrates when the device supports it', () => {
        const vibrate = jest.fn();
        Object.defineProperty(navigator, 'vibrate', { value: vibrate, configurable: true });
        const { result } = renderHook(() => useLongPress(jest.fn()));

        act(() => result.current[0].onTouchStart(touchAt(0, 0)));
        act(() => { jest.advanceTimersByTime(LONG_PRESS_MS); });

        expect(vibrate).toHaveBeenCalled();
        delete (navigator as unknown as Record<string, unknown>).vibrate;
    });

    it('clears a pending timer on unmount', () => {
        const onLongPress = jest.fn();
        const { result, unmount } = renderHook(() => useLongPress(onLongPress));

        act(() => result.current[0].onTouchStart(touchAt(0, 0)));
        unmount();
        act(() => { jest.advanceTimersByTime(LONG_PRESS_MS); });

        expect(onLongPress).not.toHaveBeenCalled();
    });
});

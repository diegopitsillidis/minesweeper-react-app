import { reportHeight, HEIGHT_MESSAGE_TYPE } from './reportHeight';

const makeTarget = (height: number) => {
    const el = document.createElement('div');
    el.getBoundingClientRect = () => ({ height } as DOMRect);
    return el;
};

const makeFramedWindow = () => {
    const parent = { postMessage: jest.fn() };
    const listeners: Record<string, () => void> = {};
    const win = {
        parent,
        addEventListener: jest.fn((type: string, fn: () => void) => { listeners[type] = fn; }),
        removeEventListener: jest.fn(),
    } as unknown as Window;
    return { win, parent, listeners };
};

describe('reportHeight', () => {
    const originalRO = (global as unknown as { ResizeObserver?: unknown }).ResizeObserver;
    afterEach(() => {
        (global as unknown as { ResizeObserver?: unknown }).ResizeObserver = originalRO;
    });

    it('does nothing when not inside a frame', () => {
        const spy = jest.spyOn(window, 'postMessage');
        const cleanup = reportHeight(makeTarget(400));
        expect(spy).not.toHaveBeenCalled();
        expect(cleanup()).toBeUndefined();
        spy.mockRestore();
    });

    it('posts the rounded height to the parent, falling back to resize events', () => {
        delete (global as unknown as { ResizeObserver?: unknown }).ResizeObserver;
        const { win, parent, listeners } = makeFramedWindow();

        const cleanup = reportHeight(makeTarget(512.2), win);
        expect(parent.postMessage).toHaveBeenCalledWith(
            { type: HEIGHT_MESSAGE_TYPE, height: 513 },
            '*'
        );

        // unchanged height is not re-posted
        listeners.resize();
        expect(parent.postMessage).toHaveBeenCalledTimes(1);

        cleanup();
        expect(win.removeEventListener).toHaveBeenCalledWith('resize', expect.any(Function));
    });

    it('uses ResizeObserver when available', () => {
        const observe = jest.fn();
        const disconnect = jest.fn();
        let trigger: () => void = () => undefined;
        (global as unknown as { ResizeObserver: unknown }).ResizeObserver = jest.fn((cb: () => void) => {
            trigger = cb;
            return { observe, disconnect };
        });
        const { win, parent } = makeFramedWindow();
        let height = 300;
        const el = document.createElement('div');
        el.getBoundingClientRect = () => ({ height } as DOMRect);

        const cleanup = reportHeight(el, win);
        expect(observe).toHaveBeenCalledWith(el);
        height = 420;
        trigger();
        expect(parent.postMessage).toHaveBeenLastCalledWith(
            { type: 'minesweeper:height', height: 420 },
            '*'
        );
        cleanup();
        expect(disconnect).toHaveBeenCalled();
    });
});

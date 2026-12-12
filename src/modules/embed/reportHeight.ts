export const HEIGHT_MESSAGE_TYPE = 'minesweeper:height';

/**
 * When the game runs inside an iframe (the Lab page of diegopitsillidis.com),
 * post the content height to the parent so it can size the frame to fit:
 * `{ type: 'minesweeper:height', height }`. Does nothing outside a frame.
 *
 * Returns a cleanup function.
 */
export const reportHeight = (
    target: HTMLElement,
    win: Window = window
): (() => void) => {
    if (win.parent === win) {
        return () => undefined;
    }

    let last = -1;
    const post = () => {
        const height = Math.ceil(target.getBoundingClientRect().height);
        if (height > 0 && height !== last) {
            last = height;
            win.parent.postMessage({ type: HEIGHT_MESSAGE_TYPE, height }, '*');
        }
    };

    post();

    if (typeof ResizeObserver !== 'undefined') {
        const observer = new ResizeObserver(post);
        observer.observe(target);
        return () => observer.disconnect();
    }

    win.addEventListener('resize', post);
    return () => win.removeEventListener('resize', post);
};

import React from 'react';
import { act, render, screen, fireEvent, createEvent } from '@testing-library/react';

import { CellState, Coords } from '@/core/Field';
import { LONG_PRESS_MS } from '@/components/hooks/useLongPress';
import { Cell } from './Cell';

const coords: Coords = [2, 3];
const touch = { touches: [{ clientX: 5, clientY: 5 }] };

const setup = (cell = CellState.hidden) => {
    const props = { coords, onClick: jest.fn(), onContextMenu: jest.fn() };
    render(<Cell {...props}>{cell}</Cell>);
    return { props, el: screen.getByTestId(`${coords}`) };
};

describe('Cell long-press flagging', () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    it('long-press flags a closed cell and swallows the click that follows', () => {
        const { props, el } = setup();

        fireEvent.touchStart(el, touch);
        act(() => { jest.advanceTimersByTime(LONG_PRESS_MS); });
        fireEvent.touchEnd(el);
        fireEvent.click(el);

        expect(props.onContextMenu).toHaveBeenCalledTimes(1);
        expect(props.onContextMenu).toHaveBeenCalledWith(coords);
        expect(props.onClick).not.toHaveBeenCalled();
    });

    it('a short tap digs and does not flag', () => {
        const { props, el } = setup();

        fireEvent.touchStart(el, touch);
        act(() => { jest.advanceTimersByTime(100); });
        fireEvent.touchEnd(el);
        fireEvent.click(el);
        act(() => { jest.advanceTimersByTime(LONG_PRESS_MS); });

        expect(props.onClick).toHaveBeenCalledWith(coords);
        expect(props.onContextMenu).not.toHaveBeenCalled();
    });

    it('only the click right after a long press is swallowed', () => {
        const { props, el } = setup();

        fireEvent.touchStart(el, touch);
        act(() => { jest.advanceTimersByTime(LONG_PRESS_MS); });
        fireEvent.touchEnd(el);
        fireEvent.click(el);
        fireEvent.click(el);

        expect(props.onClick).toHaveBeenCalledTimes(1);
    });

    it('ignores the native long-press contextmenu so the flag is not toggled twice', () => {
        const { props, el } = setup();

        fireEvent.touchStart(el, touch);
        act(() => { jest.advanceTimersByTime(LONG_PRESS_MS); });
        const event = createEvent.contextMenu(el);
        fireEvent(el, event);

        expect(event.defaultPrevented).toBe(true);
        expect(props.onContextMenu).toHaveBeenCalledTimes(1);
    });

    it('long-press unflags a flagged cell', () => {
        const { props, el } = setup(CellState.flag);

        fireEvent.touchStart(el, touch);
        act(() => { jest.advanceTimersByTime(LONG_PRESS_MS); });

        expect(props.onContextMenu).toHaveBeenCalledWith(coords);
    });

    it('right-click still flags on desktop', () => {
        const { props, el } = setup();

        fireEvent.contextMenu(el);

        expect(props.onContextMenu).toHaveBeenCalledTimes(1);
    });
});

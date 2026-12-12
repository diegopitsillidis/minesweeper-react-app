import React, { FC } from 'react';
import styled from '@emotion/styled';

import {Cell as CellType, CellState, Coords } from '@/core/Field'
import { useMouseDown } from '@/components/hooks/useMouseDown';
import { useLongPress } from '@/components/hooks/useLongPress';
import { theme } from '@/components/theme';

export interface CellProps {
    /**
     * Cell status based on the CellType
     */
    children: CellType;
    /**
     * Cell coordinates
     */
    coords: Coords;
    /**
     * onClick by cell handler
     */
    onClick: (coords: Coords) => void;
    /**
     * onContextMenu by cell handler (right-click or long-press: flag)
     */
    onContextMenu: (coords: Coords) => void;
};

export const isActiveCell = (cell: CellType): boolean =>
    [CellState.hidden, CellState.flag, CellState.weakFlag].includes(cell);

export const Cell: FC<CellProps> = ({ children, coords, ...rest }) => {
    const [mouseDown, onMouseDown, onMouseUp] = useMouseDown();

    const [touchHandlers, consumeLongPress, isPressing] = useLongPress(() => {
        if (isActiveCell(children)) {
            rest.onContextMenu(coords);
        }
    });

    const onClick = () => {
        /**
         * The click that follows a long press must not dig the cell
         */
        if (consumeLongPress()) {
            return;
        }
        rest.onClick(coords);
    };

    const onContextMenu = (elem: React.MouseEvent<HTMLElement>) => {
        /**
         * Prevent context menu by default
         */
        elem.preventDefault();

        /**
         * Touch browsers fire their own contextmenu on a long press;
         * the long-press timer flags the cell, so ignore this one
         */
        if (isPressing()) {
            return;
        }

        if(isActiveCell(children)) {
            rest.onContextMenu(coords)
        }
    };

    const props = {
        onClick,
        onContextMenu,
        onMouseDown,
        onMouseUp,
        onMouseLeave: onMouseUp,
        ...touchHandlers,
        mouseDown,
        'data-testid': `${coords}`,
        role: 'cell',
    };

    return <ComponentsMap {...props}>{children}</ComponentsMap>
};

interface ComponentsMapProps {
    children: CellType;
    onClick: (elem: React.MouseEvent<HTMLElement>) => void;
    onContextMenu: (elem: React.MouseEvent<HTMLElement>) => void;
    onMouseDown: () => void;
    onMouseUp: () => void;
    onMouseLeave: () => void;
    onTouchStart: (elem: React.TouchEvent<HTMLElement>) => void;
    onTouchMove: (elem: React.TouchEvent<HTMLElement>) => void;
    onTouchEnd: () => void;
    onTouchCancel: () => void;
    mouseDown: boolean;
    'data-testid'?: string;
    role: string;
}

const ComponentsMap: FC<ComponentsMapProps> = ({children, ...rest}) => {
    const nonActiveCellProps = {
        onContextMenu: rest.onContextMenu,
        'data-testid': rest['data-testid'],
        role: rest.role,
    };

    switch (children) {
        case CellState.empty:
            return <RevealedFrame  {...nonActiveCellProps} />;
        case CellState.bomb:
            return (
                <BombFrame {...nonActiveCellProps}>
                    <Bomb/>
                </BombFrame>
            );
        case CellState.hidden:
            return <ClosedFrame {...rest} />;
        case CellState.flag:
            return (
                <ClosedFrame {...rest}>
                    <Flag/>
                </ClosedFrame>
            );
        case CellState.weakFlag:
            return (
                <ClosedFrame {...rest}>
                    <WeakFlag />
                </ClosedFrame>
            );
        default:
            return <RevealedFrame {...nonActiveCellProps}>{children}</RevealedFrame>;
    }
};

interface ClosedFrameProps {
    mouseDown?: boolean;
}

export const ClosedFrame = styled.div<ClosedFrameProps>`
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: var(--cell, 32px);
    height: var(--cell, 32px);
    border-radius: ${theme.radiusSm};
    border: 1px solid ${theme.line};
    background-color: ${({mouseDown = false}) =>
        mouseDown ? theme.cellPressed : theme.cellHidden};
    font-family: ${theme.mono};
    font-variant-numeric: tabular-nums;
    font-weight: 700;
    font-size: calc(var(--cell, 32px) * 0.5);
    line-height: 1;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    transition: transform 140ms ${theme.ease}, background-color 140ms ${theme.ease},
        border-color 140ms ${theme.ease};
    &:active {
        transform: scale(0.95);
    }
    @media (hover: hover) and (pointer: fine) {
        &:hover {
            background-color: ${theme.cellHover};
            border-color: rgba(14, 15, 18, 0.28);
        }
    }
    @media (prefers-reduced-motion: reduce) {
        transition: none;
        &:active {
            transform: none;
        }
    }
`;

const transparent = 'rgba(0,0,0,0)';
/**
 * Classic Minesweeper number hues, darkened to sit on bright paper
 * (each at least 4.5:1 against #f5f4f0)
 */
const colors: { [key in CellType]: string } = {
    0: theme.ink,
    1: '#2f3fe0',
    2: '#127a5c',
    3: '#b8321c',
    4: '#1c2690',
    5: '#7a2a14',
    6: '#0f6f73',
    7: theme.ink,
    8: theme.ink2,
    9: transparent,
    10: transparent,
    11: transparent,
    12: transparent,
};

const RevealedFrame = styled(ClosedFrame)`
    background-color: ${theme.paper2};
    border-color: rgba(14, 15, 18, 0.07);
    cursor: default;
    color: ${({ children }) => colors[children as CellType] ?? transparent};
    &:active {
        transform: none;
    }
    @media (hover: hover) and (pointer: fine) {
        &:hover {
            background-color: ${theme.paper2};
            border-color: rgba(14, 15, 18, 0.07);
        }
    }
`;

const Bomb = styled.div`
    border-radius: 50%;
    width: 42%;
    height: 42%;
    background-color: ${theme.hot};
`;

const BombFrame = styled(RevealedFrame)`
    background-color: rgba(224, 68, 42, 0.12);
    border-color: rgba(224, 68, 42, 0.55);
    @media (hover: hover) and (pointer: fine) {
        &:hover {
            background-color: rgba(224, 68, 42, 0.12);
            border-color: rgba(224, 68, 42, 0.55);
        }
    }
`;

/**
 * Pennant on a short pole, drawn with borders so it scales with the cell
 */
const Flag = styled.div`
    position: relative;
    width: 0px;
    height: 0px;
    color: ${transparent};
    border-top: calc(var(--cell, 32px) * 0.17) solid transparent;
    border-bottom: calc(var(--cell, 32px) * 0.17) solid transparent;
    border-left: calc(var(--cell, 32px) * 0.3) solid ${theme.accent};
    transform: translate(10%, -12%);
    &::before {
        content: '';
        position: absolute;
        left: calc(var(--cell, 32px) * -0.3 - 2px);
        top: calc(var(--cell, 32px) * -0.17);
        width: 2px;
        height: calc(var(--cell, 32px) * 0.5);
        background: ${theme.ink};
        border-radius: 1px;
    }
`;

const WeakFlag = styled(Flag)`
    border-left-color: rgba(47, 63, 224, 0.4);
    &::before {
        background: rgba(14, 15, 18, 0.4);
    }
`;

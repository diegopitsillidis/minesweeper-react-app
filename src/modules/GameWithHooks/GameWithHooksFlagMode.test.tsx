import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { GameWithHooks } from './GameWithHooks';

const mockOnClick = jest.fn();
const mockOnContextMenu = jest.fn();

jest.mock('./useGame', () => ({
    __esModule: true,
    useGame: () => ({
        level: 'beginner',
        time: 0,
        isGameOver: false,
        isWin: false,
        settings: [9, 10],
        flagCounter: 0,
        playerField: [
            [10, 10],
            [10, 1],
        ],
        onClick: mockOnClick,
        onContextMenu: mockOnContextMenu,
        onChangeLevel: jest.fn(),
        onReset: jest.fn(),
    }),
}));

beforeEach(() => {
    jest.clearAllMocks();
});

describe('Dig / Flag mode', () => {
    it('starts in Dig mode: a tap digs', () => {
        render(<GameWithHooks />);

        expect(screen.getByRole('radio', { name: 'Dig' })).toBeChecked();
        fireEvent.click(screen.getByTestId('0,0'));

        expect(mockOnClick).toHaveBeenCalledWith([0, 0]);
        expect(mockOnContextMenu).not.toHaveBeenCalled();
    });

    it('in Flag mode a tap flags instead of digging', () => {
        render(<GameWithHooks />);

        fireEvent.click(screen.getByRole('radio', { name: 'Flag' }));
        expect(screen.getByRole('radio', { name: 'Flag' })).toBeChecked();

        fireEvent.click(screen.getByTestId('0,1'));

        expect(mockOnContextMenu).toHaveBeenCalledWith([0, 1]);
        expect(mockOnClick).not.toHaveBeenCalled();
    });

    it('switching back to Dig restores digging', () => {
        render(<GameWithHooks />);

        fireEvent.click(screen.getByRole('radio', { name: 'Flag' }));
        fireEvent.click(screen.getByRole('radio', { name: 'Dig' }));
        fireEvent.click(screen.getByTestId('1,0'));

        expect(mockOnClick).toHaveBeenCalledWith([1, 0]);
        expect(mockOnContextMenu).not.toHaveBeenCalled();
    });

    it('right-click flags in either mode', () => {
        render(<GameWithHooks />);

        fireEvent.contextMenu(screen.getByTestId('0,0'));
        fireEvent.click(screen.getByRole('radio', { name: 'Flag' }));
        fireEvent.contextMenu(screen.getByTestId('0,1'));

        expect(mockOnContextMenu).toHaveBeenCalledTimes(2);
    });

    it('explains both flag inputs in the legend', () => {
        render(<GameWithHooks />);

        expect(screen.getByText(/right-click or long-press/i)).toBeInTheDocument();
    });
});

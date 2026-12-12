import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ModeToggle } from './ModeToggle';

describe('ModeToggle', () => {
    it('renders Dig and Flag with the current mode checked', () => {
        const { asFragment } = render(<ModeToggle mode="dig" onChange={jest.fn()} />);

        expect(screen.getByRole('radiogroup', { name: 'Tap action' })).toBeInTheDocument();
        expect(screen.getByRole('radio', { name: 'Dig' })).toBeChecked();
        expect(screen.getByRole('radio', { name: 'Flag' })).not.toBeChecked();
        expect(asFragment()).toMatchSnapshot();
    });

    it('calls onChange with the chosen mode', () => {
        const onChange = jest.fn();
        render(<ModeToggle mode="dig" onChange={onChange} />);

        fireEvent.click(screen.getByRole('radio', { name: 'Flag' }));
        expect(onChange).toHaveBeenCalledWith('flag');
    });

    it('can switch back to Dig', () => {
        const onChange = jest.fn();
        render(<ModeToggle mode="flag" onChange={onChange} />);

        expect(screen.getByRole('radio', { name: 'Flag' })).toBeChecked();
        fireEvent.click(screen.getByRole('radio', { name: 'Dig' }));
        expect(onChange).toHaveBeenCalledWith('dig');
    });
});

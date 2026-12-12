import React, { FC, useId } from 'react';
import styled from '@emotion/styled';

import { theme } from '@/components/theme';

export type TapMode = 'dig' | 'flag';

export interface ModeToggleProps {
    /**
     * What a tap (or left click) on a closed cell does
     */
    mode: TapMode;
    /**
     * Mode change handler
     */
    onChange: (mode: TapMode) => void;
}

const options: { value: TapMode; label: string }[] = [
    { value: 'dig', label: 'Dig' },
    { value: 'flag', label: 'Flag' },
];

/**
 * Two-state segmented control. Built from radio inputs, so it is one tab
 * stop and arrow keys switch the mode.
 */
export const ModeToggle: FC<ModeToggleProps> = ({ mode, onChange }) => {
    const name = useId();

    return (
        <Group role="radiogroup" aria-label="Tap action">
            {options.map(({ value, label }) => (
                <Segment key={value}>
                    <Input
                        type="radio"
                        name={name}
                        value={value}
                        checked={mode === value}
                        onChange={() => onChange(value)}
                    />
                    <Face data-mode={value}>{label}</Face>
                </Segment>
            ))}
        </Group>
    );
};

const Group = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px;
    padding: 2px;
    background: ${theme.paper};
    border: 1px solid ${theme.line};
    border-radius: ${theme.radius};
`;

const Segment = styled.label`
    position: relative;
    display: block;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
`;

const Input = styled.input`
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
`;

const Face = styled.span`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    height: 34px;
    font-size: 0.875rem;
    font-weight: 600;
    color: ${theme.ink2};
    border-radius: ${theme.radiusSm};
    transition: background-color 160ms ${theme.ease}, color 160ms ${theme.ease},
        transform 140ms ${theme.ease};
    input:checked + & {
        color: ${theme.onAccent};
        background: ${theme.ink};
    }
    input:checked + &[data-mode='flag'] {
        background: ${theme.accent};
    }
    input:focus-visible + & {
        outline: 2px solid ${theme.accent};
        outline-offset: 2px;
    }
    label:active > & {
        transform: scale(0.97);
    }
    @media (hover: hover) and (pointer: fine) {
        input:not(:checked):hover + & {
            color: ${theme.ink};
            background: ${theme.cellHidden};
        }
    }
    @media (prefers-reduced-motion: reduce) {
        transition: none;
        label:active > & {
            transform: none;
        }
    }
`;

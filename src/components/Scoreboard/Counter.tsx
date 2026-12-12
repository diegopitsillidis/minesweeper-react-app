import React, {FC} from "react";
import styled from "@emotion/styled";

import { theme } from '@/components/theme';

export interface CounterProps {
    /**
     * Number in the counter
     */
    children: string;
    /**
     * Small mono label above the number (e.g. "Time")
     */
    label?: string;
}

export const Counter: FC<CounterProps> = ({ children, label }) => (
    <Frame>
        {label && <Label>{label}</Label>}
        <Value>{children}</Value>
    </Frame>
);

const Frame = styled.div`
    display: inline-flex;
    flex-direction: column;
    justify-content: center;
    min-width: 3.5ch;
    font-family: ${theme.mono};
    font-variant-numeric: tabular-nums;
    color: ${theme.ink};
`;

const Label = styled.span`
    font-size: 0.65rem;
    font-weight: 500;
    line-height: 1.3;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: ${theme.ink2};
`;

const Value = styled.span`
    font-size: 1.15rem;
    font-weight: 600;
    line-height: 1.15;
    letter-spacing: 0.02em;
`;

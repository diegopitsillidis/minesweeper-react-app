
import React, { FC } from 'react';
import styled from '@emotion/styled';

import { theme } from '@/components/theme';

export interface LegendProps {
    /**
     * Feature that should be activated after first+second actions
     */
    feature: string;
    /**
     * First action
     */
    firstAction: string;
}

export const Legend: FC<LegendProps> = ({
    feature,
    firstAction
}) => (
    <Parent>
        <strong>{feature}: </strong>
        <FirstAction>{firstAction}</FirstAction>
    </Parent>
)

const Parent = styled.p`
    margin: 0;
    font-size: 0.875rem;
    line-height: 1.45;
    color: ${theme.ink2};
    & > strong {
        font-weight: 600;
        color: ${theme.ink};
    }
`;

const FirstAction = styled.span``;

import styled from '@emotion/styled';

import { theme } from '@/components/theme';

export interface GameNameProps {
    /**
     * Text inside the header
     */
    children: string;
}

export const GameName = styled.h1<GameNameProps>`
    margin: 0;
    font-size: 1.35rem;
    font-weight: 650;
    font-stretch: 108%;
    line-height: 1.15;
    letter-spacing: -0.025em;
    color: ${theme.ink};
`;

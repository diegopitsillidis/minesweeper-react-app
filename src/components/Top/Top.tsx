import React, { FC } from 'react';
import styled from '@emotion/styled';

import { Legend, LegendProps} from "./Legend";
import { GameName, GameNameProps } from "./GameName";

// interface TopProps {}
export type TopComponentType = LegendProps & GameNameProps

export const Top: FC<TopComponentType> = ({
    children, 
    ...LegendProps
}) => (
    <Header>
        <GameName>{children}</GameName>
        <Legend {...LegendProps} />
    </Header>
);

/**
 * width: 0 + min-width: 100% lets the header wrap to the board's width
 * instead of widening the page with a long legend line
 */
const Header = styled.header`
    width: 0;
    min-width: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 0 2px;
`;

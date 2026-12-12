import React, { FC, ReactNode } from 'react';
import styled from '@emotion/styled';

import { theme } from '@/components/theme';

export interface GameAreaProps {
    /**
     * Board content: scoreboard, mode toggle and grid
     */
    children: ReactNode;
}

export const GameArea: FC<GameAreaProps> = ({ children }) => <Frame>{children}</Frame>;

const Frame = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  max-width: 100%;
  box-sizing: border-box;
  padding: 12px;
  background-color: ${theme.paper2};
  border: 1px solid ${theme.line};
  border-radius: ${theme.radius};
`;

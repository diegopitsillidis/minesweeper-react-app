import React, { FC } from 'react';
import styled from '@emotion/styled';

import { theme } from '@/components/theme';

export interface GameOverProps extends FrameProps {
  /**
   * Click handler
   */
  onClick: () => void;
}

export const GameOver: FC<GameOverProps> = ({ onClick, isWin }) => (
  <Frame onClick={onClick} isWin={isWin} aria-live="polite">
    <Face aria-hidden="true">{isWin ? '😎' : '🙁'}</Face>
    <Title>{isWin ? 'Board cleared' : 'Mine hit'}</Title>
    <Hint>Tap to play again</Hint>
  </Frame>
);

interface FrameProps {
  /**
   * Is user win flag
   */
  isWin: boolean;
}

const Frame = styled.div<FrameProps>`
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 11;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  min-width: 168px;
  box-sizing: border-box;
  padding: 14px 20px;
  text-align: center;
  user-select: none;
  cursor: pointer;
  pointer-events: auto;
  color: ${theme.ink};
  background-color: ${theme.paper2};
  border: 1px solid ${({ isWin }) => (isWin ? theme.accent : theme.hot)};
  border-radius: ${theme.radius};
`;

const Face = styled.span`
  font-size: 28px;
  line-height: 1.2;
`;

const Title = styled.strong`
  font-size: 1rem;
  font-weight: 650;
  letter-spacing: -0.01em;
`;

const Hint = styled.span`
  font-family: ${theme.mono};
  font-size: 0.72rem;
  letter-spacing: 0.02em;
  color: ${theme.ink2};
`;

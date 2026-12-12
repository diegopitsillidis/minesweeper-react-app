import React, { FC, ReactNode } from 'react';
import styled from '@emotion/styled';

export interface WrapperProps {
    /**
     * Page content: header and board
     */
    children: ReactNode;
}


export const Wrapper: FC<WrapperProps> = ({ children }) => <Frame>{children}</Frame>;

/**
 * Sizes to its content (no empty frame around the board) and never wider
 * than the viewport, so the page itself does not scroll sideways.
 */
const Frame = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
  width: max-content;
  max-width: 100%;
  box-sizing: border-box;
  margin: 0 auto;
  padding: 16px;
`;

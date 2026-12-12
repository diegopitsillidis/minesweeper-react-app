import React, {FC} from "react";
import styled from "@emotion/styled";
import { useMouseDown } from "@/components/hooks/useMouseDown";
import { theme } from '@/components/theme';

export interface ResetProps {
    /**
     * 
     * Reset action handler
     */
    onReset: () => void;
}

export const Reset: FC<ResetProps> = ({ onReset }) => {
    const [mouseDown, onMouseDown, onMouseUp] = useMouseDown();

    return (
        <Button 
            type="button"
            aria-label="New game"
            title="New game"
            onMouseDown={onMouseDown} 
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            onClick={onReset}
            >
                {mouseDown ? '😲' : '😊'}
        </Button>
     );
};

const Button = styled.button`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: 40px;
    height: 40px;
    padding: 0;
    font-size: 20px;
    line-height: 1;
    cursor: pointer;
    background: ${theme.paper};
    border: 1px solid ${theme.line};
    border-radius: ${theme.radius};
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    transition: transform 140ms ${theme.ease}, background-color 160ms ${theme.ease};
    &:active {
        transform: scale(0.95);
    }
    &:focus-visible {
        outline: 2px solid ${theme.accent};
        outline-offset: 2px;
    }
    @media (hover: hover) and (pointer: fine) {
        &:hover {
            background: ${theme.cellHidden};
        }
    }
    @media (prefers-reduced-motion: reduce) {
        transition: none;
        &:active {
            transform: none;
        }
    }
`;

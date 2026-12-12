import React, { FC } from "react";
import styled from '@emotion/styled';
import { Coords, Field } from "@/core/Field";
import { Cell } from "./Cell";

export interface GridProps {
    /*
    * Field data
    */
    children: Field;
    /*
    * onClick handler
    */
    onClick: (coords: Coords) => void;
    /*
    * onContextMenu handler
    */
    onContextMenu: (coords: Coords) => void;
}

export const Grid: FC<GridProps> = ({ children, ...rest}) => (
    <Wrapper size={children.length}>
        {children.map((row, y) => 
            row.map((cell, x) => 
                <Cell key={`${y},${x}`} coords={[y,x]} {...rest}>
                    {cell}
                </Cell>
        ))}
    </Wrapper>
);

interface WrapperProps {
    size: number;
}

/**
 * Cells shrink with the viewport (down to 28px, a comfortable tap target)
 * and grow to 32px on wide screens. 58px is the horizontal chrome around the
 * grid: page padding, board padding and borders. Boards that cannot fit at
 * 28px (intermediate and expert on a phone) scroll inside the board, never
 * the page.
 */
const Wrapper = styled.div<WrapperProps>`
    --cell: clamp(28px, calc((100vw - 58px - ${({size}) => size - 1} * 2px) / ${({size}) => size}), 32px);
    display: grid;
    grid-template-columns: repeat(${({size}) => size}, var(--cell));
    gap: 2px;
    width: max-content;
    margin: 0 auto;
`;

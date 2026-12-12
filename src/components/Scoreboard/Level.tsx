import React, {ChangeEvent, FC, memo} from "react";
import styled from "@emotion/styled";
import PropTypes from 'prop-types';
import { theme } from '@/components/theme';

export interface LevelProps {
    /**
     * Array of possible game levels
     */
    children: string[];
    /**
    * Default value
    */
    value?: string;
    /**
    * Select new lvl handler
    */
    onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
}

export const Level: FC<LevelProps> = memo(({ children, value, onChange }) => (
    <Select onChange={onChange} value={value} aria-label="Level">
      {children.map((item: string) => (
        <Option key={item} value={item}>
          {item}
        </Option>
      ))}
    </Select>
  ));
  // Stryker disable next-line StringLiteral
  Level.displayName = 'Level';

  Level.propTypes = {
    children: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    value: PropTypes.string,
    onChange: PropTypes.func.isRequired,
  };
  Level.displayName = 'Level';
  
  const chevron = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%234a4c52' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`;

  const Select = styled.select`
    flex: 1 1 auto;
    min-width: 0;
    max-width: 160px;
    height: 40px;
    margin: 0;
    padding: 0 28px 0 10px;
    font: inherit;
    font-size: 0.9rem;
    font-weight: 500;
    text-transform: capitalize;
    color: ${theme.ink};
    cursor: pointer;
    appearance: none;
    -webkit-appearance: none;
    background: ${theme.paper} ${chevron} no-repeat right 10px center;
    border: 1px solid ${theme.line};
    border-radius: ${theme.radius};
    transition: border-color 160ms ${theme.ease};
    &:focus-visible {
      outline: 2px solid ${theme.accent};
      outline-offset: 2px;
    }
    @media (hover: hover) and (pointer: fine) {
      &:hover {
        border-color: rgba(14, 15, 18, 0.28);
      }
    }
  `;
  
  const Option = styled.option`
    font-weight: normal;
    text-transform: capitalize;
  `;

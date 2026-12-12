import React, { FC, useState } from 'react' ;
import styled from '@emotion/styled';

import { GameLevels, LevelNames } from '@/modules/GameSettings';

import { Top } from '@/components/Top';
import { Scoreboard, ModeToggle, TapMode } from '@/components/Scoreboard';
import { Grid } from '@/components/Grid/Grid';
import { GameArea, Wrapper, GameOver } from '@/components/Game';
import { useGame } from './useGame';

export const GameWithHooks: FC = () => {
    const {
        level,
        time,
        isGameOver,
        isWin,
        settings,
        playerField,
        flagCounter,
        onClick,
        onContextMenu,
        onChangeLevel,
        onReset,
    } = useGame();

    /**
     * Dig: a tap opens the cell. Flag: a tap flags it (for touch screens,
     * alongside long-press; right-click keeps flagging on desktop).
     */
    const [mode, setMode] = useState<TapMode>('dig');

    const [, bombs] = settings;

    return (
        <Wrapper>
            <Top feature='Flag' firstAction='right-click or long-press a cell, or switch to Flag mode.'>
                Minesweeper
            </Top>
            <GameArea>
                <Scoreboard
                    time={String(time)}
                    bombs={String(bombs - flagCounter)}
                    levels={GameLevels}
                    defaultLevel={level}
                    onChangeLevel={({
                        target: {value: level},
                    }:React.ChangeEvent<HTMLSelectElement>) =>
                        onChangeLevel(level as LevelNames)
                    }
                    onReset={onReset}
                />
                <ModeToggle mode={mode} onChange={setMode} />
                {isGameOver && <GameOver onClick={onReset} isWin={isWin} />}
                <BoardScroll>
                    <Grid
                        onClick={mode === 'flag' ? onContextMenu : onClick}
                        onContextMenu={onContextMenu}
                    >
                        {playerField}
                    </Grid>
                </BoardScroll>
            </GameArea>
        </Wrapper>
    );
};

/**
 * Boards wider than a phone (intermediate, expert) scroll here,
 * so the page never scrolls sideways
 */
const BoardScroll = styled.div`
    max-width: 100%;
    overflow-x: auto;
    overscroll-behavior-x: contain;
`;

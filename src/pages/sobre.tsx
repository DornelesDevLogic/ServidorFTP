import { useEffect, useMemo, useState } from 'react'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'

type Cell = 'X' | 'O' | null
type Turn = 'human' | 'ai'

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]

const createBoard = (): Cell[] => Array(9).fill(null)

const getWinner = (board: Cell[]): 'X' | 'O' | 'draw' | null => {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      return board[a]
    }
  }

  return board.every(cell => cell !== null) ? 'draw' : null
}

const minimax = (board: Cell[], isAiTurn: boolean, depth: number): number => {
  const result = getWinner(board)
  if (result === 'O') return 10 - depth
  if (result === 'X') return depth - 10
  if (result === 'draw') return 0

  const emptyIndexes = board.map((cell, index) => (cell === null ? index : -1)).filter(index => index !== -1)

  if (isAiTurn) {
    let bestScore = -Infinity
    for (const idx of emptyIndexes) {
      const next = [...board]
      next[idx] = 'O'
      const score = minimax(next, false, depth + 1)
      bestScore = Math.max(bestScore, score)
    }

    return bestScore
  }

  let bestScore = Infinity
  for (const idx of emptyIndexes) {
    const next = [...board]
    next[idx] = 'X'
    const score = minimax(next, true, depth + 1)
    bestScore = Math.min(bestScore, score)
  }

  return bestScore
}

const getBestAiMove = (board: Cell[]): number => {
  const emptyIndexes = board.map((cell, index) => (cell === null ? index : -1)).filter(index => index !== -1)

  let bestScore = -Infinity
  let bestMove = emptyIndexes[0]

  for (const idx of emptyIndexes) {
    const next = [...board]
    next[idx] = 'O'
    const score = minimax(next, false, 0)

    if (score > bestScore) {
      bestScore = score
      bestMove = idx
    }
  }

  return bestMove
}

const SobrePage = () => {
  const [board, setBoard] = useState<Cell[]>(createBoard)
  const [turn, setTurn] = useState<Turn>('human')
  const [humanWins, setHumanWins] = useState(0)
  const [aiWins, setAiWins] = useState(0)
  const [draws, setDraws] = useState(0)

  const result = useMemo(() => getWinner(board), [board])

  useEffect(() => {
    if (turn !== 'ai' || result) return

    const timer = setTimeout(() => {
      setBoard(prev => {
        const aiMove = getBestAiMove(prev)
        const next = [...prev]
        next[aiMove] = 'O'

        return next
      })
      setTurn('human')
    }, 280)

    return () => clearTimeout(timer)
  }, [turn, result])

  useEffect(() => {
    if (!result) return

    if (result === 'X') setHumanWins(prev => prev + 1)
    if (result === 'O') setAiWins(prev => prev + 1)
    if (result === 'draw') setDraws(prev => prev + 1)
  }, [result])

  const handlePlay = (index: number) => {
    if (turn !== 'human' || board[index] || result) return

    setBoard(prev => {
      const next = [...prev]
      next[index] = 'X'

      return next
    })
    setTurn('ai')
  }

  const restart = () => {
    setBoard(createBoard())
    setTurn('human')
  }

  const resetAll = () => {
    restart()
    setHumanWins(0)
    setAiWins(0)
    setDraws(0)
  }

  const statusText = (() => {
    if (result === 'X') return 'Voce venceu essa rodada. Milagre desbloqueado.'
    if (result === 'O') return 'A maquina venceu. Como esperado.'
    if (result === 'draw') return 'Empate. A IA nao deixa passar nada.'
    if (turn === 'human') return 'Sua vez (X).'

    return 'Maquina pensando...'
  })()

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Typography variant='h4' sx={{ mb: 1 }}>
              Sobre
            </Typography>
            <Typography variant='body1' sx={{ mb: 3 }}>
              Jogo da velha Nivel Fácil
            </Typography>

            <Box sx={{ display: 'flex', gap: 2.5, flexWrap: 'wrap', mb: 2 }}>
              <Typography variant='h6'>Voce: {humanWins}</Typography>
              <Typography variant='h6'>Maquina: {aiWins}</Typography>
              <Typography variant='h6'>Empates: {draws}</Typography>
            </Box>

            <Typography variant='body2' sx={{ mb: 2 }}>
              {statusText}
            </Typography>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(78px, 96px))',
                gap: 1,
                width: 'fit-content',
                p: 1,
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'divider',
                backgroundColor: 'background.default'
              }}
            >
              {board.map((cell, index) => (
                <Box
                  key={index}
                  onClick={() => handlePlay(index)}
                  sx={{
                    width: { xs: 78, sm: 96 },
                    height: { xs: 78, sm: 96 },
                    borderRadius: 1.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    userSelect: 'none',
                    cursor: !cell && !result && turn === 'human' ? 'pointer' : 'default',
                    border: '1px solid',
                    borderColor: 'divider',
                    backgroundColor: 'background.paper',
                    fontWeight: 800,
                    fontSize: { xs: '2rem', sm: '2.4rem' },
                    color: cell === 'X' ? '#38bdf8' : '#fb7185'
                  }}
                >
                  {cell}
                </Box>
              ))}
            </Box>

            <Box sx={{ mt: 3, display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              <Button variant='contained' onClick={restart}>
                Nova Rodada
              </Button>
              <Button variant='outlined' onClick={resetAll}>
                Zerar Placar
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default SobrePage

import { Box, Flag, MessageSquare, UsersRound } from 'lucide-react'

export const categoriesMeta: Record<string, [typeof Box, string]> = {
  family: [UsersRound, 'Для детей и взрослых'],
  party: [MessageSquare, 'Для встречи с друзьями'],
  strategy: [Flag, 'Планируйте ходы'],
  coop: [Box, 'Играйте сообща'],
}

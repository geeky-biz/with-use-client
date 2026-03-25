'use client'

import { Chip, Stack } from '@mui/material'

export default function TagChipsLeaf({ tags }: { tags: string[] }) {
  return (
    <Stack direction="row" flexWrap="wrap" gap={0.5}>
      {tags.map((tag) => (
        <Chip key={tag} label={tag} size="small" variant="outlined" />
      ))}
    </Stack>
  )
}

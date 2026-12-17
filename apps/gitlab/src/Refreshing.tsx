import { Center, Loader, Stack, Text } from '@mantine/core'

/**
 * What a view shows in place of itself while it is being read again.
 *
 * The whole view rather than a line above it: what was on screen is what is being replaced, and
 * leaving it up while the new answer is fetched — "No branch yet" under a "Refreshing…" — reads as
 * the answer, which is exactly what it may not be.
 */
export function Refreshing({ label = 'Refreshing…' }: { label?: string }) {
  return (
    <Center py="xl">
      <Stack gap="xs" align="center">
        <Loader size="sm" />
        <Text size="sm" c="dimmed">
          {label}
        </Text>
      </Stack>
    </Center>
  )
}

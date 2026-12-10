import { useState, type FormEvent } from "react";
import {
  Container,
  Title,
  Text,
  Paper,
  TextInput,
  Button,
  Stack,
  Group,
  Alert,
  Anchor,
  CopyButton,
} from "@mantine/core";
import { createShortUrl } from "../api/urlService";
import { useAuth } from "../context/AuthContext";
import {type UrlResponse } from "../types/url.types";

export function Home() {
  const [originalUrl, setOriginalUrl] = useState<string>("");
  const [customAlias, setCustomAlias] = useState<string>("");
  const [result, setResult] = useState<UrlResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const { token, isAuthenticated } = useAuth();

  const handleShorten = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);

    try {
      const response = await createShortUrl(
        {
          originalUrl,
          customAlias: customAlias.trim() || undefined,
        },
        token
      );
      setResult(response);
      setCustomAlias("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not shorten URL");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container size="sm" my={50}>
      <Title ta="center" mb="xs">
        Shorten Your Links
      </Title>
      <Text c="dimmed" ta="center" mb="xl">
        {isAuthenticated
          ? "Create unlimited short links and track them in your dashboard."
          : "Guest mode: Create up to 2 short URLs, or login for unlimited links."}
      </Text>

      <Paper withBorder shadow="md" p="lg" radius="md">
        <form onSubmit={handleShorten}>
          <Stack>
            {error && (
              <Alert color="red" variant="light">
                {error}
              </Alert>
            )}

            <TextInput
              label="Original URL"
              placeholder="https://example.com/very-long-url"
              type="url"
              required
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.currentTarget.value)}
            />

            <TextInput
              label="Custom Alias (Optional)"
              placeholder="e.g. my-link"
              value={customAlias}
              onChange={(e) => setCustomAlias(e.currentTarget.value)}
            />

            <Button type="submit" loading={loading}>
              Shorten URL
            </Button>
          </Stack>
        </form>

        {result && (
          <Paper withBorder p="md" mt="lg" radius="sm" bg="gray.0">
            <Text size="sm" c="dimmed" mb={4}>
              Shortened URL:
            </Text>
            <Group justify="space-between" wrap="nowrap">
              <Anchor href={result.shortUrl} target="_blank" rel="noreferrer" fw={600}>
                {result.shortUrl}
              </Anchor>
              <CopyButton value={result.shortUrl}>
                {({ copied, copy }) => (
                  <Button size="xs" variant={copied ? "filled" : "light"} onClick={copy}>
                    {copied ? "Copied" : "Copy"}
                  </Button>
                )}
              </CopyButton>
            </Group>
          </Paper>
        )}
      </Paper>
    </Container>
  );
}
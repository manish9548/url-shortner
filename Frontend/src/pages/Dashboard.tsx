import { useEffect, useState } from "react";
import { Container, Title, Table, Paper, Text, Anchor, Alert, Group, Button } from "@mantine/core";
import { Link } from "react-router-dom";
import { getMyUrls } from "../api/urlService";
import { useAuth } from "../context/AuthContext";
import type { UrlResponse } from "../types/url.types";
import { LoadingSpinner } from "../components/LoadingSpinner";

export function Dashboard() {
  const [urls, setUrls] = useState<UrlResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const { token, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated || !token) {
      setLoading(false);
      return;
    }

    const fetchUrls = async () => {
      try {
        const data = await getMyUrls(token);
        setUrls(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load URLs");
      } finally {
        setLoading(false);
      }
    };

    fetchUrls();
  }, [token, isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <Container size="sm" my={50}>
        <Alert color="yellow" title="Login Required">
          Please login to view your created short URLs.
          <Group mt="md">
            <Button component={Link} to="/login" size="xs">
              Go to Login
            </Button>
          </Group>
        </Alert>
      </Container>
    );
  }

  return (
    <Container size="lg" my={40}>
      <Group justify="space-between" mb="lg">
        <Title order={2}>My Shortened URLs</Title>
        <Button component={Link} to="/">
          + Create New
        </Button>
      </Group>

      {loading && <LoadingSpinner />}

      {error && (
        <Alert color="red" mb="md">
          {error}
        </Alert>
      )}

      {!loading && !error && urls.length === 0 && (
        <Paper withBorder p="xl" ta="center">
          <Text c="dimmed">You haven&apos;t created any short URLs yet.</Text>
        </Paper>
      )}

      {!loading && urls.length > 0 && (
        <Paper withBorder shadow="xs" radius="md" style={{ overflowX: "auto" }}>
          <Table striped highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Short URL</Table.Th>
                <Table.Th>Original URL</Table.Th>
                <Table.Th>Short Code</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {urls.map((item) => (
                <Table.Tr key={item.shortCode}>
                  <Table.Td>
                    <Anchor href={item.shortUrl} target="_blank" rel="noreferrer">
                      {item.shortUrl}
                    </Anchor>
                  </Table.Td>
                  <Table.Td>
                    <Text lineClamp={1} maw={400}>
                      {item.originalUrl}
                    </Text>
                  </Table.Td>
                  <Table.Td>{item.shortCode}</Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Paper>
      )}
    </Container>
  );
}
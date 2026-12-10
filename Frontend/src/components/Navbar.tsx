import { Group, Button, Text, Container, Box } from "@mantine/core";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function Navbar() {
  const { isAuthenticated, email, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Box component="header" py="md" style={{ borderBottom: "1px solid #e9ecef" }}>
      <Container size="lg">
        <Group justify="space-between">
          <Text
            component={Link}
            to="/"
            fw={700}
            size="xl"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            Shortify
          </Text>

          <Group gap="sm">
            {isAuthenticated ? (
              <>
                <Text size="sm" c="dimmed" visibleFrom="xs">
                  {email}
                </Text>
                <Button component={Link} to="/dashboard" variant="light">
                  My URLs
                </Button>
                <Button color="red" variant="subtle" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button component={Link} to="/login" variant="subtle">
                  Login
                </Button>
                <Button component={Link} to="/register">
                  Register
                </Button>
              </>
            )}
          </Group>
        </Group>
      </Container>
    </Box>
  );
}
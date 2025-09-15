"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Box, TextField, Button, Typography } from "@mui/material";

export default function RetailerRegister() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [storeName, setStoreName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();

  const handleRegister = async () => {
    if (!email || !password || !name || !storeName)
      return setError("All fields are required");

    setError("");
    setSuccess("");

    const res = await fetch("/api/retailer/register", {
      method: "POST",
      body: JSON.stringify({ email, password, name, storeName }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Registration failed");
    } else {
      setSuccess("Registered successfully! Redirecting to login...");
      setTimeout(() => router.push("/auth/retailer-login"), 1500);
    }
  };

  return (
    <Box
      maxWidth={400}
      mx="auto"
      mt={10}
      p={3}
      border="1px solid #ccc"
      borderRadius={2}
    >
      <Typography variant="h5" mb={2}>
        Retailer Registration
      </Typography>
      <TextField
        label="Name"
        fullWidth
        value={name}
        onChange={(e) => setName(e.target.value)}
        margin="normal"
      />
      <TextField
        label="Store Name"
        fullWidth
        value={storeName}
        onChange={(e) => setStoreName(e.target.value)}
        margin="normal"
      />
      <TextField
        label="Email"
        fullWidth
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        margin="normal"
      />
      <TextField
        label="Password"
        type="password"
        fullWidth
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        margin="normal"
      />
      {error && <Typography color="error">{error}</Typography>}
      {success && <Typography color="primary">{success}</Typography>}
      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}
        onClick={handleRegister}
      >
        Register
      </Button>
    </Box>
  );
}

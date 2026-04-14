// src/components/CodeXService.jsx
import React from "react";
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Stack,
  Chip,
  Button,
} from "@mui/material";

const projectUrl = "https://quick-show-zpwi.vercel.app/";

export default function CodeXService() {
  return (
    <Box
      id="codex"
      sx={{
        py: 10,
        px: 2,
        background:
          "radial-gradient(circle at top, #3b1d86 0, #050816 45%, #02010a 100%)",
      }}
    >
      <Container maxWidth="lg">
        {/* Title */}
        <Box textAlign="center" mb={6}>
          <Typography
            variant="h4"
            fontWeight={800}
            sx={{ letterSpacing: 2, color: "#ffffff" }}
          >
            QuickShow – College Projects
          </Typography>
          <Box
            sx={{
              width: 80,
              height: 4,
              mt: 1,
              mx: "auto",
              borderRadius: 999,
              background:
                "linear-gradient(90deg, #a855f7, #6366f1, #22d3ee)",
            }}
          />
          <Typography
            variant="body1"
            sx={{ mt: 3, color: "rgba(255,255,255,0.7)" }}
          >
           MERN stack-based ticket booking application for seamless movie discovery, booking experience, and secure payments integration.
          </Typography>
        </Box>

        {/* Card */}
        <Grid container justifyContent="center">
          <Grid item xs={12} md={10}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, md: 4 },
                borderRadius: 4,
                background:
                  "radial-gradient(circle at top left, #1f1635, #050816 70%)",
                border: "1px solid rgba(148, 163, 253, 0.4)",
                boxShadow:
                  "0 0 30px rgba(129, 140, 248, 0.4), 0 20px 40px rgba(0,0,0,0.6)",
              }}
            >
              {/* Tags */}
              <Stack
                direction="row"
                spacing={1}
                flexWrap="wrap"
                mb={3}
                useFlexGap
              >
                <Chip label="MERN Stack" size="small" sx={chipStyle} />
                <Chip label="Live Preview" size="small" sx={chipStyle} />
                <Chip label="Secure Payments" size="small" sx={chipStyle} />
                <Chip label="Instant Access" size="small" sx={chipStyle} />
                <Chip label="JWT Auth" size="small" sx={chipStyle} />
                <Chip label="Stripe Payments" size="small" sx={chipStyle} />
              </Stack>

              <Typography
                variant="h6"
                fontWeight={600}
                sx={{ color: "#e5e7eb", mb: 1.5 }}
              >
                What I built
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(209,213,219,0.85)",
                  mb: 3,
                  lineHeight: 1.8,
                }}
              >
                QuickShow is a MERN stack movie ticket booking platform featuring JWT authentication, Stripe payment integration, SMTP email notifications via Nodemailer, real-time seat allocation with auto-release, and a powerful admin panel for complete control over movies, shows, and bookings.
              </Typography>

              <Typography
                variant="h6"
                fontWeight={600}
                sx={{ color: "#e5e7eb", mb: 1.5 }}
              >
                My responsibilities
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "rgba(209,213,219,0.85)", mb: 4 }}
              >
                I designed and developed the entire application: database
                schema, REST APIs, protected routes, payment flow, file hosting,
                and a modern responsive UI that matches a real-world SaaS
                product.
              </Typography>

              {/* CTA Buttons */}
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                alignItems={{ xs: "stretch", sm: "center" }}
              >
                <Button
                  component="a"
                  href={projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="contained"
                  sx={{
                    flex: 1,
                    py: 1.4,
                    borderRadius: 999,
                    fontWeight: 600,
                    textTransform: "none",
                    fontSize: 16,
                    background:
                      "linear-gradient(90deg,#a855f7,#6366f1,#22d3ee)",
                    
                    "&:hover": {
                      boxShadow:
                        "0 12px 30px rgba(67, 60, 197, 0.8),0 0 15px rgba(129,140,248,0.9)",
                      transform: "translateY(-2px)",
                    },
                    transition: "all 0.35s ease",
                  }}
                >
                  QuickShow
                </Button>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

const chipStyle = {
  bgcolor: "rgba(15,23,42,0.9)",
  borderRadius: 999,
  border: "1px solid rgba(129,140,248,0.6)",
  color: "#e5e7eb",
  fontSize: 12,
};

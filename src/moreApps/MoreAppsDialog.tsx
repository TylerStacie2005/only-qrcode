import { Box, Button, Dialog, DialogContent, DialogTitle, Stack, Typography } from "@mui/material";
import { detectStorePlatform, otherApps, storeUrlFor } from "./catalog";

export const MORE_APPS_LABEL = "More games and apps";

async function openStore(url: string) {
  try {
    const { openUrl } = await import("@tauri-apps/plugin-opener");
    await openUrl(url);
  } catch {
    // Not running inside Tauri (browser dev).
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

interface MoreAppsDialogProps {
  open: boolean;
  onClose: () => void;
  /** This app's slug in the catalog, so it leaves itself out of the list. */
  self: string;
}

/**
 * The studio's other apps, each opening its store page. Colors are fixed here
 * instead of coming from the theme so the screen reads the same in every app.
 */
export function MoreAppsDialog({ open, onClose, self }: MoreAppsDialogProps) {
  const platform = detectStorePlatform();
  const apps = otherApps(self, platform);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      scroll="paper"
      sx={{ "& .MuiDialog-paper": { bgcolor: "#ffffff", color: "#1c1c1e", borderRadius: 3, backgroundImage: "none", outline: "none" } }}
    >
      <DialogTitle sx={{ pb: 0.5, fontSize: 20, fontWeight: 800, color: "#1c1c1e" }}>{MORE_APPS_LABEL}</DialogTitle>
      <DialogContent sx={{ px: 1.5, pb: 1 }}>
        <Typography sx={{ px: 1.5, pb: 1, fontSize: 13, color: "#5f6368" }}>From Simple Choices App Studio</Typography>
        <Stack>
          {apps.map((app) => (
            <Box
              key={app.slug}
              component="button"
              type="button"
              onClick={() => void openStore(storeUrlFor(app, platform) ?? "")}
              aria-label={`Get ${app.name}`}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                width: "100%",
                p: 1.5,
                border: 0,
                borderRadius: 2,
                bgcolor: "transparent",
                color: "inherit",
                font: "inherit",
                textAlign: "left",
                cursor: "pointer",
                "&:hover, &:focus-visible": { bgcolor: "rgba(0,0,0,0.05)" },
              }}
            >
              <Box
                component="img"
                src={app.icon}
                alt=""
                sx={{ width: 56, height: 56, borderRadius: "22%", flexShrink: 0, boxShadow: "0 1px 4px rgba(0,0,0,0.25)" }}
              />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography sx={{ fontSize: 16, fontWeight: 700, lineHeight: 1.25, color: "#1c1c1e" }}>{app.name}</Typography>
                <Typography sx={{ fontSize: 13, lineHeight: 1.3, color: "#5f6368" }}>{app.tagline}</Typography>
              </Box>
              <Box
                component="span"
                sx={{ flexShrink: 0, px: 1.75, py: 0.5, borderRadius: 999, bgcolor: "#e8f0fe", color: "#1558d6", fontSize: 14, fontWeight: 800 }}
              >
                Get
              </Box>
            </Box>
          ))}
        </Stack>
      </DialogContent>
      <Box sx={{ px: 2, pb: 1.5, textAlign: "right" }}>
        <Button onClick={onClose} sx={{ color: "#1558d6", fontWeight: 700 }}>
          Close
        </Button>
      </Box>
    </Dialog>
  );
}

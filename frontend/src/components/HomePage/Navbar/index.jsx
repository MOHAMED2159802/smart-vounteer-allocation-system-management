import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { useMediaQuery, useTheme } from "@mui/material";
import ListPage from "./ListPage";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import AccountCircle from "@mui/icons-material/AccountCircle";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InnerRoutes from "../../../routes/innerRoutes";
import { jwtDecode } from "jwt-decode";

const drawerWidth = 240;

const handleLogout = () => {
  localStorage.removeItem("accessTokenForVolunteer");
  window.location.reload();
  window.location.href = "http://localhost:5173/"
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedListItem, setSelectedListItem] = useState("");
  const [auth, setAuth] = useState(true);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const token = localStorage.getItem("accessTokenForVolunteer");
  const user = jwtDecode(token);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const navigate = useNavigate();

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleListItemClick = (itemName) => {
    if (itemName === selectedListItem) {
      setSelectedListItem("");
    } else {
      setSelectedListItem(itemName);
    }
  };

  const handleSubListItemClick = (itemName) => {
    handleDrawerToggle();
    setSelectedListItem(itemName);
    navigate(`/${itemName}`);
  };

  const theme = useTheme();
  const isSmaller = useMediaQuery(theme.breakpoints.down("sm"));

  const drawer = (
    <div style={{ height: "100vh", backgroundColor: "#aa1910", color: "#fff" }}>
      <Toolbar>
        <Typography
          sx={{
            fontFamily: "Poppins",
            fontWeight: "600",
            fontSize: "18px",
            letterSpacing: "1px",
            padding: "5px 2px",
            textAlign: "center",
          }}
          color={"white"}
        >
          VOLUNTEER MANAGEMENT
        </Typography>
      </Toolbar>
      <Divider sx={{ borderColor: "#fff", opacity: "0.7" }} />
      <ListPage
        selectedListItem={selectedListItem}
        handleListItemClick={handleListItemClick}
        handleSubListItemClick={handleSubListItemClick}
      />
    </div>
  );

  const container = typeof window !== "undefined" ? window.document.body : undefined;

  return (
    <>
      <Box sx={{ display: "flex" }}>
        <CssBaseline />
        <AppBar
          position="fixed"
          sx={{
            width: { sm: `calc(100% - ${drawerWidth}px)` },
            ml: { sm: `${drawerWidth}px` },
            backgroundColor: "#aa1910",
          }}
        >
          <Toolbar>
            {isSmaller && (
              <IconButton
                size="large"
                edge="start"
                color="inherit"
                aria-label="menu"
                sx={{ mr: 2 }}
                onClick={handleDrawerToggle}
              >
                <MenuIcon sx={{ color: "#fff" }} />
              </IconButton>
            )}
            <Typography
              sx={{ fontFamily: "Poppins", fontSize: "18px", flexGrow: 1 }}
              component="p"
            >
              Welcome
            </Typography>
            {auth && (
              <div>
                <IconButton
                  size="large"
                  aria-label="account of current user"
                  aria-controls="menu-appbar"
                  aria-haspopup="true"
                  onClick={handleMenu}
                  color="inherit"
                >
                  <Typography style={{ fontFamily: "Poppins", marginRight: "5px", textTransform: "uppercase" }}>{user.name || user.organizationName}</Typography>
                  <AccountCircle />
                </IconButton>
                <Menu
                  id="menu-appbar"
                  anchorEl={anchorEl}
                  anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                  keepMounted
                  transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                  open={Boolean(anchorEl)}
                  onClose={handleClose}
                >
                  <MenuItem
                    onClick={() => {
                      handleClose();
                      navigate("/");
                    }}
                    sx={{ letterSpacing: "1px" }}
                  >
                    Profile
                  </MenuItem>
                  <MenuItem sx={{ letterSpacing: "1px" }} onClick={handleLogout}>
                    Logout
                  </MenuItem>
                </Menu>
              </div>
            )}
          </Toolbar>
        </AppBar>
        <Box
          component="nav"
          sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
          aria-label="mailbox folders"
        >
          <Drawer
            container={container}
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true,
            }}
            sx={{
              display: { xs: "block", sm: "none" },
              "& .MuiDrawer-paper": {
                boxSizing: "border-box",
                width: drawerWidth,
              },
            }}
          >
            {drawer}
          </Drawer>
          <Drawer
            variant="permanent"
            sx={{
              display: { xs: "none", sm: "block" },
              "& .MuiDrawer-paper": {
                boxSizing: "border-box",
                width: drawerWidth,
              },
            }}
            open
          >
            {drawer}
          </Drawer>
        </Box>
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            width: { sm: `calc(100% - ${drawerWidth}px)` },
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{ marginTop: "50px", boxSizing: "border-box" }}
          >
            <InnerRoutes />
          </div>
        </Box>
      </Box>
    </>
  );
}

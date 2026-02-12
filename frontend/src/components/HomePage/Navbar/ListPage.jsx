import React from "react";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import { jwtDecode } from "jwt-decode";

const ListPage = ({ handleSubListItemClick }) => {
  const token = localStorage.getItem("accessTokenForVolunteer");
  const user = token ? jwtDecode(token) : null;

  const listItems = [
    {
      roles: ["organization"],
      text: "Volunteer Directory",
      path: "volunteerList",
    },
    {
      roles: ["organization"],
      text: "Create Event",
      path: "createPost",
    }, {
      roles: ["organization"],
      text: "Event History",
      path: "prevPost"
    }, {
      roles: ["volunteer"],
      text: "Help Desk",
      path: "post"
    }, {
      roles: ["volunteer"],
      text: "My Applications",
      path: "applied"
    }, {
      roles: ["volunteer"],
      text: "Approved Event",
      path: "ApprovedEvent"
    }, {
      roles: ["volunteer"],
      text: "Performance Dashboard",
      path: "report"
    },
  ];

  return (
    <List
      sx={{
        marginTop: "5px",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      {listItems.map(
        ({ roles, text, path }) =>
          roles.includes(user.type) && (
            <ListItemButton
              key={path}
              sx={{
                padding: "10px",
              }}
              onClick={() => handleSubListItemClick(path)}
            >
              <Typography style={{fontFamily:"Poppins",margin:"5px 0px"}}>{text}</Typography>
            </ListItemButton>
          )
      )}
    </List>
  );
};

export default ListPage;

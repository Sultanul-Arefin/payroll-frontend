import { Box } from "@mui/system";
import Divider from "@mui/material/Divider";
import AssignmentIcon from "@mui/icons-material/Assignment";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import { Link } from "react-router-dom";
import _ from "@lodash";

function ProjectItem({ board }) {
  return (
    <Card
      component={Link}
      to={`/tasklist/${board.id}`}
      role="button"
      className="flex flex-col items-start w-full h-full p-24 hover:shadow-lg"
    >
      <div className="flex flex-col flex-auto justify-start items-start w-full">
        <Box
          sx={{
            backgroundColor: "secondary.light",
            color: "secondary.dark",
          }}
          className="flex items-center justify-center p-16 rounded-full"
        >
          <AssignmentIcon></AssignmentIcon>
        </Box>

        <Typography className="mt-20 text-lg font-medium leading-5">
          {board.project_title}
        </Typography>

        <Typography className="mt-2 line-clamp-2 text-secondary">
          {board.project_description}
        </Typography>

        <Divider className="w-48 mt-24 h-2" />
      </div>
      {/* <div className="flex flex-col flex-auto justify-end w-full">
        {Boolean(boardMembers?.length) && (
          <>
            <div className="flex items-center mt-24 -space-x-6">
              <AvatarGroup max={4}>
                {boardMembers.map((member, index) => (
                  <Avatar key={index} alt="member" src={member.avatar} />
                ))}
              </AvatarGroup>
            </div>
          </>
        )}

        <div className="flex items-center mt-24 text-md font-md">
          <Typography color="text.secondary">Edited:</Typography>
          <Typography className="mx-4 truncate">
            {formatDistance(new Date(board.lastActivity), new Date(), { addSuffix: true })}
          </Typography>
        </div>
      </div> */}
      
    </Card>
  );
}

export default ProjectItem;

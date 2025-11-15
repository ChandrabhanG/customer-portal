import React, { useState } from 'react';
import project from "../assets/project.mp4"; // adjust path as needed
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  IconButton,
  Tabs,
  Tab,
  Card,
  CardContent,
  Button,
  Chip,
  CardMedia,
  LinearProgress,
  Paper,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,TextField,
  FormControl, InputLabel, Select, MenuItem,  Accordion,
  AccordionSummary,
  AccordionDetails,
  Menu,
  Tooltip,
  Dialog,
  Fade,
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
  CalendarToday as CalendarIcon,
  AccountBalance as AccountBalanceIcon,
  // PlayArrow as PlayArrowIcon,
} from '@mui/icons-material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import VisibilityIcon from "@mui/icons-material/Visibility";
import DescriptionIcon from "@mui/icons-material/Description";
import ReceiptIcon from "@mui/icons-material/Receipt";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CloseIcon from "@mui/icons-material/Close";
import { LogOut } from 'lucide-react';
import Notes from "@mui/icons-material/StickyNote2";
import Email from "@mui/icons-material/Email";
import Call from "@mui/icons-material/Call";
import Task from "@mui/icons-material/Task";
import GroupsIcon from '@mui/icons-material/Groups';
import ActionDialog from "../components/ActionDialog"; 


import ExpandMore from "@mui/icons-material/ExpandMore";
import EventIcon from "@mui/icons-material/Event";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import BugReportIcon from "@mui/icons-material/BugReport";


interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

interface SubTabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

interface VibeConnectPortalProps {
  onLogout: () => void;
}

// Define a type for each unit’s financial data
interface FinancialRecord {
  project: string;
  totalDemandRaised: number;
  totalDemandPaid: number;
  dueDate: string;
  payableAmount: number;
  progress: number;
  registrationDate: string;
}

// Each unit’s financial data (mock data for example)
const financialData: Record<string, FinancialRecord> = {
  "A-502": {
    project: "Sky Heights Development",
    totalDemandRaised: 28.0,
    totalDemandPaid: 8.0,
    dueDate: "20 Jun 2025",
    payableAmount: 3.68,
    progress: 28.6,
     registrationDate: "15/03/2024",
  },
  "B-702": {
    project: "Sky Heights Extension",
    totalDemandRaised: 35.0,
    totalDemandPaid: 12.0,
    dueDate: "15 Jul 2025",
    payableAmount: 4.25,
    progress: 34.3,
    registrationDate: "22/04/2024",
  },
  "C-304": {
    project: "Sky Greens",
    totalDemandRaised: 22.0,
    totalDemandPaid: 9.0,
    dueDate: "01 May 2025",
    payableAmount: 2.55,
    progress: 40.9,
    registrationDate: "10/02/2024",
  },
  "D-1002": {
    project: "Sky Towers",
    totalDemandRaised: 50.0,
    totalDemandPaid: 25.0,
    dueDate: "10 Dec 2025",
    payableAmount: 5.75,
    progress: 50.0,
    registrationDate: "05/01/2024",
  },
};

const progressData = [
  {
    date: "29/09/2025",
    time: "05:20 pm",
    desc: "Staircase core shuttering aligned and approved by site engineer.",
    img: "https://thumbs.dreamstime.com/b/building-progress-4346896.jpg", // staircase formwork
  },
  {
    date: "28/09/2025",
    time: "01:35 pm",
    desc: "Concrete pour scheduled for shear wall section — QA checklist completed.",
    img: "https://thumbs.dreamstime.com/z/construction-workers-actively-building-new-commercial-structure-showcasing-modern-architecture-elements-ongoing-work-387105858.jpg", // concrete pour
  },
  {
    date: "27/09/2025",
    time: "09:10 am",
    desc: "Column reinforcement up to 2nd podium level in progress.",
    img: "https://thumbs.dreamstime.com/b/building-construction-1187848.jpg", // column rebar
  },
];



function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div hidden={value !== index} {...other}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

interface SubTabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function SubTabPanel(props: SubTabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div hidden={value !== index} {...other}>
      {value === index && <Box>{children}</Box>}
    </div>
  );
}

export default function VibeConnectPortal({ onLogout }: VibeConnectPortalProps) {
  const [mainTab, setMainTab] = useState(0);
  const [subTab, setSubTab] = useState(0);
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

const [dialogType, setDialogType] = useState<
    "note" | "email" | "call" | "task" | "meeting" | null
  >(null);

const [selectedUnit, setSelectedUnit] = useState({
  tower: "Tower A",
  floor: "5th Floor",
  unitNo: "A-502",
});
const projectName = "Sky Heights";

const unitOptions = [
  { tower: "Tower A", floor: "5th Floor", unitNo: "A-502" },
  { tower: "Tower B", floor: "7th Floor", unitNo: "B-702" },
  { tower: "Tower C", floor: "3rd Floor", unitNo: "C-304" },
  { tower: "Tower D", floor: "10th Floor", unitNo: "D-1002" },
];

  const handleMainTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setMainTab(newValue);
  };

  const handleSubTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setSubTab(newValue);
  };

const handleSelectUnit = (unit: { tower: string; floor: string; unitNo: string }) => {
  setSelectedUnit(unit);
  setAnchorEl(null);
};

// const handleLogout = () => {
//     onLogout();
//   };

const handleLogout = () => {
  localStorage.removeItem("loggedInUser");
   onLogout(); // ✅ call the prop function
};

    const [open, setOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");

  const handleOpen = (img: string) => {
    setSelectedImage(img);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedImage("");
  };


  return (
    <Box sx={{ display: 'flex', height: '100vh', bgcolor: '#f5f5f5' }}>
      {/* App Bar with Rounded Bottom */}
      <AppBar 
        position="fixed" 
        sx={{ 
          bgcolor: 'white', 
          zIndex: 1201,
          borderBottomLeftRadius: 24,
          borderBottomRightRadius: 24,
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
        }}
      >
<Toolbar
sx={{
      minHeight: 100, // ✅ Increase height (default is 64px on desktop)
      px: 4,          // Optional: adds horizontal padding
    }}
>
  {/* Left side — Logo */}
  <Box
    component="img"
    src="https://www.arvindsmartspaces.com/wp-content/uploads/2022/08/arvind-logo.png"
    alt="Arvind Logo"
    sx={{
      height: 70,
      objectFit: 'contain',
    }}
  />

  {/* Spacer to push icons to right */}
  <Box sx={{ flexGrow: 1 }} />

  {/* Right side — Icons */}
  <Box>
    {/* WhatsApp Icon */}
    <IconButton
      sx={{
        '&:hover': { bgcolor: 'rgba(37, 211, 102, 0.1)' }, // WhatsApp green hover
        color: '#25D366', // WhatsApp brand color
      }}
      onClick={() => window.open('https://wa.me/917968267000', '_blank')} // 👈 your WhatsApp link
    >
      <WhatsAppIcon />
    </IconButton>
    <IconButton
      sx={{
        '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' },
        color: "#98baddff", // orange
        mr: 0,
      }}
    >
      <NotificationsIcon />
    </IconButton>

    <IconButton
      sx={{
        '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' },
        color: "#1976d2", // blue
        mr: 1,
      }}
    >
      <SettingsIcon />
    </IconButton>
   <IconButton 
   onClick={handleLogout}

  sx={{
        '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' },
        color: "#1976d2", // blue
        mr: 1,
      }}
    >

        <LogOut size={20} />
       </IconButton>
    
  </Box>
</Toolbar>


      </AppBar>
     <Card sx={{p:1 , width: 427,overflow: 'auto',}}>
      {/* Left Sidebar */}
      <Box
  sx={{
    width: 307,
    bgcolor: 'white',
    mt: 9,
    overflow: 'auto',
    borderRadius: 4, // 👈 rounds all corners (can also use '24px')
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)', // 👈 gives card effect
    border: '1px solid #e0e0e0', // optional subtle border
  }}
>
        <Box sx={{ p: 1, textAlign: 'center' }}>
          <Avatar
            sx={{ 
              width: 100, 
              height: 100, 
              mx: 'auto', 
              mb: 2,
              border: '4px solid #f5f5f5',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              fontSize: '2.5rem',
              bgcolor: 'darkgray',
              fontWeight: 600
            }}
            src="https://i.pravatar.cc/150?img=12"
          >
          </Avatar>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
            Anurag Sharma
          </Typography>
        
          <Typography variant="body2" color="text.secondary" sx={{ mb:1, fontSize: '0.85rem' }}>
            anuragsharma@21.gmail.com
          </Typography>

        </Box>
       
{/* Action Icons With Page Name Below */} 
<Box
  sx={{
    display: "flex",
    justifyContent: "space-around",
    mt: 0,
    mb: 3,
    px: 2,
    textAlign: "center"
  }}
>

  {/* Notes */}
  <Box onClick={() => setDialogType("note")} sx={{ display: "flex", flexDirection: "column", alignItems: "center",cursor: "pointer" }}>
    <IconButton size="small">
      <Notes sx={{ fontSize: 28 }} />
    </IconButton>
    <Typography sx={{ fontSize: 12, fontWeight: 520 }}>Notes</Typography>
  </Box>

  {/* Email */}
  <Box onClick={() => setDialogType("email")} sx={{ display: "flex", flexDirection: "column", alignItems: "center",cursor: "pointer" }}>
    <IconButton size="small">
      <Email sx={{ fontSize: 28 }} />
    </IconButton>
    <Typography sx={{ fontSize: 12, fontWeight: 520 }}>Email</Typography>
  </Box>

  {/* Call */}
  <Box onClick={() => setDialogType("call")} sx={{ display: "flex", flexDirection: "column", alignItems: "center",cursor: "pointer" }}>
    <IconButton size="small">
      <Call sx={{ fontSize: 28 }} />
    </IconButton>
    <Typography sx={{ fontSize: 12, fontWeight: 520 }}>Call</Typography>
  </Box>

  {/* Task */}
  <Box onClick={() => setDialogType("task")} sx={{ display: "flex", flexDirection: "column", alignItems: "center",cursor: "pointer" }}>
    <IconButton size="small">
      <Task sx={{ fontSize: 28 }} />
    </IconButton>
    <Typography sx={{ fontSize: 12, fontWeight: 520 }}>Task </Typography>
  </Box>

{/* meeting  */}
   {/* Meeting */}
<Box
  onClick={() => setDialogType("meeting")}
  sx={{
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    cursor: "pointer",
  }}
>
  <IconButton size="small">
    <GroupsIcon sx={{ fontSize: 28 }} />
  </IconButton>
  <Typography sx={{ fontSize: 12, fontWeight: 520 }}>Meeting</Typography>
</Box>

</Box>

   {/* Dialog Rendering */}
      {dialogType && (
        <ActionDialog
          open={Boolean(dialogType)}
          onClose={() => setDialogType(null)}
          type={dialogType}
        />
      )}


        <Box sx={{ px: 2 }}>
          <Button
            fullWidth
            variant="contained"
            sx={{
              bgcolor: 'darkgray',
              color: 'white',
              mb: 2,
              py: 1.2,
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: 2,
              '&:hover': { bgcolor: 'gray' },
            }}
          >
            Tower Details
          </Button>

          <CardContent sx={{ py: 2 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Typography variant="subtitle2" fontWeight={600} color="text.secondary">
            Unit Details
          </Typography>

          {/* Tower/Unit Selection Menu */}
          <Tooltip title="Select Tower / Unit">
            <IconButton size="small" onClick={(e) => setAnchorEl(e.currentTarget)}>
              <ExpandMoreIcon />
            </IconButton>
          </Tooltip>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
          >
            {unitOptions.map((unit, idx) => (
              <MenuItem key={idx} onClick={() => handleSelectUnit(unit)}>
                {unit.tower} — {unit.unitNo} ({unit.floor})
              </MenuItem>
            ))}
          </Menu>
        </Box>

        {/* Project */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
          <Typography variant="caption" color="text.secondary" fontWeight={600}>
            Project:
          </Typography>
          <Typography variant="caption" fontWeight={500}>
            {projectName}
          </Typography>
        </Box>

        {/* Tower */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
          <Typography variant="caption" color="text.secondary" fontWeight={600}>
            Tower:
          </Typography>
          <Typography variant="caption" fontWeight={500}>
            {selectedUnit.tower}
          </Typography>
        </Box>

        {/* Floor */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
          <Typography variant="caption" color="text.secondary" fontWeight={600}>
            Floor:
          </Typography>
          <Typography variant="caption" fontWeight={500}>
            {selectedUnit.floor}
          </Typography>
        </Box>

        {/* Unit */}
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="caption" color="text.secondary" fontWeight={600}>
            Unit No.:
          </Typography>
          <Typography variant="caption" fontWeight={500}>
            {selectedUnit.unitNo}
          </Typography>
        </Box>
      </CardContent>

          <Button
            fullWidth
            variant="contained"
            sx={{
              bgcolor: 'darkgray',
              color: 'white',
              mb: 2,
              py: 1.2,
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: 2,
              '&:hover': { bgcolor: 'gray' },
            }}
          >
            Booking Details
          </Button>

          <Card sx={{ mb: 2, boxShadow: 'none', bgcolor: '#f9f9f9', borderRadius: 2 }}>
            <CardContent sx={{ py: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Agreement Value:
                </Typography>
                <Typography variant="caption" fontWeight={500}>
                  ₹45.00 L
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Source of Booking:
                </Typography>
                <Typography variant="caption" fontWeight={500}>
                  Direct
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Date Of Booking:
                </Typography>
                <Typography variant="caption" fontWeight={500}>
                  15/03/2024
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Carpet Area:
                </Typography>
                <Typography variant="caption" fontWeight={500}>
                  1250 sq.ft
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  No. of Car Parking:
                </Typography>
                <Typography variant="caption" fontWeight={500}>
                  2
                </Typography>
              </Box>
            </CardContent>
          </Card>

          <Button
            fullWidth
            variant="contained"
            sx={{
              bgcolor: 'darkgray',
              color: 'white',
              mb: 2,
              py: 1.2,
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: 2,
              '&:hover': { bgcolor: 'gray' },
            }}
          >
            Application Details
          </Button>

          <Card sx={{ mb: 2, boxShadow: 'none', bgcolor: '#f9f9f9', borderRadius: 2 }}>
            <CardContent sx={{ py: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  First Name:
                </Typography>
                <Typography variant="caption" fontWeight={500}>
                  Anurag
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Last Name:
                </Typography>
                <Typography variant="caption" fontWeight={500}>
                  Sharma
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Email Id:
                </Typography>
                <Typography variant="caption" fontWeight={500} sx={{ fontSize: '0.75rem' }}>
                  anuragsharma@21.gmail.com
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Phone:
                </Typography>
                <Typography variant="caption" fontWeight={500}>
                  +91 98765 43210
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Address:
                </Typography>
                <Typography variant="caption" fontWeight={500} sx={{ textAlign: 'right', maxWidth: '60%' }}>
                  Mumbai, Maharashtra
                </Typography>
              </Box>
            </CardContent>
          </Card>

          <Button
            fullWidth
            variant="contained"
            sx={{
              bgcolor: 'darkgray',
              color: 'white',
              mb: 2,
              py: 1.2,
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: 2,
              '&:hover': { bgcolor: 'gray' },
            }}
          >
            Customer Summary
          </Button>

         <Card sx={{ mb: 3, boxShadow: "none", bgcolor: "#f9f9f9", borderRadius: 2 }}>
  <CardContent sx={{ py: 2 }}>
    {(() => {
      const data = financialData[selectedUnit.unitNo];
      return (
        <>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Total Demand Raised:
            </Typography>
            <Typography variant="caption" fontWeight={500}>
              ₹{data?.totalDemandRaised.toFixed(2)} L
            </Typography>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Total Demand Paid:
            </Typography>
            <Typography variant="caption" fontWeight={500}>
              ₹{data?.totalDemandPaid.toFixed(2)} L
            </Typography>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Registration Date:
            </Typography>
            <Typography variant="caption" fontWeight={500}>
              {data?.registrationDate || "-"}
            </Typography>
          </Box>
        </>
      );
    })()}
  </CardContent>
</Card>

        </Box>
      </Box>
      </Card>

      {/* Center Content */}
      <Box sx={{ flexGrow: 1, mt: 9, overflow: 'auto', display: 'flex', flexDirection: 'column' }}>
        {/* Video Section */}
        <Box sx={{ p: 3 }}>
          <Paper 
            sx={{ 
              width: '100%',
              maxWidth: 900,
              aspectRatio: '12/5',
              bgcolor: '#000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 3,
              boxShadow: '0 8px 24px rgba(0,0,0,0.12)'
            }}
          >
         <video
  controls
  autoPlay
  muted
  loop
  style={{
    width: "100%",
    height: "100%",
    objectFit: "cover", // fills area, crops excess
  }}
  poster="https://via.placeholder.com/1600x900/1e3a5f/ffffff?text=Welcome+to+Vibe+Connect"
>
  <source src={project} type="video/mp4" />
  Your browser does not support the video tag.
</video>


          </Paper>
        </Box>

        {/* Tabs Section */}
<Box sx={{ borderBottom: 1, borderColor: 'divider', px: 3 }}>
  <Tabs
    value={mainTab}
    onChange={handleMainTabChange}
    variant="scrollable"              // 🔹 Makes tabs scrollable
    scrollButtons="auto"              // 🔹 Shows scroll buttons automatically
    allowScrollButtonsMobile          // 🔹 Enables scroll on mobile
    sx={{
      '& .MuiTabs-scrollButtons': {
        color: 'primary.main',        // optional: style scroll buttons
      },
      '& .MuiTab-root': {
        textTransform: 'none',
        fontWeight: 500,
        fontSize: '0.9rem',
        minWidth: 120,                // 🔹 Ensures tabs don’t shrink too small
      },
      '& .Mui-selected': {
        fontWeight: 600,
      },
    }}
  >
    <Tab label="Financial Details" />
    <Tab label="Construction Progress" />
    <Tab label="Communication" />
    <Tab label="Project & Referrals" />
    <Tab label="Help Desk" />
    <Tab label="Project Bank Approvals" />
    
  </Tabs>
</Box>


  {/* --------------------------------------------Financial Details ----------------------------------------------- */}

        <TabPanel value={mainTab} index={0}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",  // horizontal center
              alignItems: "center",      // vertical center
              backgroundColor: "transparent", // optional
              flexDirection: "column",
              
            }}
          >
                {/** 🔽 Get selected unit’s financial data dynamically */}
    {(() => {
      const data = financialData[selectedUnit.unitNo];
      return (
          <Card
            sx={{
              maxWidth: 700,
               width: "100%",
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            // background: 'linear-gradient(135deg, #f9c74f 0%, #f3a043 100%)',
              color: 'white',
              borderRadius: 3,
            //   boxShadow: '0 8px 24px rgba(102,126,234,0.3)'
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                {selectedUnit.unitNo}
              </Typography>
              <Typography variant="body2" sx={{ mb: 3, opacity: 0.9 }}>
                {data?.project || "No project info"}
              </Typography>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Box>
                  <Typography variant="caption" sx={{ opacity: 0.9, display: 'block', mb: 0.5 }}>
                    Total Demand Raised
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                   ₹{data?.totalDemandRaised.toFixed(2)} L
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant="caption" sx={{ opacity: 0.9, display: 'block', mb: 0.5 }}>
                    Total Demand Paid
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    ₹{data?.totalDemandPaid.toFixed(2)} L
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 600 }}>
                    Payment Progress
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 600 }}>
                    {data?.progress || 0}%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={data?.progress || 0}
                  sx={{
                    height: 10,
                    borderRadius: 5,
                    bgcolor: 'rgba(255,255,255,0.25)',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: 'white',
                      borderRadius: 5
                    },
                  }}
                />
              </Box>

              <Box 
                sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  bgcolor: 'rgba(255,255,255,0.15)',
                  borderRadius: 2,
                  p: 2
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CalendarIcon sx={{ fontSize: 18 }} />
                  <Box>
                    <Typography variant="caption" sx={{ opacity: 0.8, display: 'block' }}>
                      Due Date
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {data?.dueDate || "-"}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AccountBalanceIcon sx={{ fontSize: 18 }} />
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="caption" sx={{ opacity: 0.8, display: 'block' }}>
                      Amount Payable
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                       ₹{data?.payableAmount.toFixed(2)} L
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </CardContent>
          </Card>
            );
    })()}
          <br />

     {/* --- 4 Card Actions Section (Flex Layout Instead of Grid) --- */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: 1,
          maxWidth: 900,
          width: "100%",
          mt: 2,
        }}
      >
        {[
          { icon: <DescriptionIcon sx={{ fontSize: 40 }} />, label: "Demand Letter" },
          { icon: <ReceiptIcon sx={{ fontSize: 40 }} />, label: "Payment Receipt" },
          { icon: <MenuBookIcon sx={{ fontSize: 40 }} />, label: "Customer Ledger" },
          { icon: <ShowChartIcon sx={{ fontSize: 40 }} />, label: "Interest Ledger" },
        ].map((item, index) => (
          <Paper
            key={index}
            elevation={0}
            sx={{
              width: 170,
              height: 150,
              p: 3,
              border: "1px solid #e0e0e0",
              borderRadius: 2,
              textAlign: "center",
              cursor: "pointer",
              transition: "0.3s",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                transform: "translateY(-8px)",
              },
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {item.icon}
            <Typography variant="subtitle2" sx={{ mt: 1, fontWeight: 600 }}>
              {item.label}
            </Typography>
          </Paper>
        ))}
      </Box>
          </Box>
        </TabPanel>

          {/* --------------------------------------------construction update ----------------------------------------------- */}

                <TabPanel value={mainTab} index={1}>
      <Box sx={{ maxWidth: 720, mx: "auto", mt: 2 }}>
        <Typography
          variant="h6"
          sx={{ fontWeight: 600, mb: 3, color: "text.primary" }}
        >
          Progress
        </Typography>

        {/* Timeline */}
        <Box
          sx={{
            position: "relative",
            pl: 3,
            "&::before": {
              content: '""',
              position: "absolute",
              left: 16,
              top: 0,
              bottom: 0,
              width: "2px",
              backgroundColor: "#f3c57b",
            },
          }}
        >
          {progressData.map((item, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                flexDirection: "column",
                mb: 3,
                position: "relative",
              }}
            >
              {/* Timeline Dot */}
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: "#f3c57b",
                  position: "absolute",
                  left: "-2px",
                  top: 10,
                }}
              />

              {/* Card */}
              <Paper
                elevation={1}
                sx={{
                  borderRadius: 3,
                  p: 4,
                  ml: 4,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 2,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  },
                }}
              >
                {/* Text Section */}
                <Box sx={{ flex: 1 }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      mb: 1,
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{ color: "#f3c57b", fontWeight: 600 }}
                    >
                      {item.date}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: "gray", fontWeight: 500 }}
                    >
                      {item.time}
                    </Typography>
                  </Box>

                  <Typography
                    variant="body2"
                    sx={{
                      color: "text.primary",
                      lineHeight: 1.6,
                      whiteSpace: "pre-line",
                    }}
                  >
                    {item.desc}
                  </Typography>
                </Box>

                {/* Clickable Image */}
                <Box
                  component="img"
                  src={item.img}
                  alt="progress"
                  onClick={() => handleOpen(item.img)}
                  sx={{
                    width: 80,
                    height: 60,
                    borderRadius: 2,
                    objectFit: "cover",
                    flexShrink: 0,
                    border: "1px solid #eee",
                    cursor: "pointer",
                    transition: "0.3s",
                    "&:hover": {
                      transform: "scale(1.05)",
                    },
                  }}
                />
              </Paper>
            </Box>
          ))}
        </Box>

        {/* Image Popup Dialog */}
        <Dialog
          open={open}
          onClose={handleClose}
          maxWidth="md"
          PaperProps={{
            sx: {
              borderRadius: 2,
              overflow: "hidden",
              background: "rgba(0,0,0,0.8)",
            },
          }}
          TransitionComponent={Fade}
        >
          <Box sx={{ position: "relative" }}>
            <IconButton
              onClick={handleClose}
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
                color: "white",
                zIndex: 2,
                bgcolor: "rgba(0,0,0,0.3)",
                "&:hover": { bgcolor: "rgba(0,0,0,0.6)" },
              }}
            >
              <CloseIcon />
            </IconButton>
            <Box
              component="img"
              src={selectedImage}
              alt="preview"
              sx={{
                width: "100%",
                height: "auto",
                display: "block",
                maxHeight: "85vh",
                objectFit: "contain",
              }}
            />
          </Box>
        </Dialog>
      </Box>
    </TabPanel>

      {/* --------------------------------------------communication  section ----------------------------------------------- */}

        <TabPanel value={mainTab} index={2}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3,display: 'flex', justifyContent: 'center'  }}>
            <Tabs 
              value={subTab} 
              onChange={handleSubTabChange}
              sx={{
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontWeight: 500
                  
                }
              }}
            >
              <Tab label="Notice Board" />
              <Tab label="Events" />
            </Tabs>
          </Box>

          <SubTabPanel value={subTab} index={0}>
            <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
              <Card sx={{ width: 350, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                      Dear Residents,
                    </Typography>
                    <Chip 
                      label="Active" 
                      color="success" 
                      size="small"
                      sx={{ fontWeight: 600 }}
                    />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Community Meeting
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                    Monthly community meeting to discuss upcoming events and maintenance updates. All residents are welcome to join and participate...
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, pt: 2, borderTop: '1px solid #f0f0f0' }}>
                    <CalendarIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                    <Typography variant="body2" color="text.secondary" fontWeight={600}>
                      13 May 2025
                    </Typography>
                    <Typography variant="body2" color="text.secondary" fontWeight={600}>
                      • 10:00 AM
                    </Typography>
                  </Box>
                </CardContent>
              </Card>

              <Card sx={{ width: 350, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                      Dear Residents,
                    </Typography>
                    <Chip 
                      label="Expired" 
                      color="error" 
                      size="small"
                      sx={{ fontWeight: 600 }}
                    />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Holi Celebration
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                    Thank you for making our Holi celebration colorful and memorable. Looking forward to more community events together...
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, pt: 2, borderTop: '1px solid #f0f0f0' }}>
                    <CalendarIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                    <Typography variant="body2" color="text.secondary" fontWeight={600}>
                      14 Mar 2025
                    </Typography>
                    <Typography variant="body2" color="text.secondary" fontWeight={600}>
                      • 10:00 AM
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Box>

          </SubTabPanel>

          <SubTabPanel value={subTab} index={1}>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Card sx={{ width: 350, position: 'relative', overflow: 'hidden', borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
                <Box
                  sx={{
                    height: 180,
                    backgroundImage: 'url(https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    position: 'relative'
                  }}
                >
                  <Chip 
                    label="Upcoming" 
                    color="success" 
                    size="small"
                    sx={{ 
                      position: 'absolute', 
                      top: 12, 
                      right: 12,
                      fontWeight: 600,
                      boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                    }}
                  />
                </Box>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'block', mb: 1 }}>
                    Dear Residents,
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Diwali Celebration
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                    Join us for the grand Diwali celebration with music, dance, and festive activities for all ages...
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, pt: 2, borderTop: '1px solid #f0f0f0' }}>
                    <CalendarIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                    <Typography variant="body2" color="text.secondary" fontWeight={600}>
                      05 Nov 2025
                    </Typography>
                    <Typography variant="body2" color="text.secondary" fontWeight={600}>
                      • 06:00 PM
                    </Typography>
                  </Box>
                </CardContent>
              </Card>

              <Card sx={{ width: 350, position: 'relative', overflow: 'hidden', borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
                <Box
                  sx={{
                    height: 180,
                    backgroundImage: 'url(https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    position: 'relative'
                  }}
                >
                  <Chip 
                    label="Completed" 
                    size="small" 
                    sx={{ 
                      position: 'absolute', 
                      top: 12, 
                      right: 12, 
                      bgcolor: '#757575', 
                      color: 'white',
                      fontWeight: 600,
                      boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                    }}
                  />
                </Box>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'block', mb: 1 }}>
                    Dear Residents,
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Ganesh Chaturthi
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                    Thank you all for making our Ganesh Chaturthi celebration a grand success with your participation...
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, pt: 2, borderTop: '1px solid #f0f0f0' }}>
                    <CalendarIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                    <Typography variant="body2" color="text.secondary" fontWeight={600}>
                      07 Sep 2025
                    </Typography>
                    <Typography variant="body2" color="text.secondary" fontWeight={600}>
                      • 05:00 PM
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Box>

          </SubTabPanel>
        </TabPanel>

  {/* --------------------------------------------project referrals----------------------------------------------- */}


        <TabPanel value={mainTab} index={3}>
           <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3,display: 'flex', justifyContent: 'center'  }}>
            <Tabs 
              value={subTab} 
              onChange={handleSubTabChange}
              sx={{
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontWeight: 500
                  
                }
              }}
            >
              <Tab label="Other Projects" />
              <Tab label="Referrals" />
            </Tabs>
          </Box>
          {/* ===================== Other Projects Tab ===================== */}
<SubTabPanel value={subTab} index={0}>
  <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap", justifyContent: "center" }}>
    {[
      {
        title: "Lotus Ayana",
        location: "Juhu, Mumbai",
        img: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Lotus Arc One",
        location: "Juhu, Mumbai",
        img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      },
    ].map((item, idx) => (
      <Card
        key={idx}
        sx={{
          width: 350,
          borderRadius: 3,
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        <CardMedia
          component="img"
          height="180"
          image={item.img}
          alt={item.title}
          sx={{
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
            objectFit: "cover",
          }}
        />
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
            {item.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {item.location}
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Button
              variant="text"
              size="small"
              sx={{
                // color: "#1e3a8a",
                fontWeight: 600,
                textTransform: "none",
              }}
            >
              I am Interested →
            </Button>
          </Box>
        </CardContent>
      </Card>
    ))}
  </Box>
</SubTabPanel>
  {/* ===================== Referrals Tab ===================== */}
      <SubTabPanel value={subTab} index={1}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {[
            { name: "Ananya", person: "Anurag Sharma", status: "Processed" },
            { name: "The Arcadian", person: "Aniket Parkar", status: "Approved" },
          ].map((ref, idx) => (
            <Card
              key={idx}
              sx={{
                borderRadius: 3,
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                p: 2.5,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                bgcolor:'lightgray'
              }}
            >
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {ref.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {ref.person}
                </Typography>
              </Box>
              <Chip
                label={ref.status}
                sx={{
                  fontWeight: 600,
                  bgcolor:
                    ref.status === "Approved" ? "#a7e3a7" : "#cfd8e6",
                  color:
                    ref.status === "Approved" ? "#1b5e20" : "#0d47a1",
                }}
              />
            </Card>
          ))}
        </Box>
      </SubTabPanel>
        </TabPanel>

      <TabPanel value={mainTab} index={4}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3,width:755 }}>
   
    {/* Top Summary Cards */}
<Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 1 }}>
  {[
    { label: "Pending", count: 1, color: "error.main" },
    { label: "Complaint", count: 1, color: "primary.main" },
    { label: "Request", count: 0, color: "text.disabled" },
    { label: "Suggestion", count: 0, color: "text.disabled" },
  ].map((item) => (
    <Box
      key={item.label}
      sx={{
        flex: "1 1 100px",
        maxWidth: 180,
        textAlign: "center",
        borderRadius: 4,
        py: 0.6,
        px: 1,
        boxShadow: 1,
        border: `1.5px solid ${item.count ? item.color : "#e0e0e0"}`,
        bgcolor: item.count ? "#fff" : "#f9f9f9",
        transition: "all 0.25s ease", // ✅ Smooth transition
        cursor: "pointer",
        "&:hover": {
          transform: "scale(1.05)", // ✅ Slight zoom on hover
          boxShadow: 3,              // ✅ Elevated shadow
          borderColor: item.color,   // ✅ Highlight border
          bgcolor: "#fafafa",        // ✅ Light hover background
        },
      }}
    >
      <Typography
        variant="body2"
        sx={{ fontWeight: 600, fontSize: 13 }}
      >
        {item.label}
      </Typography>
      <Typography
        variant="body1"
        sx={{
          color: item.color,
          fontWeight: 600,
          fontSize: 18,
        }}
      >
        {item.count}
      </Typography>
    </Box>
  ))}
</Box><br />


    {/* Filter and Search Row */}
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 2,
        mb: 2,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
      <FormControl size="small" sx={{ minWidth: 180 }}>
        <InputLabel>Filter by Status</InputLabel>
        <Select
          value={filter}
          label="Filter by Status"
          onChange={(e) => setFilter(e.target.value)}
          sx={{
            borderRadius: 5,
            fontSize: 14,
            fontWeight: 500,
          }}
        >
          {["All", "Open", "Closed", "Pending", "Completed"].map((status) => (
            <MenuItem key={status} value={status}>
              {status}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      {/* Search */}
      <TextField
        placeholder="Search by Title, Ticket number, Category or Ticket type"
        size="small"
        sx={{ width: 170 }}
      />
    </Box>

      <Box sx={{ flexGrow: 1 }} />

      {/* Add Button */}
      <Button
        variant="outlined"
        sx={{
          borderRadius: 8,
          px: 5,
          textTransform: "none",
          fontWeight: 600,
        }}
         onClick={() => setShowForm(!showForm)} // 👈 toggle form
      >
        Add
      </Button>
    </Box>

     {/* New Ticket Form */}
      {showForm && (
        <Paper
  sx={{
    p: 3,
    mb: 3,
    borderRadius: 3,
    boxShadow: 3,
    backgroundColor: "#fff",
  }}
>
  {/* Header */}
  <Box
    sx={{
      background: "linear-gradient(to right, darkgray)",
      p: 1.5,
      borderRadius: 2,
      mb: 3,
    }}
  >
    <Typography
      variant="h6"
      sx={{ color: "white", textAlign: "center", fontWeight: 600 }}
    >
      New Ticket
    </Typography>
  </Box>

  {/* Requestor Details */}
  <Typography
    variant="subtitle1"
    sx={{ fontWeight: 600, mb: 2, color: "text.primary" }}
  >
    Requestor Details:
  </Typography>

  {/* ======================= Two Column Layout ======================= */}
  <Box
    sx={{
      display: "grid",
      gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
      gap: 2,
      mb: 3,
    }}
  >
    {/* Related To */}
    <Box>
      <Typography
        variant="body2"
        sx={{ mb: 1, fontWeight: 500, color: "text.secondary" }}
      >
        Related To
      </Typography>
      <Select fullWidth defaultValue="" size="small">
        <MenuItem value="area1">Area 1</MenuItem>
        <MenuItem value="area2">Area 2</MenuItem>
      </Select>
    </Box>

    {/* Type Of */}
    <Box>
      <Typography
        variant="body2"
        sx={{ mb: 1, fontWeight: 500, color: "text.secondary" }}
      >
        Type Of
      </Typography>
      <Select fullWidth defaultValue="" size="small">
        <MenuItem value="issue1">Issue Type 1</MenuItem>
        <MenuItem value="issue2">Issue Type 2</MenuItem>
      </Select>
    </Box>

    {/* Categories */}
    <Box>
      <Typography
        variant="body2"
        sx={{ mb: 1, fontWeight: 500, color: "text.secondary" }}
      >
        Categories
      </Typography>
      <Select fullWidth defaultValue="" size="small">
        <MenuItem value="cat1">Category 1</MenuItem>
        <MenuItem value="cat2">Category 2</MenuItem>
      </Select>
    </Box>

    {/* Title */}
    <Box>
      <Typography
        variant="body2"
        sx={{ mb: 1, fontWeight: 500, color: "text.secondary" }}
      >
        Title
      </Typography>
      <TextField
        fullWidth
        size="small"
        placeholder="Enter Title"
        variant="outlined"
      />
    </Box>

    {/* Description */}
    <Box sx={{ gridColumn: "1 / -1" }}>
      <Typography
        variant="body2"
        sx={{ mb: 1, fontWeight: 500, color: "text.secondary" }}
      >
        Description
      </Typography>
      <TextField
        fullWidth
        multiline
        rows={3}
        placeholder="Describe your concern"
        variant="outlined"
      />
    </Box>
  </Box>

  {/* File Upload */}
  <Box sx={{ mb: 3 }}>
    <Typography
      variant="body2"
      sx={{ mb: 1, fontWeight: 500, color: "text.secondary" }}
    >
      Upload Files
    </Typography>
    <Button
      variant="outlined"
      component="label"
      
      sx={{
        borderRadius: 3,
        textTransform: "none",
        color:"gray"
      }}
    >
      Choose Files
      <input type="file" hidden />
    </Button>
  </Box>

  {/* Buttons Right-Aligned */}
  <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
    <Button
      variant="outlined"
      color="primary"
      sx={{ textTransform: "none", borderRadius: 2 ,color:'gray'}}
    >
      Submit
    </Button>
    <Button
      variant="outlined"
      color="primary"
      sx={{ textTransform: "none", borderRadius: 2 }}
      onClick={() => setShowForm(false)} // 👈 hide form
    >
      Cancel
    </Button>
  </Box>
</Paper>

      )}

    {/* Table Section */}

    {!showForm && (
   <TableContainer
  component={Paper}
  sx={{
    borderRadius: 3,
    boxShadow: 3,
  }}
>
  <Table>
    <TableHead sx={{ bgcolor: "darkgray" }}>
      <TableRow>
        {[
          "Action",
          "Ticket num",
          "Customer name",
          "Category",
          "Sub category",
          "Title",
          "Description",
          "Status",
          "Created by",
          "Created on",
          "Ticket type",
          "Total time",
        ].map((header) => (
          <TableCell
            key={header}
            sx={{
              fontWeight: 600,
              color: "white",
              textTransform: "capitalize", // ✅ Ensures first letter capital only
              whiteSpace: "nowrap",        // ✅ Keeps all headers on one row
            }}
          >
            {header}
          </TableCell>
        ))}
      </TableRow>
    </TableHead>

    <TableBody>
      <TableRow>
        <TableCell>
          <IconButton size="small" color="primary">
            <VisibilityIcon />
          </IconButton>
        </TableCell>
        <TableCell>11737</TableCell>
        <TableCell>Mohit Pasi</TableCell>
        <TableCell>Housekeeping</TableCell>
        <TableCell>Cleaning</TableCell>
        <TableCell>User Ticket Test</TableCell>
        <TableCell>User Ticket Description</TableCell>
        <TableCell>Pending</TableCell>
        <TableCell>Mohit Pasi</TableCell>
        <TableCell>28/10/2025</TableCell>
        <TableCell>Complaint</TableCell>
        <TableCell>15 days ago</TableCell>
      </TableRow>
    </TableBody>
  </Table>
</TableContainer>
   )}
  </Box>
</TabPanel>

  {/* --------------------------------------------project approval bank----------------------------------------------- */}

       <TabPanel value={mainTab} index={5}>
  <Box sx={{ p: 2 }}>
  {[
    {
      id: 1,
      name: "ICICI Bank",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu4blF5gq3mzFpwhBJ9sXW-UVMyzsiEjxcdFzNQfm-cg&s",
      project: "Arvind Forreste",
      tower: "Tower 7",
      bankName: "ICICI Bank Ltd",
      apfNumber: "P11362312",
    },
    {
      id: 2,
      name: "Axis Bank",
      logo: "https://pnghdpro.com/wp-content/themes/pnghdpro/download/social-media-and-brands/axis-bank-logo-icon.png",
      project: "Arvind Forreste",
      tower: "Tower 7",
      bankName: "Axis Bank Ltd",
      apfNumber: "P11362312",
    },
    {
      id: 3,
      name: "HDFC Bank",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQj_1OG2yhMLzYsORV2ceGWdPqYXUHpxvaboQ&s",
      project: "Arvind Forreste",
      tower: "Tower 7",
      bankName: "HDFC Bank Ltd",
      apfNumber: "P11362312",
    },
  ].map((bank) => (
    <Accordion
      key={bank.id}
      sx={{
        mb: 2,
        borderRadius: 3,
        boxShadow: 3,
        overflow: "hidden",
        "&:before": { display: "none" },
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        sx={{
          display: "flex",
          alignItems: "center",
          bgcolor: "#fff",
          py: 1,
        }}
      >
        <Avatar
          src={bank.logo}
          alt={bank.name}
          variant="square"
          sx={{
            width: 45,
            height: 45,
            mr: 2,
            borderRadius: 1,
            bgcolor: "#fff",
            border: "1px solid #e0e0e0",
          }}
        />
        <Typography variant="subtitle1" fontWeight="bold">
          {bank.name}
        </Typography>
      </AccordionSummary>

      <AccordionDetails>
        <Paper
          elevation={0}
          sx={{
            p: 2,
            borderRadius: 2,
            bgcolor: "#fafafa",
          }}
        >
          {[
            { label: "Project", value: bank.project },
            { label: "Tower", value: bank.tower },
            { label: "Bank Name", value: bank.bankName },
            { label: "Apf Number", value: bank.apfNumber },
          ].map((field, idx) => (
            <Box
              key={idx}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 1,
              }}
            >
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", fontWeight: 600 }}
              >
                {field.label}
              </Typography>
              <Typography
                variant="body2"
                sx={{ fontWeight: 500, color: "text.primary" }}
              >
                {field.value}
              </Typography>
            </Box>
          ))}
        </Paper>
      </AccordionDetails>
    </Accordion>
  ))}
</Box>
</TabPanel>

      </Box>

      {/* --------------------------------------------About Us----------------------------------------------- */}

      {/* Right Sidebar - About Us */}
     <Card sx={{ p: 1, width: 427, overflow: "auto" }}>
   <Box
      sx={{
         width: 307,
      bgcolor: "white",
      borderLeft: "1px solid #e0e0e0",
      mt: 9,
      overflow: "auto",
      p: 3,
      borderRadius: 4,
      boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
      }}
    >
      {/* Title */}
      <Typography
        variant="h5"
        sx={{
          fontWeight: 700,
          mb: 2,
          textAlign: "center",
          color:"gray"
        }}
      >
        Arvind SmartSpaces
      </Typography>

      {/* ⭐ TECH SUPPORT CARD — place this ABOVE all accordions */}
<Card
  sx={{
    borderRadius: 3,
    boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
    mb: 3,
    p: 2,
    bgcolor: "#ffffff",
  }}
>
  <Box display="flex" alignItems="center">
  {/* Avatar */}
  <Avatar
    src="https://i.pravatar.cc/150?img=7"
    // src={`https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70) + 1}`}
    alt="Tech Support"
    sx={{ width: 56, height: 56, mr: 2 }}
  />

  <Box>
    <Typography variant="subtitle1" fontWeight={700}>
      Rahul Sharma
    </Typography>
    <Typography variant="body2" color="text.secondary">
      Customer Support Engineer
    </Typography>

    <Box display="flex" alignItems="center" gap={1} mt={1}>
  {/* Status */}
  <Chip
    label="Online"
    size="small"
    color="success"
    sx={{ fontSize: "0.7rem" }}
  />

  {/* Score */}
  <Typography
    variant="body2"
    sx={{ fontWeight: 600, color: "#2479dbff" }}
  >
    ⭐ Score: 85%
  </Typography>
</Box>

  </Box>
</Box>


  {/* Contact Details */}
  <Box sx={{ mt: 2 }}>
    <Typography variant="body2" sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
        <Email sx={{ fontSize: 15 }} />&nbsp; rahul.it@company.com
    </Typography>

    <Typography variant="body2" sx={{ display: "flex", alignItems: "center" }}>
      📱&nbsp; +91 98765 43210
    </Typography>
  </Box>

  {/* Contact Buttons */}
  <Box display="flex" gap={1} mt={2}>
    <Button
      fullWidth
      variant="contained"
      size="small"
      sx={{ textTransform: "none", borderRadius: 2 }}
    >
      Chat Now
    </Button>
    <Button
      fullWidth
      variant="outlined"
      size="small"
      sx={{ textTransform: "none", borderRadius: 2 }}
    >
      Email
    </Button>
  </Box>
</Card>


      {/* 1️⃣ ABOUT COMPANY */}
      <Accordion  sx={{ mb: 2, borderRadius: 2 }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography sx={{ fontWeight: 700 }}>Company Info</Typography>
        </AccordionSummary>
           <AccordionDetails>
        <CardMedia
          component="img"
          image="https://www.arvindsmartspaces.com/wp-content/uploads/2022/02/Artboard-3-1-1.jpg"
          alt="Arvind SmartSpaces"
          sx={{
            borderRadius: 3,
            height: 160,
            objectFit: "cover",
            mb: 2,
          }}
        />

        <Typography variant="body2" color="text.secondary" paragraph>
          <strong>Arvind SmartSpaces Ltd</strong>, part of the Lalbhai Group,
          was founded in 2009 to transform urban landscapes with innovation,
          sustainability, and trust.
        </Typography>

        <Typography variant="body2" color="text.secondary" paragraph>
          From residential to commercial developments, Arvind SmartSpaces
          delivers exceptional quality and transparency.
        </Typography>
      </AccordionDetails>
      </Accordion>

      {/* 2️⃣ NOTIFICATIONS */}
      <Accordion sx={{ mb: 2, borderRadius: 2 }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography sx={{ fontWeight: 700 }}>
            Notifications <Chip label="3" size="small" sx={{ ml: 1 }} />
          </Typography>
        </AccordionSummary>

        <AccordionDetails>
          {[
            "New project update available",
            "Your KYC will expire soon",
            "New document uploaded to your account"
          ].map((item, index) => (
            <Card
              key={index}
              sx={{
                mb: 1.5,
                borderRadius: 2,
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
              }}
            >
              <CardContent sx={{ display: "flex", alignItems: "center" }}>
                <NotificationsIcon sx={{ mr: 2, color: "#1976d2" }} />
                <Typography variant="body2">{item}</Typography>
              </CardContent>
            </Card>
          ))}
        </AccordionDetails>
      </Accordion>

      {/* 3️⃣ SUPPORT / TECHNICAL HELP */}
      <Accordion sx={{ mb: 2, borderRadius: 2 }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography sx={{ fontWeight: 700 }}>
            Technical Support <Chip label="New" size="small" sx={{ ml: 1 }} />
          </Typography>
        </AccordionSummary>

        <AccordionDetails>
          {[
            { label: "Raise a Ticket", icon: BugReportIcon },
            { label: "Chat with Support", icon: SupportAgentIcon },
            { label: "Email Support", icon: SupportAgentIcon }
          ].map((support, i) => (
            <Card
              key={i}
              sx={{
                mb: 1.5,
                borderRadius: 2,
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
              }}
            >
              <CardContent sx={{ display: "flex", alignItems: "center" }}>
                <support.icon sx={{ mr: 2, color: "#0288d1" }} />
                <Typography variant="body2">{support.label}</Typography>
              </CardContent>
            </Card>
          ))}
        </AccordionDetails>
      </Accordion>

      {/* 4️⃣ YOUR OPEN TICKETS */}
      <Accordion sx={{ mb: 2, borderRadius: 2 }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography sx={{ fontWeight: 700 }}>
            Open Tickets <Chip label="2" size="small" sx={{ ml: 1 }} />
          </Typography>
        </AccordionSummary>

        <AccordionDetails>
          {[
            { title: "Portal Login Issue", status: "In Progress" },
            { title: "Payment Delay", status: "Resolved" }
          ].map((ticket, i) => (
            <Card
              key={i}
              sx={{
                mb: 1.5,
                borderRadius: 2,
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
              }}
            >
              <CardContent>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="subtitle2" fontWeight={600}>
                    {ticket.title}
                  </Typography>
                  <IconButton size="small">
                    <OpenInNewIcon fontSize="small" />
                  </IconButton>
                </Box>

                <Chip
                  label={ticket.status}
                  color={ticket.status === "Resolved" ? "success" : "warning"}
                  size="small"
                  sx={{ mt: 1 }}
                />
              </CardContent>
            </Card>
          ))}
        </AccordionDetails>
      </Accordion>

      {/* 5️⃣ UPCOMING MEETINGS */}
      <Accordion sx={{ mb: 2, borderRadius: 2 }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography sx={{ fontWeight: 700 }}>
            Meetings <Chip label="1" size="small" sx={{ ml: 1 }} />
          </Typography>
        </AccordionSummary>

        <AccordionDetails>
          <Card sx={{ borderRadius: 2, boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}>
            <CardContent sx={{ display: "flex", alignItems: "center" }}>
              <EventIcon sx={{ mr: 2, color: "#8e24aa" }} />
              <Box>
                <Typography fontWeight={600}>Project Review Call</Typography>
                <Typography variant="body2" color="text.secondary">
                  Nov 20, 2025 • 4:00 PM
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </AccordionDetails>
      </Accordion>
       {/* 2️⃣ Vision & Mission Accordion */}
    <Accordion
      sx={{
        mb: 2,
        borderRadius: 3,
        boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
        "&:before": { display: "none" },
      }}
    >
      <AccordionSummary expandIcon={<ExpandMore />}>
        <Typography sx={{ fontWeight: 600, fontSize: 16 }}>
          Vision & Mission
        </Typography>
      </AccordionSummary>

      <AccordionDetails>
        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 700, mb: 1, color: "#1e3a8a" }}
        >
          Vision
        </Typography>

        <Typography variant="body2" color="text.secondary" paragraph>
          To be the most trusted real estate developer creating spaces that
          enrich lives and nurture communities.
        </Typography>

        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 700, mb: 1, color: "#1e3a8a" }}
        >
          Mission
        </Typography>

        <Typography variant="body2" color="text.secondary" paragraph>
          - Deliver superior quality through innovation.<br />
          - Foster transparency and trust.<br />
          - Build sustainable spaces.
        </Typography>

        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 700, mb: 1, color: "#1e3a8a" }}
        >
          Core Values
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Integrity • Innovation • Excellence • Sustainability • Trust
        </Typography>
      </AccordionDetails>
    </Accordion>

    {/* 3️⃣ Contact Information Accordion */}
    <Accordion
      sx={{
        borderRadius: 3,
        boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
        "&:before": { display: "none" },
      }}
    >
      <AccordionSummary expandIcon={<ExpandMore />}>
        <Typography sx={{ fontWeight: 600, fontSize: 16 }}>
          Contact & Office Info
        </Typography>
      </AccordionSummary>

      <AccordionDetails>
        <Typography variant="body2" color="text.secondary" paragraph>
          <strong>Corporate Office:</strong><br />
          Arvind SmartSpaces Ltd.<br />
          Arvind Limited Premises,<br />
          Naroda Road, Ahmedabad – 380025, Gujarat, India
        </Typography>

        <Typography variant="body2" color="text.secondary" paragraph>
          <strong>Phone:</strong> +91 79 6826 7000<br />
          <strong>Email:</strong> info@arvindsmartspaces.com
        </Typography>

        <Typography variant="body2" color="text.secondary">
          <strong>Website:</strong>{" "}
          <a
            href="https://www.arvindsmartspaces.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#1e3a8a", textDecoration: "none" }}
          >
            www.arvindsmartspaces.com
          </a>
        </Typography>
      </AccordionDetails>
    </Accordion>
    </Box>
</Card>

    </Box>
  );
}

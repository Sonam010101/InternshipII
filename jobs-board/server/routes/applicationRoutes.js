const router = require("express").Router();
const multer = require("multer");
const {
  applyJob,
  getApplications
} = require("../controllers/applicationController");

const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("resume"), applyJob);
router.get("/", getApplications);

module.exports = router;
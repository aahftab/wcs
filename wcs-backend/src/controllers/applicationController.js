import {
  createApplication,
  getApplicationById,
  getCcQueue,
  getDepartmentQueue,
  getProvostQueue,
  getStudentApplications,
  handleActivation,
  handleApproval,
  handleRejection,
  handleVerification,
} from '../services/applicationService.js';

const buildFeeReceiptUrl = (req, file) => {
  if (!file) {
    return null;
  }
  const uploadsDir = process.env.UPLOAD_DIR || 'uploads';
  return `${req.protocol}://${req.get('host')}/${uploadsDir}/${file.filename}`;
};

export const submitApplication = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'fee_receipt file is required' });
    }

    const feeReceiptUrl = buildFeeReceiptUrl(req, req.file);
    const application = await createApplication({
      userId: req.user.id,
      feeReceiptUrl,
    });

    res.status(201).json({ application });
  } catch (error) {
    console.error('Failed to submit application', error);
    res.status(400).json({ error: error.message });
  }
};

export const listStudentApplications = async (req, res) => {
  try {
    const applications = await getStudentApplications({ userId: req.user.id });
    res.json({ applications });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const listProvostQueue = async (req, res) => {
  try {
    const applications = await getProvostQueue({ userId: req.user.id });
    res.json({ applications });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const listDepartmentQueue = async (req, res) => {
  try {
    const applications = await getDepartmentQueue({ userId: req.user.id });
    res.json({ applications });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const listCcQueue = async (req, res) => {
  try {
    const applications = await getCcQueue();
    res.json({ applications });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const verifyApplication = async (req, res) => {
  try {
    const application = await getApplicationById(req.params.id);
    const updated = await handleVerification({ application, user: req.user });
    res.json({ application: updated });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const approveApplication = async (req, res) => {
  try {
    const application = await getApplicationById(req.params.id);
    const updated = await handleApproval({ application, user: req.user });
    res.json({ application: updated });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const rejectApplication = async (req, res) => {
  const { rejection_reason } = req.body;
  if (!rejection_reason) {
    return res.status(400).json({ error: 'rejection_reason is required' });
  }

  try {
    const application = await getApplicationById(req.params.id);
    const updated = await handleRejection({ application, user: req.user, reason: rejection_reason });
    res.json({ application: updated });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const activateApplication = async (req, res) => {
  try {
    const application = await getApplicationById(req.params.id);
    const updated = await handleActivation({ application, user: req.user });
    res.json({ application: updated });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

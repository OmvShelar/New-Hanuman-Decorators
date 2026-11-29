const Enquiry = require('../models/Enquiry');
const ApiError = require('../utils/ApiError');
const { sendResponse, asyncHandler } = require('../utils/ApiResponse');

function buildEnquiryFilter(query) {
  const filter = {};
  if (query.status && query.status !== 'All') {
    filter.status = query.status;
  }
  if (query.eventType && query.eventType !== 'All') {
    filter.eventType = query.eventType;
  }
  if (query.search) {
    const regex = { $regex: query.search, $options: 'i' };
    filter.$or = [
      { customerName: regex },
      { mobileNumber: regex },
      { email: regex },
      { eventLocation: regex },
      { eventType: regex },
    ];
  }
  return filter;
}

const listEnquiries = asyncHandler(async (req, res) => {
  const filter = buildEnquiryFilter(req.query);
  const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 }).lean();
  return sendResponse(res, 200, 'Enquiries loaded', { enquiries });
});

const getEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findById(req.params.id).lean();
  if (!enquiry) throw new ApiError(404, 'Enquiry not found.');
  return sendResponse(res, 200, 'Enquiry loaded', { enquiry });
});

const updateEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!enquiry) throw new ApiError(404, 'Enquiry not found.');
  return sendResponse(res, 200, 'Enquiry updated', { enquiry });
});

const deleteEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
  if (!enquiry) throw new ApiError(404, 'Enquiry not found.');
  return sendResponse(res, 200, 'Enquiry deleted');
});

function escapeCsvCell(value) {
  const str = String(value ?? '').replace(/"/g, '""');
  return `"${str}"`;
}

const exportEnquiriesCsv = asyncHandler(async (req, res) => {
  const filter = buildEnquiryFilter(req.query);
  const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 }).lean();

  const headers = [
    'Customer Name',
    'Mobile Number',
    'Email',
    'Event Type',
    'Event Date',
    'Event Location',
    'Budget',
    'Status',
    'Requirements',
    'Internal Notes',
    'Submitted At',
  ];

  const rows = enquiries.map((e) => [
    e.customerName,
    e.mobileNumber,
    e.email,
    e.eventType,
    e.eventDate,
    e.eventLocation,
    e.budget || '',
    e.status,
    e.requirements,
    e.internalNotes || '',
    e.createdAt ? new Date(e.createdAt).toISOString() : '',
  ]);

  const csv = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((r) => r.map(escapeCsvCell).join(',')),
  ].join('\n');

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="nhd-enquiries.csv"');
  return res.status(200).send(csv);
});

module.exports = {
  listEnquiries,
  getEnquiry,
  updateEnquiry,
  deleteEnquiry,
  exportEnquiriesCsv,
};

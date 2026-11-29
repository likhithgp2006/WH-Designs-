const Enquiry = require('../models/Enquiry');
const sendEmail = require('../utils/sendEmail');

// @desc    Submit new contact enquiry
// @route   POST /api/contact
// @access  Public
exports.submitContact = async (req, res, next) => {
  try {
    const { name, phone, email, service, message } = req.body;

    if (!name || !phone || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields (name, phone, email, message)',
      });
    }

    const enquiry = await Enquiry.create({
      name,
      phone,
      email,
      service: service || 'Bus Exterior Body Designs',
      message,
      status: 'new',
    });

    // Send email alert to admin
    const receiverEmail = process.env.NOTIFICATION_RECEIVER_EMAIL || process.env.EMAIL_USER || 'admin@whdesigns.com';
    const emailSubject = `🚨 New Project Enquiry from ${name} - WH Designs`;
    const emailHtml = `
      <div style="background-color: #000; color: #fff; padding: 25px; font-family: 'Helvetica Neue', Arial, sans-serif; border: 2px solid #E10600; border-radius: 10px;">
        <h2 style="color: #E10600; margin-top: 0; text-transform: uppercase; letter-spacing: 2px;">WH DESIGNS - NEW ENQUIRY</h2>
        <p style="color: #888; margin-top: -5px; font-size: 13px;">WORK HITS DIFFERENT</p>
        <hr style="border: 0; border-top: 1px solid #333; margin: 20px 0;" />
        <p><strong style="color: #E10600;">Client Name:</strong> ${name}</p>
        <p><strong style="color: #E10600;">Phone:</strong> <a href="tel:${phone}" style="color: #fff;">${phone}</a></p>
        <p><strong style="color: #E10600;">Email:</strong> <a href="mailto:${email}" style="color: #fff;">${email}</a></p>
        <p><strong style="color: #E10600;">Selected Service:</strong> ${service || 'Bus Exterior Body Designs'}</p>
        <div style="background-color: #111; border-left: 3px solid #E10600; padding: 15px; margin-top: 20px; border-radius: 4px;">
          <strong style="color: #E10600; display: block; margin-bottom: 8px;">Message:</strong>
          <p style="margin: 0; line-height: 1.6; color: #eee;">${message}</p>
        </div>
        <p style="font-size: 12px; color: #666; margin-top: 30px;">Received via WH Designs Website Contact Portal.</p>
      </div>
    `;

    try {
      await sendEmail({
        to: receiverEmail,
        subject: emailSubject,
        html: emailHtml,
        text: `New Enquiry from ${name} (${email}, ${phone}) for ${service}: ${message}`,
      });
    } catch (mailErr) {
      console.warn('[Contact Controller] Email alert failed to send:', mailErr.message);
    }

    res.status(201).json({
      success: true,
      message: 'Thank you! Your enquiry has been received. Our design studio will contact you shortly.',
      data: enquiry,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all enquiries
// @route   GET /api/contact
// @access  Private (Admin)
exports.getEnquiries = async (req, res, next) => {
  try {
    const { status } = req.query;
    const query = {};

    if (status && ['new', 'read', 'replied'].includes(status)) {
      query.status = status;
    }

    let enquiries = [];
    try {
      enquiries = await Enquiry.find(query).sort({ createdAt: -1 });
    } catch (dbErr) {
      console.warn('[Enquiries DB Warning]:', dbErr.message);
    }

    res.status(200).json({
      success: true,
      count: enquiries.length,
      data: enquiries,
    });
  } catch (error) {
    res.status(200).json({
      success: true,
      count: 0,
      data: [],
    });
  }
};

// @desc    Update enquiry status
// @route   PUT /api/contact/:id
// @access  Private (Admin)
exports.updateEnquiryStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!['new', 'read', 'replied'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be new, read, or replied.',
      });
    }

    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Status updated',
      data: enquiry,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete enquiry
// @route   DELETE /api/contact/:id
// @access  Private (Admin)
exports.deleteEnquiry = async (req, res, next) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Enquiry deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

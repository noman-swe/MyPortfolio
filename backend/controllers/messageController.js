const Message = require("../models/Message");

// @desc    Send a message (Contact Form)
// @route   POST /api/messages
// @access  Public (যে কেউ কনট্যাক্ট ফরম পূরণ করে মেসেজ দিতে পারবে)
exports.sendMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    const newMessage = await Message.create({
      name,
      email,
      subject,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Your message has been sent successfully!",
      data: newMessage,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Get all messages
// @route   GET /api/messages
// @access  Private (Admin Only)
exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: messages.length,
      data: messages,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single message by ID
// @route   GET /api/messages/:id
// @access  Private (Admin Only)
exports.getMessageById = async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);
    if (!message) {
      return res
        .status(404)
        .json({ success: false, message: "Message not found" });
    }
    res.status(200).json({
      success: true,
      data: message,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Mark message as read/unread
// @route   PUT /api/messages/:id
// @access  Private (Admin Only)
exports.markAsRead = async (req, res) => {
  try {
    let message = await Message.findById(req.params.id);
    if (!message) {
      return res
        .status(404)
        .json({ success: false, message: "Message not found" });
    }

    // Toggle status or set based on request body
    const isRead = req.body.read !== undefined ? req.body.read : true;

    message = await Message.findByIdAndUpdate(
      req.params.id,
      { read: isRead },
      { new: true, runValidators: true },
    );

    res.status(200).json({
      success: true,
      data: message,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete message
// @route   DELETE /api/messages/:id
// @access  Private (Admin Only)
exports.deleteMessage = async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);
    if (!message) {
      return res
        .status(404)
        .json({ success: false, message: "Message not found" });
    }

    await message.deleteOne();
    res.status(200).json({
      success: true,
      message: "Message removed successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

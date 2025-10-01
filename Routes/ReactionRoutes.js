const express = require('express');
const {
  addOrUpdateReaction,
  getMessageReactions
} = require('../Controllers/ReactionController');
const { isAuthenticatedUser } = require('../Middleware/auth');

const router = express.Router();

router.route('/react/:messageId')
  .post(isAuthenticatedUser('user'), addOrUpdateReaction);

router.route('/reactions/:messageId')
  .get(getMessageReactions);

module.exports = router;
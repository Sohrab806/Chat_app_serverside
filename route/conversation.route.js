const router =require('express').Router()
const {allUserConversation,allMessagesInConvo} =require('../Controller/conversation.Controller')

router.get('/:userId',allUserConversation)
router.get('/messages/:convoId',allMessagesInConvo)

module.exports=router
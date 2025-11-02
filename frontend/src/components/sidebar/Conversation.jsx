import React from 'react'
import Convo from './Convo'
import useGetConversations from '../../hooks/useGetConversations'
import { getRandomEmoji } from '../../utils/emoji';

const Conversation = () => {
    const { loading, conversations } = useGetConversations();
   
  return (
    <div className='py-2 flex flex-col overflow-auto'>

      {conversations.map((conversation,idx)=>(
        <Convo
        key = {conversation._id} 
        conversation={conversation}
        emoji = {getRandomEmoji()}
        lastIdx={idx === conversations.length -1}
        />
      ))}
      {loading ? <span className="loading loading-spinner"></span> : null}

    </div>
  )
}

export default Conversation
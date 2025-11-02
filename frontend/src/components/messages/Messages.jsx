// import React, { useEffect, useRef } from 'react'
// import Message from './Message'
// import useGetMessages from '../../hooks/useGetMessages'
// import MessageSkeleton from '../skeletons/MessageSkeleton';
// import useListenMessages from '../../hooks/useListenMessages';

// const Messages = () => {
//   const {messages, loading } = useGetMessages();
//   useListenMessages();
//   const lastMessageRef = useRef(); // scroll to end

//   useEffect(() =>{
//     setTimeout(() => {
//       lastMessageRef.current?.scrollIntoView({ behavior: "smooth" });
//     }, 100);
//   }, [messages]);

//   return (
//     <div className='px-4 flex-1 overflow-auto'>
//       {!loading && messages.length > 0 && messages.map((message) => 
//       <div key={message._id} ref={lastMessageRef}> 
//         <Message message={message}/> 
//       </div>
//       ) }
//        {loading && [...Array(4)].map((_, idx) => <MessageSkeleton key={idx}/>)}

//        {!loading && messages.length === 0 && (
//         <p className='text-center'>Send a message to start the conversation</p>
//        )}

//     </div>
//   )
// }

// export default Messages


import React, { useEffect, useRef, useState } from 'react';
import Message from './Message';
import useGetMessages from '../../hooks/useGetMessages';
import MessageSkeleton from '../skeletons/MessageSkeleton';
import useListenMessages from '../../hooks/useListenMessages';

const Messages = () => {
  const { messages, loading } = useGetMessages();
  useListenMessages();

  const lastMessageRef = useRef(); // for auto-scroll
  const [searchedMessage, setSearchedMessage] = useState(null);

  // Log all messages to check structure in browser console
  console.log("All messages (original):", messages);

  // Linear search function
  function linearSearchMessageById(messages, id) {
    for (let i = 0; i < messages.length; i++) {
      if (messages[i]._id === id) {
        return messages[i];
      }
    }
    return null;
  }

  // Bubble Sort function (step-by-step)
  function bubbleSortMessagesByTime(messages) {
    const sortedMessages = [...messages]; // make a copy to avoid mutating original
    const n = sortedMessages.length;

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        const time1 = new Date(sortedMessages[j].createdAt).getTime();
        const time2 = new Date(sortedMessages[j + 1].createdAt).getTime();
        if (time1 > time2) {
          // Swap
          const temp = sortedMessages[j];
          sortedMessages[j] = sortedMessages[j + 1];
          sortedMessages[j + 1] = temp;
        }
      }
    }

    return sortedMessages;
  }

  //  useEffect to search and sort
  useEffect(() => {
    if (messages.length > 0) {
      // 1. Search a message by ID
      const found = linearSearchMessageById(messages, "688a53a93ace58d2d1f66fc8");
      setSearchedMessage(found);

      // 2. Sort messages by timestamp
      const sorted = bubbleSortMessagesByTime(messages);
      console.log("Sorted messages (by createdAt):", sorted);
    }
  }, [messages]);

  // Scroll to last message
  useEffect(() => {
    setTimeout(() => {
      lastMessageRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, [messages]);

  return (
    <div className='px-4 flex-1 overflow-auto'>
      {!loading && messages.length > 0 && messages.map((message, index) => (
        <div key={message._id} ref={index === messages.length - 1 ? lastMessageRef : null}>
          <Message message={message} />
        </div>
      ))}

      {loading && [...Array(4)].map((_, idx) => (
        <MessageSkeleton key={idx} />
      ))}

      {!loading && messages.length === 0 && (
        <p className='text-center'>Send a message to start the conversation</p>
      )}

      {/* Show found message */}
      {searchedMessage && (
        <div style={{ padding: '10px', border: '1px solid green', marginTop: '10px' }}>
          <h4>Found message:</h4>
          <p>{searchedMessage.text}</p>
        </div>
      )}
    </div>
  );
};

export default Messages;
